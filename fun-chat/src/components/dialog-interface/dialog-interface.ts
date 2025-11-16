import './dialog-interface.css';
import { Socket } from '../../api/socket';
import { EventNames, HTMLTags } from '../../types/enums';
import { IUser } from '../../types/interfaces';
import { ElementCreator } from '../../utils/element-creator';
import { App } from '../../app/app';

enum CssClasses {
  DialogInterface = 'dialog-interface',
  SendForm = 'send-form',
  TextField = 'text-field',
  DiscardButton = 'discard-button',
}

export class DialogInterface extends ElementCreator {
  private app: App;
  private socket: Socket;
  private selectedUser: IUser | undefined;
  private isEditMode: boolean;

  constructor(app: App, socket: Socket) {
    super(HTMLTags.div, CssClasses.DialogInterface);
    this.app = app;
    this.socket = socket;
    this.isEditMode = false;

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
    let messageID: string;
    let messageText: string;

    form.append(textField, sendButton);

    this.node.append(form);

    const submitForm = (): void => {
      if (textField instanceof HTMLInputElement && textField.value !== '' && this.selectedUser) {
        if (this.isEditMode) {
          if (messageText !== textField.value.trim()) {
            this.socket.editMessage(messageID, textField.value.trim());
          }
          this.isEditMode = false;
          discardButton.remove();
        } else {
          this.socket.sendMessage(this.selectedUser.login, textField.value.trim());
        }

        textField.value = '';
        if (sendButton instanceof HTMLButtonElement) {
          sendButton.disabled = true;
        }
      }
    };

    form.addEventListener(EventNames.submit, (event: SubmitEvent): void => {
      event.preventDefault();
      submitForm();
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

    globalThis.addEventListener(EventNames.editMode, (event): void => {
      if (event instanceof CustomEvent && event.detail) {
        this.isEditMode = true;
        messageID = event.detail.id;
        messageText = event.detail.text;

        this.node.append(discardButton);

        if (textField instanceof HTMLInputElement && sendButton instanceof HTMLButtonElement) {
          textField.disabled = false;
          sendButton.disabled = false;
          textField.value = event.detail.text;
        }
      }
    });

    globalThis.addEventListener(EventNames.keypress, (event: KeyboardEvent): void => {
      if (event.key === 'Enter' && this.app.userParameters.isLogined) {
        submitForm();
      }
    });

    const discardButton: HTMLElement = new ElementCreator(HTMLTags.button, CssClasses.DiscardButton, 'discard changes')
      .node;

    discardButton.addEventListener(EventNames.click, (): void => {
      if (textField instanceof HTMLInputElement && sendButton instanceof HTMLButtonElement) {
        textField.value = '';
        textField.disabled = true;
        sendButton.disabled = true;
        this.isEditMode = false;
        discardButton.remove();
      }
    });
  }
}
