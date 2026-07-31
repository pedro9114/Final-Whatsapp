import { useContext } from "react";
import { Link } from "react-router";
import { MessagesContext } from "../../Context/MessagesContext";
import "./WhatsAppSidebar.css";

export default function WhatsappSidebar() {
    const { contacts } = useContext(MessagesContext);

    return (
        <div className="sidebar">
            <div className="sidebar-top-row">
                <h1 className="sidebar-brand">WhatsApp</h1>
                <div className="sidebar-actions-horizontal">
                    <button className="action-h-btn">
                        <svg viewBox="0 0 24 24" height="20" width="20" fill="currentColor"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm-12.37 1.41 1.06-1.06c.39-.39.39-1.02 0-1.41s-1.02-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0zm13.43-13.43 1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.02.39 1.41 0z"></path></svg>
                    </button>
                    <button className="action-h-btn">
                        <svg viewBox="0 0 24 24" height="20" width="20" fill="none"><path fill="currentColor" d="M9.53 13h1.98v1.97c0 .43.25.85.67.98a1 1 0 0 0 1.31-.94v-2.02h1.98c.43 0 .85-.25.98-.67a1 1 0 0 0-.94-1.31h-2.02V9.03c0-.43-.25-.85-.67-.98a1 1 0 0 0-1.31.94v2.02H9.49a1 1 0 0 0-.94 1.31c.13.42.55.67.98.67Z"></path><path fill="currentColor" fill-rule="evenodd" d="M.94 5.53 3 8.85v8.48C3 18.81 4.2 20 5.67 20h13.66c1.48 0 2.67-1.2 2.67-2.67V6.67C22 5.19 20.8 4 19.33 4H1.8a1 1 0 0 0-.85 1.53ZM5 8.28v9.05c0 .37.3.67.67.67h13.66c.37 0 .67-.3.67-.67V6.67c0-.37-.3-.67-.67-.67H3.6L5 8.28Z" clip-rule="evenodd"></path></svg>
                    </button>
                    <button className="action-h-btn">
                        <svg viewBox="0 0 24 24" height="20" width="20" fill="currentColor"><path d="M12 3c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path></svg>
                    </button>
                </div>
            </div>

            <div className="search-container">
                <div className="search-bar">
                    <svg viewBox="0 0 24 24" height="16" width="16" fill="currentColor"><path d="M9.5 16a6.27 6.27 0 0 1-4.61-1.89A6.27 6.27 0 0 1 3 9.5c0-1.82.63-3.35 1.89-4.61A6.27 6.27 0 0 1 9.5 3c1.82 0 3.35.63 4.61 1.89A6.27 6.27 0 0 1 16 9.5a6.1 6.1 0 0 1-1.3 3.8l5.6 5.6c.18.18.27.42.27.7 0 .28-.09.52-.27.7a.95.95 0 0 1-.7.27.95.95 0 0 1-.7-.27l-5.6-5.6A5.96 5.96 0 0 1 9.5 16Zm0-2c1.25 0 2.31-.44 3.19-1.31A4.34 4.34 0 0 0 14 9.5c0-1.25-.44-2.31-1.31-3.19A4.34 4.34 0 0 0 9.5 5c-1.25 0-2.31.44-3.19 1.31A4.34 4.34 0 0 0 5 9.5c0 1.25.44 2.31 1.31 3.19A4.34 4.34 0 0 0 9.5 14Z"></path></svg>
                    <input type="text" placeholder="Buscar un chat o iniciar uno nuevo" className="search-input" />
                </div>
            </div>

            <div className="filters-container">
                <button className="filter-pill active">Todos</button>
                <button className="filter-pill">No leídos</button>
                <button className="filter-pill">Favoritos</button>
                <button className="filter-pill">Grupos</button>
            </div>

            <ul className="contacts-list">
                {contacts.map((contacto) => {
                    const tieneMensajes = contacto.messages && contacto.messages.length > 0;
                    const ultimoMensajeTexto = tieneMensajes 
                        ? contacto.messages[contacto.messages.length - 1].content 
                        : "No hay mensajes en este chat";

                    return (
                        <li key={contacto.id} className="contact-item">
                            <Link to={`/contact/${contacto.id}`}>
                                <div className="contact-avatar"></div>
                                <div className="contact-info-block">
                                    <div className="contact-name-row">
                                        <strong>{contacto.nombre}</strong>
                                        <span className="contact-time-label">{contacto.ultimaConexion}</span>
                                    </div>
                                    <div className="contact-msg-row">
                                        <small>{ultimoMensajeTexto}</small>
                                        {contacto.mensajesSinVer > 0 && (
                                            <span className="unread-badge">{contacto.mensajesSinVer}</span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}