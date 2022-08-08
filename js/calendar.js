const calendar = document.getElementById('calendar');
const monthYear = document.getElementById('monthYear');
const prevMonth = document.getElementById('prevMonth');
const nextMonth = document.getElementById('nextMonth');

const dayModal = document.getElementById('dayModal');
const modalDate = document.getElementById('modalDate');
const activityList = document.getElementById('activityList');
const activityInput = document.getElementById('activityInput');
const addActivityBtn = document.getElementById('addActivityBtn');
const suggestionBox = document.getElementById('suggestionBox');
const closeModal = document.querySelector('.close');

let currentDate = new Date();
let activities = {}; // Store activities in memory (can later use localStorage)

// Sample suggestions
const suggestions = [
  "Take a short walk",
  "Read a chapter of a book",
  "Try a new recipe",
  "Meditate for 10 minutes",
  "Call a friend"
];

// Render calendar
function renderCalendar(date) {
  calendar.innerHTML = '';
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  monthYear.textContent = `${date.toLocaleString('default', { month: 'long' })} ${year}`;

  // Fill empty days before first day
  for(let i=0; i<firstDay; i++) {
    const emptyCell = document.createElement('div');
    calendar.appendChild(emptyCell);
  }

  // Render days
  for(let d=1; d<=daysInMonth; d++) {
    const dayCell = document.createElement('div');
    dayCell.classList.add('day');
    dayCell.dataset.date = `${year}-${month+1}-${d}`;
    dayCell.innerHTML = `<span>${d}</span>`;
    dayCell.addEventListener('click', () => openModal(dayCell.dataset.date));
    calendar.appendChild(dayCell);
  }
}

// Modal logic
function openModal(date) {
  dayModal.style.display = 'block';
  modalDate.textContent = date;
  activityList.innerHTML = '';
  const dayActivities = activities[date] || [];
  dayActivities.forEach(a => {
    const li = document.createElement('li');
    li.textContent = a;
    activityList.appendChild(li);
  });

  suggestionBox.textContent = dayActivities.length === 0 ? `💡 Suggestion: ${suggestions[Math.floor(Math.random()*suggestions.length)]}` : '';
}

// Close modal
closeModal.onclick = () => dayModal.style.display = 'none';
window.onclick = e => { if(e.target == dayModal) dayModal.style.display = 'none'; };

// Add activity
addActivityBtn.addEventListener('click', () => {
  const activity = activityInput.value.trim();
  if(activity) {
    const date = modalDate.textContent;
    if(!activities[date]) activities[date] = [];
    activities[date].push(activity);
    const li = document.createElement('li');
    li.textContent = activity;
    activityList.appendChild(li);
    activityInput.value = '';
    suggestionBox.textContent = '';
  }
});

// Month navigation
prevMonth.addEventListener('click', () => {
  currentDate.setMonth(currentDate.getMonth()-1);
  renderCalendar(currentDate);
});
nextMonth.addEventListener('click', () => {
  currentDate.setMonth(currentDate.getMonth()+1);
  renderCalendar(currentDate);
});

// Initial render
renderCalendar(currentDate);
