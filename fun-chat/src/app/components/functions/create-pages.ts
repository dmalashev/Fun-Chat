import { LoginPage } from '../../pages/login/login';
import { ChatPage } from '../../pages/chat/chat';
import { AboutPage } from '../../pages/about/about';
import { ErrorPage } from '../../pages/error/error';
import { IPage } from '../../interfaces';
import { Socket } from '../../api/socket';
import { PageRoutes } from '../../enums';
import { Router } from '../router/router';

export function createPages(socket: Socket, router: Router): IPage[] {
  return [
    {
      route: PageRoutes.Login,
      node: new LoginPage(socket, router).node,
    },

    {
      route: PageRoutes.Chat,
      node: new ChatPage().node,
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
