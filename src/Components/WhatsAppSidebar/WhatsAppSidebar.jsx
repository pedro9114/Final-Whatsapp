import { useContext, useState } from "react";
import { Link } from "react-router";
import { MessagesContext } from "../../Context/MessagesContext";
import Avatar from "../Avatar/Avatar";
import "./WhatsAppSidebar.css";

export default function WhatsappSidebar({ onToggleNav }) {
    const {
        contacts,
        groups,
        activeSection,
        setActiveSection,
        loadingData,
        handleAddContact,
        handleCreateGroup
    } = useContext(MessagesContext);

    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(null); // "contact" | "group" | null
    const [emailInput, setEmailInput] = useState("");
    const [groupName, setGroupName] = useState("");
    const [groupDesc, setGroupDesc] = useState("");
    const [formError, setFormError] = useState("");

    const term = searchTerm.toLowerCase();

    const filteredContacts = contacts.filter(
        (c) =>
            c.nombre.toLowerCase().includes(term) ||
            c.email.toLowerCase().includes(term)
    );

    const filteredGroups = groups.filter((g) =>
        g.nombre.toLowerCase().includes(term)
    );

    const openModal = (type) => {
        setFormError("");
        setShowModal(type);
    };

    const onAddContactSubmit = async (e) => {
        e.preventDefault();
        setFormError("");
        try {
            await handleAddContact(emailInput);
            setEmailInput("");
            setShowModal(null);
        } catch (err) {
            setFormError(err.message);
        }
    };

    const onCreateGroupSubmit = async (e) => {
        e.preventDefault();
        setFormError("");
        try {
            await handleCreateGroup({ nombre: groupName, descripcion: groupDesc });
            setGroupName("");
            setGroupDesc("");
            setShowModal(null);
            setActiveSection("groups");
        } catch (err) {
            setFormError(err.message);
        }
    };

    return (
        <div className="sidebar">
            <div className="sidebar-top-row">
                <div className="sidebar-title-group">
                    <button
                        type="button"
                        className="hamburger-btn"
                        onClick={onToggleNav}
                        title="Mostrar u ocultar menú"
                        aria-label="Mostrar u ocultar menú"
                    >
                        <svg viewBox="0 0 24 24" height="22" width="22" fill="currentColor">
                            <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"></path>
                        </svg>
                    </button>
                    <h1 className="sidebar-brand">
                        {activeSection === "contacts"
                            ? `Chats (${contacts.length})`
                            : `Grupos (${groups.length})`}
                    </h1>
                </div>

                <div className="sidebar-actions-horizontal">
                    <button
                        type="button"
                        className="action-h-btn action-h-btn--primary"
                        title="Agregar contacto"
                        onClick={() => openModal("contact")}
                    >
                        + Contacto
                    </button>
                    <button
                        type="button"
                        className="action-h-btn action-h-btn--secondary"
                        title="Crear grupo"
                        onClick={() => openModal("group")}
                    >
                        + Grupo
                    </button>
                </div>
            </div>

            {showModal === "contact" && (
                <form onSubmit={onAddContactSubmit} className="sidebar-form">
                    <strong className="sidebar-form-title">Agregar contacto por email</strong>
                    {formError && <small className="sidebar-form-error">{formError}</small>}
                    <input
                        type="email"
                        placeholder="correo@ejemplo.com"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        required
                        className="sidebar-input"
                    />
                    <div className="sidebar-form-actions">
                        <button type="button" className="btn-cancel" onClick={() => setShowModal(null)}>
                            Cancelar
                        </button>
                        <button type="submit" className="btn-primary">Agregar</button>
                    </div>
                </form>
            )}

            {showModal === "group" && (
                <form onSubmit={onCreateGroupSubmit} className="sidebar-form">
                    <strong className="sidebar-form-title">Nuevo grupo</strong>
                    {formError && <small className="sidebar-form-error">{formError}</small>}
                    <input
                        type="text"
                        placeholder="Nombre del grupo"
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
                        required
                        className="sidebar-input"
                    />
                    <input
                        type="text"
                        placeholder="Descripción (opcional)"
                        value={groupDesc}
                        onChange={(e) => setGroupDesc(e.target.value)}
                        className="sidebar-input"
                    />
                    <div className="sidebar-form-actions">
                        <button type="button" className="btn-cancel" onClick={() => setShowModal(null)}>
                            Cancelar
                        </button>
                        <button type="submit" className="btn-primary">Crear</button>
                    </div>
                </form>
            )}

            <div className="search-container">
                <div className="search-bar">
                    <svg viewBox="0 0 24 24" height="16" width="16" fill="currentColor">
                        <path d="M9.5 16a6.27 6.27 0 0 1-4.61-1.89A6.27 6.27 0 0 1 3 9.5c0-1.82.63-3.35 1.89-4.61A6.27 6.27 0 0 1 9.5 3c1.82 0 3.35.63 4.61 1.89A6.27 6.27 0 0 1 16 9.5a6.1 6.1 0 0 1-1.3 3.8l5.6 5.6c.18.18.27.42.27.7 0 .28-.09.52-.27.7a.95.95 0 0 1-.7.27.95.95 0 0 1-.7-.27l-5.6-5.6A5.96 5.96 0 0 1 9.5 16Zm0-2c1.25 0 2.31-.44 3.19-1.31A4.34 4.34 0 0 0 14 9.5c0-1.25-.44-2.31-1.31-3.19A4.34 4.34 0 0 0 9.5 5c-1.25 0-2.31.44-3.19 1.31A4.34 4.34 0 0 0 5 9.5c0 1.25.44 2.31 1.31 3.19A4.34 4.34 0 0 0 9.5 14Z"></path>
                    </svg>
                    <input
                        type="text"
                        placeholder={activeSection === "contacts" ? "Buscar contacto..." : "Buscar grupo..."}
                        className="search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {loadingData ? (
                <p className="sidebar-empty">Cargando...</p>
            ) : activeSection === "contacts" ? (
                <ul className="contacts-list">
                    {filteredContacts.length === 0 && (
                        <li className="sidebar-empty">
                            No tienes contactos aún. Haz clic en "+ Contacto".
                        </li>
                    )}
                    {filteredContacts.map((contacto) => (
                        <li key={contacto.id} className="contact-item">
                            <Link to={`/contact/${contacto.id}`}>
                                <Avatar type="contact" size={48} />
                                <div className="contact-info-block">
                                    <div className="contact-name-row">
                                        <strong>{contacto.nombre}</strong>
                                    </div>
                                    <div className="contact-msg-row">
                                        <small>{contacto.email}</small>
                                    </div>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <ul className="contacts-list">
                    {filteredGroups.length === 0 && (
                        <li className="sidebar-empty">
                            No perteneces a ningún grupo. Haz clic en "+ Grupo".
                        </li>
                    )}
                    {filteredGroups.map((grupo) => (
                        <li key={grupo.id} className="contact-item">
                            <Link to={`/group/${grupo.id}`}>
                                <Avatar type="group" size={48} />
                                <div className="contact-info-block">
                                    <div className="contact-name-row">
                                        <strong>{grupo.nombre}</strong>
                                        <span className="contact-time-label">{grupo.rol}</span>
                                    </div>
                                    <div className="contact-msg-row">
                                        <small>{grupo.descripcion || "Sin descripción"}</small>
                                    </div>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}