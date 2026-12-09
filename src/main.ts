import './style.css'
import { connectToServer } from './socket-client.ts';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section id="center">
  
    <h1> Web socket Client - NESTJS WEBSOCKET </h1>
	
	<span id="status-server-label"></span>

	<ul id="client-list"></ul>

	<form id="form">
		<input plaseholder="message" id="input-message" type="text" />
	</form>

	<h2> Live Chat </h2>

	<ul id="chat-list-messages"></ul>

</section>
`;

connectToServer();