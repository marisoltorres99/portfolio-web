import "./ProjectCard.css"

function ProjectCard({ titulo, descripcion, tecnologias, imagen, github, demo }) {
  return (
    <div className="project-card">
      <img src={imagen} alt={titulo} className="project-image"/>

      <h2>{titulo}</h2>

      <div className="tech-tags">

        {
          tecnologias.map((tech) => (
            <span key={tech}>
              {tech}
            </span>
          ))
        }

      </div>

      <p>{descripcion}</p>

      <div className="project-buttons">

        <a href={demo} target="_blank">Ver demo</a>

        {github && <a href={github} target="_blank">GitHub</a>}
      </div>
    </div>
  )
}

export default ProjectCard