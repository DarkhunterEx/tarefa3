console.log('[script.js] carregado');

function ls(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch (e) {
    console.error('[ls] erro ao parsear key:', key, e);
    return [];
  }
}
function setLs(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('[setLs] erro ao setar key:', key, e);
  }
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2,6);
}
function formatDateTimeLocal(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleString();
}
