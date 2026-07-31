import { createContext, useState } from "react";
import { contactsList as initialContacts } from "../data/contactData";

export const MessagesContext = createContext();

export function MessagesProvider({ children }) {
    const [contacts, setContacts] = useState(initialContacts);

    const agregarMensaje = (contactId, nuevoTexto, sendByMe = true) => {
        setContacts((prevContacts) =>
            prevContacts.map((contacto) => {
                if (contacto.id === Number(contactId)) {
                    const nuevoMensajeObj = {
                        id: Date.now(),
                        sendByMe: sendByMe,
                        content: nuevoTexto
                    };
                    return {
                        ...contacto,
                        messages: [...contacto.messages, nuevoMensajeObj]
                    };
                }
                return contacto;
            })
        );
    };

    const eliminarMensaje = (contactId, messageId) => {
        setContacts((prevContacts) =>
            prevContacts.map((contacto) => {
                if (contacto.id === Number(contactId)) {
                    return {
                        ...contacto,
                        messages: contacto.messages.filter((m) => m.id !== messageId)
                    };
                }
                return contacto;
            })
        );
    };

    const marcarComoLeido = (contactId) => {
        setContacts((prevContacts) =>
            prevContacts.map((contacto) => {
                if (contacto.id === Number(contactId) && contacto.mensajesSinVer > 0) {
                    return {
                        ...contacto,
                        mensajesSinVer: 0
                    };
                }
                return contacto;
            })
        );
    };

    return (
        <MessagesContext.Provider value={{ contacts, agregarMensaje, eliminarMensaje, marcarComoLeido }}>
            {children}
        </MessagesContext.Provider>
    );
}