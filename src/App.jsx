import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { MessagesProvider } from "./Context/MessagesContext";
import NavigationSidebar from "./Components/NavigationSidebar/NavigationSidebar";
import WhatsAppSidebar from "./Components/WhatsAppSidebar/WhatsAppSidebar";
import ChatScreen from "./Screens/ChatScreen";
import ContactProfileScreen from "./Screens/ContactProfileScreen";
import "./App.css";

function AppContent() {
  const location = useLocation();
  // Verifica si el usuario navegó dentro de un contacto
  const isChatOpen = location.pathname.startsWith("/contact/");

  return (
    <div className={`app-container ${isChatOpen ? "chat-open" : ""}`}>
      <NavigationSidebar />
      <WhatsAppSidebar /> {/* 👈 Corregido con A mayúscula */}

      <div className="contenido-Chat">
        <Routes>
          <Route 
            path="/" 
            element={
              <div className="welcome-screen">
                <h2>Selecciona un contacto para chatear</h2>
              </div>
            } 
          />
          <Route path="/contact/:contact_id" element={<ChatScreen />} />
          <Route path="/contact/:contact_id/profile" element={<ContactProfileScreen />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MessagesProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </MessagesProvider>
  );
}