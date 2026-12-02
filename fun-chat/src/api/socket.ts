import { MessageModal } from '../components/message-modal/message-modal';
import { IUserAuthenticationObject, IMessageObject, IUserList, IUser, IMessage } from '../types/interfaces';
import { App } from '../app/app';
import { EventNames, RequestTypes } from '../types/enums';
import { SERVER_URL } from '../constants/api';

export class Socket {
  private socket: WebSocket;
  private messageModal: MessageModal;
  private idCounter: number;
  public isOpen: boolean;
  private app: App;
  private selectedUser: IUser | undefined;
  private changeUserParametersEvent: Event;
  private updateUserListEvent: Event;
  private receiveMessageEvent: Event;
  private receiveMessageHistoryEvent: Event;
  private updateMessageDeliveryStatusEvent: CustomEvent | undefined;
  private updateMessageReadStatusEvent: CustomEvent | undefined;
  private updateMessageEditStatusEvent: CustomEvent | undefined;
  private deleteMessageEvent: CustomEvent | undefined;

  constructor(app: App) {
    this.socket = new WebSocket(SERVER_URL);
    this.messageModal = new MessageModal();
    this.idCounter = 0;
    this.isOpen = false;
    this.app = app;
    this.changeUserParametersEvent = new Event(EventNames.changeUserParameters);
    this.updateUserListEvent = new Event(EventNames.updateUserList);
    this.receiveMessageEvent = new Event(EventNames.receiveMessage);
    this.receiveMessageHistoryEvent = new Event(EventNames.receiveMessageHistory);

    this.messageModal.addLoadingModalToPage();

    this.socket.addEventListener(EventNames.open, (): void => {
      this.messageModal.removeModalFromPage();
      this.isOpen = true;
      console.log('Connection has opened');
    });

    this.socket.addEventListener(EventNames.message, (event: MessageEvent): void => {
      const messageObject: IMessageObject = JSON.parse(event.data);
      console.log('receive message:', messageObject);

      switch (messageObject.type) {
        case RequestTypes.USER_LOGIN: {
          this.app.userParameters = this.app.temporalUserParameters;
          globalThis.dispatchEvent(this.changeUserParametersEvent);

          break;
        }
        case RequestTypes.USER_LOGOUT: {
          this.app.userParameters = this.app.getClearUserParameters();
          globalThis.dispatchEvent(this.changeUserParametersEvent);

          break;
        }
        case RequestTypes.USER_EXTERNAL_LOGIN: {
          this.app.activeUsers.push(messageObject.payload.user);
          this.app.inactiveUsers = this.app.inactiveUsers.filter(
            (user: IUser): boolean => user.login !== messageObject.payload.user.login,
          );
          globalThis.dispatchEvent(this.updateUserListEvent);

          break;
        }
        case RequestTypes.USER_EXTERNAL_LOGOUT: {
          this.app.inactiveUsers.push(messageObject.payload.user);
          this.app.activeUsers = this.app.activeUsers.filter(
            (user: IUser): boolean => user.login !== messageObject.payload.user.login,
          );
          globalThis.dispatchEvent(this.updateUserListEvent);

          break;
        }
        case RequestTypes.USER_ACTIVE: {
          this.app.activeUsers = messageObject.payload.users;
          globalThis.dispatchEvent(this.updateUserListEvent);

          break;
        }
        case RequestTypes.USER_INACTIVE: {
          this.app.inactiveUsers = messageObject.payload.users;
          globalThis.dispatchEvent(this.updateUserListEvent);

          break;
        }
        case RequestTypes.MSG_SEND: {
          if (
            this.selectedUser?.login === messageObject.payload.message.to ||
            this.selectedUser?.login === messageObject.payload.message.from
          ) {
            this.app.messages.push(messageObject.payload.message);
            globalThis.dispatchEvent(this.receiveMessageEvent);
          }

          break;
        }
        case RequestTypes.MSG_FROM_USER: {
          this.app.messages = messageObject.payload.messages;
          globalThis.dispatchEvent(this.receiveMessageHistoryEvent);

          break;
        }
        case RequestTypes.MSG_DELIVER: {
          const targetMessage: IMessage | undefined = this.app.messages.find(
            (message: IMessage): boolean => message.id === messageObject.payload.message.id,
          );

          if (targetMessage) {
            targetMessage.status.isDelivered = messageObject.payload.message.status.isDelivered;
          }

          this.updateMessageDeliveryStatusEvent = new CustomEvent(EventNames.updateMessageDeliveryStatus, {
            detail: {
              id: messageObject.payload.message.id,
              isDelivered: messageObject.payload.message.status.isDelivered,
            },
          });

          globalThis.dispatchEvent(this.updateMessageDeliveryStatusEvent);

          break;
        }
        case RequestTypes.MSG_READ: {
          const targetMessage: IMessage | undefined = this.app.messages.find(
            (message: IMessage): boolean => message.id === messageObject.payload.message.id,
          );

          if (targetMessage) {
            targetMessage.status.isReaded = messageObject.payload.message.status.isReaded;
          }

          this.updateMessageReadStatusEvent = new CustomEvent(EventNames.updateMessageReadStatus, {
            detail: {
              id: messageObject.payload.message.id,
              isReaded: messageObject.payload.message.status.isReaded,
            },
          });

          globalThis.dispatchEvent(this.updateMessageReadStatusEvent);

          break;
        }
        case RequestTypes.MSG_DELETE: {
          const targetMessage: IMessage | undefined = this.app.messages.find(
            (message: IMessage): boolean => message.id === messageObject.payload.message.id,
          );

          if (targetMessage) {
            this.app.messages = this.app.messages.filter(
              (message: IMessage): boolean => message.id !== targetMessage.id,
            );
          }

          this.deleteMessageEvent = new CustomEvent(EventNames.deleteMessage, {
            detail: {
              id: messageObject.payload.message.id,
            },
          });

          globalThis.dispatchEvent(this.deleteMessageEvent);

          break;
        }
        case RequestTypes.MSG_EDIT: {
          const targetMessage: IMessage | undefined = this.app.messages.find(
            (message: IMessage): boolean => message.id === messageObject.payload.message.id,
          );

          if (targetMessage) {
            targetMessage.status.isEdited = messageObject.payload.message.status.isEdited;
            targetMessage.text = messageObject.payload.message.text;
          }

          this.updateMessageEditStatusEvent = new CustomEvent(EventNames.updateMessageEditStatus, {
            detail: {
              id: messageObject.payload.message.id,
              text: messageObject.payload.message.text,
              isEdited: messageObject.payload.message.status.isEdited,
            },
          });

          globalThis.dispatchEvent(this.updateMessageEditStatusEvent);

          break;
        }
        case RequestTypes.ERROR: {
          this.messageModal.addErrorModalToPage(messageObject.payload.error);

          break;
        }
      }

      this.app.temporalUserParameters = this.app.getClearUserParameters();
    });

    globalThis.addEventListener(EventNames.selectUser, (event: Event): void => {
      if (event instanceof CustomEvent && event.detail) {
        this.selectedUser = event.detail;
      }
    });
  }

