import InputFild from "./inputFild";
import "../assets/css/global.css";

export default function SenhaForm() {
    return (
        <div className="form">
            <div>
                <h1>Esqueci2 minha senha</h1>

                <p>
                    Informe seu e-mail para enviarmos o link
                    para redefinir sua senha.
                </p>

                <form>
                    <label htmlFor="email">
                        Endereço de e-mail
                    </label>

                    <InputFild
                        name="email"
                        id="email"
                        type="email"
                        placeholder="user@email.com"
                    />

                    <button type="submit">
                        Enviar
                    </button>
                </form>
            </div>
        </div>
    );
}