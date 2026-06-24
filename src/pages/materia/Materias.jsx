import { useEffect, useState } from "react";
import Navbar from "../../components/navBar";
import CourseCard from "../../components/CourseCard";
import disciplinasData from "../../data/disciplinas.json";
import estatistica from "../../data/disciplinas.json";

export default function Materias() {
    const [disciplinas, setDisciplinas] = useState([]);
            
    const [stats, setStats] = useState([]);

    useEffect(() => {
        setStats(estatistica);
    }, []);

    useEffect(() => {
        setDisciplinas(disciplinasData);
    }, []);

    return (
        <>
            <Navbar />

            <div className="dashboard">

                <div className="welcome">
                    <h1>Minhas Disciplinas</h1>

                    <p>
                        Acompanhe seu progresso acadêmico e acesse
                        rapidamente suas disciplinas.
                    </p>
                </div>

                <div className="courses">

                    {disciplinas.map((disciplina) => (
                        <CourseCard
                            key={disciplina.id}
                            colr={disciplina.colr}
                            title={disciplina.title}
                            lesson={disciplina.lesson}
                            progress={disciplina.progress}
                        />
                    ))}

                </div>

            </div>
        </>
    );
}