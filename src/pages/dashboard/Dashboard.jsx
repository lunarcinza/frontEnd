import { useState, useEffect } from "react";

import CourseCard from "../../components/CourseCard";
import StatCart from "../../components/StatCart";
import Navbar from "../../components/navBar";

import coursesData from "../../data/disciplinas.json";
import statsData from "../../data/estatistica.json";

import "../../assets/css/global.css";

export default function Dashboard() {

    const [courses, setCourses] = useState([]);
    const [stats, setStats] = useState([]);

    useEffect(() => {
        setCourses(coursesData);
        setStats(statsData);
    }, []);

    const usuarioLogado = JSON.parse(
        localStorage.getItem("usuarioLogado")
    );

    if (!usuarioLogado) {
        return (
            <div className="empty-state">
                <div className="empty-icon">🔒</div>
                <h1>Faça login</h1>

                <p>
                    Você precisa estar autenticado para acessar esta página.
                </p>

                <a href="/">Ir para o login</a>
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

                    {courses.map((course) => (
                        <CourseCard
                            key={course.id}
                            colr={course.colr}
                            title={course.title}
                            lesson={course.lesson}
                            progress={course.progress}
                        />
                    ))}

                </section>

                <section className="stats">

                    {stats.map((stat) => (
                        <StatCart
                            key={stat.id}
                            col={stat.col}
                            title={stat.title}
                            value={stat.value}
                            subtitle={stat.subtitle}
                        />
                    ))}

                </section>

            </main>
        </>
    );
}