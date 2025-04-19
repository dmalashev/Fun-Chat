import './login.css';
import { ElementCreator } from '../../utils/element-creator';
import { HTMLTags } from '../../enums';

enum CssClasses {
  PageContainer = 'page-container',
}

export class LoginPage extends ElementCreator {
  constructor() {
    super(HTMLTags.div, CssClasses.PageContainer);

    this.node.textContent = 'HERE WILL BE THE FORM';
  }
}
