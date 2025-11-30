function submitForm(e){
  e.preventDefault();
  const name=document.getElementById('name').value;
  const email=document.getElementById('email').value;
  const message=document.getElementById('message').value;
  const status=document.getElementById('formStatus');
  status.textContent='Message sent. We will contact you at ' + email;
  setTimeout(()=>status.textContent='',5000);
  document.getElementById('contactForm').reset();
}