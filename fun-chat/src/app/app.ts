import { Router } from './components/router/router';
import { EventNames } from './enums';
import { Socket } from './api/socket';
import { createPages } from './components/functions/create-pages';
import { IUserParameters } from './interfaces';

export class App {
  private router: Router;
  private socket: Socket;
  public userParameters: IUserParameters;

  constructor() {
    this.socket = new Socket(this);
    this.router = new Router(document.body, createPages(this.socket));

    const storageData: string | null = globalThis.sessionStorage.getItem('FC_USER_PARAMS');
    if (storageData) {
      const userParameters: IUserParameters = JSON.parse(storageData);

      this.userParameters = userParameters;
    } else {
      this.userParameters = {
        isAuthenticated: false,
      };
    }

    globalThis.addEventListener(EventNames.hashchange, () => {
      const route = globalThis.location.hash.replace('#', '');

      if (route === 'login' || route === 'chat' || route === '') {
        this.redirectToCorrespondingPage();
      } else {
        this.router.redirect(route);
      }
    });

    globalThis.addEventListener('changeUserParameters', () => {
      globalThis.sessionStorage.setItem('FC_USER_PARAMS', JSON.stringify(this.userParameters));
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
