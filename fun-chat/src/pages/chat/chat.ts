import './chat.css';
import { ElementCreator } from '../../utils/element-creator';
import { Header } from '../../components/header/header';
import { Main } from '../../components/main/main';
import { Footer } from '../../components/footer/footer';
import { HTMLTags } from '../../types/enums';
import { App } from '../../app/app';
import { Socket } from '../../api/socket';

enum CssClasses {
  ChatPageWrapper = 'chat-page-wrapper',
}

export class ChatPage extends ElementCreator {
  private header: Header;
  private main: Main;
  private footer: Footer;

  constructor(app: App, socket: Socket) {
    super(HTMLTags.div, CssClasses.ChatPageWrapper);
    this.header = new Header(app, socket);
    this.main = new Main(app, socket);
    this.footer = new Footer();

    this.node.append(this.header.node, this.main.node, this.footer.node);
  }
}
