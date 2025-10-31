import './messages-field.css';
import { App } from '../../app/app';
import { EventNames, HTMLTags } from '../../types/enums';
import { IMessage } from '../../types/interfaces';
import { ElementCreator } from '../../utils/element-creator';

enum CssClasses {
  messagesField = 'messages-field',
}

export class MessagesField extends ElementCreator {
  private app: App;

  constructor(app: App) {
    super(HTMLTags.div, CssClasses.messagesField, 'The Field for messages');
    this.app = app;

    globalThis.addEventListener(EventNames.receiveMessage, (): void => {
      const lastMessage: IMessage | undefined = this.app.messages.at(-1);
      if (lastMessage) {
        this.addMessage(lastMessage);
      }
    });

    globalThis.addEventListener(EventNames.receiveMessageHistory, (): void => {
      while (this.node.firstChild) {
        this.node.firstChild.remove();
      }

      for (const message of this.app.messages) {
        this.addMessage(message);
      }
    });
  }

  private addMessage(message: IMessage): void {
    const messageBox: HTMLElement = new ElementCreator(HTMLTags.div, undefined, message.text).node;
    this.node.append(messageBox);
  }
}
