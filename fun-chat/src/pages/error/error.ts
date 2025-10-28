import './error.css';
import { ElementCreator } from '../../utils/element-creator';
import { HTMLTags } from '../../types/enums';

enum CssClasses {
  ErrorPageWrapper = 'error-page-wrapper',
}

export class ErrorPage extends ElementCreator {
  constructor() {
    super(
      HTMLTags.div,
      CssClasses.ErrorPageWrapper,
      'Something went wrong. Make sure that the url is correct. It supports only #login and #chat hashes.',
    );
  }
}
