import "../assets/css/global.css"
export default function StatCart({
    col,
    title,
    value,
    subtitle
}) {
    return (
        <div className="stat-card" style={{backgroundColor:col}}>
            <h3>{title}</h3>

            <h2>{value}</h2>

            <p>{subtitle}</p>
        </div>
    );
}