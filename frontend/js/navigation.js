// Navigation component for switching between tabs

const tabs = [
    { id: 'home', name: 'Home' },
    { id: 'search', name: 'Search Courses' },
    { id: 'graduation', name: 'Graduation Check' },
    { id: 'login', name: 'Login' },
    { id: 'plans', name: 'My Plans' },
    { id: 'profile', name: 'Profile' }
];

let currentTab = 'home';

function initNavigation() {
    const nav = document.getElementById('navigation');
    const ul = document.createElement('ul');
    
    tabs.forEach(tab => {
        const li = document.createElement('li');
        li.textContent = tab.name;
        li.dataset.tab = tab.id;
        li.addEventListener('click', () => switchTab(tab.id));
        if (tab.id === currentTab) {
            li.classList.add('active');
        }
        ul.appendChild(li);
    });
    
    nav.appendChild(ul);
    loadTab(currentTab);
}

function switchTab(tabId) {
    currentTab = tabId;
    
    // Update active tab in navigation
    document.querySelectorAll('#navigation li').forEach(li => {
        if (li.dataset.tab === tabId) {
            li.classList.add('active');
        } else {
            li.classList.remove('active');
        }
    });
    
    loadTab(tabId);
}

function loadTab(tabId) {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = '';
    
    switch(tabId) {
        case 'home':
            if (window.loadHomeTab) {
                window.loadHomeTab();
            }
            break;
        case 'search':
            loadPlaceholderTab('Search Courses', 'Course catalog will be displayed here');
            break;
        case 'graduation':
            loadPlaceholderTab('Graduation Check', 'Graduation requirements will be displayed here');
            break;
        case 'login':
            loadPlaceholderTab('Login', 'Login form will be displayed here');
            break;
        case 'plans':
            loadPlaceholderTab('My Plans', 'Saved plans will be displayed here');
            break;
        case 'profile':
            loadPlaceholderTab('Profile', 'Profile settings will be displayed here');
            break;
    }
}

function loadPlaceholderTab(title, message) {
    const mainContent = document.getElementById('main-content');
    const div = document.createElement('div');
    div.className = 'placeholder-tab';
    div.innerHTML = `
        <h2>${title}</h2>
        <p>${message}</p>
    `;
    mainContent.appendChild(div);
}

// Initialize navigation when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
} else {
    initNavigation();
}
