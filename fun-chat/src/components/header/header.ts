import './header.css';
import { ElementCreator } from '../../utils/element-creator';
import { EventNames, HTMLTags } from '../../types/enums';
import { App } from '../../app/app';
import { Socket } from '../../api/socket';

enum CssClasses {
  Header = 'header',
  Logo = 'logo',
  UserName = 'header-user-name',
  LogOutButton = 'logout-button',
}

export class Header extends ElementCreator {
  private app: App;
  private socket: Socket;

  constructor(app: App, socket: Socket) {
    super(HTMLTags.header, CssClasses.Header);
    this.app = app;
    this.socket = socket;

    this.addLogo();
    const userName: HTMLElement = this.addUserName(this.app.userParameters.login);
    this.addLogOutButton();

    globalThis.addEventListener(EventNames.changeUserParameters, (): void => {
      userName.textContent = `Logged in: ${this.app.userParameters.login}`;
    });
  }

  private addLogo(): void {
    const logo: HTMLElement = new ElementCreator(HTMLTags.h1, CssClasses.Logo, 'Fun Chat').node;
    this.node.append(logo);
  }

  private addUserName(login: string): HTMLElement {
    const userName: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.UserName, `Logged in: ${login}`).node;
    this.node.append(userName);
    return userName;
  }

  private addLogOutButton(): void {
    const logOutButton: HTMLElement = new ElementCreator(HTMLTags.button, CssClasses.LogOutButton, 'Log Out').node;

    logOutButton.addEventListener(EventNames.click, () => {
      this.socket.logout();
    });

    this.node.append(logOutButton);
  }
}
