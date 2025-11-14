import './user-name.css';
import { Socket } from '../../api/socket';
import { App } from '../../app/app';
import { EventNames, HTMLTags } from '../../types/enums';
import { IUser } from '../../types/interfaces';
import { ElementCreator } from '../../utils/element-creator';

enum CssClasses {
  UserName = 'user-name',
  UserStatus = 'user-status',
}

export class UserName extends ElementCreator {
  private app: App;
  private socket: Socket;
  private selectedUser: IUser | undefined;
  private userStatus: HTMLElement;

  constructor(app: App, socket: Socket) {
    super(HTMLTags.div, CssClasses.UserName);
    this.app = app;
    this.socket = socket;
    this.userStatus = new ElementCreator(HTMLTags.span, CssClasses.UserStatus).node;

    globalThis.addEventListener(EventNames.selectUser, (event: Event): void => {
      if (event instanceof CustomEvent && event.detail) {
        this.selectedUser = event.detail;
      }

      this.updateUserName();
      if (this.selectedUser) {
        this.socket.getMessageHistory(this.selectedUser.login);
      }
    });

    globalThis.addEventListener(EventNames.updateUserList, (): void => {
      const isActive: boolean = this.app.activeUsers.some(
        (user: IUser): boolean => user.login === this.selectedUser?.login,
      );

      this.userStatus.textContent = ` (${isActive ? 'Online' : 'Offline'})`;
    });

    globalThis.addEventListener(EventNames.changeUserParameters, (): void => {
      if (this.app.userParameters.isLogined) {
        this.node.textContent = '';
      }
    });
  }

  private updateUserName(): void {
    this.node.textContent = this.selectedUser?.login ?? '';
    this.userStatus.textContent = ` (${this.selectedUser?.isLogined ? 'Online' : 'Offline'})`;
    this.node.append(this.userStatus);
  }
}

// private addUserName(): void {
//     // const userName: HTMLElement = new ElementCreator(HTMLTags.div).node;
//     const userStatus: HTMLElement = new ElementCreator(HTMLTags.span).node;
//     let selectedUser: IUser;

//     globalThis.addEventListener(EventNames.selectUser, (event: Event): void => {
//       const customEvent = event as CustomEvent<IUser>;

//       selectedUser = customEvent.detail;
//       userName.textContent = selectedUser.login;
//       userStatus.textContent = ` (${selectedUser.isLogined ? 'Online' : 'Offline'})`;
//       userName.append(userStatus);
//     });

//     globalThis.addEventListener(EventNames.updateUserList, (): void => {
//       const a = this.app.activeUsers.find((user: IUser): boolean => user.login === selectedUser.login) ? ;
//     });

//     this.node.append(userName);
//   }
