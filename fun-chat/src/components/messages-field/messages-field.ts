import './messages-field.css';
import { App } from '../../app/app';
import { EventNames, HTMLTags } from '../../types/enums';
import { IMessage } from '../../types/interfaces';
import { ElementCreator } from '../../utils/element-creator';
import { Message } from '../message/message';
import { Socket } from '../../api/socket';

enum CssClasses {
  MessagesField = 'messages-field',
  HintMessage = 'hint-message',
  MessageContainer = 'message-container',
  MessageHeader = 'message-header',
  MessageTime = 'message-time',
  MessageFooter = 'message-footer',
  DividingLine = 'dividing-line',
}

export class MessagesField extends ElementCreator {
  private app: App;
  private socket: Socket;
  private hintMessage: HTMLElement;
  private messagesArray: Message[];
  private areMessagesDivided: boolean;
  private areNoMessages: boolean;
  private dividingLine: ElementCreator;
  private isUserScroll: boolean;

  constructor(app: App, socket: Socket) {
    super(HTMLTags.div, CssClasses.MessagesField);
    this.app = app;
    this.socket = socket;
    this.hintMessage = new ElementCreator(HTMLTags.div, CssClasses.HintMessage).node;
    this.messagesArray = [];
    this.areMessagesDivided = false;
    this.areNoMessages = true;
    this.dividingLine = new ElementCreator(HTMLTags.hr, CssClasses.DividingLine, 'new messages');
    this.isUserScroll = true;

    globalThis.addEventListener(EventNames.receiveMessage, (): void => {
      const lastMessage: IMessage | undefined = this.app.messages.at(-1);
      if (lastMessage) {
        if (this.areNoMessages) {
          this.hintMessage.remove();
          this.areNoMessages = false;
        }

        this.addMessage(lastMessage);
      }
    });

    globalThis.addEventListener(EventNames.receiveMessageHistory, (): void => {
      this.areMessagesDivided = false;
      this.areNoMessages = false;

      while (this.node.firstChild) {
        this.node.firstChild.remove();
      }

      for (const message of this.app.messages) {
        if (!message.status.isReaded && !this.areMessagesDivided) {
          this.node.append(this.dividingLine.node);
        }

        this.addMessage(message);
      }

      if (this.app.messages.length === 0) {
        this.hintMessage.textContent = 'There are no messages yet. Send the first one to start the dialog';
        this.node.append(this.hintMessage);
        this.areNoMessages = true;
      }
    });

    globalThis.addEventListener(EventNames.updateMessageDeliveryStatus, (event: Event): void => {
      if (event instanceof CustomEvent && event.detail) {
        const message: Message | undefined = this.messagesArray.find(
          (messageObject: Message): boolean => messageObject.id === event.detail.id,
        );

        if (message) {
          message.changeDeliveryStatus(event.detail.isDelivered);
        }
      }
    });

    globalThis.addEventListener(EventNames.updateMessageReadStatus, (event: Event): void => {
      if (event instanceof CustomEvent && event.detail) {
        const message: Message | undefined = this.messagesArray.find(
          (messageObject: Message): boolean => messageObject.id === event.detail.id,
        );

        if (message) {
          message.changeReadStatus(event.detail.isReaded);
        }
      }
    });

    globalThis.addEventListener(EventNames.updateMessageEditStatus, (event: Event): void => {
      if (event instanceof CustomEvent && event.detail) {
        const message: Message | undefined = this.messagesArray.find(
          (messageObject: Message): boolean => messageObject.id === event.detail.id,
        );

        if (message) {
          message.changeEditedMessage(event.detail.isEdited, event.detail.text);
        }
      }
    });

    globalThis.addEventListener(EventNames.changeUserParameters, (): void => {
      while (this.node.firstChild) {
        this.node.firstChild.remove();
      }

      this.hintMessage.textContent = 'Select a user to start chatting';
      this.node.append(this.hintMessage);
    });

    globalThis.addEventListener(EventNames.deleteMessage, (event: Event): void => {
      if (event instanceof CustomEvent && event.detail) {
        const message: Message | undefined = this.messagesArray.find(
          (message: Message): boolean => message.id === event.detail.id,
        );

        if (message) {
          message.node.remove();
          this.messagesArray = this.messagesArray.filter((message: Message): boolean => message.id !== event.detail.id);
        }
      }
    });

    this.node.addEventListener(EventNames.scroll, (): void => {
      if (this.isUserScroll) {
        const readEvent: Event = new Event(EventNames.readMessages);
        globalThis.dispatchEvent(readEvent);
      } else {
        this.isUserScroll = true;
      }
    });

    this.node.addEventListener(EventNames.click, (): void => {
      const readEvent: Event = new Event(EventNames.readMessages);
      globalThis.dispatchEvent(readEvent);
    });
  }

  private addMessage(message: IMessage): void {
    const messageObject: Message = new Message(message, this.app, this.socket);
    this.node.append(messageObject.node);

    if (message.status.isReaded || !this.areMessagesDivided) {
      this.isUserScroll = false;
      messageObject.node.scrollIntoView(false);

      if (!message.status.isReaded) {
        this.areMessagesDivided = true;
      }
    }

    this.messagesArray.push(messageObject);
  }

  public removeDividingLine(): void {
    this.dividingLine.node.remove();
    this.areMessagesDivided = false;
  }
}
