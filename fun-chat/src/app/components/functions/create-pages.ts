import { LoginPage } from '../../pages/login/login';
import { ChatPage } from '../../pages/chat/chat';
import { ErrorPage } from '../../pages/error/error';
import { IPage } from '../../interfaces';
import { Socket } from '../../api/socket';

export function createPages(socket: Socket): IPage[] {
  return [
    {
      route: 'login',
      node: new LoginPage(socket).node,
    },

    {
      route: 'chat',
      node: new ChatPage().node,
    },

    {
      route: 'error',
      node: new ErrorPage().node,
    },
  ];
}
