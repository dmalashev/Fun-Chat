import './chat.css';
import { ElementCreator } from '../../utils/element-creator';
import { Header } from '../../components/header/header';
import { Main } from '../../components/main/main';
import { Footer } from '../../components/footer/footer';
import { HTMLTags } from '../../types/enums';

enum CssClasses {
  PageContainer = 'page-container',
  ChatPageWrapper = 'chat-page-wrapper',
}

export class ChatPage extends ElementCreator {
  private header: Header;
  private main: Main;
  private footer: Footer;

  constructor() {
    super(HTMLTags.div, CssClasses.ChatPageWrapper);
    this.header = new Header();
    this.main = new Main();
    this.footer = new Footer();

    this.node.append(this.header.node, this.main.node, this.footer.node);
  }
}
