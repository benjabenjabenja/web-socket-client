import './style.css'
import { connectToServer } from './socket-client.ts';
// Utils
import { 
	EVENTS_LISTEN, 
	IDS_APP_CHAT, 
	MESSAGE_NO_VALID_JWT 
} from './utils/const.ts';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section id="center">

	<h2> Web socket Client - NESTJS WEBSOCKET </h2>

	<input id="jwt-connection" placeholder="JWT Connection" type"text" />
	<button id="btn-connect" class="connection" type="submit">Entrar a la sala</button>
	<span id="status-server-label"></span>

	<ul id="client-list"></ul>

	<form id="form">
		<input placeholder="message" id="input-message" type="text" />
	</form>

	<h2> Live Chat </h2>

	<ul id="chat-list-messages"></ul>

</section>
`;

const btn = document.querySelector<HTMLButtonElement>(IDS_APP_CHAT.BTN_CONNECT)!;
const jwt = document.querySelector<HTMLInputElement>(IDS_APP_CHAT.JWT_TOKEN)!;

const callbackListennerBtn = () => {
	if(jwt.value.trim().length <= 0){
		alert(MESSAGE_NO_VALID_JWT);
		return;
	}
	
	connectToServer(jwt.value);
}

btn.addEventListener(EVENTS_LISTEN.CLICK, callbackListennerBtn)
