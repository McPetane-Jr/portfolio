import TopBar from "./components/TopBar"
import IconRail from "./components/IconRail"
import Tiles from "./components/Tile"

const tiles = [
  { title: "Projects", icon: "◈", stats: ["Games", "Web", "AI"] },
  { title: "Skills", icon: "⚙", stats: ["React", "Python", "CV"] },
  { title: "About", icon: "☺", stats: ["CS Student", "ZA", "Year 2"] },
  { title: "Contact", icon: "✉", stats: ["Email", "GitHub", "LinkedIn"] },
]

export default function App(){

  return (
    
    <main className="stage">
      <section className="screen">
        <TopBar />
        <IconRail />

        {/* Map */}
        <div className="map">
          <div className="place place-top">
            <strong>Student</strong>
            <span className="muted">Currently</span>
          </div>
          <div className="place place-bottom">
            <strong>Robotics / AI Engineer</strong>
            <span className="muted">Destination</span>
          </div>
          
        </div>

        {/* Tiles */}
        <div className="tiles">
          {tiles.map((tile) => (
            <Tiles key={tile.title} title={tile.title} icon={tile.icon} stats={tile.stats} />
          ))}
        </div>
      </section>
    </main>
  )
}