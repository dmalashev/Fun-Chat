import './header.css';
import { ElementCreator } from '../../utils/element-creator';
import { EventNames, HTMLTags } from '../../types/enums';
import { App } from '../../app/app';

enum CssClasses {
  Header = 'header',
  Logo = 'logo',
  UserName = 'user-name',
}

export class Header extends ElementCreator {
  private app: App;

  constructor(app: App) {
    super(HTMLTags.header, CssClasses.Header);
    this.app = app;

    this.addLogo();
    this.addUserName(this.app.userParameters.login);

    globalThis.addEventListener(EventNames.changeUserParameters, (): void => {
      this.addUserName(this.app.userParameters.login);
    });
  }

  private addLogo(): void {
    const logo: HTMLElement = new ElementCreator(HTMLTags.h1, CssClasses.Logo, 'Fun Chat').node;
    this.node.append(logo);
  }

  private addUserName(login: string): void {
    const userName: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.UserName, `Logged in: ${login}`).node;
    this.node.append(userName);
  }
}
