import './footer.css';
import { ElementCreator } from '../../utils/element-creator';
import { HTMLTags } from '../../types/enums';
import gitHubLogo from '../../assets/images/github-logo.svg';
import rssLogo from '../../assets/images/rss-logo.svg';

enum CssClasses {
  Footer = 'footer',
  GithubLink = 'github-link',
  RSSLogo = 'rss-logo',
}

export class Footer extends ElementCreator {
  constructor() {
    super(HTMLTags.footer, CssClasses.Footer);

    this.addGitHubLink();
    this.addYear();
    this.addRSSLogo();
  }

  private addGitHubLink(): void {
    const link: HTMLElement = new ElementCreator(HTMLTags.a, CssClasses.GithubLink, 'dmalashev', {
      href: 'https://github.com/dmalashev',
      target: '_blank',
    }).node;

    const image: HTMLElement = new ElementCreator(HTMLTags.img, undefined, undefined, {
      src: gitHubLogo,
      alt: 'GitHub',
    }).node;

    link.prepend(image);
    this.node.append(link);
  }

  private addYear(): void {
    const year: HTMLElement = new ElementCreator(HTMLTags.div, undefined, '2025').node;

    this.node.append(year);
  }

  private addRSSLogo(): void {
    const logoContainer: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.RSSLogo, 'School').node;

    const image: HTMLElement = new ElementCreator(HTMLTags.img, undefined, undefined, {
      src: rssLogo,
      alt: 'RS',
      width: '50',
    }).node;

    logoContainer.prepend(image);
    this.node.append(logoContainer);
  }
}
