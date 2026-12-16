import Hero from "./components/Hero"
import ProjectCard from "./components/ProjectCard"
import "./App.css"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import botGastosImg from "./assets/telegram-bot-1.png"
import sistemaStockImg from "./assets/stock-1.png"

function App() {

  const proyectos = [
    {
      id: 1,
      titulo: "Bot de Gastos",
      descripcion: "Bot para registrar gastos desde Telegram.",
      tecnologias: ["Python", "Flask"],
      imagen: botGastosImg,
      github: "https://github.com/marisoltorres99/GastosBot",
      demo: "https://t.me/misgastosappbot"
    },
    {
      id: 2,
      titulo: "Sistema de Stock",
      descripcion: "Sistema de gestión de productos y ventas en Flask.",
      tecnologias: ["Python", "Flask"],
      imagen: sistemaStockImg,
      github: "https://github.com/marisoltorres99/GestionStock",
      demo: "https://gestion-de-stock-49il.onrender.com/"
    }
  ]

  return (
    <div>

      <Navbar />

        <main className="main-container">
          <Hero
            nombre="Marisol Torres"
            descripcion="Analista Universitaria de Sistemas y desarrolladora Full Stack."
          />

          <section className="about-section">

            <h2>
              Sobre mí
            </h2>

            <ol className="linea-tiempo">

              <li className="hito">
                <span className="hito-etiqueta">Los comienzos</span>
                <p>
                  Mi interés por la tecnología comenzó desde pequeña. Siempre disfruté pasar tiempo
                  en la computadora, ya fuera jugando o buscando información. Con el tiempo, esa
                  curiosidad se transformó en el interés por descubrir cómo la tecnología podía
                  utilizarse para simplificar tareas, resolver problemas y hacer más fácil el día a
                  día de las personas. Esto me llevó a comenzar mi formación profesional en la
                  universidad.
                </p>
              </li>

              <li className="hito">
                <span className="hito-etiqueta">Formación</span>
                <h3>Analista Universitaria de Sistemas</h3>
                <p>Universidad Tecnológica Nacional</p>
              </li>

              <li className="hito hito-actual">
                <span className="hito-etiqueta">Actualidad</span>
                <p className="about-destacado">
                  Hoy me dedico a crear soluciones digitales que ayudan a personas y negocios a
                  organizar su trabajo, simplificar tareas y aprovechar mejor su tiempo.
                </p>
              </li>

            </ol>

          </section>

          <section id="proyectos" className="projects-section">
            <h2>Proyectos</h2>

            <div className="projects-container">
              {
                proyectos.map((proyecto) => (
                  <ProjectCard
                    key={proyecto.id}
                    titulo={proyecto.titulo}
                    descripcion={proyecto.descripcion}
                    tecnologias={proyecto.tecnologias}
                    imagen={proyecto.imagen}
                    github={proyecto.github}
                    demo={proyecto.demo}
                  />
                ))
              }
            </div>
          </section>

          <section id="tecnologias" className="tech-section">

            <h2>Tecnologías</h2>

            <div className="tech-container">

              <span>Python</span>
              <span>Flask</span>
              <span>React</span>
              <span>JavaScript</span>
              <span>SQL</span>
              <span>.NET</span>

            </div>

          </section>
      </main>
      <Footer />
    </div>
  )
}

export default App