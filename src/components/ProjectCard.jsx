import { Link } from 'react-router-dom';

function ProjectCard({ project }) {
    return (
        <article className="project-card">
            <img className="project-card__image" src={project.image} alt={project.title} />
            <div className="project-card__body">
                <div className="project-card__meta">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-card__footer">
                    <span>{project.client}</span>
                    <Link className="button-link" to={`/projects/${project.id}`}>
                        View details
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default ProjectCard;
