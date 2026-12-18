import "./Navbar.css"

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="navbar-logo">
        Marisol Torres
      </h2>

      <ul className="navbar-links">

        <li>
          <a href="#servicios">Servicios</a>
        </li>

        <li>
          <a href="#demos">Demos</a>
        </li>

        <li>
          <a href="#contacto">Contacto</a>
        </li>

      </ul>

    </nav>
  )
}

export default Navbar