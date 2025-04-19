import { Router } from './components/router/router';
import { EventNames } from './enums';

export class App {
  private router: Router;

  constructor() {
    this.router = new Router(document.body);

    globalThis.addEventListener(EventNames.hashchange, () => {
      const route = globalThis.location.hash.replace('#', '');
      this.router.redirect(route);
    });
  }

  public start(): void {
    this.router.redirect('login');
  }
}
