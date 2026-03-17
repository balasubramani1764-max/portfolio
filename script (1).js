const reveals = document.querySelectorAll('.reveal');

function checkReveal() {
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 150; // adjust distance

    if (elementTop < windowHeight - revealPoint && elementTop > 0) {
      el.classList.add('active');   // visible
    } else {
      el.classList.remove('active'); // hide when scroll out
    }
  });
}

window.addEventListener('scroll', checkReveal);
window.addEventListener('load', checkReveal);

const myForm = document.getElementById('registrationForm');

myForm.addEventListener('submit', function(event) {
    // Page refresh aagama thadukka
    event.preventDefault();

    // Form values-ah edukkurom
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    // Basic Validation logic
    if (name === "" || email === "") {
        alert("Ella field-aiyum fill pannunga!");
    } else {
        console.log("Form Submitted Successfully!");
        alert("Nandri " + name + "! Unga details sent aayiduchi.");
        
        // Form-ah reset panna
        myForm.reset();
    }
});

