import { Link, useParams } from 'react-router-dom';

function ProjectDetailPage({ projects }) {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <div className="detail-page detail-page--missing">
        <p className="eyebrow">Project unavailable</p>
        <h1>That case study could not be found.</h1>
        <Link className="button-link" to="/">
          Return to portfolio
        </Link>
      </div>
    );
  }

  return (
    <article className="detail-page">
      <Link className="detail-page__back" to="/">
        Back to portfolio
      </Link>
      <div className="detail-page__hero">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="detail-page__summary">{project.description}</p>
        </div>
        <img src={project.image} alt={project.title} className="detail-page__image" />
      </div>
      <dl className="detail-page__meta">
        <div>
          <dt>Client</dt>
          <dd>{project.client}</dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>{project.year}</dd>
        </div>
        <div>
          <dt>Impact</dt>
          <dd>{project.impact}</dd>
        </div>
      </dl>
      <div className="tag-list">
        {project.tags.map((tag) => (
          <span key={tag} className="tag-list__item">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default ProjectDetailPage;
