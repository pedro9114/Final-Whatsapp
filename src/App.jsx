import { useContext, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router";
import { MessagesProvider, MessagesContext } from "./Context/MessagesContext";
import NavigationSidebar from "./Components/NavigationSidebar/NavigationSidebar";
import WhatsAppSidebar from "./Components/WhatsAppSidebar/WhatsAppSidebar";
import ChatScreen from "./Screens/ChatScreen";
import GroupChatScreen from "./Screens/GroupChatScreen";
import ContactProfileScreen from "./Screens/ContactProfileScreen";
import GroupProfileScreen from "./Screens/GroupProfileScreen";
import LoginScreen from "./Screens/LoginScreen";
import RegisterScreen from "./Screens/RegisterScreen";
import "./App.css";

function ProtectedLayout() {
    const location = useLocation();
    const { cargarDatosIniciales, activeSection } = useContext(MessagesContext);
    const token = localStorage.getItem("auth_token");

    const [navOpen, setNavOpen] = useState(false);

    useEffect(() => {
        if (token) {
            cargarDatosIniciales();
        }
    }, [token]);

    // Cierra el menú al navegar a otra ruta o al cambiar de sección (Chats/Grupos)
    useEffect(() => {
        setNavOpen(false);
    }, [location.pathname, activeSection]);

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    const isChatOpen =
        location.pathname.startsWith("/contact/") ||
        location.pathname.startsWith("/group/");

    // Cierra el menú con cualquier clic útil (incluso si no cambia ruta ni sección)
    const handleLayoutClick = (e) => {
        if (!navOpen) return;

        // El botón ☰ ya hace su propio toggle
        if (e.target.closest(".hamburger-btn")) return;

        const item = e.target.closest(".navigation-sidebar button, .navigation-sidebar a");

        if (item) {
            // Elementos con data-keep-nav (p. ej. cerrar sesión) no cierran el menú
            if (!item.hasAttribute("data-keep-nav")) setNavOpen(false);
            return;
        }

        // Clic fuera del menú (lista, buscador, fondo oscuro) → cerrar
        if (!e.target.closest(".navigation-sidebar")) {
            setNavOpen(false);
        }
    };

    return (
        <div
            className={`app-container ${isChatOpen ? "chat-open" : ""} ${navOpen ? "nav-open" : ""}`}
            onClick={handleLayoutClick}
        >
            <NavigationSidebar />
            <WhatsAppSidebar onToggleNav={() => setNavOpen((prev) => !prev)} />

            <div className="contenido-Chat">
                <Routes>
                    <Route
                        path="/"
                        element={
                            <div className="welcome-screen">
                                <h2>Selecciona un contacto o grupo para chatear</h2>
                            </div>
                        }
                    />
                    <Route path="/contact/:contact_id" element={<ChatScreen />} />
                    <Route path="/contact/:contact_id/profile" element={<ContactProfileScreen />} />
                    <Route path="/group/:group_id" element={<GroupChatScreen />} />
                    <Route path="/group/:group_id/info" element={<GroupProfileScreen />} />
                </Routes>
            </div>
        </div>
    );
}

export default function App() {
    return (
        <MessagesProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<LoginScreen />} />
                    <Route path="/register" element={<RegisterScreen />} />
                    <Route path="/*" element={<ProtectedLayout />} />
                </Routes>
            </BrowserRouter>
        </MessagesProvider>
    );
}
