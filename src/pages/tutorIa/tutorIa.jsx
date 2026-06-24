import { useState } from "react";
import Navbar from "../../components/navBar";
import "../../assets/css/global.css";

export default function TutorIA() {
    const [input, setInput] = useState("");
    const [mensagens, setMensagens] = useState([]);
    const [loading, setLoading] = useState(false);

    const usuario = JSON.parse(
        localStorage.getItem("usuario")
    );

    const nomeUsuario = usuario?.name || "Aluno";

    async function perguntar(e) {
        e.preventDefault();

        if (!input.trim()) return;

        const pergunta = input;

        setMensagens((prev) => [
            ...prev,
            {
                tipo: "usuario",
                texto: pergunta
            }
        ]);

        setInput("");
        setLoading(true);

        try {
            const res = await fetch(
                "https://api.open-meteo.com/v1/forecast?latitude=-27.6&longitude=-48.5&current_weather=true"
            );

            if (!res.ok) {
                throw new Error();
            }

            const data = await res.json();

            setMensagens((prev) => [
                ...prev,
                {
                    tipo: "ia",
                    texto: `A temperatura atual é ${data.current_weather.temperature}°C com vento de ${data.current_weather.windspeed} km/h.`
                }
            ]);
        } catch {
            setMensagens((prev) => [
                ...prev,
                {
                    tipo: "ia",
                    texto: "Ocorreu um erro ao consultar a IA."
                }
            ]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <Navbar />

            <div className="tutor-container">
                <div className="chat-area">

                    {mensagens.map((msg, index) => (
                        <div
                            key={index}
                            className={`mensagem ${msg.tipo}`}
                        >
                            {msg.tipo === "usuario" ? (
                                <>
                                    <div className="avatar-user">
                                        {nomeUsuario
                                            .charAt(0)
                                            .toUpperCase()}
                                    </div>

                                    <div>
                                        <h4>{nomeUsuario}</h4>
                                        <p>{msg.texto}</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="avatar-ia">
                                        🤖
                                    </div>

                                    <div>
                                        <h4>Tutor IA</h4>
                                        <p>{msg.texto}</p>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}

                    {loading && (
                        <div className="mensagem ia">
                            <div className="avatar-ia">
                                🤖
                            </div>

                            <div>
                                <h4>Tutor IA</h4>
                                <p>Consultando...</p>
                            </div>
                        </div>
                    )}
                </div>

                <form
                    className="chat-input"
                    onSubmit={perguntar}
                >
                    <input
                        type="text"
                        value={input}
                        onChange={(e) =>
                            setInput(e.target.value)
                        }
                        placeholder="Pergunte alguma coisa"
                    />

                    <button type="submit">
                        ↑
                    </button>
                </form>

                <p className="footer-text">
                    O Tutor pode cometer erros.
                    Considere verificar informações
                    importantes.
                </p>
            </div>
        </>
    );
}