import { LoginPage } from '../../pages/login/login';
import { ChatPage } from '../../pages/chat/chat';
import { ErrorPage } from '../../pages/error/error';
import { IPage } from '../../interfaces';

export const pages: IPage[] = [
  {
    route: 'login',
    node: new LoginPage().node,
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
