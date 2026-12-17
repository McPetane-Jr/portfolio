import {useEffect, useState} from "react";


export default function TopBar() {
    
    const [time, setTime] = useState(new Date());

    useEffect(
        () => {
            const id = setInterval(()=>setTime(new Date()), 1000)
            return () => clearInterval(id)
        }
    )

    const liveTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    return (

        
        <header className="topbar">

            {/* Time and location */}
            <div className="mono">
            {liveTime}
            <span className="muted">
                . Nelspruit
            </span>
            </div>

            {/* eyebrow */}
            <div className="status mono">
                <span className="dot"/>Open to work
            </div>


        </header>
    )
}