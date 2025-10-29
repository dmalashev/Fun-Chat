import { LoginPage } from '../pages/login/login';
import { ChatPage } from '../pages/chat/chat';
import { AboutPage } from '../pages/about/about';
import { ErrorPage } from '../pages/error/error';
import { IPage } from '../types/interfaces';
import { Socket } from '../api/socket';
import { PageRoutes } from '../types/enums';
import { Router } from './router';
import { App } from '../app/app';

export function createPages(app: App, socket: Socket, router: Router): IPage[] {
  return [
    {
      route: PageRoutes.Login,
      node: new LoginPage(app, socket, router).node,
    },

    {
      route: PageRoutes.Chat,
      node: new ChatPage(app, socket).node,
    },

    {
      route: PageRoutes.About,
      node: new AboutPage(router).node,
    },

    {
      route: PageRoutes.Error,
      node: new ErrorPage().node,
    },
  ];
}
