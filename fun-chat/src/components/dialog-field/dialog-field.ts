import './dialog-field.css';
import { EventNames, HTMLTags } from '../../types/enums';
import { ElementCreator } from '../../utils/element-creator';
import { App } from '../../app/app';
import { UserName } from '../user-name/user-name';
import { Socket } from '../../api/socket';
import { MessagesField } from '../messages-field/messages-field';
import { DialogInterface } from '../dialog-interface/dialog-interface';

enum CssClasses {
  DialogField = 'dialog-field',
}

export class DialogField extends ElementCreator {
  private socket: Socket;
  private userName: UserName;
  private messageField: MessagesField;
  private dialogInterface: DialogInterface;

  constructor(app: App, socket: Socket) {
    super(HTMLTags.div, CssClasses.DialogField);
    this.socket = socket;
    this.userName = new UserName(app, socket);
    this.messageField = new MessagesField(app, socket);
    this.dialogInterface = new DialogInterface(app, socket);

    this.node.append(this.userName.node);
    this.node.append(this.messageField.node);
    this.node.append(this.dialogInterface.node);

    globalThis.addEventListener(EventNames.readMessages, (): void => {
      this.messageField.removeDividingLine();
      this.socket.changeReadStatus();
    });
  }
}
