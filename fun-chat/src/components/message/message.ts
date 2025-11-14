import { App } from '../../app/app';
import { HTMLTags } from '../../types/enums';
import { IMessage } from '../../types/interfaces';
import { ElementCreator } from '../../utils/element-creator';
import { getFormattedTime } from '../../utils/get-formatted-time';

enum CssClasses {
  MessageContainer = 'message-container',
  MessageHeader = 'message-header',
  MessageTime = 'message-time',
  MessageFooter = 'message-footer',
}

export class Message extends ElementCreator {
  private app: App;
  private message: IMessage;
  public id: string;
  private footer: HTMLElement | undefined;

  constructor(message: IMessage, app: App) {
    super(HTMLTags.div, CssClasses.MessageContainer, message.text);
    this.app = app;
    this.message = message;
    this.id = message.id;
    if (this.app.userParameters.login === message.from) {
      this.footer = this.addFooter();
    }

    this.addHeader();
  }

  private addHeader(): void {
    const messageHeader: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.MessageHeader).node;

    const senderName: HTMLElement = new ElementCreator(HTMLTags.b, undefined, this.message.from).node;
    if (this.message.from === this.app.userParameters.login) {
      senderName.append(' (Me)');
      this.node.classList.add('me');
    }

    const messageTime: HTMLElement = new ElementCreator(
      HTMLTags.span,
      CssClasses.MessageTime,
      ` at ${getFormattedTime(this.message.datetime)}`,
    ).node;

    messageHeader.append(senderName, messageTime);
    this.node.prepend(messageHeader);
  }

  private addFooter(): HTMLElement {
    const messageFooter: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.MessageFooter).node;

    messageFooter.textContent = this.message.status.isDelivered ? 'delivered' : 'not delivered';

    if (this.message.status.isReaded) {
      messageFooter.textContent = 'read';
    }

    if (this.message.status.isEdited) {
      messageFooter.append(', edited');
    }

    this.node.append(messageFooter);
    return messageFooter;
  }

  private changeStatus(): void {
    if (this.footer) {
      this.footer.textContent = this.message.status.isDelivered ? 'delivered' : 'not delivered';

      if (this.message.status.isReaded) {
        this.footer.textContent = 'read';
      }
    }
  }

  public changeDeliveryStatus(deliveryStatus: boolean): void {
    this.message.status.isDelivered = deliveryStatus;
    this.changeStatus();
  }

  public changeReadStatus(readStatus: boolean): void {
    this.message.status.isReaded = readStatus;
    this.changeStatus();
  }
}
