import { pages } from './pages';
import { IPage } from '../../interfaces';

export class Router {
  private pages: IPage[];
  private pageContainer: HTMLElement;

  constructor(pageContainer: HTMLElement) {
    this.pages = pages;
    this.pageContainer = pageContainer;
  }

  public redirect(route: string): void {
    while (this.pageContainer.firstChild) {
      this.pageContainer.firstChild.remove();
    }

    const page: IPage | undefined =
      this.pages.find((page) => page.route === route) ?? this.pages.find((page) => page.route === 'error');

    if (page) {
      this.pageContainer.append(page.node);
      globalThis.location.hash = route;
    }
  }
}
