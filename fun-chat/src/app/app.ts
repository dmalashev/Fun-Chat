import { Router } from './components/router/router';

export class App {
  private router: Router;

  constructor() {
    this.router = new Router(document.body);
  }

  public start(): void {
    this.router.redirect('login');
  }
}
