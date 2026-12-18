export default function Tiles({ title, icon, stats }) {

    return(
        <button className="tile">

            <div className="tile-head">

                <h3>{title}</h3>
                <span className="tile-icon">{icon}</span>


            </div>
            <div className="tile-stats mono">
                {stats.map((stat) => (
                    <span key={stat}>{stat}</span>
                ))}
            </div>

        </button>
    )}