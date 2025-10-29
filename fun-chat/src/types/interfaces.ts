import { RequestTypes, PageRoutes } from './enums';

export interface IPage {
  route: PageRoutes;
  node: HTMLElement;
}

export interface IUserAuthenticationObject {
  id: string;
  type: RequestTypes;
  payload: {
    user: {
      login: string;
      password: string;
    };
  };
}

export interface IMessageObject {
  id: string;
  type: RequestTypes;
  payload: {
    error: string;
    user: IUserParameters;
  };
}

export interface IUserParameters {
  isLogined: boolean;
  login: string;
  password: string;
}
