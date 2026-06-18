import InputFild from "./inputFild"
export default function RecuperarSenha(){
    return(
        <div class="form">
            <div>
                <h1>Nova Senha</h1>
                <p>Informe abaixo sua nova senha.</p>
            
                <form action="/login" method="post">
                        
                    <label for="senha">Senha</label>
                    <InputFild name="senha" id="senha" type="password" />

            
                    <label for="repitasenha">Repita a Senha</label>
                    <InputFild name="repitasenha" id="repitasenha" type="password" />
            
                    <button type="submit">Salvar</button>
                </form>
            </div>
        </div>
    )
}