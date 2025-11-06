import './user-list.css';
import { App } from '../../app/app';
import { EventNames, HTMLTags } from '../../types/enums';
import { IUser } from '../../types/interfaces';
import { ElementCreator } from '../../utils/element-creator';

enum CssClasses {
  UserList = 'user-list',
  UserCell = 'user-cell',
}

export class UserList extends ElementCreator {
  private app: App;

  constructor(app: App) {
    super(HTMLTags.div, CssClasses.UserList);
    this.app = app;

    globalThis.addEventListener(EventNames.updateUserList, (): void => {
      this.updateUserList();
    });
  }

  private addUserToList(user: IUser, isActive: boolean): void {
    const userCell: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.UserCell, user.login).node;

    if (isActive) {
      userCell.classList.add('active');
    } else {
      userCell.classList.add('inactive');
    }

    userCell.addEventListener(EventNames.click, (): void => {
      const selectUserEvent: CustomEvent = new CustomEvent(EventNames.selectUser, { detail: user });
      globalThis.dispatchEvent(selectUserEvent);
    });

    this.node.append(userCell);
  }

  public updateUserList(): void {
    while (this.node.firstChild) {
      this.node.firstChild.remove();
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
