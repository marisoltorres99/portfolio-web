import Hero from "./components/Hero"
import ProjectCard from "./components/ProjectCard"
import "./App.css"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import gestionStockImg from "./assets/gestion-stock.png"
import gestionTurnosImg from "./assets/gestion-turnos.png"
import { CalendarClock, Package, ClipboardList, Wallet, Lightbulb } from "lucide-react"

function App() {

  // Demos de proyectos. Cada una se asocia a un servicio mediante `servicio` (id del servicio).
  // Ejemplo:
  // {
  //   id: 1,
  //   servicio: 1,
  //   titulo: "Turnos para peluquería",
  //   descripcion: "...",
  //   tecnologias: ["React", "Flask"],
  //   imagen: turnosImg,        // importar la captura desde src/assets/
  //   demo: "https://...",
  //   github: "https://..."     // opcional
  // }
  const proyectos = [
    {
      id: 2,
      servicio: 1,
      titulo: "Sistema de Turnos",
      descripcion: "Agenda para un centro de estética: clientes, servicios y turnos, con el resumen del día, los próximos turnos y aviso si un horario ya está ocupado.",
      tecnologias: ["Python", "Flask", "SQL", "Bootstrap"],
      imagen: gestionTurnosImg,
      demo: "https://turnero-ymva.onrender.com"
    },
    {
      id: 1,
      servicio: 2,
      titulo: "Gestión de Stock",
      descripcion: "Sistema web para administrar productos, clientes, ventas y pagos, con informes de ventas diarias, productos más vendidos y clientes con deudas.",
      tecnologias: ["Python", "Flask", "SQL", "Bootstrap"],
      imagen: gestionStockImg,
      demo: "https://gestionstock-l3qd.onrender.com/"
    }
  ]

  const servicios = [
    {
      id: 1,
      icono: CalendarClock,
      titulo: "Gestión de turnos",
      descripcion: "Agenda online para que tus clientes reserven sin llamadas ni mensajes de ida y vuelta."
    },
    {
      id: 2,
      icono: Package,
      titulo: "Control de stock",
      descripcion: "Sabé en todo momento qué tenés, qué se vendió y qué hay que reponer."
    },
    {
      id: 3,
      icono: ClipboardList,
      titulo: "Organización del negocio",
      descripcion: "Clientes, pedidos y tareas en un solo lugar, en vez de planillas y papeles sueltos."
    },
    {
      id: 4,
      icono: Wallet,
      titulo: "Control de ingresos",
      descripcion: "Registrá ventas y gastos y mirá cómo viene tu negocio de un vistazo."
    }
  ]

  return (
    <div>

      <Navbar />

        <main className="main-container">
          <Hero
            nombre="Marisol Torres"
            descripcion="Desarrollo sistemas a medida para que tu negocio funcione más ordenado."
          />

          <section className="about-section">

            <h2>
              Sobre mí
            </h2>

            <ol className="linea-tiempo">

              <li className="hito">
                <span className="hito-etiqueta">Los comienzos</span>
                <p>
                  Mi interés por la tecnología empezó desde chica. Siempre me gustó pasar tiempo en la
                  computadora: jugar videojuegos, escuchar música y charlar con mis amigos después del
                  colegio. Con el tiempo, además de usarla, quise entender cómo funcionaba por dentro, y
                  descubrí que la tecnología también podía simplificar tareas, resolver problemas y
                  hacerle más fácil el día a día a la gente. Por eso decidí estudiar sistemas en la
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

          <section id="servicios" className="services-section">

            <span className="seccion-etiqueta">Servicios</span>

            <h2>¿Tu negocio todavía depende de tareas manuales?</h2>

            <p className="services-intro">
              Muchas tareas que llevan tiempo y esfuerzo pueden simplificarse con herramientas
              digitales.
            </p>

            <div className="services-container">
              {
                servicios.map(({ id, icono: Icono, titulo, descripcion }) => {
                  const tieneDemo = proyectos.some((proyecto) => proyecto.servicio === id)

                  return (
                    <div key={id} className="service-card">
                      <Icono size={32} className="service-icon" />
                      <h3>{titulo}</h3>
                      <p>{descripcion}</p>
                      {
                        tieneDemo
                          ? <a href={`#demos-servicio-${id}`} className="service-demo">Ver demo</a>
                          : <span className="service-demo service-demo-pendiente">Demo próximamente</span>
                      }
                    </div>
                  )
                })
              }
            </div>

            <p className="services-cierre">
              Cada negocio tiene sus propias necesidades. Mi trabajo es ayudarte a encontrar una
              solución digital que se adapte a tu forma de trabajar.
            </p>

            <a href="#contacto" className="services-boton">
              Contame qué necesitás
            </a>

          </section>

          <section id="demos" className="projects-section">
            <h2>Demos</h2>

            <p className="projects-intro">
              Demos de cada servicio, para que veas cómo podría funcionar en tu negocio.
            </p>

            {
              servicios.map(({ id, icono: Icono, titulo }) => {
                const demos = proyectos.filter((proyecto) => proyecto.servicio === id)

                return (
                  <div key={id} id={`demos-servicio-${id}`} className="projects-grupo">

                    <h3 className="projects-grupo-titulo">
                      <Icono size={24} className="service-icon" />
                      {titulo}
                    </h3>

                    <div className="projects-container">
                      {
                        demos.length > 0
                          ? demos.map((proyecto) => (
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
                          : <p className="projects-pendiente">Demo en desarrollo.</p>
                      }
                    </div>

                  </div>
                )
              })
            }
          </section>

          <section className="idea-section">

            <div className="idea-card">

              <Lightbulb size={40} className="service-icon" />

              <h2>¿Tenés otra idea en mente?</h2>

              <p>
                Los servicios de arriba son solo algunos ejemplos. Si tu negocio necesita un
                sistema distinto, pensado a medida, contame tu idea y vemos juntos cómo hacerla
                realidad.
              </p>

              <a href="#contacto" className="services-boton">
                Hablemos de tu idea
              </a>

            </div>

          </section>
      </main>
      <Footer />
    </div>
  )
}

export default App