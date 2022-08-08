const days = document.querySelectorAll('.day');
const suggestions = [
  "Take a short walk",
  "Read a chapter of a book",
  "Try a new recipe",
  "Meditate for 10 minutes",
  "Call a friend"
];

days.forEach(day => {
  const addBtn = day.querySelector('.add-activity-btn');
  const activitiesList = day.querySelector('.activities');
  const suggestionBox = day.querySelector('.suggestion');

  // Add activity
  addBtn.addEventListener('click', () => {
    const activity = prompt(`Enter activity for ${day.dataset.day}:`);
    if(activity) {
      const li = document.createElement('li');
      li.textContent = activity;
      activitiesList.appendChild(li);
      suggestionBox.textContent = '';
    } else if(activitiesList.children.length === 0) {
      // Show suggestion if empty
      const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
      suggestionBox.textContent = `💡 Suggestion: ${randomSuggestion}`;
    }
  });
});
