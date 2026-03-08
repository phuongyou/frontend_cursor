export function showToast(msg, type = 'green') {
  let t = document.getElementById('toast-bar');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast-bar';
    t.style.cssText =
      'position:fixed;bottom:50px;left:50%;transform:translateX(-50%);padding:8px 18px;border-radius:4px;font-size:12px;font-weight:600;z-index:9999;box-shadow:0 2px 8px rgba(0,0,0,.25);transition:opacity .3s;pointer-events:none';
    document.body.appendChild(t);
  }
  t.style.background = type === 'green' ? '#1e6b45' : type === 'amber' ? '#92600a' : '#9b1c1c';
  t.style.color = 'white';
  t.style.opacity = '1';
  t.textContent = msg;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => (t.style.opacity = '0'), 3500);
}

