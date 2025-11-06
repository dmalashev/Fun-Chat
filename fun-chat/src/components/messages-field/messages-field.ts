import './messages-field.css';
import { App } from '../../app/app';
import { EventNames, HTMLTags } from '../../types/enums';
import { IMessage } from '../../types/interfaces';
import { ElementCreator } from '../../utils/element-creator';
import { Message } from '../message/message';

enum CssClasses {
  MessagesField = 'messages-field',
  MessageContainer = 'message-container',
  MessageHeader = 'message-header',
  MessageTime = 'message-time',
  MessageFooter = 'message-footer',
}

export class MessagesField extends ElementCreator {
  private app: App;
  private messagesArray: Message[];

  constructor(app: App) {
    super(HTMLTags.div, CssClasses.MessagesField, 'The Field for messages');
    this.app = app;
    this.messagesArray = [];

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

    // globalThis.addEventListener(EventNames.updateMessageDeliveryStatus, (event: Event): void => {
    //   if (event instanceof CustomEvent && event.detail) {
    //     const message: { id: string; element: HTMLElement } | undefined = this.messagesArray.find(
    //       (messageObject: { id: string; element: HTMLElement }): boolean => messageObject.id === event.detail,
    //     );

    //     if (message) {
    //       message.element.f
    //     }

    //     if (message.status.isDelivered) {
    //       messageFooter.textContent = 'delivered';
    //     } else if (message.status.isReaded) {
    //       messageFooter.textContent = 'read';
    //     } else {
    //       messageFooter.textContent = 'not delivered';
    //     }
    //   }
    // });
  }

  private addMessage(message: IMessage): void {
    const messageObject: Message = new Message(message, this.app);
    this.node.append(messageObject.node);
    messageObject.node.scrollIntoView(false);
    this.messagesArray.push(messageObject);
  }
}
