import './login.css';
import { ElementCreator } from '../../utils/element-creator';
import { HTMLTags } from '../../enums';

enum CssClasses {
  PageContainer = 'page-container',
  ContentWrapper = 'content-wrapper',
  Input = 'input',
  Label = 'label',
  Button = 'button',
  FormField = 'form-field',
}

export class LoginPage extends ElementCreator {
  constructor() {
    super(HTMLTags.div, CssClasses.PageContainer);

    this.addContent();
  }

  private addLoginInput(): HTMLElement {
    const input: HTMLElement = new ElementCreator(HTMLTags.input, CssClasses.Input, undefined, { type: 'text' }).node;

    const label: HTMLElement = new ElementCreator(HTMLTags.label, CssClasses.Label, 'name').node;
    label.append(input);

    return label;
  }

  private addPasswordInput(): HTMLElement {
    const input: HTMLElement = new ElementCreator(HTMLTags.input, CssClasses.Input, undefined, { type: 'password' })
      .node;

    const label: HTMLElement = new ElementCreator(HTMLTags.label, CssClasses.Label, 'password').node;
    label.append(input);

    return label;
  }

  private addLoginButton(): HTMLElement {
    return new ElementCreator(HTMLTags.button, CssClasses.Button, 'LogIn', { type: 'submit', autofocus: '' }).node;
  }

  private addAboutButton(): HTMLElement {
    return new ElementCreator(HTMLTags.button, CssClasses.Button, 'About app').node;
  }

  private addFormField(): HTMLElement {
    const field: HTMLElement = new ElementCreator(HTMLTags.fieldset, CssClasses.FormField).node;
    const legend: HTMLElement = new ElementCreator(HTMLTags.legend, undefined, 'Authentication').node;

    field.append(legend, this.addLoginInput(), this.addPasswordInput(), this.addLoginButton());

    return field;
  }

  private addForm(): HTMLElement {
    const form: HTMLElement = new ElementCreator(HTMLTags.form).node;

    form.append(this.addFormField());

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      console.log('submit');
    });

    return form;
  }

  private addContent(): void {
    const contentWrapper: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.ContentWrapper).node;

    contentWrapper.append(this.addForm(), this.addAboutButton());
    this.node.append(contentWrapper);
  }
}
