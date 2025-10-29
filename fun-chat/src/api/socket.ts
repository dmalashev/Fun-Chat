import { MessageModal } from '../components/message-modal/message-modal';
import { IUserAuthenticationObject, IMessageObject } from '../types/interfaces';
import { App } from '../app/app';
import { EventNames, RequestTypes } from '../types/enums';
import { SERVER_URL } from '../constants/api';

export class Socket {
  private socket: WebSocket;
  private messageModal: MessageModal;
  private idCounter: number;
  private app: App;
  private changeUserParametersEvent: Event;

  constructor(app: App) {
    this.socket = new WebSocket(SERVER_URL);
    this.messageModal = new MessageModal();
    this.idCounter = 0;
    this.app = app;
    this.changeUserParametersEvent = new Event(EventNames.changeUserParameters);

    this.messageModal.addLoadingModalToPage();

    this.socket.addEventListener(EventNames.open, (): void => {
      this.messageModal.removeModalFromPage();
      console.log('Connection has opened');
    });

    this.socket.addEventListener(EventNames.message, (event: MessageEvent): void => {
      const messageObject: IMessageObject = JSON.parse(event.data);
      console.log('receive message:', messageObject);

      switch (messageObject.type) {
        case RequestTypes.USER_LOGIN: {
          this.app.userParameters = this.app.temporalUserParameters;
          globalThis.dispatchEvent(this.changeUserParametersEvent);

          break;
        }
        case RequestTypes.USER_LOGOUT: {
          this.app.userParameters = this.app.getClearUserParameters();
          globalThis.dispatchEvent(this.changeUserParametersEvent);

          break;
        }
        case RequestTypes.ERROR: {
          this.messageModal.addErrorModalToPage(messageObject.payload.error);

          break;
        }
      }

      this.app.temporalUserParameters = this.app.getClearUserParameters();
    });
  }

  private getId(): string {
    return (this.idCounter++).toString();
  }

  public authenticate(login: string, password: string): void {
    const requestBody: IUserAuthenticationObject = {
      id: this.getId(),
      type: RequestTypes.USER_LOGIN,
      payload: {
        user: {
          login: login,
          password: password,
        },
      },
    };

    const stringifiedBody: string = JSON.stringify(requestBody);

    this.socket.send(stringifiedBody);
    console.log('sent:', stringifiedBody);
  }

  public logout(): void {
    const body = {
      id: this.getId(),
      type: RequestTypes.USER_LOGOUT,
      payload: {
        user: {
          login: this.app.userParameters.login,
          password: this.app.userParameters.password,
        },
      },
    };

    const stringifiedBody: string = JSON.stringify(body);

    this.socket.send(stringifiedBody);
    console.log('sent:', body);
  }
}
