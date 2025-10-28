import './message-modal.css';
import { ElementCreator } from '../../utils/element-creator';
import { HTMLTags, EventNames } from '../../types/enums';

enum CssClasses {
  ModalWrapper = 'modal-wrapper',
  Modal = 'modal',
  Button = 'button',
}

export class MessageModal extends ElementCreator {
  private modal: HTMLElement;
  private okButton: HTMLElement;

  constructor() {
    super(HTMLTags.div, CssClasses.ModalWrapper);

    this.modal = new ElementCreator(HTMLTags.div, CssClasses.Modal, 'Connecting to the server...').node;
    this.okButton = new ElementCreator(HTMLTags.button, CssClasses.Button, 'OK').node;

    this.okButton.addEventListener(EventNames.click, (): void => {
      this.removeModalFromPage();
    });

    this.node.append(this.modal);
  }

  public addLoadingModalToPage(): void {
    this.modal.textContent = 'Connecting to the server...';
    document.body.append(this.node);
  }

  public addErrorModalToPage(message: string): void {
    this.modal.textContent = message;
    this.modal.append(this.okButton);
    document.body.append(this.node);
  }

  public removeModalFromPage(): void {
    for (const node of document.body.children) {
      if (node.classList.contains(CssClasses.ModalWrapper)) {
        node.remove();
      }
    }

    for (const node of this.modal.children) {
      if (node.classList.contains(CssClasses.Button)) {
        node.remove();
      }
    }
  }
}
