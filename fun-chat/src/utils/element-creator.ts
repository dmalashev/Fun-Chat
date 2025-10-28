import { HTMLTags } from '../types/enums';

export class ElementCreator {
  public node: HTMLElement;

  constructor(tag: HTMLTags, className?: string, text?: string, additionalAttributes?: { [key: string]: string }) {
    this.node = document.createElement(tag);

    if (className) {
      this.node.classList.add(className);
    }

    if (text) {
      this.node.textContent = text;
    }

    if (additionalAttributes) {
      for (const key of Object.keys(additionalAttributes)) {
        this.node.setAttribute(key, additionalAttributes[key]);
      }
    }
  }
}
