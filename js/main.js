// Automate Tech — Site Navigation

// Navigate between pages
function navigate(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById(`page-${page}`);
  if (target) {
    target.classList.add('active');
  }

  // Update nav links
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('onclick')?.includes(`'${page}'`)) {
      link.classList.add('active');
    }
  });

  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update URL hash without scrolling
  history.pushState(null, '', `#${page}`);
}

// Mobile menu toggle
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  header.classList.toggle('scrolled', window.scrollY > 20);
});

// Handle hash on load
window.addEventListener('DOMContentLoaded', () => {
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById(`page-${hash}`)) {
    navigate(hash);
  }
});

// Handle back/forward browser navigation
window.addEventListener('popstate', () => {
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById(`page-${hash}`)) {
    navigate(hash);
  } else {
    navigate('home');
  }
});

// Form handler (placeholder — update with your endpoint)
function handleForm(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button');
  const originalText = btn.innerHTML;

  btn.innerHTML = 'Sending...';
  btn.disabled = true;

  // For now, simulate send + show message
  setTimeout(() => {
    btn.innerHTML = '✅ Message Sent!';
    btn.style.background = '#22c55e';

    setTimeout(() => {
      form.reset();
      btn.innerHTML = originalText;
      btn.disabled = false;
      btn.style.background = '';
    }, 2500);
  }, 1000);

  // TODO: Replace with actual form submission
  // fetch('https://your-api.com/contact', {
  //   method: 'POST',
  //   body: new FormData(form)
  // });
}
