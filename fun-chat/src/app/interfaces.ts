import { RequestTypes } from './enums';

export interface IPage {
  route: string;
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

export interface IUserParameters {
  isAuthenticated: boolean;
}
