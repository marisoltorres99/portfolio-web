import "./Footer.css"
import { Briefcase, Code } from "lucide-react"

function Footer() {
  return (
    <footer
      id="contacto"
      className="footer"
    >

      <h2>
        Contacto
      </h2>

      <p>
        <a href="mailto:marisooltorrees@gmail.com" className="footer-email">
          marisooltorrees@gmail.com
        </a>
      </p>

      <p>
        WhatsApp: @marisoltorres99
      </p>

      <p>
        Rosario, Argentina
      </p>

      <div className="footer-redes">

        <a
          href="https://github.com/marisoltorres99"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Code size={20} />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/marisol-torres-088092217"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Briefcase size={20} />
          LinkedIn
        </a>

      </div>

    </footer>
  )
}

export default Footer