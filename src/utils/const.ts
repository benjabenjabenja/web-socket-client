export const IDS_APP_CHAT = {
    LABEL_STATUS: '#status-server-label',
    CLIENT_LIST: '#client-list',
    FORM: '#form',
    INPUT_MESSAGE:'#input-message' ,
    CHAT_LIST_MESSAGES: '#chat-list-messages',
    JWT_TOKEN: '#jwt-connection',
    BTN_CONNECT: '#btn-connect'
}

export const DEFAULT_NAMESPACE_SOCKET = '/messages';
export const EVENT_EMITED = {
    MESSAGE_CLIENT: 'client-message'
}

export const EVENTS_LISTEN = {
    UPDATED_CLIENTS: 'clients-updates',
    SUBMIT: 'submit',
    DISCONNECT: 'disconnect',
    CONNECT: 'connect',
    MESSAGE_SERVER: 'server-message',
    CLICK: 'click'
}

export const MESSAGE_NO_VALID_JWT = 'Ingrese un JWT valido';
export const STATUS_CONNECTIONS = {
    CONNECTED: 'Online',
    DISCONNECTED: 'Offline'
}

export const URL_SOCKET_CONNECTION = 'http://localhost:3001/socket.io/socket.io.js';