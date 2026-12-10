import { Manager, Socket } from 'socket.io-client'
// Utils
import { 
    DEFAULT_NAMESPACE_SOCKET, 
    EVENT_EMITED, 
    EVENTS_LISTEN, 
    IDS_APP_CHAT, 
    STATUS_CONNECTIONS,
    URL_SOCKET_CONNECTION
} from './utils/const';

type PayloadMessage = { 
    fullName: string, 
    message: string 
}

let connection: Socket;

export const connectToServer = (token: string) => {

    const manager = new Manager(import.meta.env.URL_SOCKET ?? URL_SOCKET_CONNECTION, {
        extraHeaders: {
            authentication: token
        }
    });

    connection?.removeAllListeners();
    connection = manager.socket(DEFAULT_NAMESPACE_SOCKET);
    addListenner();

}

const addListenner = () => {

    const labelStatus = document.querySelector<HTMLSpanElement>(IDS_APP_CHAT.LABEL_STATUS)!;
    const clientList = document.querySelector<HTMLUListElement>(IDS_APP_CHAT.CLIENT_LIST)!;

    const form = document.querySelector<HTMLFormElement>(IDS_APP_CHAT.FORM)!;
    const messageInput = document.querySelector<HTMLInputElement>(IDS_APP_CHAT.INPUT_MESSAGE)!;

    const chat = document.querySelector<HTMLUListElement>(IDS_APP_CHAT.CHAT_LIST_MESSAGES)!;

    connection.on(EVENTS_LISTEN.CONNECT, () => {
        labelStatus.className = 'connected'
        labelStatus.innerHTML = STATUS_CONNECTIONS.CONNECTED;
    });

    connection.on(EVENTS_LISTEN.DISCONNECT, () => {
        labelStatus.className = ''
        labelStatus.innerHTML = STATUS_CONNECTIONS.DISCONNECTED;
    });

    const callbackListenUpdatedClients = (clients: string[]) => {
        let clientsHtml = ``;
        clients.forEach( (id: string) => {
            clientsHtml += `
                <li>${id}</li>
            `
        });

        clientList.innerHTML = clientsHtml;
    }

    connection.on(EVENTS_LISTEN.UPDATED_CLIENTS, callbackListenUpdatedClients);

    const callbackListenner = (event: Event) => {
        event.preventDefault();
    
        if(messageInput.value.trim().length <= 0) return;


        connection.emit(EVENT_EMITED.MESSAGE_CLIENT, {
            id: connection.id,
            message: messageInput.value
        }, );

        messageInput.value = '';
    }

    form.addEventListener(EVENTS_LISTEN.SUBMIT, callbackListenner);

    const callbackListtenerServer = (payload: PayloadMessage) => {
        const { fullName, message } = payload;

        const newMessage = `
            <li>
                <strong>${fullName}</strong>
                <span>${message}</span>
            </li>
        `;

        const liElement = document.createElement('li');
        liElement.innerHTML = newMessage;

        chat.appendChild(liElement);
    }

    connection.on(EVENTS_LISTEN.MESSAGE_SERVER, callbackListtenerServer);

}