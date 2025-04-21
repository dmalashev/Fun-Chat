import './about.css';
import { ElementCreator } from '../../utils/element-creator';
import { EventNames, HTMLTags } from '../../enums';
import { Router } from '../../components/router/router';

enum CssClasses {
  PageContainer = 'page-container',
}

export class AboutPage extends ElementCreator {
  constructor(router: Router) {
    super(
      HTMLTags.div,
      CssClasses.PageContainer,
      "This application wasn't done by Dmitrii Malashev. You can authenticate and realize that the chat is not implemented. But you can authenticate...",
    );

    const backButton: HTMLElement = new ElementCreator(HTMLTags.button, undefined, 'BACK').node;
    backButton.addEventListener(EventNames.click, (): void => {
      router.redirect('');
    });

    this.node.append(backButton);
  }
}
