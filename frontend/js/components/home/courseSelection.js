// Component for SRS-OLP-001: Course Selection

let selectedCourses = [];
let allCourses = []; // This will be populated from backend

// Mock data for visualization
const mockCourses = [
    { id: 'CS101', name: 'Introduction to Computer Science', credits: 3 },
    { id: 'CS102', name: 'Data Structures', credits: 4 },
    { id: 'MATH101', name: 'Calculus I', credits: 4 },
    { id: 'PHYS101', name: 'Physics I', credits: 3 },
    { id: 'ENG101', name: 'English Composition', credits: 3 }
];

function initCourseSelection() {
    allCourses = mockCourses;
    loadSelectedCoursesFromStorage();
    renderCourseSelection();
}

function renderCourseSelection() {
    const container = document.getElementById('course-selection-section');
    if (!container) return;
    
    container.innerHTML = `
        <div class="section">
            <h2>Course Selection</h2>
            
            <div class="course-search">
                <input type="text" id="course-search-input" placeholder="Write the course ID" />
                <div id="course-results" class="course-results"></div>
            </div>
            
            <div class="selected-courses">
                <h3>Selected Courses</h3>
                <div id="selected-courses-list" class="selected-courses-list"></div>
            </div>
            
            <div id="prerequisites-section" class="prerequisites-section" style="display: none;">
                <h3>Prerequisites</h3>
                <div id="prerequisites-list" class="prerequisites-list"></div>
            </div>
        </div>
    `;
    
    // Setup search input
    const searchInput = document.getElementById('course-search-input');
    searchInput.addEventListener('input', handleCourseSearch);
    
    renderSelectedCourses();
    updatePrerequisites();
}

function handleCourseSearch(e) {
    const query = e.target.value.trim();
    const resultsDiv = document.getElementById('course-results');
    
    if (!query) {
        resultsDiv.innerHTML = '';
        return;
    }
    
    // Exact match search
    const matches = allCourses.filter(course => 
        course.id === query && !selectedCourses.find(sc => sc.id === course.id)
    );
    
    if (matches.length === 0) {
        resultsDiv.innerHTML = '<p>No courses found</p>';
        return;
    }
    
    resultsDiv.innerHTML = matches.map(course => `
        <div class="course-item">
            <span>${course.id} - ${course.name} (${course.credits} credits)</span>
            <button onclick="addCourse('${course.id}')">Add</button>
        </div>
    `).join('');
}

function addCourse(courseId) {
    const course = allCourses.find(c => c.id === courseId);
    if (!course) return;
    
    if (selectedCourses.find(sc => sc.id === courseId)) {
        return; // Already added
    }
    
    selectedCourses.push(course);
    saveSelectedCoursesToStorage();
    renderCourseSelection();
    
    // Check credit limit
    checkCreditLimit();
}

function removeCourse(courseId) {
    selectedCourses = selectedCourses.filter(c => c.id !== courseId);
    saveSelectedCoursesToStorage();
    renderCourseSelection();
    checkCreditLimit();
}

function renderSelectedCourses() {
    const listDiv = document.getElementById('selected-courses-list');
    if (!listDiv) return;
    
    if (selectedCourses.length === 0) {
        listDiv.innerHTML = '<p>No courses selected</p>';
        return;
    }
    
    listDiv.innerHTML = selectedCourses.map(course => `
        <div class="selected-course-item">
            <span>${course.id} - ${course.name} (${course.credits} credits)</span>
            <button onclick="removeCourse('${course.id}')">Remove</button>
        </div>
    `).join('');
}

function updatePrerequisites() {
    const prereqSection = document.getElementById('prerequisites-section');
    const prereqList = document.getElementById('prerequisites-list');
    
    if (!prereqSection || !prereqList) return;
    
    // Mock prerequisites - in real app, get from course data
    const allPrereqs = new Set();
    selectedCourses.forEach(course => {
        // Mock: some courses have prerequisites
        if (course.id === 'CS102') {
            allPrereqs.add('CS101');
        }
    });
    
    if (allPrereqs.size === 0) {
        prereqSection.style.display = 'none';
        return;
    }
    
    prereqSection.style.display = 'block';
    prereqList.innerHTML = Array.from(allPrereqs).map(prereq => `
        <span class="prerequisite-item" onclick="alert('Course details for ${prereq}')">${prereq}</span>
    `).join('');
}

function checkCreditLimit() {
    const totalCredits = selectedCourses.reduce((sum, c) => sum + c.credits, 0);
    const creditLimit = 30; // Default, or get from user profile
    
    if (totalCredits > creditLimit) {
        showWarning(`Credit limit exceeded! Total: ${totalCredits}, Limit: ${creditLimit}`);
    }
}

function saveSelectedCoursesToStorage() {
    try {
        sessionStorage.setItem('selectedCourses', JSON.stringify(selectedCourses));
    } catch (e) {
        console.error('Failed to save to session storage', e);
    }
}

function loadSelectedCoursesFromStorage() {
    try {
        const saved = sessionStorage.getItem('selectedCourses');
        if (saved) {
            selectedCourses = JSON.parse(saved);
        }
    } catch (e) {
        console.error('Failed to load from session storage', e);
    }
}

function showWarning(message) {
    const popup = document.createElement('div');
    popup.className = 'warning-popup';
    popup.textContent = message;
    document.body.appendChild(popup);
    
    setTimeout(() => {
        popup.remove();
    }, 3000);
}

// Make functions globally accessible
window.addCourse = addCourse;
window.removeCourse = removeCourse;
