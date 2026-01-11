// Component for SRS-OLP-003: Course Suggestions

let suggestions = [];

function initCourseSuggestions() {
    renderCourseSuggestions();
}

function renderCourseSuggestions() {
    const container = document.getElementById('course-suggestions-section');
    if (!container) return;
    
    container.innerHTML = `
        <div class="section">
            <h2>Course Suggestions</h2>
            
            <div class="suggestions-controls">
                <button class="suggest-course-btn" onclick="suggestCourses()">Suggest Course</button>
            </div>
            
            <div id="suggestions-list" class="suggestions-list">
                ${suggestions.length === 0 ? 
                    '<p>Click "Suggest Course" to get course suggestions</p>' : 
                    renderSuggestions()}
            </div>
        </div>
    `;
}

function suggestCourses() {
    const selectedCourses = getSelectedCourses();
    const tables = getGeneratedTables();
    
    if (selectedCourses.length === 0 || tables.length === 0) {
        showError('Please select courses and create a plan first');
        return;
    }
    
    // Generate mock suggestions
    suggestions = generateMockSuggestions(selectedCourses, tables);
    renderCourseSuggestions();
}

function generateMockSuggestions(selectedCourses, tables) {
    const allCourses = [
        { id: 'CS201', name: 'Algorithms', credits: 4 },
        { id: 'CS202', name: 'Database Systems', credits: 3 },
        { id: 'MATH201', name: 'Linear Algebra', credits: 3 },
        { id: 'CS301', name: 'Software Engineering', credits: 3 },
        { id: 'CS302', name: 'Computer Networks', credits: 3 }
    ];
    
    // Filter out already selected courses
    const availableCourses = allCourses.filter(c => 
        !selectedCourses.find(sc => sc.id === c.id)
    );
    
    // Randomly select up to 10
    const shuffled = availableCourses.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(10, shuffled.length));
    
    // Assign to tables randomly
    return selected.map(course => ({
        course: course,
        tables: tables.slice(0, Math.floor(Math.random() * tables.length) + 1)
            .map(t => t.id)
    }));
}

function renderSuggestions() {
    if (suggestions.length === 0) {
        return '<p>No suggestions available</p>';
    }
    
    return suggestions.map((suggestion, index) => {
        const tableList = suggestion.tables.join(', ');
        return `
            <div class="suggestion-item">
                Course with ID: ${suggestion.course.id} can be fit into Table ${tableList}
            </div>
        `;
    }).join('');
}

function getSelectedCourses() {
    try {
        const saved = sessionStorage.getItem('selectedCourses');
        return saved ? JSON.parse(saved) : [];
    } catch (e) {
        return [];
    }
}

function getGeneratedTables() {
    // Get from tableVisualization component
    if (window.getGeneratedTables) {
        return window.getGeneratedTables();
    }
    return [];
}

function showError(message) {
    const popup = document.createElement('div');
    popup.className = 'error-popup';
    popup.textContent = message;
    document.body.appendChild(popup);
    
    setTimeout(() => {
        popup.remove();
    }, 3000);
}

// Make functions globally accessible
window.suggestCourses = suggestCourses;
