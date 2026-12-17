import { nav } from "framer-motion/client"

const links = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "projects", label: "Projects", icon: "◈" },
  { id: "skills", label: "Skills", icon: "⚙" },
  { id: "contact", label: "Contact", icon: "✉" },
]


export default function IconRail(){
    return(
        <nav className="rail">
            {links.map(
                (link) =>(
                    <button key={link.id} className="=rail-btn" aria-label={link.label} title={link.label}>
                        {link.icon}
                    </button>
                ))}
        </nav>
    )
}