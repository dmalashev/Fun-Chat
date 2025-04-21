import { LoadingModal } from '../components/loading-modal/loading-modal';

export class Socket {
  private socket: WebSocket;
  private loadingModal: LoadingModal;

  constructor() {
    this.socket = new WebSocket('ws://localhost:4000');
    this.loadingModal = new LoadingModal();
    this.loadingModal.addModalToPage();

    this.socket.addEventListener('open', () => {
      this.loadingModal.removeModalFromPage();
    });
  }
}
