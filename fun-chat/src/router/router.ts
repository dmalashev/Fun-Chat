import { IPage } from '../types/interfaces';
import { PageRoutes } from '../types/enums';

export class Router {
  private pages: IPage[];
  private pageContainer: HTMLElement;

  constructor(pageContainer: HTMLElement, pagesArray: IPage[] = []) {
    this.pages = pagesArray;
    this.pageContainer = pageContainer;
  }

  public setPages(pages: IPage[]): void {
    this.pages = pages;
  }

  public redirect(route: string): void {
    while (this.pageContainer.firstChild) {
      this.pageContainer.firstChild.remove();
    }

    const page: IPage | undefined =
      this.pages.find((page: IPage): boolean => page.route === route) ??
      this.pages.find((page: IPage): boolean => page.route === PageRoutes.Error);

    if (page) {
      this.pageContainer.append(page.node);
      globalThis.location.hash = route;
    }
  }
}
