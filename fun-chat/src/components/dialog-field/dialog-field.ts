import './dialog-field.css';
import { HTMLTags } from '../../types/enums';
import { ElementCreator } from '../../utils/element-creator';

enum CssClasses {
  DialogField = 'dialog-field',
}

export class DialogField extends ElementCreator {
  constructor() {
    super(HTMLTags.div, CssClasses.DialogField);

    this.addUserName();
    this.addMessagesField();
    this.addInterface();
  }

  private addUserName(): void {
    const userName: HTMLElement = new ElementCreator(HTMLTags.div, undefined, 'User Name').node;
    this.node.append(userName);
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
