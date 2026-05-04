function SearchBar({ searchTerm, onSearchChange }) {
    return (
        <label className="search-bar">
            <span className="sr-only">Search projects</span>
            <input
                type="search"
                placeholder="Search by title, client, category, or tag"
                value={searchTerm}
                onChange={(event) => onSearchChange(event.target.value)}
                aria-label="Search projects"
            />
        </label>
    );
}

export default SearchBar;
