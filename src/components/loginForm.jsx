import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputFild from "./inputFild";
import { Link } from "react-router-dom";
import "../assets/css/global.css"
function LoginForm() {

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !senha) {
        setErro("Preencha todos os campos");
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
        email === usuarioSalvo.email &&
        senha === usuarioSalvo.password
    ) {
        localStorage.setItem(
            "usuarioLogado",
            JSON.stringify(usuarioSalvo)
        );

        navigate("/dash");
    } else {
        setErro("E-mail ou senha incorretos");
    }
  }


  return (
    <div className="form">
      <div>
        <h1>Bem-vindo de volta</h1>

        <p>
          Por favor, insira suas credenciais
          para acessar seu painel acadêmico
        </p>

        <form onSubmit={handleSubmit}>

          <InputFild
            label="Endereço de e-mail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@email.com"
          />

          <InputFild
            label="Senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Senha"
          />
          <Link to ="/recuperarSenha"> esqueceu sua senha?</Link> 
          {erro && <p style={{color:"red"}}>{erro}</p>}

          <button type="submit">
            Entrar
          </button>

        </form>

        <p>
          Não possui uma conta?{" "}
          <Link to="/cadastro">
            Fazer cadastro
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginForm;