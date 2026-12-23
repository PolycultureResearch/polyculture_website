// Booking form on offer pages (offer.html) and the note form on the contact page (contact.html).
// With an endpoint, posts the answers and confirms in place. Without one,
// opens the visitor's email app with the answers filled in.
(function () {
  const form = document.querySelector('.offer-form');
  if (!form) return;

  const status = document.querySelector('.offer-form__status');
  const button = form.querySelector('.offer-form__submit');
  const { endpoint, email, success } = form.dataset;

  function say(message) {
    status.textContent = message;
    status.focus();
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    const data = new FormData(form);
    // The phone field is hidden unless a call is requested.
    if (!data.get('call')) data.delete('phone');

    if (!endpoint) {
      const body = [
        'Name: ' + data.get('name'),
        'Work email: ' + data.get('email'),
        'Company: ' + data.get('company'),
        data.get('note') ? 'Notes: ' + data.get('note') : '',
        data.get('call') ? 'Call me to talk it over: Yes' : '',
        data.get('phone') ? 'Phone: ' + data.get('phone') : '',
      ].filter(Boolean).join('\r\n');
      window.location.href = 'mailto:' + email +
        '?subject=' + encodeURIComponent(data.get('subject')) +
        '&body=' + encodeURIComponent(body);
      say('Your email app should open with your request filled in. Press send there to finish. If nothing opens, write to ' + email + '.');
      return;
    }

    button.disabled = true;
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      form.hidden = true;
      // Offer pages only: the line under the form now offers a call.
      const callLink = document.querySelector('.offer-form__questions a');
      if (callLink) callLink.textContent = callLink.dataset.after;
      say(success);
    } catch (error) {
      say("That didn't go through. Please try again, or write to " + email + '.');
    } finally {
      button.disabled = false;
    }
  });
})();
