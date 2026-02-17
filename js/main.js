(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const form = document.getElementById('reservationForm');
  if (!form) {
    return;
  }

  form.addEventListener('submit', (event) => {
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      event.preventDefault();
      alert('Hvala! Rezervacija je bila uspesno poslana.');
      form.reset();
      form.classList.remove('was-validated');
    }

    form.classList.add('was-validated');
  });
})();
