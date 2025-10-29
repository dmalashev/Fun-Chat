import './login.css';
import { ElementCreator } from '../../utils/element-creator';
import { HTMLTags, EventNames, RequestTypes, Attributes, PageRoutes } from '../../types/enums';
import { Socket } from '../../api/socket';
import { IUserAuthenticationObject } from '../../types/interfaces';
import { Router } from '../../router/router';
import { App } from '../../app/app';

enum CssClasses {
  // PageContainer = 'page-container',
  LoginPageWrapper = 'login-page-wrapper',
  Input = 'input',
  Label = 'label',
  ErrorLabel = 'error-label',
  Button = 'button',
  FormField = 'form-field',
}

export class LoginPage extends ElementCreator {
  private app: App;
  private socket: Socket;
  private router: Router;

  constructor(app: App, socket: Socket, router: Router) {
    super(HTMLTags.div, CssClasses.LoginPageWrapper);
    this.app = app;
    this.socket = socket;
    this.router = router;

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
          input.removeAttribute(Attributes.Valid);
        } else if (input.value.length > 15) {
          errorLabel.textContent = 'The length of the name must be maximum 15 symbols';
          input.removeAttribute(Attributes.Valid);
        } else {
          errorLabel.textContent = '';
          input.setAttribute(Attributes.Valid, '');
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
          input.removeAttribute(Attributes.Valid);
        } else if (input.value === input.value.toUpperCase() || input.value === input.value.toLowerCase()) {
          errorLabel.textContent = 'The password must contain both upper and lower case symbols';
          input.removeAttribute(Attributes.Valid);
        } else {
          errorLabel.textContent = '';
          input.setAttribute(Attributes.Valid, '');
        }
      });
    }

    label.append(input, errorLabel);

    return label;
  }

  private addLoginButton(): HTMLElement {
    return new ElementCreator(HTMLTags.button, CssClasses.Button, 'LogIn', {
      type: 'submit',
      autofocus: '',
      disabled: '',
    }).node;
  }

  private addAboutButton(): HTMLElement {
    const button: HTMLElement = new ElementCreator(HTMLTags.button, CssClasses.Button, 'About app').node;

    button.addEventListener(EventNames.click, (): void => {
      this.router.redirect(PageRoutes.About);
    });

    return button;
  }

  private addFormField(): HTMLElement {
    const field: HTMLElement = new ElementCreator(HTMLTags.fieldset, CssClasses.FormField).node;
    const legend: HTMLElement = new ElementCreator(HTMLTags.legend, undefined, 'Authentication').node;

    field.append(legend);

    return field;
  }

  private addForm(): HTMLElement {
    const form: HTMLElement = new ElementCreator(HTMLTags.form).node;

    const formField: HTMLElement = this.addFormField();

    const loginInputContainer: HTMLElement = this.addLoginInput();
    const passwordInputContainer: HTMLElement = this.addPasswordInput();

    const loginButton: HTMLElement = this.addLoginButton();

    formField.append(loginInputContainer, passwordInputContainer, loginButton);

    form.append(formField);

    const loginInput: Element = loginInputContainer.children[0];
    const passwordInput: Element = passwordInputContainer.children[0];

    form.addEventListener(EventNames.submit, (event: SubmitEvent): void => {
      event.preventDefault();

      if (loginInput instanceof HTMLInputElement && passwordInput instanceof HTMLInputElement) {
        const requestBody: IUserAuthenticationObject = {
          id: this.socket.getId(),
          type: RequestTypes.USER_LOGIN,
          payload: {
            user: {
              login: loginInput.value,
              password: passwordInput.value,
            },
          },
        };

        this.app.temporalUserParameters = { isLogined: true, login: loginInput.value, password: passwordInput.value };

        this.socket.authenticate(requestBody);
      }
    });

    form.addEventListener(EventNames.input, function (): void {
      if (loginInput.hasAttribute(Attributes.Valid) && passwordInput.hasAttribute(Attributes.Valid)) {
        loginButton.removeAttribute(Attributes.Disabled);
      } else {
        loginButton.setAttribute(Attributes.Disabled, '');
      }
    });

    return form;
  }

  private addContent(): void {
    // const contentWrapper: HTMLElement = new ElementCreator(HTMLTags.div, CssClasses.LoginPageWrapper).node;

    this.node.append(this.addForm(), this.addAboutButton());
    // this.node.append(contentWrapper);
  }
}
