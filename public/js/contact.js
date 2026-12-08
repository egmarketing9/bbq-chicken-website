/* =====================================================
   BB.Q Chicken East Malaysia – Contact page (ES module)
   1. Contact details from data/site-data.js
   2. Outlet list from data/outlets-data.js
   3. Form checking (validation) and error messages
   4. Spam protection (honeypot + 3-second minimum)
   5. Sending: ONE function, submitInquiry(data)
      saves to Firestore (inquiries collection), then
      emails a copy to the staff inbox through Web3Forms.
   ===================================================== */

import { contactInfo } from '../data/site-data.js';
import { outlets } from '../data/outlets-data.js';
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from './web3forms-config.js';

const pageLoadedAt = Date.now();
const MIN_FILL_TIME_MS = 3000;            // faster than this = probably a bot
const MESSAGE_MAX = 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SUCCESS_MESSAGE = "Thank you! We've received your message and will get back to you soon.";
const ERROR_MESSAGE = 'Sorry, something went wrong. Please try again later.';
const EMAIL_TIMEOUT_MS = 10000;           // give up on the email copy after 10 s

const INQUIRY_TYPES = {
  'general': 'General Inquiry',
  'feedback': 'Feedback',
  'events-catering': 'Events & Catering',
  'business-partnership': 'Business & Partnership',
};


/* =====================================================
   5. SENDING – the ONLY place where messages are sent.
   Saves the message to Firestore ("inquiries" collection).
   firestore.rules checks every message again on Google's side.
   After a successful save, a copy is emailed to the staff inbox
   (Web3Forms). If only the email fails, the visitor still sees
   the thank-you message: the message is already saved.
   ===================================================== */
export async function submitInquiry(data, { botcheck = '' } = {}) {
  // Load Firebase only when someone actually sends a message.
  // This keeps the page fast, and the rest of the page still works
  // even if Google's CDN is blocked.
  const { db, collection, addDoc, serverTimestamp } = await import('./firebase.js');
  await addDoc(collection(db, 'inquiries'), { ...data, createdAt: serverTimestamp() });

  try {
    await sendEmailCopy(data, botcheck);
  } catch (error) {
    // Developers only (browser console); the visitor is not told
    console.error('Contact form: saved, but the email copy could not be sent.', error);
  }
  return { sent: true };
}

