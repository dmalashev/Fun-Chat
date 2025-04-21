import { LoadingModal } from '../components/loading-modal/loading-modal';
import { IUserAuthenticationObject } from '../interfaces';
import { App } from '../app';
import { EventNames, RequestTypes } from '../enums';

const SERVER_URL: string = 'ws://localhost:4000';

export class Socket {
  private socket: WebSocket;
  private loadingModal: LoadingModal;
  private idCounter: number;
  private app: App;
  private changeUserParametersEvent: Event;

  constructor(app: App) {
    this.socket = new WebSocket(SERVER_URL);
    this.loadingModal = new LoadingModal();
    this.idCounter = 0;
    this.app = app;
    this.changeUserParametersEvent = new Event(EventNames.changeUserParameters);

    this.loadingModal.addModalToPage();

    this.socket.addEventListener(EventNames.open, (): void => {
      this.loadingModal.removeModalFromPage();
    });

    this.socket.addEventListener(EventNames.message, (event: MessageEvent): void => {
      if (JSON.parse(event.data).type === RequestTypes.USER_LOGIN) {
        this.app.userParameters.isAuthenticated = true;
        globalThis.dispatchEvent(this.changeUserParametersEvent);
      }
    });
  }

  public getId(): string {
    return (this.idCounter++).toString();
  }

  public authenticate(body: IUserAuthenticationObject): void {
    const stringifiedBody: string = JSON.stringify(body);
    this.socket.send(stringifiedBody);
  }
}
