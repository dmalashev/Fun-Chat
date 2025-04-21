import { Router } from './components/router/router';
import { EventNames } from './enums';
import { Socket } from './api/socket';

export class App {
  private router: Router;
  private socket: Socket;

  constructor() {
    this.router = new Router(document.body);
    this.socket = new Socket();

    globalThis.addEventListener(EventNames.hashchange, () => {
      const route = globalThis.location.hash.replace('#', '');
      this.router.redirect(route);
    });
  }

  public start(): void {
    this.router.redirect('login');
  }
}
