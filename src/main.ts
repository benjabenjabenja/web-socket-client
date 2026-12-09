import './style.css'
import { connectToServer } from './socket-client.ts';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section id="center">

	<h2> Web socket Client - NESTJS WEBSOCKET </h2>

	<input id="jwt-connection" placeholder="JWT Connection" type"text" />
	<button class"connection" type="button">Entrar a la sala</button>
	<span id="status-server-label"></span>

	<ul id="client-list"></ul>

	<form id="form">
		<input placeholder="message" id="input-message" type="text" />
	</form>

	<h2> Live Chat </h2>

	<ul id="chat-list-messages"></ul>

</section>
`;

connectToServer();