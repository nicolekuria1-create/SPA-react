import ProjectForm from '../components/ProjectForm';
import ProjectGrid from '../components/ProjectGrid';
import SearchBar from '../components/SearchBar';
import StatStrip from '../components/StatStrip';

function HomePage({ projects, totalProjects, searchTerm, onSearchChange, onAddProject }) {
  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero__content">
          <p className="eyebrow">Creative agency showcase</p>
          <h1>Northstar builds sharp digital stories for ambitious brands.</h1>
          <p className="hero__lede">
            Browse selected work, filter by what matters, and publish new projects without leaving the page.
          </p>
        </div>
        <div className="hero__panel">
          <div>
            <p className="panel__label">Current focus</p>
            <p className="panel__value">Brand systems, campaigns, digital launches</p>
          </div>
          <div>
            <p className="panel__label">Publishing model</p>
            <p className="panel__value">Live portfolio updates powered by local state</p>
          </div>
        </div>
      </header>

      <StatStrip totalProjects={totalProjects} visibleProjects={projects.length} />

      <main className="content-grid">
        <section className="content-panel content-panel--wide" aria-labelledby="projects-heading">
          <div className="section-heading">
            <div>
              <p className="section-heading__kicker">Portfolio</p>
              <h2 id="projects-heading">Selected projects</h2>
            </div>
            <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} />
          </div>
          <ProjectGrid projects={projects} />
        </section>

        <aside className="content-panel" aria-labelledby="project-form-heading">
          <div className="section-heading section-heading--stacked">
            <p className="section-heading__kicker">Admin</p>
            <h2 id="project-form-heading">Add a new project</h2>
          </div>
          <ProjectForm onAddProject={onAddProject} />
        </aside>
      </main>
    </div>
  );
}

export default HomePage;
