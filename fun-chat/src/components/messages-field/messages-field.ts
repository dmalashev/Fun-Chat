import './messages-field.css';
import { App } from '../../app/app';
import { EventNames, HTMLTags } from '../../types/enums';
import { IMessage } from '../../types/interfaces';
import { ElementCreator } from '../../utils/element-creator';
import { getFormattedTime } from '../../utils/get-formatted-time';

enum CssClasses {
  MessagesField = 'messages-field',
  MessageContainer = 'message-container',
  MessageHeader = 'message-header',
  MessageTime = 'message-time',
  MessageFooter = 'message-footer',
}

export class MessagesField extends ElementCreator {
  private app: App;

  constructor(app: App) {
    super(HTMLTags.div, CssClasses.MessagesField, 'The Field for messages');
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
    const messageContainer: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.MessageContainer, message.text)
      .node;

    const messageHeader: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.MessageHeader).node;

    const senderName: HTMLElement = new ElementCreator(HTMLTags.b, undefined, message.from).node;

    if (message.from === this.app.userParameters.login) {
      senderName.append(' (Me)');
      messageContainer.classList.add('me');
    }

    const messageTime: HTMLElement = new ElementCreator(
      HTMLTags.span,
      CssClasses.MessageTime,
      ` at ${getFormattedTime(message.datetime)}`,
    ).node;

    messageHeader.append(senderName, messageTime);
    messageContainer.prepend(messageHeader);

    const messageFooter: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.MessageFooter).node;

    if (message.status.isDelivered) {
      messageFooter.textContent = 'delivered';
    } else if (message.status.isReaded) {
      messageFooter.textContent = 'read';
    } else {
      messageFooter.textContent = 'not delivered';
    }

    if (message.status.isEdited) {
      messageFooter.append(', edited');
    }

    messageContainer.append(messageFooter);

    this.node.append(messageContainer);
    messageContainer.scrollIntoView(false);
  }
}
