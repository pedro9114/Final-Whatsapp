import { useContext, useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import Messages from "../Components/Messages/Messages";
import Avatar from "../Components/Avatar/Avatar";
import { MessagesContext } from "../Context/MessagesContext";
import { getDirectMessages, sendDirectMessage, deleteDirectMessage } from "../services/api";
import "./ChatScreen.css";

export default function ChatScreen() {
    const { contact_id } = useParams();
    const { contacts, handleRemoveContact } = useContext(MessagesContext);
    const [mensajes, setMensajes] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const contactoEncontrado = contacts.find((c) => c.id === contact_id);

    const fetchMessages = async () => {
        try {
            const data = await getDirectMessages(contact_id);
            setMensajes(data);
        } catch (err) {
            console.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchMessages();

        const interval = setInterval(() => {
            fetchMessages();
        }, 4000);

        return () => clearInterval(interval);
    }, [contact_id]);

    const handleSend = async (contenido) => {
        const nuevo = await sendDirectMessage(contact_id, contenido);
        setMensajes((prev) => [...prev, nuevo]);
    };

    const handleDeleteMessage = async (messageId) => {
        if (!confirm("¿Eliminar este mensaje?")) return;
        try {
            await deleteDirectMessage(messageId);
            setMensajes((prev) => prev.filter((m) => m._id !== messageId));
        } catch (err) {
            alert(err.message);
        }
    };

    const onDeleteContact = async () => {
        if (!confirm(`¿Eliminar a ${contactoEncontrado?.nombre} de tus contactos?`)) return;
        await handleRemoveContact(contact_id);
        navigate("/");
    };

    if (!contactoEncontrado && !loading) {
        return (
            <div className="error-screen">
                <h2>El contacto no existe.</h2>
                <Link to="/">Volver al inicio</Link>
            </div>
        );
    }

    return (
        <div className="chatscreen-container">
            <div className="chat-header">
                <Link to="/" className="mobile-back-btn" title="Volver a chats">←</Link>

                <Link
                    to={`/contact/${contact_id}/profile`}
                    style={{ textDecoration: "none", color: "inherit", display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}
                >
                    <Avatar type="contact" size={40} />
                    <div className="chat-contact-info">
                        <h1 style={{ fontSize: "16px", margin: 0 }}>{contactoEncontrado?.nombre}</h1>
                        <small>{contactoEncontrado?.email}</small>
                    </div>
                </Link>

                <div className="chat-header-actions" style={{ marginLeft: "auto", flexShrink: 0 }}>
                    <button
                        onClick={onDeleteContact}
                        style={{ padding: "6px 12px", backgroundColor: "#5c1f24", color: "#ffb4ab", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "12px" }}
                    >
                        Eliminar contacto
                    </button>
                </div>
            </div>

            {loading ? (
                <p style={{ padding: "20px", color: "#8696a0" }}>Cargando mensajes...</p>
            ) : (
                <Messages
                    mensajes={mensajes}
                    onSendMessage={handleSend}
                    onDeleteMessage={handleDeleteMessage}
                />
            )}
        </div>
    );
}