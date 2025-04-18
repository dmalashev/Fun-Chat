import { ElementCreator } from './utils/element-creator';
import { Header } from './components/header/header';
import { Main } from './components/main/main';
import { HTMLTags } from './enums';

enum CssClasses {
  AppWrapper = 'app-wrapper',
}

export class App {
  private appWrapper: HTMLElement;
  private header: Header;
  private main: Main;

  constructor() {
    this.header = new Header();
    this.main = new Main();
    this.appWrapper = new ElementCreator(HTMLTags.div, CssClasses.AppWrapper).node;

    this.appWrapper.append(this.header.node, this.main.node);
  }

  public start(): void {
    document.body.append(this.appWrapper);
  }
}
