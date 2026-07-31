import { useState } from "react";


export function useMessages(mensajesIniciales = []) {
    const [listaMensajes, setListaMensajes] = useState(mensajesIniciales);

    const crearMensaje = (content, isMe) => {
        const nuevoMensaje = {
            id: listaMensajes.length + 1,
            sendByMe: isMe,
            content: content
        };
        setListaMensajes([...listaMensajes, nuevoMensaje]);
    };

    const eliminarTodosLosMensajes = () => {
        setListaMensajes([]);
    }

    const eliminarMensajePorId = (mensajeId) => {
        const nuevalista = listaMensajes.filter(mensaje => mensaje.id !== mensajeId);
        setListaMensajes (nuevalista);
    }

    

    return { listaMensajes, crearMensaje, eliminarTodosLosMensajes , eliminarMensajePorId };
}