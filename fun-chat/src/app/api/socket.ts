import { LoadingModal } from '../components/loading-modal/loading-modal';
import { IUserAuthenticationObject } from '../interfaces';

export class Socket {
  private socket: WebSocket;
  private loadingModal: LoadingModal;
  private idCounter: number;

  constructor() {
    this.socket = new WebSocket('ws://localhost:4000');
    this.loadingModal = new LoadingModal();
    this.idCounter = 0;

    this.loadingModal.addModalToPage();

    this.socket.addEventListener('open', () => {
      this.loadingModal.removeModalFromPage();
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
