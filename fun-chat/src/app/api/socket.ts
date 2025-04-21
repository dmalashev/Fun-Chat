import { LoadingModal } from '../components/loading-modal/loading-modal';
import { IUserAuthenticationObject } from '../interfaces';
import { App } from '../app';
import { RequestTypes } from '../enums';

export class Socket {
  private socket: WebSocket;
  private loadingModal: LoadingModal;
  private idCounter: number;
  private app: App;
  private changeUserParametersEvent: Event;

  constructor(app: App) {
    this.socket = new WebSocket('ws://localhost:4000');
    this.loadingModal = new LoadingModal();
    this.idCounter = 0;
    this.app = app;
    this.changeUserParametersEvent = new Event('changeUserParameters');

    this.loadingModal.addModalToPage();

    this.socket.addEventListener('open', () => {
      this.loadingModal.removeModalFromPage();
    });

    this.socket.addEventListener('message', (event) => {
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
