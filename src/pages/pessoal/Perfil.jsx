import { useEffect, useState } from "react";
import Navbar from "../../components/navBar";
import "../../assets/css/global.css"

export default function Perfil() {
    const [usuario, setUsuario] = useState(null);

    useEffect(() => {
        const usuarioSalvo = JSON.parse(
            localStorage.getItem("usuario")
        );

        setUsuario(usuarioSalvo);
    }, []);

    if (!usuario) {
        return (
            <>
                <Navbar />
                <div className="empty-state">
                    <div className="empty-icon">👤</div>
                    <h2>Nenhum usuário encontrado</h2>
                    <p>
                        Não localizamos seus dados. Faça login ou crie
                        uma conta para acessar seu perfil.
                    </p>
                </div>
            </>
        );
    }

    const iniciais = usuario.name
        ? usuario.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()
        : "U";

return (
    <>
        <Navbar />

        <div className="perfil">

            <div className="perfil-header">

                <div className="perfil-avatar">
                    {usuario.name?.charAt(0).toUpperCase()}
                </div>

                <div className="perfil-info">
                    <h1>{usuario.name}</h1>
                    <p>Engenharia de Software • 3º Ano</p>
                </div>

            </div>

            <div className="perfil-tabs">
                <div className="perfil-tab active">
                    Dados Pessoais
                </div>

                <div className="perfil-tab">
                    Configurações
                </div>

                <div className="perfil-tab">
                    Segurança
                </div>
            </div>

            <div className="perfil-card">

                <div className="perfil-row">
                    <div className="perfil-label">
                        Nome Completo
                    </div>

                    <div className="perfil-value">
                        {usuario.name}
                    </div>
                </div>

                <div className="perfil-row">
                    <div className="perfil-label">
                        Nome de Preferência
                    </div>

                    <div className="perfil-value">
                        {usuario.name}
                    </div>
                </div>

                <div className="perfil-row">
                    <div className="perfil-label">
                        Endereço de E-mail
                    </div>

                    <div className="perfil-value">
                        {usuario.email}
                    </div>
                </div>

                <div className="perfil-row">
                    <div className="perfil-label">
                        Número de Telefone
                    </div>

                    <div className="perfil-value">
                        {usuario.telephone || "Não informado"}
                    </div>
                </div>

            </div>

        </div>
    </>
);
}
