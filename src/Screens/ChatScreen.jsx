import { useContext, useEffect } from "react";
import { useParams, Link } from "react-router";
import Messages from "../Components/Messages/Messages";
import { MessagesContext } from "../Context/MessagesContext";
import "./ChatScreen.css";

export default function ChatScreen() {
    const { contact_id } = useParams();
    const { contacts, marcarComoLeido } = useContext(MessagesContext);

    const contactoEncontrado = contacts.find(
        (contacto) => contacto.id === Number(contact_id)
    );

    useEffect(() => {
        if (contactoEncontrado) {
            marcarComoLeido(contactoEncontrado.id);
        }
    }, [contact_id]);

    if (!contactoEncontrado) {
        return (
            <div className="error-screen">
                <h2>El contacto no existe.</h2>
                <Link to="/">volver al inicio</Link>
            </div>
        );
    }

    return (
        <div className="chatscreen-container">
            <div className="chat-header">
                {/* Botón Volver exclusivo para pantallas chicas */}
                <Link to="/" className="mobile-back-btn" title="Volver a chats">
                    ←
                </Link>

                <Link to={`/contact/${contactoEncontrado.id}/profile`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div className="header-avatar"></div>
                    <div className="chat-contact-info">
                        <h1 style={{ fontSize: '16px', margin: 0 }}>{contactoEncontrado.nombre}</h1>
                        <small>{contactoEncontrado.ultimaConexion}</small>
                    </div>
                </Link>
                
                <div className="chat-header-actions">
                    <button className="chat-icon-btn">
                        <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M19.95 21c-2.08 0-4.14-.45-6.17-1.36a18.3 18.3 0 0 1-5.55-3.87 18.47 18.47 0 0 1-3.87-5.54C3.46 8.18 3 6.13 3 4.04A1.02 1.02 0 0 1 4.05 3H8.1c.23 0 .44.08.63.24a.9.9 0 0 1 .32.56l.65 3.5c.03.27.03.5-.02.67-.05.19-.15.35-.28.48L6.97 10.9c.34.62.73 1.21 1.2 1.79.45.57.96 1.13 1.5 1.66A17.59 17.59 0 0 0 13.1 17l2.35-2.35a1.61 1.61 0 0 1 1.3-.4l3.45.7c.23.07.43.19.57.36.16.18.23.37.23.59v4.05A1.02 1.02 0 0 1 19.95 21Z"></path></svg>
                    </button>
                    <button className="chat-icon-btn">
                        <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M9.5 16a6.27 6.27 0 0 1-4.61-1.89A6.27 6.27 0 0 1 3 9.5c0-1.82.63-3.35 1.89-4.61A6.27 6.27 0 0 1 9.5 3c1.82 0 3.35.63 4.61 1.89A6.27 6.27 0 0 1 16 9.5a6.1 6.1 0 0 1-1.3 3.8l5.6 5.6c.18.18.27.42.27.7 0 .28-.09.52-.27.7a.95.95 0 0 1-.7.27.95.95 0 0 1-.7-.27l-5.6-5.6A5.96 5.96 0 0 1 9.5 16Zm0-2c1.25 0 2.31-.44 3.19-1.31A4.34 4.34 0 0 0 14 9.5c0-1.25-.44-2.31-1.31-3.19A4.34 4.34 0 0 0 9.5 5c-1.25 0-2.31.44-3.19 1.31A4.34 4.34 0 0 0 5 9.5c0 1.25.44 2.31 1.31 3.19A4.34 4.34 0 0 0 9.5 14Z"></path></svg>
                    </button>
                </div>
            </div>
            <Messages key={contact_id} contactId={contactoEncontrado.id} mensajesDelContacto={contactoEncontrado.messages} />
        </div>
    );
}