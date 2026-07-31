import { useContext } from "react";
import { MessagesContext } from "../../Context/MessagesContext";
import "./Messages.css";

export default function Messages({ contactId, mensajesDelContacto }) {
    const { agregarMensaje, eliminarMensaje } = useContext(MessagesContext);

    const handleCreateMessage = (event) => {
        event.preventDefault();
        const form = event.target;
        const message_field = form.message;
        if (message_field.value.trim() !== "") {
            agregarMensaje(contactId, message_field.value, true);
            form.reset();
        }
    };

    return (
        <div className="chat-area">
            <div className="messages-container">
                {mensajesDelContacto.map((mensaje) => (
                    <div key={mensaje.id} className={`message-bubble ${mensaje.sendByMe ? 'my-message' : 'other-message'}`}>
                        <p>{mensaje.content}</p>
                        <button className="delete-btn" onClick={() => eliminarMensaje(contactId, mensaje.id)}>x</button>
                    </div>
                ))}
            </div>

            <div className="chat-footer">
                <form onSubmit={handleCreateMessage} className="chat-form">
                    <button type="button" className="footer-icon-btn">
                        <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M11 13v3c0 .28.1.52.29.71.19.2.43.29.71.29.28 0 .52-.1.71-.29.2-.19.29-.43.29-.71v-3h3c.28 0 .52-.1.71-.29.2-.19.29-.43.29-.71 0-.28-.1-.52-.29-.71A.97.97 0 0 0 16 11h-3V8c0-.28-.1-.52-.29-.71A.97.97 0 0 0 12 7c-.28 0-.52.1-.71.29A.94.94 0 0 0 11 8v3H8c-.28 0-.52.1-.71.29A.94.94 0 0 0 7 12c0 .28.1.52.29.71.19.2.43.29.71.29h3Zm1 9a10.1 10.1 0 0 1-9.21-6.1A9.74 9.74 0 0 1 2 12a10.1 10.1 0 0 1 6.1-9.21A9.74 9.74 0 0 1 12 2a10.1 10.1 0 0 1 9.21 6.1c.53 1.22.79 2.52.79 3.9s-.26 2.68-.79 3.9a10.1 10.1 0 0 1-5.31 5.31A9.74 9.74 0 0 1 12 22Z"></path></svg>
                    </button>
                    
                    <input type="text" id="message" name="message" className="chat-input" placeholder="Escribe un mensaje" autoComplete="off" />
                    
                    <button type="submit" className="footer-icon-btn">
                        <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path></svg>
                    </button>
                </form>
            </div>
        </div>
    );
}