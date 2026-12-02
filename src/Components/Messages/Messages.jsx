import "./Messages.css";

export default function Messages({ mensajes, onSendMessage, onDeleteMessage, isGroup = false }) {
    const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
    const myUserId = String(currentUser.id || currentUser._id || "");

    const handleCreateMessage = (event) => {
        event.preventDefault();
        const form = event.target;
        const messageField = form.message;
        if (messageField.value.trim() !== "") {
            onSendMessage(messageField.value);
            form.reset();
        }
    };

    return (
        <div className="chat-area">
            <div className="messages-container">
                {mensajes.length === 0 && (
                    <p style={{ textAlign: "center", color: "#8696a0", marginTop: "20px" }}>
                        No hay mensajes todavía. ¡Envía el primero!
                    </p>
                )}
                {mensajes.map((mensaje) => {
                    const rawEmisor = mensaje.emisor ?? mensaje.fk_id_emisor;
                    const emisorId = String(
                        typeof rawEmisor === "object" && rawEmisor !== null
                            ? (rawEmisor._id || rawEmisor.id || "")
                            : (rawEmisor || "")
                    );
                    const isMine = myUserId !== "" && emisorId === myUserId;
                    const senderName =
                        typeof rawEmisor === "object" && rawEmisor !== null
                            ? rawEmisor.nombre
                            : "";

                    return (
                        <div key={mensaje._id} className={`message-bubble ${isMine ? "my-message" : "other-message"}`}>
                            {isGroup && !isMine && senderName && (
                                <small style={{ display: "block", color: "#00a884", fontWeight: "bold", marginBottom: "4px" }}>
                                    {senderName}
                                </small>
                            )}
                            <p style={{ margin: 0 }}>{mensaje.contenido}</p>
                            {isMine && onDeleteMessage && (
                                <button
                                    className="delete-btn"
                                    onClick={() => onDeleteMessage(mensaje._id)}
                                    title="Eliminar mensaje"
                                >
                                    x
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="chat-footer">
                <form onSubmit={handleCreateMessage} className="chat-form">
                    <input
                        type="text"
                        id="message"
                        name="message"
                        className="chat-input"
                        placeholder="Escribe un mensaje"
                        autoComplete="off"
                    />
                    <button type="submit" className="footer-icon-btn" title="Enviar">
                        <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path></svg>
                    </button>
                </form>
            </div>
        </div>
    );
}