import { HTMLTags } from '../../types/enums';
import { ElementCreator } from '../../utils/element-creator';

export class MessagesField extends ElementCreator {
  constructor() {
    super(HTMLTags.div, undefined, 'The Field for messages');
  }
}
