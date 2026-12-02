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

export interface IUserList {
  id: string;
  type: RequestTypes;
  payload: null;
}

export interface IUser {
  isLogined: boolean;
  login: string;
}

export interface IMessage {
  id: string;
  from: string;
  to: string;
  text: string;
  datetime: number;
  status: {
    isDelivered: boolean;
    isReaded: boolean;
    isEdited: boolean;
  };
}

export interface IMessageObject {
  id: string;
  type: RequestTypes;
  payload: {
    error: string;
    user: IUserParameters;
    users: IUser[];
    message: IMessage;
    messages: IMessage[];
  };
}

export interface IUserParameters {
  isLogined: boolean;
  login: string;
  password: string;
}
