document.addEventListener('DOMContentLoaded', async () => {
  const toggle = document.getElementById('toggle');
  const applyBtn = document.getElementById('applyBtn');

  // Cargar estado global (ya no es por pestaña)
  const res = await chrome.storage.local.get(['enabled']);
  toggle.checked = res.enabled !== false; // Por defecto habilitado

  // Toggle cambia el estado global
  toggle.addEventListener('change', async () => {
    const isEnabled = toggle.checked;
    await chrome.storage.local.set({ enabled: isEnabled });
  });

  // Botón aplicar solo recarga la pestaña activa
  applyBtn.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab) {
      chrome.tabs.reload(tab.id);
    }
  });
});
