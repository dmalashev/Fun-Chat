import { ElementCreator } from './utils/element-creator';
import { Header } from './components/header/header';
import { HTMLTags } from './enums';

enum CssClasses {
  AppWrapper = 'app-wrapper',
}

export class App {
  private appWrapper: HTMLElement;
  private header: Header;

  constructor() {
    this.header = new Header();
    this.appWrapper = new ElementCreator(HTMLTags.div, CssClasses.AppWrapper).node;

    this.appWrapper.append(this.header.node);
  }

  public start(): void {
    document.body.append(this.appWrapper);
  }
}
