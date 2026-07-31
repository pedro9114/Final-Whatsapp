import { useContext } from "react";
import { useParams, Link } from "react-router";
import { MessagesContext } from "../context/MessagesContext";
import "./ContactProfileScreen.css";

export default function ContactProfileScreen() {
    const { contact_id } = useParams();
    const { contacts } = useContext(MessagesContext);

    const contacto = contacts.find((c) => c.id === Number(contact_id));

    if (!contacto) {
        return (
            <div className="profile-screen-container" style={{ padding: "30px" }}>
                <h2>Contacto no encontrado</h2>
                <Link to="/" className="close-btn-link">✕</Link>
            </div>
        );
    }

    return (
        <div className="profile-screen-container">
            <div className="profile-header">
                <Link to={`/contact/${contacto.id}`} className="close-btn-link" title="Cerrar">
                    ✕
                </Link>
                <h2>Info. del contacto</h2>
            </div>

            <div className="profile-content">
                <div className="profile-avatar-large"></div>
                <h1 className="profile-name">{contacto.nombre}</h1>
                <p className="profile-phone">{contacto.telefono}</p>

                <div className="profile-card-section">
                    <small>Info.</small>
                    <p>{contacto.info}</p>
                </div>

                <div className="profile-card-section">
                    <small>Correo electrónico</small>
                    <p>{contacto.mail}</p>
                </div>
            </div>
        </div>
    );
}