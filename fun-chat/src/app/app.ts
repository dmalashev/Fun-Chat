import { Router } from '../router/router';
import { EventNames, PageRoutes } from '../types/enums';
import { Socket } from '../api/socket';
import { createPages } from '../router/create-pages';
import { IUserParameters } from '../types/interfaces';
import { STORAGE_KEY } from '../constants/app';

export class App {
  private router: Router;
  private socket: Socket;
  public userParameters: IUserParameters;

  constructor() {
    this.socket = new Socket(this);
    this.router = new Router(document.body);
    this.router.setPages(createPages(this.socket, this.router));

    const storageData: string | null = globalThis.sessionStorage.getItem(STORAGE_KEY);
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
      globalThis.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(this.userParameters));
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