  private getId(): string {
    return (this.idCounter++).toString();
  }

  public authenticate(login: string, password: string): void {
    const requestBody: IUserAuthenticationObject = {
      id: this.getId(),
      type: RequestTypes.USER_LOGIN,
      payload: {
        user: {
          login: login,
          password: password,
        },
      },
    };

    const stringifiedBody: string = JSON.stringify(requestBody);

    const timerId = setInterval((): void => {
      try {
        this.socket.send(stringifiedBody);
        clearInterval(timerId);
      } catch (error: unknown) {
        if (!(error instanceof Error) || !(error.name === 'InvalidStateError')) {
          console.log('It is ok error');
        } else {
          throw error;
        }
      }
    }, 10);

    console.log('sent:', stringifiedBody);
  }

  public logout(): void {
    const body = {
      id: this.getId(),
      type: RequestTypes.USER_LOGOUT,
      payload: {
        user: {
          login: this.app.userParameters.login,
          password: this.app.userParameters.password,
        },
      },
    };

    const stringifiedBody: string = JSON.stringify(body);

    this.socket.send(stringifiedBody);
    console.log('sent:', body);
  }

  public getAuthenticatedUsers(): void {
    const requestBody: IUserList = {
      id: this.getId(),
      type: RequestTypes.USER_ACTIVE,
      payload: null,
    };

    const stringifiedBody: string = JSON.stringify(requestBody);

    this.socket.send(stringifiedBody);
    console.log('sent:', stringifiedBody);
  }

  public getUnauthorizedUsers(): void {
    const requestBody: IUserList = {
      id: this.getId(),
      type: RequestTypes.USER_INACTIVE,
      payload: null,
    };

    const stringifiedBody: string = JSON.stringify(requestBody);

    this.socket.send(stringifiedBody);
    console.log('sent:', stringifiedBody);
  }

  public sendMessage(recipient: string, text: string): void {
    const requestBody = {
      id: this.getId(),
      type: RequestTypes.MSG_SEND,
      payload: {
        message: {
          to: recipient,
          text: text,
        },
      },
    };

    const stringifiedBody: string = JSON.stringify(requestBody);

    this.socket.send(stringifiedBody);
    console.log('sent:', stringifiedBody);
  }

  public getMessageHistory(login: string): void {
    const requestBody = {
      id: this.getId(),
      type: RequestTypes.MSG_FROM_USER,
      payload: {
        user: {
          login: login,
        },
      },
    };

    const stringifiedBody: string = JSON.stringify(requestBody);

    this.socket.send(stringifiedBody);
    console.log('sent:', stringifiedBody);
  }

  public changeReadStatus(): void {
    const unreadMessages: IMessage[] = this.app.messages.filter(
      (message: IMessage): boolean => message.status.isReaded === false && message.to === this.app.userParameters.login,
    );

    for (const message of unreadMessages) {
      const requestBody = {
        id: this.getId(),
        type: RequestTypes.MSG_READ,
        payload: {
          message: {
            id: message.id,
          },
        },
      };

      const stringifiedBody: string = JSON.stringify(requestBody);

      this.socket.send(stringifiedBody);
      console.log('sent:', stringifiedBody);
    }
  }

  public deleteMessage(messageID: string): void {
    const requestBody = {
      id: this.getId(),
      type: RequestTypes.MSG_DELETE,
      payload: {
        message: {
          id: messageID,
        },
      },
    };

    const stringifiedBody: string = JSON.stringify(requestBody);

    this.socket.send(stringifiedBody);
    console.log('sent:', stringifiedBody);
  }

  public editMessage(messageID: string, messageText: string): void {
    const requestBody = {
      id: this.getId(),
      type: RequestTypes.MSG_EDIT,
      payload: {
        message: {
          id: messageID,
          text: messageText,
        },
      },
    };

    const stringifiedBody: string = JSON.stringify(requestBody);

    this.socket.send(stringifiedBody);
    console.log('sent:', stringifiedBody);
  }
}
