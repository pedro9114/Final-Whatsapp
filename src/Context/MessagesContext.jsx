import { createContext, useState, useEffect } from "react";
import {
    getMyContacts,
    addContact,
    removeContact,
    getUserGroups,
    createGroup,
    updateGroup,
    deleteGroup,
    addMemberToGroup
} from "../services/api";

export const MessagesContext = createContext();

export function MessagesProvider({ children }) {
    const [contacts, setContacts] = useState([]);
    const [groups, setGroups] = useState([]);
    const [activeSection, setActiveSection] = useState("contacts"); // "contacts" | "groups"
    const [loadingData, setLoadingData] = useState(false);

    const cargarDatosIniciales = async () => {
        const token = localStorage.getItem("auth_token");
        if (!token) return;
        setLoadingData(true);
        try {
            const [contactsData, groupsData] = await Promise.all([
                getMyContacts(),
                getUserGroups()
            ]);
            // Mapeamos cada contacto poblado desde fk_id_contacto
            const mappedContacts = contactsData
                .filter((c) => c.fk_id_contacto)
                .map((c) => ({
                    relationId: c._id,
                    id: c.fk_id_contacto._id,
                    nombre: c.fk_id_contacto.nombre,
                    email: c.fk_id_contacto.email
                }));
            setContacts(mappedContacts);

            // Mapeamos cada grupo desde { member_id, rol, group }
            const mappedGroups = groupsData
                .filter((g) => g.group)
                .map((g) => ({
                    memberId: g.member_id,
                    rol: g.rol,
                    id: g.group._id,
                    nombre: g.group.nombre,
                    descripcion: g.group.descripcion || ""
                }));
            setGroups(mappedGroups);
        } catch (error) {
            console.error("Error cargando datos:", error.message);
        } finally {
            setLoadingData(false);
        }
    };

    useEffect(() => {
        cargarDatosIniciales();
    }, []);

    const handleAddContact = async (email) => {
        await addContact(email);
        await cargarDatosIniciales();
    };

    const handleRemoveContact = async (contactUserId) => {
        await removeContact(contactUserId);
        setContacts((prev) => prev.filter((c) => c.id !== contactUserId));
    };

    const handleCreateGroup = async ({ nombre, descripcion }) => {
        await createGroup({ nombre, descripcion });
        await cargarDatosIniciales();
    };

    const handleUpdateGroup = async (groupId, { nombre, descripcion }) => {
        await updateGroup(groupId, { nombre, descripcion });
        await cargarDatosIniciales();
    };

    const handleDeleteGroup = async (groupId) => {
        await deleteGroup(groupId);
        setGroups((prev) => prev.filter((g) => g.id !== groupId));
    };

    const handleAddMemberToGroup = async (groupId, email) => {
        await addMemberToGroup(groupId, email);
    };

    return (
        <MessagesContext.Provider
            value={{
                contacts,
                groups,
                activeSection,
                setActiveSection,
                loadingData,
                cargarDatosIniciales,
                handleAddContact,
                handleRemoveContact,
                handleCreateGroup,
                handleUpdateGroup,
                handleDeleteGroup,
                handleAddMemberToGroup
            }}
        >
            {children}
        </MessagesContext.Provider>
    );
}