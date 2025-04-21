import { Router } from './components/router/router';
import { EventNames } from './enums';
import { Socket } from './api/socket';
import { createPages } from './components/functions/create-pages';

export class App {
  private router: Router;
  private socket: Socket;
  public userParameters: {
    isAuthenticated: boolean;
  };

  constructor() {
    this.socket = new Socket(this);
    this.router = new Router(document.body, createPages(this.socket));

    this.userParameters = {
      isAuthenticated: false,
    };

    globalThis.addEventListener(EventNames.hashchange, () => {
      const route = globalThis.location.hash.replace('#', '');

      if (route === 'login' || route === 'chat' || route === '') {
        this.redirectToCorrespondingPage();
      } else {
        this.router.redirect(route);
      }
    });

    globalThis.addEventListener('changeUserParameters', () => {
      this.redirectToCorrespondingPage();
    });
  }

  private redirectToCorrespondingPage(): void {
    if (this.userParameters.isAuthenticated) {
      this.router.redirect('chat');
    } else {
      this.router.redirect('login');
    }
  }

  public start(): void {
    this.redirectToCorrespondingPage();
  }
}
