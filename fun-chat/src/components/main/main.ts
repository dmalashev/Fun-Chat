import './main.css';
import { ElementCreator } from '../../utils/element-creator';
import { EventNames, HTMLTags } from '../../types/enums';
import { Socket } from '../../api/socket';
import { App } from '../../app/app';
import { IUser } from '../../types/interfaces';

enum CssClasses {
  Main = 'main',
  UserCell = 'user-cell',
}

export class Main extends ElementCreator {
  private app: App;
  private socket: Socket;
  private userList: HTMLElement;

  constructor(app: App, socket: Socket) {
    super(HTMLTags.main, CssClasses.Main);
    this.app = app;
    this.socket = socket;

    this.userList = this.addUserList();

    globalThis.addEventListener(EventNames.changeUserParameters, (): void => {
      if (this.app.userParameters.isLogined) {
        this.socket.getAuthenticatedUsers();
        this.socket.getUnauthorizedUsers();
      }
    });

    globalThis.addEventListener(EventNames.updateActiveUsers, (): void => {
      this.updateUserList();
    });

    globalThis.addEventListener(EventNames.updateInactiveUsers, (): void => {
      this.updateUserList();
    });
  }

  private addUserList(): HTMLElement {
    const userListContainer: HTMLElement = new ElementCreator(HTMLTags.div).node;
    this.node.append(userListContainer);
    return userListContainer;
  }

  private addUserToList(user: IUser, isActive: boolean): void {
    const userCell: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.UserCell, user.login).node;
    if (isActive) {
      userCell.classList.add('active');
    } else {
      userCell.classList.add('inactive');
    }
    this.userList.append(userCell);
  }

  private updateUserList(): void {
    while (this.userList.firstChild) {
      this.userList.firstChild.remove();
    }

    for (const user of this.app.activeUsers) {
      if (user.login === this.app.userParameters.login) {
        continue;
      }

      this.addUserToList(user, true);
    }

    for (const user of this.app.inactiveUsers) {
      this.addUserToList(user, false);
    }
  }
}
