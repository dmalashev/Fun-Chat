import { Router } from './components/router/router';
import { EventNames, PageRoutes } from './enums';
import { Socket } from './api/socket';
import { createPages } from './components/functions/create-pages';
import { IUserParameters } from './interfaces';

const StorageKey: string = 'FC_USER_PARAMS';

export class App {
  private router: Router;
  private socket: Socket;
  public userParameters: IUserParameters;

  constructor() {
    this.socket = new Socket(this);
    this.router = new Router(document.body);
    this.router.setPages(createPages(this.socket, this.router));

    const storageData: string | null = globalThis.sessionStorage.getItem(StorageKey);
    if (storageData) {
      const userParameters: IUserParameters = JSON.parse(storageData);

      this.userParameters = userParameters;
    } else {
      this.userParameters = {
        isAuthenticated: false,
      };
    }

    globalThis.addEventListener(EventNames.hashchange, (): void => {
      const route: string = globalThis.location.hash.replace('#', '');

      if (route === PageRoutes.Login || route === PageRoutes.Chat || route === '') {
        this.redirectToCorrespondingPage();
      } else {
        this.router.redirect(route);
      }
    });

    globalThis.addEventListener(EventNames.changeUserParameters, (): void => {
      globalThis.sessionStorage.setItem(StorageKey, JSON.stringify(this.userParameters));
      this.redirectToCorrespondingPage();
    });
  }

  private redirectToCorrespondingPage(): void {
    if (this.userParameters.isAuthenticated) {
      this.router.redirect(PageRoutes.Chat);
    } else {
      this.router.redirect(PageRoutes.Login);
    }
  }

  public start(): void {
    this.redirectToCorrespondingPage();
  }
}
