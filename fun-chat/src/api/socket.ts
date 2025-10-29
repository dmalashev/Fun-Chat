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

      if (messageObject.type === RequestTypes.USER_LOGIN) {
        this.app.userParameters = messageObject.payload.user;
        globalThis.dispatchEvent(this.changeUserParametersEvent);
      } else if (messageObject.type === RequestTypes.ERROR) {
        this.messageModal.addErrorModalToPage(messageObject.payload.error);
      }
    });
  }

  public getId(): string {
    return (this.idCounter++).toString();
  }

  public authenticate(body: IUserAuthenticationObject): void {
    const stringifiedBody: string = JSON.stringify(body);
    this.socket.send(stringifiedBody);
    console.log('sent:', body);
  }
}
