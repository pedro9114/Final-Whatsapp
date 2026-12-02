import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import Messages from "../Components/Messages/Messages";
import Avatar from "../Components/Avatar/Avatar";
import { getGroupById, sendGroupMessage, deleteGroupMessage } from "../services/api";
import "./ChatScreen.css";

export default function GroupChatScreen() {
    const { group_id } = useParams();
    const [groupData, setGroupData] = useState(null);
    const [mensajes, setMensajes] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchGroupDetail = async () => {
        try {
            const data = await getGroupById(group_id);
            setGroupData(data);
            setMensajes(data.messages || []);
        } catch (err) {
            console.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchGroupDetail();

        const interval = setInterval(() => {
            fetchGroupDetail();
        }, 4000);

        return () => clearInterval(interval);
    }, [group_id]);

    const handleSend = async (contenido) => {
        await sendGroupMessage(group_id, contenido);
        await fetchGroupDetail();
    };

    const handleDeleteMessage = async (messageId) => {
        if (!confirm("¿Eliminar este mensaje del grupo?")) return;
        try {
            await deleteGroupMessage(group_id, messageId);
            await fetchGroupDetail();
        } catch (err) {
            alert(err.message);
        }
    };

    if (loading) return <p style={{ padding: "20px", color: "#8696a0" }}>Cargando grupo...</p>;
    if (!groupData) return <div className="error-screen"><h2>Grupo no encontrado.</h2><Link to="/">Volver</Link></div>;

    return (
        <div className="chatscreen-container">
            <div className="chat-header">
                <Link to="/" className="mobile-back-btn" title="Volver a chats">←</Link>

                <Link
                    to={`/group/${group_id}/info`}
                    style={{ textDecoration: "none", color: "inherit", display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}
                    title="Ver información del grupo"
                >
                    <Avatar type="group" size={40} />
                    <div className="chat-contact-info">
                        <h1 style={{ fontSize: "16px", margin: 0 }}>{groupData.group.nombre}</h1>
                        <small>{groupData.members?.length || 0} miembros — {groupData.group.descripcion}</small>
                    </div>
                </Link>

                <div className="chat-header-actions" style={{ marginLeft: "auto", flexShrink: 0 }}>
                    <Link
                        to={`/group/${group_id}/info`}
                        style={{ textDecoration: "none", padding: "6px 12px", backgroundColor: "#2a3942", color: "#e9edef", borderRadius: "6px", fontSize: "12px" }}
                    >
                        Info. del grupo
                    </Link>
                </div>
            </div>

            <Messages
                mensajes={mensajes}
                onSendMessage={handleSend}
                onDeleteMessage={handleDeleteMessage}
                isGroup={true}
            />
        </div>
    );
}