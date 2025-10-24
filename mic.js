const log = (...a) => (document.getElementById('log').textContent += a.join(' ') + '\n');

async function debug() {
  try {
    if (navigator.permissions?.query) {
      const st = await navigator.permissions.query({ name: 'microphone' });
      log('Permission state:', st.state);
    }
    const devs = await navigator.mediaDevices.enumerateDevices();
    log('Devices:', JSON.stringify(devs.map(d => ({ kind: d.kind, label: d.label, id: d.deviceId }))));
  } catch (e) { log('debug error:', e.name, e.message); }
}

async function start() {
  await debug();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    document.getElementById('sink').srcObject = stream;
    log('✅ Mic granted on full page');
  } catch (e) {
    log('❌ getUserMedia:', e.name, e.message);
  }
}

document.getElementById('start').addEventListener('click', start);
