// Home Tab component containing Course Selection, Table Visualization, and Course Suggestions

function loadHomeTab() {
    const mainContent = document.getElementById('main-content');
    
    mainContent.innerHTML = `
        <div class="home-container">
            <div id="course-selection-section"></div>
            <div id="table-visualization-section"></div>
            <div id="course-suggestions-section"></div>
        </div>
    `;
    
    // Initialize all components
    if (window.initCourseSelection) {
        initCourseSelection();
    }
    if (window.initTableVisualization) {
        initTableVisualization();
    }
    if (window.initCourseSuggestions) {
        initCourseSuggestions();
    }
}

// Make function globally accessible
window.loadHomeTab = loadHomeTab;
