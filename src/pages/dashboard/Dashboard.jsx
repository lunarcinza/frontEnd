import CourseCard from "../../components/CourseCard";
import StatCart from "../../components/StatCart";
import Navbar from "../../components/navBar";
import "../../assets/css/global.css";
export default function Dashboard() {

const usuarioLogado = JSON.parse(
    localStorage.getItem("usuarioLogado")
);

if (!usuarioLogado) {
    return (
         <div className="form">
            <h1>Faça login</h1>
            <p>
                Você precisa estar autenticado para acessar esta página.
            </p>
        </div>
    );
}

return (
    <>
        <Navbar />

        <main className="dashboard">

            <section className="welcome">
                <h1>
                    Bom dia, {usuarioLogado.name}.
                </h1>

                <p>
                    Bem-vindo de volta à sua sessão de estudo focado.
                </p>
            </section>

            <section className="courses">
                <CourseCard
                    colr="white"
                    title="Front-end"
                    lesson="Aula 2: Conceitos do desenvolvimento Front-end e Git + Github."
                    progress={65}
                />

                <CourseCard
                    colr="white"
                    title="UX Design"
                    lesson="Aula 3: Usabilidade."
                    progress={25}
                />
            </section>

            <section className="stats">
                <StatCart
                    col="white"
                    title="Tempo de Estudo"
                    value="12h 45m"
                    subtitle="Esta semana"
                />

                <StatCart
                    col="white"
                    title="Tarefas Pendentes"
                    value="2"
                    subtitle="Próximo vencimento em 2 dias"
                />

                <StatCart
                    col="white"
                    title="Discussões com IA"
                    value="8"
                    subtitle="Tópicos ativos"
                />
            </section>

        </main>
    </>
);


}
