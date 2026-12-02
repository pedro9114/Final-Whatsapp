import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { loginUser } from "../services/api";

export default function LoginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const response = await loginUser({ email, password });
            localStorage.setItem("auth_token", response.data.auth_token);
            localStorage.setItem("user", JSON.stringify(response.data.user));
            navigate("/");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#111b21", color: "#e9edef", padding: "16px" }}>
            <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: "400px", backgroundColor: "#202c33", padding: "32px", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <h2 style={{ margin: 0, textAlign: "center", color: "#00a884" }}>WhatsApp Web - Iniciar Sesión</h2>
                {error && <div style={{ backgroundColor: "#5c1f24", color: "#ffb4ab", padding: "10px", borderRadius: "6px", fontSize: "14px" }}>{error}</div>}
                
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
                    {loading ? "Ingresando..." : "Ingresar"}
                </button>
                <p style={{ margin: 0, textAlign: "center", fontSize: "14px", color: "#8696a0" }}>
                    ¿No tienes cuenta? <Link to="/register" style={{ color: "#00a884" }}>Regístrate aquí</Link>
                </p>
            </form>
        </div>
    );
}