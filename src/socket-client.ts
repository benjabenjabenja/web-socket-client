import { Manager, Socket } from 'socket.io-client'
// Utils
import { DEFAULT_NAMESPACE_SOCKET, EVENT_EMITED, EVENTS_LISTEN, IDS_APP_CHAT } from './utils/const';

export const connectToServer = () => {

    const manager = new Manager(import.meta.env.URL_SOCKET ?? 'http://localhost:3001/socket.io/socket.io.js');
    const connection = manager.socket(DEFAULT_NAMESPACE_SOCKET);
    addListenner(connection);

}

const addListenner = (socket: Socket) => {

    const labelStatus = document.querySelector<HTMLSpanElement>(IDS_APP_CHAT.LABEL_STATUS)!;
    const clientList = document.querySelector<HTMLUListElement>(IDS_APP_CHAT.CLIENT_LIST)!;

    const form = document.querySelector<HTMLFormElement>(IDS_APP_CHAT.FORM)!;
    const messageInput = document.querySelector<HTMLInputElement>(IDS_APP_CHAT.INPUT_MESSAGE)!;

    const chat = document.querySelector<HTMLUListElement>(IDS_APP_CHAT.CHAT_LIST_MESSAGES)!;

    socket.on(EVENTS_LISTEN.CONNECT, () => {
        labelStatus.innerHTML = 'Online';
    });

    socket.on(EVENTS_LISTEN.DISCONNECT, () => {
        labelStatus.innerHTML = 'Offline';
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

    socket.on(EVENTS_LISTEN.UPDATED_CLIENTS, callbackListenUpdatedClients);

    const callbackListenner = (event: Event) => {
        event.preventDefault();
    
        if(messageInput.value.trim().length <= 0) return;


        socket.emit(EVENT_EMITED.MESSAGE_CLIENT, {
            id: socket.id,
            message: messageInput.value
        }, );

        messageInput.value = '';
    }

    form.addEventListener(EVENTS_LISTEN.SUBMIT, callbackListenner);

    const callbackListtenerServer = (payload: { fullName: string, message: string}) => {
        const { fullName, message } = payload;

        const newMessage = `
            <li>
                <strong>${fullName}</strong>
                <span>${message}</span>
            </li>
        `;

        const liElement = document.createElement('li');
        liElement.innerHTML = newMessage;

        chat.append(liElement);
    }

    socket.on(EVENTS_LISTEN.MESSAGE_SERVER, callbackListtenerServer);

}