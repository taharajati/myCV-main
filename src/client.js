import { emailjs } from './config.js';

const form = document.getElementById('contact-form');
const fields = form.elements;
const text = JSON.parse(form.dataset.text);
const hints = JSON.parse(form.dataset.hints);
const topics = JSON.parse(form.dataset.topics);
const status = form.querySelector('.status');
const button = form.querySelector('button');

// The message box asks a different question for a project and for a job.
const showHint = () => {
  fields.message.placeholder = hints[fields.topic.value];
};
form.addEventListener('change', showHint);

// Buttons elsewhere on the page can choose the topic.
document.querySelectorAll('[data-topic]').forEach((a) =>
  a.addEventListener('click', () => {
    fields.topic.value = a.dataset.topic;
    showHint();
  }),
);

const say = (message, kind, withEmail) => {
  status.className = `status ${kind}`;
  status.textContent = message;
  if (withEmail) {
    const a = document.createElement('a');
    a.href = `mailto:${text.email}`;
    a.textContent = text.email;
    status.append(' ', a);
  }
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (button.disabled) return;
  const firstWrong = [fields.user_name, fields.user_email, fields.message].find((f) => {
    const bad = !f.value.trim() || !f.checkValidity();
    f.setAttribute('aria-invalid', bad);
    return bad;
  });
  if (firstWrong) {
    say(text.missing, 'bad');
    firstWrong.focus();
    return;
  }
  button.disabled = true;
  button.textContent = text.sending;
  say('', '');
  try {
    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: emailjs.service,
        template_id: emailjs.template,
        user_id: emailjs.publicKey,
        template_params: {
          user_name: fields.user_name.value.trim(),
          user_email: fields.user_email.value.trim(),
          message: `[${topics[fields.topic.value]}] ${fields.message.value.trim()}`,
        },
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
    form.reset();
    showHint();
    say(text.sent, 'good');
  } catch {
    say(text.failed, 'bad', true);
  }
  button.disabled = false;
  button.textContent = text.send;
});

// Drawings play once, the first time they come into view.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((x) => {
        if (!x.isIntersecting) return;
        x.target.classList.add('play');
        seen.unobserve(x.target);
      }),
    { threshold: 0.35 },
  );
  document.querySelectorAll('.cards, .ladder, .track').forEach((el) => seen.observe(el));
}
