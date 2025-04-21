import { Router } from './components/router/router';
import { EventNames } from './enums';
import { Socket } from './api/socket';
import { createPages } from './components/functions/create-pages';

export class App {
  private router: Router;
  private socket: Socket;

  constructor() {
    this.socket = new Socket();
    this.router = new Router(document.body, createPages(this.socket));

    globalThis.addEventListener(EventNames.hashchange, () => {
      const route = globalThis.location.hash.replace('#', '');
      this.router.redirect(route);
    });
  }

  public start(): void {
    this.router.redirect('login');
  }
}
