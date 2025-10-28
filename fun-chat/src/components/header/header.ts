import './header.css';
import { ElementCreator } from '../../utils/element-creator';
import { HTMLTags } from '../../types/enums';

enum CssClasses {
  Header = 'header',
  Logo = 'logo',
}

export class Header extends ElementCreator {
  constructor() {
    super(HTMLTags.header, CssClasses.Header);

    this.addLogo();
  }

  private addLogo(): void {
    const logo: HTMLElement = new ElementCreator(HTMLTags.h1, CssClasses.Logo, 'Fun Chat').node;
    this.node.append(logo);
  }
}
