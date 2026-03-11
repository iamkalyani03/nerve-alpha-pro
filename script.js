const dateArray = ['24-Apr-2024', '02-May-2024', '09-May-2024', '31-May-2024', '21-Jun-2024'];

const strategyArray = [
    { 'View': 'Bullish', 'Value': { '24-Apr-2024': ['Bull Call Spread', 'Bull Put Spread', 'Bull Put Spread', 'Long Call', 'Bull Put Spread', 'Bull Call Spread', 'Strategy1', 'Bull Call Spread', 'Strategy1', 'Strategy1', 'SpreadStrategy', 'Bull Call Spread'], '02-May-2024': ['Bull Call Spread', 'Bull Call Spread', 'Bull Put Spread', 'Long Call', 'Long Call', 'Long Call', 'Bull Put Spread', 'Bull Call Spread', 'Strategy1', 'Bull Call Spread', 'Strategy2', 'Strategy1', 'Strategy2', 'Bull Call Spread'], '09-May-2024': ['Strategy Put', 'Strategy Call', 'Strategy Call', 'Strategy Call', 'Strategy Put'], } },
    { 'View': 'Bearish', 'Value': { '24-Apr-2024': ['Bear Call Spread', 'Bear Call Spread', 'Bear Call Spread', 'Long Put', 'Long Put', 'Long Put', 'Bear Call Spread'], '31-May-2024': ['Long Put', 'Long Put', 'Long Put', 'Long Put', 'Long Put'], '21-Jun-2024': ['Strategy3', 'Strategy3', 'Bear Put Spread', 'Strategy3', 'Long Put', 'Long Put'], } },
    { 'View': 'RangeBound', 'Value': { '24-Apr-2024': ['Short Straddle', 'Short Strangle', 'Short Strangle', 'Iron Butterfly', 'Short Strangle', 'Short Straddle', 'Strategy1', 'Short Straddle', 'Strategy1', 'Strategy1', 'SpreadStrategy', 'Short Straddle'], '02-May-2024': ['Short Straddle', 'Short Straddle', 'Short Strangle', 'Iron Butterfly', 'Iron Butterfly', 'Iron Butterfly', 'Short Strangle', 'Short Straddle', 'Strategy1', 'Short Straddle', 'Strategy2', 'Strategy1', 'Strategy2', 'Short Straddle'], '21-Jun-2024': ['Iron Condor', 'Iron Butterfly', 'Iron Butterfly', 'Iron Butterfly', 'Iron Condor'], } },
    { 'View': 'Volatile', 'Value': { '02-May-2024': ['Long Straddle', 'Long Strangle', 'Long Strangle', 'Long Strangle', 'Long Straddle', 'Strategy1', 'Long Straddle', 'Strategy1', 'Strategy1', 'Spread-Strategy', 'Long Straddle'], '09-May-2024': ['Long Straddle', 'Long Straddle', 'Long Strangle', 'Long Strangle', 'Long Straddle', 'Strategy1', 'Long Straddle', 'Strategy2', 'Strategy1', 'Strategy2', 'Long Straddle'], '31-May-2024': ['Long Straddle', 'Long Strangle', 'Long Strangle', 'Long Strangle', 'Long Straddle'], } }
];

let selectedView = 'Bullish';
// CHANGE 1: Initialize as empty so no date is selected by default
let selectedDate = ''; 

const toggleOptions = document.querySelectorAll('.toggle-option');
const activeSlider = document.getElementById('activeSlider');
const dropdown = document.getElementById('dateDropdown');
const dropdownOptions = document.getElementById('dropdownOptions');
const selectedDateText = document.getElementById('selectedDateText');
const strategyContainer = document.getElementById('strategyContainer');

function init() {
    renderDropdown();
    // CHANGE 2: Ensure the UI starts with the prompt, and don't call updateUI() yet
    selectedDateText.innerText = 'Select Date';
}

function renderDropdown() {
    dropdownOptions.innerHTML = '';
    dateArray.forEach(date => {
        const div = document.createElement('div');
        div.className = 'option-item';
        div.style.padding = '14px 20px';
        div.style.cursor = 'pointer';
        div.innerText = date;
        div.onclick = () => {
            selectedDate = date;
            selectedDateText.innerText = date;
            dropdownOptions.classList.remove('show');
            updateUI(); // Now that a date is selected, we can show data
        };
        dropdownOptions.appendChild(div);
    });
}

toggleOptions.forEach(opt => {
    opt.addEventListener('click', () => {
        toggleOptions.forEach(el => el.classList.remove('active'));
        opt.classList.add('active');
        
        selectedView = opt.getAttribute('data-view');
        const index = opt.getAttribute('data-index');
        
        activeSlider.style.transform = `translateX(${index * 100}%)`;
        
        updateUI();
    });
});

dropdown.addEventListener('click', () => dropdownOptions.classList.toggle('show'));

function updateUI() {
    // Clear container first
    strategyContainer.innerHTML = '';
    
    // CHANGE 3: The Guard Clause. If no date is selected, STOP HERE.
    if (!selectedDate || selectedDate === '') {
        return; 
    }

    const viewData = strategyArray.find(item => item.View === selectedView);
    const strategies = viewData.Value[selectedDate];

    // Handle "Empty State" only if a date IS selected but has no data
    if (!strategies || strategies.length === 0) {
        strategyContainer.innerHTML = `
            <div class="empty-state">
                <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m6 4.125l2.25 2.25m0 0l2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25-2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>
                <p>There are no strategies for</p>
                <p><strong style="color:var(--text-dark)">${selectedDate}</strong></p>
            </div>`;
        return;
    }

    // Logic for counting and rendering cards
    const counts = {};
    strategies.forEach(s => counts[s] = (counts[s] || 0) + 1);

    Object.keys(counts).forEach((name, index) => {
        const count = counts[name];
        const card = document.createElement('div');
        card.className = 'strategy-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <span class="strategy-name">${name}</span>
            <span class="strategy-count"><span class="dot">•</span>${count} ${count === 1 ? 'Strategy' : 'Strategies'}</span>
        `;
        strategyContainer.appendChild(card);
    });
}

// Start the application
init();