// Email copy through Web3Forms (key and address: js/web3forms-config.js).
// Readable labels instead of the internal codes; "email" becomes the reply-to
// address, so replying goes straight to the customer.
async function sendEmailCopy(data, botcheck) {
  const inquiryType = INQUIRY_TYPES[data.inquiryType] || data.inquiryType;
  const outlet = outlets.find((item) => item.id === data.outlet);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), EMAIL_TIMEOUT_MS);

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New website enquiry: ${inquiryType} from ${data.name}`,
        from_name: 'BB.Q Chicken East Malaysia Website',
        name: data.name,
        email: data.email,
        phone: data.phone || 'Not given',
        inquiry_type: inquiryType,
        outlet: outlet ? outlet.name : 'Not given',
        message: data.message,
        botcheck, // Web3Forms' own spam check: must stay empty
      }),
      signal: controller.signal,
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success !== true) {
      throw new Error(`Web3Forms answered ${response.status}: ${result.message || 'no details'}`);
    }
  } finally {
    clearTimeout(timer);
  }
}


/* ---------- 1. Contact details ---------- */

function isPlaceholder(value) {
  return !value || String(value).trim().startsWith('[PLACEHOLDER');
}

// Shows a detail as plain text (placeholder), or as an email / phone link when real
function fillContactDetail(element, value) {
  element.replaceChildren();

  if (isPlaceholder(value)) {
    element.classList.add('is-placeholder');
    element.textContent = value || '[PLACEHOLDER: contact detail]';
    return;
  }

  element.classList.remove('is-placeholder');
  const text = String(value).trim();

  if (EMAIL_PATTERN.test(text)) {
    const link = document.createElement('a');
    link.href = `mailto:${text}`;
    // <wbr> = the only place the address may break (right after the "@")
    const at = text.indexOf('@') + 1;
    link.append(text.slice(0, at), document.createElement('wbr'), text.slice(at));
    element.append(link);
  } else if (/^\+?[\d\s-]+$/.test(text) && text.replace(/\D/g, '').length >= 7) {
    const link = document.createElement('a');
    link.href = `tel:${text.replace(/[^\d+]/g, '')}`;
    link.textContent = text;
    element.append(link);
  } else {
    element.textContent = text;
  }
}

document.querySelectorAll('[data-contact]').forEach((element) => {
  fillContactDetail(element, contactInfo[element.dataset.contact]);
});


/* ---------- 2. Outlet list (grouped by state) ---------- */

function fillOutletOptions(select) {
  const states = [...new Set(outlets.map((outlet) => outlet.state))];
  states.forEach((state) => {
    const group = document.createElement('optgroup');
    group.label = state;
    outlets
      .filter((outlet) => outlet.state === state)
      .forEach((outlet) => group.append(new Option(outlet.name, outlet.id)));
    select.append(group);
  });
}


/* ---------- 3. Form checking ---------- */

// Each rule returns an error message, or '' when the value is fine
const rules = {
  name(value) {
    if (!value) return 'Please enter your full name.';
    if (value.length < 2) return 'Please enter at least 2 characters.';
    if (value.length > 100) return 'Please use 100 characters or fewer.';
    return '';
  },
  email(value) {
    if (!value) return 'Please enter your email address.';
    if (value.length > 254 || !EMAIL_PATTERN.test(value)) {
      return 'Please enter a valid email address, e.g. name@example.com.';
    }
    return '';
  },
  phone(value) {
    if (!value) return ''; // optional
    if (!/^[\d\s+-]+$/.test(value)) return 'Please use only numbers, spaces, + and -.';
    if (value.replace(/\D/g, '').length < 7) return 'Please enter at least 7 digits.';
    if (value.length > 20) return 'Please use 20 characters or fewer.';
    return '';
  },
  inquiryType(value) {
    return INQUIRY_TYPES[value] ? '' : 'Please choose an inquiry type.';
  },
  outlet(value) {
    if (value === '' || outlets.some((outlet) => outlet.id === value)) return '';
    return 'Please choose an outlet from the list.';
  },
  message(value) {
    if (!value) return 'Please enter your message.';
    if (value.length < 10) return `Please enter at least 10 characters (currently ${value.length}).`;
    if (value.length > MESSAGE_MAX) return `Please use ${MESSAGE_MAX} characters or fewer.`;
    return '';
  },
  consent(checked) {
    return checked ? '' : 'Please tick this box to agree before sending.';
  },
};

const FIELD_NAMES = Object.keys(rules); // also the order used to find the first error

function setUpContactForm(form) {
  const field = (name) => form.elements.namedItem(name);
  const submitButton = form.querySelector('[type="submit"]');
  const statusEl = form.querySelector('[data-form-status]');
  const counterEl = form.querySelector('[data-message-counter]');
  const honeypot = field('website');
  const changed = new Set(); // fields the visitor has typed in or changed

  // Trimmed text (or true/false for the checkbox)
  function getValue(name) {
    const input = field(name);
    return input.type === 'checkbox' ? input.checked : input.value.trim();
  }

  function showError(name, message) {
    const input = field(name);
    document.getElementById(`${input.id}-error`).textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  }

  function checkField(name) {
    const message = rules[name](getValue(name));
    showError(name, message);
    return message;
  }

  function setStatus(text, type = 'info') {
    statusEl.className = `form-status form-status--${type}`;
    statusEl.textContent = '';
    // Short delay so screen readers announce the message even if it's the same as before
    // (a timer, not requestAnimationFrame, which browsers pause in background tabs)
    setTimeout(() => { statusEl.textContent = text; }, 50);
  }

  function updateCounter() {
    const length = field('message').value.length;
    counterEl.textContent = `${length} / ${MESSAGE_MAX} characters`;
    counterEl.classList.toggle('is-over', length > MESSAGE_MAX);
  }

  // Everything the form collects, trimmed and cut to the maximum lengths
  function collectData() {
    return {
      name: getValue('name').slice(0, 100),
      email: getValue('email').slice(0, 254),
      phone: getValue('phone').slice(0, 20),
      inquiryType: getValue('inquiryType'),
      outlet: getValue('outlet'),
      message: getValue('message').slice(0, MESSAGE_MAX),
      consent: getValue('consent') === true,
    };
  }

  // Fill the outlet list and the counter, then enable the button
  // (the button starts disabled in the HTML so the form can't be sent without JavaScript)
  fillOutletOptions(field('outlet'));
  updateCounter();
  submitButton.disabled = false;

  // Check a field when leaving it, but only if the visitor changed it
  // (or it is already showing an error) – no errors just for tabbing past
  FIELD_NAMES.forEach((name) => {
    const input = field(name);
    const eventName = input.type === 'checkbox' || input.tagName === 'SELECT' ? 'change' : 'input';

    input.addEventListener(eventName, () => {
      changed.add(name);
      if (name === 'message') updateCounter();
      // Once a field shows an error, re-check it as the visitor fixes it
      if (input.getAttribute('aria-invalid') === 'true' || input.type === 'checkbox') checkField(name);
    });

    input.addEventListener('blur', () => {
      if (changed.has(name) || input.getAttribute('aria-invalid') === 'true') checkField(name);
    });
  });

  let isSubmitting = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return; // ignore double clicks

    // 4. Spam protection: honeypot filled in, or sent too quickly after the page opened.
    // Silently ignore: show the normal message, send nothing.
    const looksLikeSpam = honeypot.value !== '' || Date.now() - pageLoadedAt < MIN_FILL_TIME_MS;
    if (looksLikeSpam) {
      setStatus(SUCCESS_MESSAGE, 'success');
      return;
    }

    // Check every field; move focus to the first problem
    const errors = FIELD_NAMES.filter((name) => checkField(name));
    if (errors.length > 0) {
      setStatus(`Please fix ${errors.length === 1 ? 'the highlighted field' : `the ${errors.length} highlighted fields`} and try again.`, 'error');
      field(errors[0]).focus();
      return;
    }

    // Send to Firestore
    isSubmitting = true;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';

    try {
      await submitInquiry(collectData(), { botcheck: honeypot.value });
      setStatus(SUCCESS_MESSAGE, 'success');
      form.reset();
      changed.clear();
      updateCounter();
    } catch (error) {
      // Technical details for developers only (browser console), never shown to visitors
      console.error('Contact form: the message could not be saved.', error);
      setStatus(ERROR_MESSAGE, 'error');
    } finally {
      isSubmitting = false;
      submitButton.disabled = false;
      submitButton.textContent = 'Send Message';
    }
  });
}


/* ---------- Run on the contact page ---------- */

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  setUpContactForm(contactForm);
}
