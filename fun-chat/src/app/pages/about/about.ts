import './about.css';
import { ElementCreator } from '../../utils/element-creator';
import { HTMLTags } from '../../enums';

enum CssClasses {
  PageContainer = 'page-container',
}

export class AboutPage extends ElementCreator {
  constructor() {
    super(
      HTMLTags.div,
      CssClasses.PageContainer,
      "This application wasn't done by Dmitrii Malashev. You can authenticate and realize that the chat is not implemented. But you can authenticate...",
    );
  }
}
