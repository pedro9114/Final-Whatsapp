import { useState } from "react";
import { Link } from "react-router";
import { registerUser } from "../services/api";

export default function RegisterScreen() {
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);
        try {
            const response = await registerUser({ nombre, email, password });
            setSuccess(response.message || "Registro exitoso. Revisa tu correo para verificar tu cuenta.");
            setNombre("");
            setEmail("");
            setPassword("");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#111b21", color: "#e9edef", padding: "16px" }}>
            <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: "400px", backgroundColor: "#202c33", padding: "32px", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <h2 style={{ margin: 0, textAlign: "center", color: "#00a884" }}>Crear Cuenta</h2>
                {error && <div style={{ backgroundColor: "#5c1f24", color: "#ffb4ab", padding: "10px", borderRadius: "6px", fontSize: "14px" }}>{error}</div>}
                {success && <div style={{ backgroundColor: "#124d3b", color: "#a7f3d0", padding: "10px", borderRadius: "6px", fontSize: "14px" }}>{success}</div>}

                <input
                    type="text"
                    placeholder="Nombre completo"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                    style={{ padding: "12px", borderRadius: "8px", border: "none", backgroundColor: "#2a3942", color: "#e9edef" }}
                />
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ padding: "12px", borderRadius: "8px", border: "none", backgroundColor: "#2a3942", color: "#e9edef" }}
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ padding: "12px", borderRadius: "8px", border: "none", backgroundColor: "#2a3942", color: "#e9edef" }}
                />
                <button
                    type="submit"
                    disabled={loading}
                    style={{ padding: "12px", borderRadius: "8px", border: "none", backgroundColor: "#00a884", color: "#111b21", fontWeight: "bold", cursor: "pointer" }}
                >
                    {loading ? "Registrando..." : "Registrarse"}
                </button>
                <p style={{ margin: 0, textAlign: "center", fontSize: "14px", color: "#8696a0" }}>
                    ¿Ya tienes cuenta? <Link to="/login" style={{ color: "#00a884" }}>Inicia sesión</Link>
                </p>
            </form>
        </div>
    );
}