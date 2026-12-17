import TopBar from "./components/TopBar"
import IconRail from "./components/IconRail"

export default function App(){

  return (
    
    <main className="stage">
      <section className="screen">
        <TopBar />
        <IconRail />



        <h1>My Portfolio</h1>
        <p className="muted">Welcome to my portfolio!</p>
      </section>
    </main>
  )
}