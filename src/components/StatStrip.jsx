function StatStrip({ totalProjects, visibleProjects }) {
    return (
        <section className="stat-strip" aria-label="Portfolio stats">
            <div>
                <span>Total projects</span>
                <strong>{totalProjects}</strong>
            </div>
            <div>
                <span>Visible after search</span>
                <strong>{visibleProjects}</strong>
            </div>
            <div>
                <span>Update mode</span>
                <strong>Dynamic publishing</strong>
            </div>
        </section>
    );
}

export default StatStrip;
