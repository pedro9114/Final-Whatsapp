import { useContext, useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { MessagesContext } from "../Context/MessagesContext";
import {
    getGroupById,
    updateGroupMemberRole,
    removeGroupMember
} from "../services/api";
import "./ChatScreen.css";

export default function GroupProfileScreen() {
    const { group_id } = useParams();
    const { handleUpdateGroup, handleDeleteGroup, handleAddMemberToGroup, refreshAll } = useContext(MessagesContext);
    const [groupData, setGroupData] = useState(null);
    const [loading, setLoading] = useState(true);

    const [editName, setEditName] = useState("");
    const [editDesc, setEditDesc] = useState("");
    const [memberEmail, setMemberEmail] = useState("");
    const [feedback, setFeedback] = useState("");
    const navigate = useNavigate();

    const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
    const myUserId = String(currentUser.id || currentUser._id || "");

    const fetchGroupDetail = async (updateFormFields = false) => {
        try {
            const data = await getGroupById(group_id);
            setGroupData(data);
            if (updateFormFields) {
                setEditName(data.group.nombre);
                setEditDesc(data.group.descripcion || "");
            }
        } catch (err) {
            console.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchGroupDetail(true);
    }, [group_id]);

    const onUpdateGroup = async (e) => {
        e.preventDefault();
        setFeedback("");
        try {
            await handleUpdateGroup(group_id, { nombre: editName, descripcion: editDesc });
            await fetchGroupDetail(true);
            setFeedback("Datos del grupo actualizados.");
        } catch (err) {
            setFeedback(err.message);
        }
    };

    const onAddMember = async (e) => {
        e.preventDefault();
        setFeedback("");
        try {
            await handleAddMemberToGroup(group_id, memberEmail);
            setMemberEmail("");
            await fetchGroupDetail(false);
            setFeedback("Miembro agregado al grupo.");
        } catch (err) {
            setFeedback(err.message);
        }
    };

    const onChangeRole = async (memberId, newRole) => {
        setFeedback("");
        try {
            await updateGroupMemberRole(group_id, memberId, newRole);
            await fetchGroupDetail(false);
            if (refreshAll) await refreshAll();
            setFeedback("Rol actualizado.");
        } catch (err) {
            setFeedback(err.message);
        }
    };

    const onRemoveMember = async (memberId, memberName) => {
        if (!confirm(`¿Quitar a ${memberName} del grupo?`)) return;
        setFeedback("");
        try {
            await removeGroupMember(group_id, memberId);
            await fetchGroupDetail(false);
            setFeedback("Miembro eliminado del grupo.");
        } catch (err) {
            setFeedback(err.message);
        }
    };

    const onDeleteGroup = async () => {
        if (!confirm("¿Seguro que deseas eliminar este grupo por completo?")) return;
        try {
            await handleDeleteGroup(group_id);
            navigate("/");
        } catch (err) {
            alert(err.message);
        }
    };

    if (loading) {
        return (
            <div className="chatscreen-container" style={{ backgroundColor: "#0b141a", color: "#e9edef" }}>
                <p style={{ padding: "24px", color: "#8696a0" }}>Cargando información del grupo...</p>
            </div>
        );
    }

    if (!groupData) {
        return (
            <div className="error-screen">
                <h2>Grupo no encontrado.</h2>
                <Link to="/">Volver al inicio</Link>
            </div>
        );
    }

    const canManage = groupData.my_role === "owner" || groupData.my_role === "admin";
    const isOwner = groupData.my_role === "owner";

    return (
        <div className="chatscreen-container" style={{ backgroundColor: "#0b141a", color: "#e9edef", overflowY: "auto" }}>
            <div className="chat-header" style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                <Link
                    to={`/group/${group_id}`}
                    style={{ textDecoration: "none", color: "#aebac1", fontSize: "20px", lineHeight: 1 }}
                    title="Volver al chat del grupo"
                >
                    ✕
                </Link>
                <h1 style={{ fontSize: "16px", margin: 0, fontWeight: "500" }}>Info. del grupo</h1>
            </div>

            <div style={{ maxWidth: "560px", width: "100%", margin: "0 auto", padding: "32px 20px", display: "flex", flexDirection: "column", gap: "16px" }}>
                {/* Cabecera visual estilo Info del contacto */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                    <div style={{ width: "120px", height: "120px", borderRadius: "50%", backgroundColor: "#667781" }}></div>
                    <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "600" }}>{groupData.group.nombre}</h2>
                    <span style={{ color: "#8696a0", fontSize: "14px" }}>
                        Grupo · {groupData.members?.length || 0} miembros
                    </span>
                </div>

                {feedback && (
                    <div style={{ padding: "10px 14px", borderRadius: "8px", backgroundColor: "#103629", color: "#00a884", fontSize: "13px", textAlign: "center" }}>
                        {feedback}
                    </div>
                )}

                {/* Tarjeta Descripción / Edición */}
                <div style={{ backgroundColor: "#111b21", border: "1px solid #202c33", borderRadius: "10px", padding: "16px" }}>
                    <small style={{ color: "#8696a0", display: "block", marginBottom: "6px" }}>Descripción del grupo</small>
                    {canManage ? (
                        <form onSubmit={onUpdateGroup} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            <input
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                placeholder="Nombre del grupo"
                                required
                                style={{ padding: "10px", borderRadius: "6px", border: "none", backgroundColor: "#202c33", color: "#e9edef" }}
                            />
                            <input
                                type="text"
                                value={editDesc}
                                onChange={(e) => setEditDesc(e.target.value)}
                                placeholder="Añade una descripción del grupo"
                                style={{ padding: "10px", borderRadius: "6px", border: "none", backgroundColor: "#202c33", color: "#e9edef" }}
                            />
                            <button
                                type="submit"
                                style={{ alignSelf: "flex-end", padding: "8px 16px", backgroundColor: "#00a884", color: "#111b21", border: "none", borderRadius: "6px", fontWeight: "600", cursor: "pointer", fontSize: "13px" }}
                            >
                                Guardar cambios
                            </button>
                        </form>
                    ) : (
                        <p style={{ margin: 0, fontSize: "15px" }}>
                            {groupData.group.descripcion || "Sin descripción"}
                        </p>
                    )}
                </div>

                {/* Tarjeta Miembros y Roles */}
                <div style={{ backgroundColor: "#111b21", border: "1px solid #202c33", borderRadius: "10px", padding: "16px", display: "flex", flexDirection: "column", gap: "14px" }}>
                    <small style={{ color: "#8696a0" }}>{groupData.members.length} miembros</small>

                    {canManage && (
                        <form onSubmit={onAddMember} style={{ display: "flex", gap: "8px" }}>
                            <input
                                type="email"
                                placeholder="Email del usuario a agregar"
                                value={memberEmail}
                                onChange={(e) => setMemberEmail(e.target.value)}
                                required
                                style={{ flex: 1, padding: "10px", borderRadius: "6px", border: "none", backgroundColor: "#202c33", color: "#e9edef", fontSize: "13px" }}
                            />
                            <button
                                type="submit"
                                style={{ padding: "10px 14px", backgroundColor: "#00a884", color: "#111b21", border: "none", borderRadius: "6px", fontWeight: "600", cursor: "pointer", fontSize: "13px" }}
                            >
                                + Añadir
                            </button>
                        </form>
                    )}

                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        {groupData.members.map((m) => {
                            const memberUserId = String(m.fk_id_usuario?._id || m.fk_id_usuario || "");
                            const isSelf = memberUserId === myUserId;
                            const canEditThisMember = canManage && !isSelf && (isOwner || m.rol !== "owner");

                            return (
                                <div
                                    key={m._id}
                                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "8px 0", borderBottom: "1px solid #202c33" }}
                                >
                                    <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
                                        <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "#3b4a54", flexShrink: 0 }}></div>
                                        <div style={{ minWidth: 0 }}>
                                            <div style={{ fontSize: "14px", fontWeight: "500" }}>
                                                {m.fk_id_usuario?.nombre || "Usuario"} {isSelf && "(Tú)"}
                                            </div>
                                            <small style={{ color: "#8696a0", fontSize: "12px" }}>{m.fk_id_usuario?.email}</small>
                                        </div>
                                    </div>

                                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                                        {canEditThisMember ? (
                                            <>
                                                <select
                                                    value={m.rol}
                                                    onChange={(e) => onChangeRole(m._id, e.target.value)}
                                                    style={{ padding: "4px 8px", borderRadius: "6px", backgroundColor: "#202c33", color: "#00a884", border: "1px solid #2a3942", fontSize: "12px" }}
                                                >
                                                    <option value="user">user</option>
                                                    <option value="admin">admin</option>
                                                    {isOwner && <option value="owner">owner</option>}
                                                </select>
                                                {m.rol !== "owner" && (
                                                    <button
                                                        type="button"
                                                        onClick={() => onRemoveMember(m._id, m.fk_id_usuario?.nombre || "este usuario")}
                                                        style={{ padding: "4px 8px", backgroundColor: "#5c1f24", color: "#ffb4ab", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "12px" }}
                                                    >
                                                        Quitar
                                                    </button>
                                                )}
                                            </>
                                        ) : (
                                            <span style={{ padding: "3px 8px", borderRadius: "6px", backgroundColor: "#202c33", color: "#00a884", fontSize: "12px" }}>
                                                {m.rol}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Botón eliminar grupo solo para el owner */}
                {isOwner && (
                    <button
                        onClick={onDeleteGroup}
                        style={{ padding: "12px", backgroundColor: "#111b21", color: "#f15c6d", border: "1px solid #202c33", borderRadius: "10px", cursor: "pointer", fontSize: "14px", fontWeight: "500" }}
                    >
                        Eliminar grupo
                    </button>
                )}
            </div>
        </div>
    );
}