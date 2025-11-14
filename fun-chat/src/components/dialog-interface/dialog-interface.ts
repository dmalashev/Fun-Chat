import './dialog-interface.css';
import { Socket } from '../../api/socket';
import { EventNames, HTMLTags } from '../../types/enums';
import { IUser } from '../../types/interfaces';
import { ElementCreator } from '../../utils/element-creator';

enum CssClasses {
  DialogInterface = 'dialog-interface',
  SendForm = 'send-form',
  TextField = 'text-field',
}

export class DialogInterface extends ElementCreator {
  private socket: Socket;
  private selectedUser: IUser | undefined;

  constructor(socket: Socket) {
    super(HTMLTags.div, CssClasses.DialogInterface);
    this.socket = socket;

    this.addSendForm();
  }

  private addTextField(): HTMLElement {
    const textField: HTMLElement = new ElementCreator(HTMLTags.input, CssClasses.TextField, undefined, {
      type: 'text',
      placeholder: 'Type a message',
      disabled: '',
    }).node;
    return textField;
  }

  private addSendButton(): HTMLElement {
    const sendButton: HTMLElement = new ElementCreator(HTMLTags.button, undefined, 'Send', {
      type: 'submit',
      autofocus: '',
      disabled: '',
    }).node;

    sendButton.addEventListener(EventNames.click, (): void => {
      const readEvent: Event = new Event(EventNames.readMessages);
      globalThis.dispatchEvent(readEvent);
    });

    return sendButton;
  }

  private addSendForm(): void {
    const form: HTMLElement = new ElementCreator(HTMLTags.form, CssClasses.SendForm, undefined).node;
    const textField: HTMLElement = this.addTextField();
    const sendButton: HTMLElement = this.addSendButton();

    form.append(textField, sendButton);

    this.node.append(form);

    form.addEventListener(EventNames.submit, (event: SubmitEvent): void => {
      event.preventDefault();

      if (textField instanceof HTMLInputElement && this.selectedUser) {
        this.socket.sendMessage(this.selectedUser.login, textField.value.trim());
        textField.value = '';
      }
    });

    form.addEventListener(EventNames.input, (): void => {
      if (textField instanceof HTMLInputElement && sendButton instanceof HTMLButtonElement) {
        sendButton.disabled = textField.value.trim() === '' ? true : false;
      }
    });

    globalThis.addEventListener(EventNames.selectUser, (event: Event): void => {
      if (event instanceof CustomEvent && event.detail) {
        this.selectedUser = event.detail;
      }

      if (textField instanceof HTMLInputElement) {
        textField.disabled = false;
      }
    });

    globalThis.addEventListener(EventNames.changeUserParameters, (): void => {
      if (textField instanceof HTMLInputElement) {
        textField.disabled = true;
        textField.value = '';
      }
    });
  }
}
