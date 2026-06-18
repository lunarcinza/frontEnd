import "../assets/css/global.css"
export default function CourseCard({
    colr,
    title,
    lesson,
    progress
}) {
    return (
        <div style={{backgroundColor:colr}} className="course-card">
            <span className="badge">
                EM PROGRESSO
            </span>

            <h2>{title}</h2>

            <p>{lesson}</p>

            <div className="course-footer">
                <div className="progress-container">
                    <div
                        className="progress-bar"
                        style={{
                            width: `${progress}%`
                        }}
                    />
                </div>

                <span>{progress}%</span>

                <button>
                    Retomar Estudo
                </button>
            </div>
        </div>
    );
}
