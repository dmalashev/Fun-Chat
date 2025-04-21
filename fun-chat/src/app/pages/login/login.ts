import './login.css';
import { ElementCreator } from '../../utils/element-creator';
import { HTMLTags, EventNames } from '../../enums';

enum CssClasses {
  PageContainer = 'page-container',
  ContentWrapper = 'content-wrapper',
  Input = 'input',
  Label = 'label',
  ErrorLabel = 'error-label',
  Button = 'button',
  FormField = 'form-field',
}

export class LoginPage extends ElementCreator {
  constructor() {
    super(HTMLTags.div, CssClasses.PageContainer);

    this.addContent();
  }

  private addLoginInput(): HTMLElement {
    const label: HTMLElement = new ElementCreator(HTMLTags.label, CssClasses.Label, 'name').node;
    const input: HTMLElement = new ElementCreator(HTMLTags.input, CssClasses.Input, undefined, { type: 'text' }).node;
    const errorLabel: HTMLElement = new ElementCreator(HTMLTags.label, CssClasses.ErrorLabel).node;

    if (input instanceof HTMLInputElement) {
      input.addEventListener(EventNames.input, (): void => {
        if (input.value.length < 5) {
          errorLabel.textContent = 'The length of the name must be minimum 5 symbols';
        } else if (input.value.length > 15) {
          errorLabel.textContent = 'The length of the name must be maximum 15 symbols';
        } else {
          errorLabel.textContent = '';
        }
      });
    }

    label.append(input, errorLabel);

    return label;
  }

  private addPasswordInput(): HTMLElement {
    const label: HTMLElement = new ElementCreator(HTMLTags.label, CssClasses.Label, 'password').node;
    const input: HTMLElement = new ElementCreator(HTMLTags.input, CssClasses.Input, undefined, { type: 'password' })
      .node;
    const errorLabel: HTMLElement = new ElementCreator(HTMLTags.label, CssClasses.ErrorLabel).node;

    if (input instanceof HTMLInputElement) {
      input.addEventListener(EventNames.input, (): void => {
        if (input.value.length < 5) {
          errorLabel.textContent = 'The length of the password must be minimum 5 symbols';
        } else if (input.value === input.value.toUpperCase() || input.value === input.value.toLowerCase()) {
          errorLabel.textContent = 'The password must contain both upper and lower case symbols';
        } else {
          errorLabel.textContent = '';
        }
      });
    }

    label.append(input, errorLabel);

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
