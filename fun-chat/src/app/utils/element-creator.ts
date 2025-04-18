import { HTMLTags } from '../enums';

export class ElementCreator {
  public node: HTMLElement;

  constructor(tag: HTMLTags, className: string, text?: string) {
    this.node = document.createElement(tag);

    this.node.classList.add(className);

    if (text) {
      this.node.textContent = text;
    }
  }
}
