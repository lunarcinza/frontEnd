import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputFild from "./inputFild";

export default function RecuperarSenha() {
    const [senha, setSenha] = useState("");
    const [repitaSenha, setRepitaSenha] = useState("");
    const [erro, setErro] = useState("");

    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();

        if (!senha || !repitaSenha) {
            setErro("Preencha todos os campos");
            return;
        }

        if (senha !== repitaSenha) {
            setErro("As senhas não coincidem");
            return;
        }

        const usuario = JSON.parse(
            localStorage.getItem("usuario")
        );

        if (!usuario) {
            setErro("Nenhum usuário encontrado");
            return;
        }

        usuario.password = senha;

        localStorage.setItem(
            "usuario",
            JSON.stringify(usuario)
        );

        alert("Senha alterada com sucesso!");
        navigate("/");
    }

    return (
        <div className="form">
            <div>
                <h1>Nova Senha</h1>

                <p>
                    Informe abaixo sua nova senha.
                </p>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="senha">
                        Senha
                    </label>

                    <InputFild
                        name="senha"
                        id="senha"
                        type="password"
                        value={senha}
                        onChange={(e) =>
                            setSenha(e.target.value)
                        }
                    />

                    <label htmlFor="repitasenha">
                        Repita a Senha
                    </label>

                    <InputFild
                        name="repitasenha"
                        id="repitasenha"
                        type="password"
                        value={repitaSenha}
                        onChange={(e) =>
                            setRepitaSenha(e.target.value)
                        }
                    />

                    {erro && <p>{erro}</p>}

                    <button type="submit">
                        Salvar
                    </button>
                </form>
            </div>
        </div>
    );
}