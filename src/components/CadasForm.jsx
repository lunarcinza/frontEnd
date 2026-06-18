import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import InputFild from "../components/inputFild";

export default function CadasForm() {

const [name, setName] = useState('');
const [telephone, setTelephone] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const navigate = useNavigate();
function handleSubmit(e) {
    e.preventDefault();
    
    if (!name || !telephone || !email || !password) {
        alert("Preencha todos os campos");
        return;
    }
    navigate("/");
    const usuario = {
        name,
        telephone,
        email,
        password
    };

    localStorage.setItem(
        "usuario",
        JSON.stringify(usuario)
    );
    console.log(JSON.parse(localStorage.getItem("usuario")));
    alert("Cadastro realizado com sucesso!");
}

return (
    <div className="form">
        <div>
            <h1>Cadastre-se!</h1>

            <p>
                Passo 2 de 2.
                Por favor, insira seus dados para finalizar e prosseguir.
            </p>

            <form onSubmit={handleSubmit}>

                <InputFild
                    label="Nome"
                    type="text"
                    value={name}
                    placeholder="Insira seu nome completo..."
                    onChange={(e) => setName(e.target.value)}
                    name="name"
                    id="name"
                />

                <InputFild
                    label="Telefone"
                    type="tel"
                    value={telephone}
                    placeholder="Insira seu telefone..."
                    onChange={(e) => setTelephone(e.target.value)}
                    name="telephone"
                    id="telephone"
                />

                <InputFild
                    label="Endereço de e-mail"
                    type="email"
                    value={email}
                    placeholder="user@email.com"
                    onChange={(e) => setEmail(e.target.value)}
                    name="email"
                    id="email"
                />

                <InputFild
                    label="Senha"
                    type="password"
                    value={password}
                    placeholder="********"
                    onChange={(e) => setPassword(e.target.value)}
                    name="password"
                    id="password"
                />

                <button type="submit">
                    Avançar
                </button>

                <p>
                    Já possui uma conta?{" "}
                    <Link to="/">
                        Entrar
                    </Link>
                </p>

            </form>
        </div>
    </div>
);


}
