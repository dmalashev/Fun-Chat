export enum HTMLTags {
  a = 'a',
  b = 'b',
  button = 'button',
  div = 'div',
  fieldset = 'fieldset',
  footer = 'footer',
  form = 'form',
  h1 = 'h1',
  header = 'header',
  hr = 'hr',
  img = 'img',
  input = 'input',
  label = 'label',
  legend = 'legend',
  main = 'main',
  span = 'span',
}

export enum EventNames {
  changeUserParameters = 'changeUserParameters',
  click = 'click',
  deleteMessage = 'deleteMessage',
  editMode = 'editMode',
  hashchange = 'hashchange',
  input = 'input',
  keypress = 'keypress',
  message = 'message',
  open = 'open',
  readMessages = 'readMessages',
  receiveMessage = 'receiveMessage',
  receiveMessageHistory = 'receiveMessageHistory',
  scroll = 'scroll',
  selectUser = 'selectUser',
  submit = 'submit',
  updateMessageDeliveryStatus = 'updateMessageDeliveryStatus',
  updateMessageEditStatus = 'updateMessageEditStatus',
  updateMessageReadStatus = 'updateMessageReadStatus',
  updateUserList = 'updateUserList',
}

export enum RequestTypes {
  USER_LOGIN = 'USER_LOGIN',
  USER_LOGOUT = 'USER_LOGOUT',
  USER_EXTERNAL_LOGIN = 'USER_EXTERNAL_LOGIN',
  USER_EXTERNAL_LOGOUT = 'USER_EXTERNAL_LOGOUT',
  USER_ACTIVE = 'USER_ACTIVE',
  USER_INACTIVE = 'USER_INACTIVE',
  MSG_SEND = 'MSG_SEND',
  MSG_FROM_USER = 'MSG_FROM_USER',
  MSG_DELIVER = 'MSG_DELIVER',
  MSG_READ = 'MSG_READ',
  MSG_DELETE = 'MSG_DELETE',
  MSG_EDIT = 'MSG_EDIT',
  ERROR = 'ERROR',
}

export enum Attributes {
  Disabled = 'disabled',
  Valid = 'valid',
}

export enum PageRoutes {
  Login = 'login',
  Chat = 'chat',
  About = 'about',
  Error = 'error',
}
