import { useState } from 'react';

const initialFormState = {
    title: '',
    category: '',
    client: '',
    year: '',
    description: '',
    impact: '',
    tags: '',
    image: '',
};

function slugify(value) {
    return value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function ProjectForm({ onAddProject }) {
    const [formData, setFormData] = useState(initialFormState);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((currentData) => ({
            ...currentData,
            [name]: value,
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        const newProject = {
            id: slugify(formData.title),
            title: formData.title,
            category: formData.category,
            client: formData.client,
            year: formData.year,
            description: formData.description,
            impact: formData.impact,
            tags: formData.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
            image:
                formData.image ||
                'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
        };

        onAddProject(newProject);
        setFormData(initialFormState);
    }

    return (
        <form className="project-form" onSubmit={handleSubmit}>
            <label>
                Project title
                <input name="title" value={formData.title} onChange={handleChange} required />
            </label>
            <label>
                Category
                <input name="category" value={formData.category} onChange={handleChange} required />
            </label>
            <label>
                Client
                <input name="client" value={formData.client} onChange={handleChange} required />
            </label>
            <label>
                Year
                <input name="year" value={formData.year} onChange={handleChange} required />
            </label>
            <label>
                Description
                <textarea name="description" value={formData.description} onChange={handleChange} rows="4" required />
            </label>
            <label>
                Impact statement
                <textarea name="impact" value={formData.impact} onChange={handleChange} rows="3" required />
            </label>
            <label>
                Tags
                <input
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    placeholder="Brand, Strategy, Launch"
                    required
                />
            </label>
            <label>
                Image URL
                <input
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="https://example.com/project-cover.jpg"
                />
            </label>
            <button type="submit" className="button-primary">
                Publish project
            </button>
        </form>
    );
}

export default ProjectForm;
