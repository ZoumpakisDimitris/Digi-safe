// DigiSafe – small progressive enhancements (all pages)
document.addEventListener('DOMContentLoaded', () => {
	// Footer year
	const year = document.getElementById('year');
	if (year) year.textContent = new Date().getFullYear();

	// Scroll-to-top button
	const up = document.getElementById('scroll-up');
	if (up) {
		const toggle = () => up.classList.toggle('show', window.scrollY > 400);
		window.addEventListener('scroll', toggle, { passive: true });
		toggle();
		up.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
	}

	// Client-side form validation.
	// NOTE: the site is static, so there is no backend yet – forms validate and
	// confirm locally but do not transmit anything.
	const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	function wire(formId, statusId, okMessage) {
		const form = document.getElementById(formId);
		const status = document.getElementById(statusId);
		if (!form || !status) return;
		form.addEventListener('submit', (e) => {
			e.preventDefault();
			const missing = [...form.querySelectorAll('[required]')].find((f) => !f.value.trim());
			const email = form.querySelector('input[type=email]');
			status.className = 'form-status';
			if (missing) {
				status.textContent = 'Please fill in all required fields.';
				status.classList.add('error');
				missing.focus();
			} else if (email && !EMAIL.test(email.value.trim())) {
				status.textContent = 'Please enter a valid email address.';
				status.classList.add('error');
				email.focus();
			} else {
				status.textContent = okMessage;
				status.classList.add('ok');
				form.reset();
			}
		});
	}

	wire('newsletter-form', 'newsletter-status', 'Thanks! (Demo: no mailing list is connected yet.)');
	wire('contact-form', 'contact-status', 'Thanks! (Demo: messages are not sent anywhere yet.)');
});
