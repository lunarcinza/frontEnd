import "../assets/css/global.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputFild from "./inputFild";

export default function SenhaForm() {
    const [email, setEmail] = useState("");
    const [erro, setErro] = useState("");
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();

        console.log("Email digitado:", email);

        if (!email) {
            setErro("Informe o e-mail");
            return;
        }

        const usuarioSalvo = JSON.parse(
            localStorage.getItem("usuario")
        );

        if (!usuarioSalvo) {
            setErro("Nenhum usuário cadastrado");
            return;
        }

        if (
            email.trim().toLowerCase() !==
            usuarioSalvo.email.trim().toLowerCase()
        ) {
            setErro("E-mail não encontrado");
            return;
        }

        setErro("");
        navigate("/novasenha");
    }

    return (
        <div className="form">
            <div>
                <h1>Esqueci2 minha senha</h1>

                <p>
                    Informe seu e-mail para enviarmos o link
                    para redefinir sua senha.
                </p>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">
                        Endereço de e-mail
                    </label>

                    <InputFild
                        name="email"
                        id="email"
                        type="email"
                        placeholder="user@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    {erro && <p>{erro}</p>}

                    <button type="submit">
                        Enviar
                    </button>
                </form>
            </div>
        </div>
    );
}