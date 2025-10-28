import './about.css';
import { ElementCreator } from '../../utils/element-creator';
import { EventNames, HTMLTags } from '../../types/enums';
import { Router } from '../../router/router';

enum CssClasses {
  AboutPageWrapper = 'about-page-wrapper',
}

export class AboutPage extends ElementCreator {
  constructor(router: Router) {
    super(
      HTMLTags.div,
      CssClasses.AboutPageWrapper,
      "This application wasn't done by Dmitrii Malashev. You can authenticate and realize that the chat is not implemented. But you can authenticate...",
    );

    const backButton: HTMLElement = new ElementCreator(HTMLTags.button, undefined, 'BACK').node;
    backButton.addEventListener(EventNames.click, (): void => {
      router.redirect('');
    });

    this.node.append(backButton);
  }
}
