import { Router } from '../router/router';
import { EventNames, HTMLTags, PageRoutes } from '../types/enums';
import { Socket } from '../api/socket';
import { createPages } from '../router/create-pages';
import { IMessage, IUser, IUserParameters } from '../types/interfaces';
import { STORAGE_KEY } from '../constants/app';
import { ElementCreator } from '../utils/element-creator';

enum CssClasses {
  PageContainer = 'page-container',
}

export class App {
  private router: Router;
  private socket: Socket;
  public userParameters: IUserParameters;
  public temporalUserParameters: IUserParameters;
  public activeUsers: IUser[];
  public inactiveUsers: IUser[];
  public messages: IMessage[];

  constructor() {
    this.socket = new Socket(this);

    this.userParameters = this.getClearUserParameters();
    this.temporalUserParameters = this.getClearUserParameters();

    const storageData: string | null = globalThis.sessionStorage.getItem(STORAGE_KEY);
    if (storageData) {
      const userParameters: IUserParameters = JSON.parse(storageData);

      // this.userParameters = userParameters;

      this.temporalUserParameters = userParameters;
      this.socket.authenticate(userParameters.login, userParameters.password);
    }
    // else {
    //   this.userParameters = this.getClearUserParameters();
    // }

    const pageContainer = new ElementCreator(HTMLTags.div, CssClasses.PageContainer).node;
    document.body.append(pageContainer);

    this.router = new Router(pageContainer);
    this.router.setPages(createPages(this, this.socket, this.router));

    this.activeUsers = [];
    this.inactiveUsers = [];

    this.messages = [];

    globalThis.addEventListener(EventNames.hashchange, (): void => {
      const route: string = globalThis.location.hash.replace('#', '');

      if (route === PageRoutes.Login || route === PageRoutes.Chat || route === '') {
        this.redirectToCorrespondingPage();
      } else {
        this.router.redirect(route);
      }
    });

    globalThis.addEventListener(EventNames.changeUserParameters, (): void => {
      if (
        this.userParameters.isLogined === false &&
        this.userParameters.login === '' &&
        this.userParameters.password === ''
      ) {
        globalThis.sessionStorage.removeItem(STORAGE_KEY);
      } else {
        globalThis.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(this.userParameters));
      }

      this.redirectToCorrespondingPage();
    });
  }

  private redirectToCorrespondingPage(): void {
    if (this.userParameters.isLogined) {
      this.router.redirect(PageRoutes.Chat);
    } else {
      this.router.redirect(PageRoutes.Login);
    }
  }

  public getClearUserParameters(): IUserParameters {
    return {
      isLogined: false,
      login: '',
      password: '',
    };
  }

  public start(): void {
    this.redirectToCorrespondingPage();
  }
}
