import './user-list.css';
import { App } from '../../app/app';
import { EventNames, HTMLTags } from '../../types/enums';
import { IUser } from '../../types/interfaces';
import { ElementCreator } from '../../utils/element-creator';

enum CssClasses {
  UserListContainer = 'user-list-container',
  SearchInput = 'search-input',
  UserList = 'user-list',
  UserCell = 'user-cell',
}

export class UserList extends ElementCreator {
  private app: App;
  private userList: HTMLElement;
  private searchRequest: string;

  constructor(app: App) {
    super(HTMLTags.div, CssClasses.UserListContainer);
    this.app = app;
    this.addSearchInput();
    this.userList = new ElementCreator(HTMLTags.div, CssClasses.UserList).node;
    this.node.append(this.userList);

    this.searchRequest = '';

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

    this.userList.append(userCell);
  }

  public updateUserList(): void {
    while (this.userList.firstChild) {
      this.userList.firstChild.remove();
    }

    for (const user of this.app.activeUsers) {
      if (user.login === this.app.userParameters.login) {
        continue;
      }

      if (user.login.includes(this.searchRequest)) {
        this.addUserToList(user, true);
      }
    }

    for (const user of this.app.inactiveUsers) {
      if (user.login.includes(this.searchRequest)) {
        this.addUserToList(user, false);
      }
    }
  }

  private addSearchInput(): void {
    const searchInput: HTMLElement = new ElementCreator(HTMLTags.input, CssClasses.SearchInput, undefined, {
      type: 'text',
      placeholder: 'Search',
    }).node;

    searchInput.addEventListener(EventNames.input, (): void => {
      if (searchInput instanceof HTMLInputElement) {
        this.searchRequest = searchInput.value;
        this.updateUserList();
      }
    });

    this.node.prepend(searchInput);
  }
}
