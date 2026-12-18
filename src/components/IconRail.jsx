import { nav } from "framer-motion/client"

const links = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "projects", label: "Projects", icon: "◈" },
  { id: "skills", label: "Skills", icon: "⚙" },
  { id: "contact", label: "Contact", icon: "✉" },
];


export default function IconRail(){
    return(
        <nav className="rail">
            {links.map(
                (l) =>(
                     <button key={l.id} className="rail-btn" aria-label={l.label} title={l.label}>
                        {l.icon}
                    </button>
                ))}
        </nav>
    )
}