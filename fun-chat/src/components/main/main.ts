import './main.css';
import { ElementCreator } from '../../utils/element-creator';
import { EventNames, HTMLTags } from '../../types/enums';
import { Socket } from '../../api/socket';
import { App } from '../../app/app';
import { UserList } from '../user-list/user-list';

enum CssClasses {
  Main = 'main',
  UserCell = 'user-cell',
}

export class Main extends ElementCreator {
  private app: App;
  private socket: Socket;
  private userList: UserList;

  constructor(app: App, socket: Socket) {
    super(HTMLTags.main, CssClasses.Main);
    this.app = app;
    this.socket = socket;

    this.userList = new UserList(app);
    this.node.append(this.userList.node);

    globalThis.addEventListener(EventNames.changeUserParameters, (): void => {
      if (this.app.userParameters.isLogined) {
        this.socket.getAuthenticatedUsers();
        this.socket.getUnauthorizedUsers();
      }
    });

    globalThis.addEventListener(EventNames.updateActiveUsers, (): void => {
      this.userList.updateUserList();
    });

    globalThis.addEventListener(EventNames.updateInactiveUsers, (): void => {
      this.userList.updateUserList();
    });
  }
}
