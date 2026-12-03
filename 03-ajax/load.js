const button = document.getElementById('load');
const status = document.getElementById('status');
const list = document.getElementById('proposals');

button.addEventListener('click', async () => {
  button.disabled = true;
  status.textContent = 'Loading…';
  list.replaceChildren();
  try {
    const response = await fetch('proposals.json');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const proposals = await response.json();
    for (const proposal of proposals) {
      const item = document.createElement('li');
      item.textContent = proposal.title + ' — ' + proposal.status;
      list.append(item);
    }
    status.textContent = proposals.length + ' proposals loaded.';
  } catch {
    status.textContent = 'Could not load proposals. Check the file URL and try again.';
  } finally {
    button.disabled = false;
  }
});
