// Component for SRS-OLP-002: Table Visualization

let generatedTables = [];
let currentTableIndex = 0;

// Make generatedTables accessible globally for suggestions
window.getGeneratedTables = function() {
    return generatedTables;
};

function initTableVisualization() {
    renderTableVisualization();
}

function renderTableVisualization() {
    const container = document.getElementById('table-visualization-section');
    if (!container) return;
    
    container.innerHTML = `
        <div class="section">
            <h2>Table Visualization</h2>
            
            <div class="table-controls">
                <button class="create-plan-btn" onclick="createPlan()">Create Plan</button>
            </div>
            
            <div id="tables-container" class="tables-container">
                ${generatedTables.length === 0 ? 
                    '<p>No tables generated yet. Click "Create Plan" to generate schedule tables.</p>' : 
                    renderTables()}
            </div>
        </div>
    `;
}

function createPlan() {
    const selectedCourses = getSelectedCourses();
    
    if (selectedCourses.length === 0) {
        showError('Please select courses first');
        return;
    }
    
    // Check credit limit
    const totalCredits = selectedCourses.reduce((sum, c) => sum + c.credits, 0);
    const creditLimit = 30; // Default
    
    if (totalCredits > creditLimit) {
        showError('Cannot create plan: Credit limit exceeded');
        return;
    }
    
    // Generate tables (mock - in real app, call backend)
    generatedTables = generateMockTables(selectedCourses);
    currentTableIndex = 0;
    renderTableVisualization();
}

function generateMockTables(courses) {
    // Generate up to 6 random combinations
    const numTables = Math.min(6, Math.floor(Math.random() * 6) + 1);
    const tables = [];
    
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
    
    for (let i = 0; i < numTables; i++) {
        const table = {
            id: i + 1,
            courses: courses.map(c => ({
                ...c,
                day: days[Math.floor(Math.random() * days.length)],
                hour: hours[Math.floor(Math.random() * hours.length)]
            })),
            totalCredits: courses.reduce((sum, c) => sum + c.credits, 0)
        };
        tables.push(table);
    }
    
    return tables;
}

function renderTables() {
    if (generatedTables.length === 0) {
        return '<p>No valid combinations found</p>';
    }
    
    let html = '<div class="table-tabs">';
    
    generatedTables.forEach((table, index) => {
        html += `
            <button class="table-tab ${index === currentTableIndex ? 'active' : ''}" 
                    onclick="switchTable(${index})">
                Table ${table.id}
                <span class="remove-btn" onclick="event.stopPropagation(); removeTable(${index})">×</span>
            </button>
        `;
    });
    
    html += '</div>';
    
    if (currentTableIndex < generatedTables.length) {
        html += renderScheduleTable(generatedTables[currentTableIndex]);
    }
    
    return html;
}

function renderScheduleTable(table) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
    
    let html = '<table class="schedule-table">';
    
    // Header row
    html += '<tr><th>Time</th>';
    days.forEach(day => {
        html += `<th>${day}</th>`;
    });
    html += '</tr>';
    
    // Time rows
    hours.forEach(hour => {
        html += `<tr><td class="time-cell">${hour}</td>`;
        days.forEach(day => {
            const course = table.courses.find(c => c.day === day && c.hour === hour);
            html += `<td>${course ? course.id : ''}</td>`;
        });
        html += '</tr>';
    });
    
    html += '</table>';
    
    html += `
        <div class="table-credit">Plan Total Credit: ${table.totalCredits}</div>
        <button class="table-save-btn" onclick="saveTable(${table.id - 1})">Save</button>
    `;
    
    return html;
}

function switchTable(index) {
    currentTableIndex = index;
    renderTableVisualization();
}

function removeTable(index) {
    generatedTables.splice(index, 1);
    if (currentTableIndex >= generatedTables.length) {
        currentTableIndex = Math.max(0, generatedTables.length - 1);
    }
    renderTableVisualization();
}

function saveTable(index) {
    if (index >= 0 && index < generatedTables.length) {
        const table = generatedTables[index];
        alert(`Table ${table.id} saved! (This will be implemented to save to backend)`);
    }
}

function getSelectedCourses() {
    try {
        const saved = sessionStorage.getItem('selectedCourses');
        return saved ? JSON.parse(saved) : [];
    } catch (e) {
        return [];
    }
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
window.createPlan = createPlan;
window.switchTable = switchTable;
window.removeTable = removeTable;
window.saveTable = saveTable;
