import ProjectCard from './ProjectCard';

function ProjectGrid({ projects }) {
    if (projects.length === 0) {
        return (
            <div className="empty-state" role="status">
                <h3>No matching projects</h3>
                <p>Try a different search term or publish a new project to expand the portfolio.</p>
            </div>
        );
    }

    return (
        <div className="project-grid">
            {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </div>
    );
}

export default ProjectGrid;
