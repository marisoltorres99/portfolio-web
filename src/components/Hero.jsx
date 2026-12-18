import "./Hero.css"

function Hero({ nombre, descripcion }) {
  return (
    <section className="hero">

      <h1 className="hero-title">
        {nombre}
      </h1>

      <p className="hero-description">
        {descripcion}
      </p>

      <div className="hero-buttons">

        <a href="#servicios">
          Ver servicios
        </a>

        <a href="#contacto" className="hero-boton-secundario">
          Contactame
        </a>

      </div>

    </section>
  )
}

export default Hero