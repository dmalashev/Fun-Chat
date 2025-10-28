import './main.css';
import { ElementCreator } from '../../utils/element-creator';
import { HTMLTags } from '../../types/enums';

enum CssClasses {
  Main = 'main',
}

export class Main extends ElementCreator {
  constructor() {
    super(HTMLTags.main, CssClasses.Main, 'Sorry, there is no chat here :(');
  }
}
