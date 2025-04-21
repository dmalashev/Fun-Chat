import './loading-modal.css';
import { ElementCreator } from '../../utils/element-creator';
import { HTMLTags } from '../../enums';

enum CssClasses {
  ModalWrapper = 'modal-wrapper',
  Modal = 'modal',
}

export class LoadingModal extends ElementCreator {
  constructor() {
    super(HTMLTags.div, CssClasses.ModalWrapper);
    this.addModal();
  }

  private addModal(): void {
    const modal: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.Modal, 'Connecting to the server...').node;
    this.node.append(modal);
  }

  public addModalToPage(): void {
    document.body.append(this.node);
  }

  public removeModalFromPage(): void {
    for (const node of document.body.children) {
      if (node.classList.contains(CssClasses.ModalWrapper)) {
        node.remove();
      }
    }
  }
}
