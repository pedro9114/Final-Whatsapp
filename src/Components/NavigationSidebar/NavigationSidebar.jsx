import { useContext } from "react";
import { useNavigate } from "react-router";
import { MessagesContext } from "../../Context/MessagesContext";
import "./NavigationSidebar.css";

export default function NavigationSidebar() {
    const { activeSection, setActiveSection } = useContext(MessagesContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        if (!window.confirm("¿Seguro que deseas cerrar sesión?")) return;
        localStorage.removeItem("auth_token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className="navigation-sidebar">
            <div className="nav-top">
                <button
                    className={`nav-btn ${activeSection === "contacts" ? "active" : ""}`}
                    onClick={() => setActiveSection("contacts")}
                    title="Chats / Contactos"
                >
                    <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M22 6.67C22 5.19 20.8 4 19.33 4H1.8a1 1 0 0 0-.85 1.53L3 9v8.33C3 18.81 4.2 20 5.67 20h13.66c1.48 0 2.67-1.2 2.67-2.67V6.67ZM7 10a1 1 0 0 1 1-1h9a1 1 0 1 1 0 2H8a1 1 0 0 1-1-1Zm1 3a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2H8Z"></path></svg>
                </button>
                <button
                    className={`nav-btn ${activeSection === "groups" ? "active" : ""}`}
                    onClick={() => setActiveSection("groups")}
                    title="Grupos"
                >
                    <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M4.76 13.4a7.39 7.39 0 0 0-2.34.27c-.47.13-1 .35-1.44.69a2.3 2.3 0 0 0-.95 1.6c-.04.33-.03 1.06-.02 1.46.02.73.61 1.58 1.33 1.58H4.3a4.58 4.58 0 0 1-.3-1.51c0-.44-.04-1.61.05-2.24a4.48 4.48 0 0 1 .7-1.85ZM19.69 19h2.97c.72 0 1.31-.85 1.33-1.58.01-.4.02-1.13-.02-1.46a2.34 2.34 0 0 0-.95-1.6 4.29 4.29 0 0 0-1.44-.7 7.49 7.49 0 0 0-2.34-.26 4.17 4.17 0 0 1 .7 1.85c.09.63.05 1.8.04 2.24a4.58 4.58 0 0 1-.3 1.51Z"></path><path fillRule="evenodd" d="M8.53 12.99a12.56 12.56 0 0 1 6.94 0c.43.12.95.3 1.41.58a2.68 2.68 0 0 1 1.3 1.92c.06.44.04 1.44.03 1.94-.03.73-.62 1.57-1.33 1.57H7.12c-.7 0-1.3-.84-1.33-1.57-.01-.5-.03-1.5.03-1.94.02-.2.07-.38.13-.55.23-.65.7-1.08 1.17-1.37.46-.28.98-.46 1.4-.58Zm8.36-3.66a2.66 2.66 0 1 1 5.32 0 2.66 2.66 0 0 1-5.32 0ZM8.44 7.56a3.56 3.56 0 1 1 7.12 0 3.56 3.56 0 0 1-7.12 0ZM1.78 9.33a2.66 2.66 0 1 1 5.32 0 2.66 2.66 0 0 1-5.32 0Z" clipRule="evenodd"></path></svg>
                </button>
            </div>
            <div className="nav-bottom">
                <button className="nav-btn" onClick={handleLogout} title="Cerrar sesión">
                    <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M16 17v-3H9v-4h7V7l5 5-5 5M14 2a2 2 0 0 1 2 2v2h-2V4H5v16h9v-2h2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9Z"></path></svg>
                </button>
                <div className="nav-user-avatar" title="Mi perfil"></div>
            </div>
        </div>
    );
}