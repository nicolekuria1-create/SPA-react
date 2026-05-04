import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import { seedProjects } from './data/seedProjects';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'northstar-projects';

function loadProjects() {
  const storedProjects = window.localStorage.getItem(STORAGE_KEY);

  if (!storedProjects) {
    return seedProjects;
  }

  try {
    const parsedProjects = JSON.parse(storedProjects);
    return Array.isArray(parsedProjects) && parsedProjects.length > 0 ? parsedProjects : seedProjects;
  } catch {
    return seedProjects;
  }
}

function App() {
  const [projects, setProjects] = useState(loadProjects);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const filteredProjects = projects.filter((project) => {
    const searchableText = [
      project.title,
      project.category,
      project.client,
      project.description,
      project.impact,
      project.tags.join(' '),
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(searchTerm.toLowerCase());
  });

  function handleAddProject(project) {
    setProjects((currentProjects) => [project, ...currentProjects]);
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            projects={filteredProjects}
            totalProjects={projects.length}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onAddProject={handleAddProject}
          />
        }
      />
      <Route path="/projects/:projectId" element={<ProjectDetailPage projects={projects} />} />
    </Routes>
  );
}

export default App;
