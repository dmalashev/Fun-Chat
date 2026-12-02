import './main.css';
import { ElementCreator } from '../../utils/element-creator';
import { EventNames, HTMLTags } from '../../types/enums';
import { Socket } from '../../api/socket';
import { App } from '../../app/app';
import { UserList } from '../user-list/user-list';
import { DialogField } from '../dialog-field/dialog-field';

enum CssClasses {
  Main = 'main',
  UserCell = 'user-cell',
}

export class Main extends ElementCreator {
  private app: App;
  private socket: Socket;
  private userList: UserList;
  private dialogField: DialogField;

  constructor(app: App, socket: Socket) {
    super(HTMLTags.main, CssClasses.Main);
    this.app = app;
    this.socket = socket;

    this.userList = new UserList(app);
    this.node.append(this.userList.node);

    this.dialogField = new DialogField(app, socket);
    this.node.append(this.dialogField.node);

    globalThis.addEventListener(EventNames.changeUserParameters, (): void => {
      if (this.app.userParameters.isLogined) {
        this.socket.getAuthenticatedUsers();
        this.socket.getUnauthorizedUsers();

        // if (this.dialogField) {
        //   this.dialogField.node.remove();
        // }

        // delete this.dialogField;
        // this.dialogField = new DialogField(app, socket);
        // this.node.append(this.dialogField.node);
      }
    });
  }
}
