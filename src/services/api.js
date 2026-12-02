const API_URL = import.meta.env.VITE_API_URL || "https://backend-whatsapp-gamma.vercel.app";

const getAuthHeaders = () => {
    const token = localStorage.getItem("auth_token");
    return {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
    };
};


export async function registerUser({ nombre, email, password }) {
    const res = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al registrarse");
    return data;
}

export async function loginUser({ email, password }) {
    const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Credenciales inválidas");
    return data; // { ok, data: { auth_token, user: { id, nombre, email } } }
}


export async function getMyContacts() {
    const res = await fetch(`${API_URL}/api/contacts`, {
        headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al obtener contactos");
    return data.data.contacts;
}

export async function addContact(email) {
    const res = await fetch(`${API_URL}/api/contacts`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ email })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al agregar contacto");
    return data.data;
}

export async function removeContact(contactId) {
    const res = await fetch(`${API_URL}/api/contacts/${contactId}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al eliminar contacto");
    return data;
}


export async function getDirectMessages(receptorId) {
    const res = await fetch(`${API_URL}/api/messages/${receptorId}`, {
        headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al cargar mensajes");
    return data.data.messages;
}

export async function sendDirectMessage(receptorId, contenido) {
    const res = await fetch(`${API_URL}/api/messages/${receptorId}`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ contenido })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al enviar mensaje");
    return data.data.message;
}


export async function getUserGroups() {
    const res = await fetch(`${API_URL}/api/groups`, {
        headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al obtener grupos");
    return data.data.groups;
}

export async function createGroup({ nombre, descripcion }) {
    const res = await fetch(`${API_URL}/api/groups`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ nombre, descripcion })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al crear grupo");
    return data.data.group;
}

export async function getGroupById(groupId) {
    const res = await fetch(`${API_URL}/api/groups/${groupId}`, {
        headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al obtener detalle del grupo");
    return data.data; // { group, my_role, members, messages }
}

export async function updateGroup(groupId, { nombre, descripcion }) {
    const res = await fetch(`${API_URL}/api/groups/${groupId}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify({ nombre, descripcion })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al actualizar grupo");
    return data.data.group;
}

export async function deleteGroup(groupId) {
    const res = await fetch(`${API_URL}/api/groups/${groupId}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al eliminar grupo");
    return data;
}

export async function addMemberToGroup(groupId, email) {
    const res = await fetch(`${API_URL}/api/groups/${groupId}/members`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ email })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al agregar miembro");
    return data.data.member;
}

export async function sendGroupMessage(groupId, contenido) {
    const res = await fetch(`${API_URL}/api/groups/${groupId}/messages`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ contenido })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al enviar mensaje al grupo");
    return data.data.message;
}

export async function deleteDirectMessage(messageId) {
    const res = await fetch(`${API_URL}/api/messages/${messageId}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al eliminar mensaje");
    return data;
}

export async function deleteGroupMessage(groupId, messageId) {
    const res = await fetch(`${API_URL}/api/groups/${groupId}/messages/${messageId}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al eliminar mensaje del grupo");
    return data;
}

export async function updateGroupMemberRole(groupId, memberId, rol) {
    const res = await fetch(`${API_URL}/api/groups/${groupId}/members/${memberId}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify({ rol })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al cambiar rol");
    return data;
}

export async function removeGroupMember(groupId, memberId) {
    const res = await fetch(`${API_URL}/api/groups/${groupId}/members/${memberId}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al eliminar miembro");
    return data;
}