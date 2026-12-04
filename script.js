function updateResume() {
  // Update text fields with fallback placeholders
  document.getElementById('prev-name').innerText = 
    document.getElementById('name').value || 'Your Name';
    
  document.getElementById('prev-title').innerText = 
    document.getElementById('title').value || 'Job Title';
    
  document.getElementById('prev-email').innerText = 
    document.getElementById('email').value || 'email@example.com';
    
  document.getElementById('prev-phone').innerText = 
    document.getElementById('phone').value || '+123 456 7890';
    
  document.getElementById('prev-summary').innerText = 
    document.getElementById('summary').value || 'A brief summary of your background and goals.';
    
  document.getElementById('prev-experience').innerText = 
    document.getElementById('experience').value || 'Your past roles and achievements.';
    
  document.getElementById('prev-education').innerText = 
    document.getElementById('education').value || 'Your degree and institution.';

  // Convert comma-separated skills into list items
  const skillsInput = document.getElementById('skills').value;
  const skillsList = document.getElementById('prev-skills');
  skillsList.innerHTML = '';

  if (skillsInput.trim() !== '') {
    const skillsArray = skillsInput.split(',');
    skillsArray.forEach(skill => {
      if (skill.trim() !== '') {
        const li = document.createElement('li');
        li.innerText = skill.trim();
        skillsList.appendChild(li);
      }
    });
  } else {
    skillsList.innerHTML = '<li>HTML</li><li>CSS</li><li>JavaScript</li>';
  }
}
