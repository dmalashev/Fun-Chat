import './dialog-field.css';
import { HTMLTags } from '../../types/enums';
import { ElementCreator } from '../../utils/element-creator';
import { App } from '../../app/app';
import { UserName } from '../user-name/user-name';

enum CssClasses {
  DialogField = 'dialog-field',
}

export class DialogField extends ElementCreator {
  private userName: UserName;

  constructor(app: App) {
    super(HTMLTags.div, CssClasses.DialogField);
    this.userName = new UserName(app);

    this.node.append(this.userName.node);
    this.addMessagesField();
    this.addInterface();
  }

  private addMessagesField(): void {
    const messagesField: HTMLElement = new ElementCreator(HTMLTags.div, undefined, 'The Field for messages').node;
    this.node.append(messagesField);
  }

  private addInterface(): void {
    const interfaceContainer: HTMLElement = new ElementCreator(HTMLTags.div, undefined, 'Interface').node;
    this.node.append(interfaceContainer);
  }
}
