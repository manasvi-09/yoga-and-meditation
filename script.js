// Scroll to registration form
function showForm() {
  document.getElementById('joinFormSection').scrollIntoView({behavior:"smooth"});
}

// Load saved registrations
function loadRegistrations() {
  const regs = JSON.parse(localStorage.getItem('registrations') || '[]');
  const container = document.getElementById('registrations');
  container.innerHTML = '';
  if(regs.length===0){ container.innerHTML="<p>No registrations yet.</p>"; return; }
  regs.forEach(r=>{
    const div=document.createElement('div');
    div.textContent=`${r.name} | ${r.email} | Asana: ${r.asana} | Mentor: ${r.mentor}`;
    container.appendChild(div);
  });
}

// Handle form submission
document.getElementById('joinForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name=document.getElementById('name').value;
  const email=document.getElementById('email').value;
  const asana=document.getElementById('asana').value;
  const mentor=document.getElementById('mentor').value;

  const regs = JSON.parse(localStorage.getItem('registrations') || '[]');
  regs.push({name,email,asana,mentor});
  localStorage.setItem('registrations', JSON.stringify(regs));

  alert('Registered Successfully!');
  loadRegistrations();
  this.reset();
});

// Load registrations on page load
loadRegistrations();
