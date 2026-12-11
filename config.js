// Endereço do App da Web publicado no Apps Script da planilha "Tarefas da Farmácia".
window.API_URL = 'https://script.google.com/macros/s/AKfycbyiQbMPMqLCZshknxpE7q-VpTTrXbWPkIrfJwSfWYLKwQ5Uivk_K1X5GMCodPqxtAB1/exec';

// POST com JSON em texto (sem login do Google, funciona com várias contas no celular).
window.api = async function (acao, dados) {
  let r;
  try {
    r = await fetch(window.API_URL, { method: 'POST', body: JSON.stringify(Object.assign({ acao: acao }, dados || {})) });
  } catch (e) {
    throw new Error('Sem conexão com a internet. Tente de novo.');
  }
  let j;
  try { j = await r.json(); } catch (e) { throw new Error('O servidor não respondeu direito. Tente de novo.'); }
  if (!j.ok) throw new Error(j.erro || 'Erro desconhecido.');
  return j.dados;
};

// Utilidades das duas telas
window.$ = id => document.getElementById(id);
window.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
window.memoria = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
  del: k => { try { localStorage.removeItem(k); } catch (e) {} },
};
window.br = d => d ? d.slice(8, 10) + '/' + d.slice(5, 7) : '';
// Data de hoje no fuso de Brasília, somando n dias (AAAA-MM-DD)
window.diaMais = function (n, base) {
  const h = base || new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
  return new Date(Date.parse(h + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
};
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
