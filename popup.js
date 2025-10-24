const log = (...a) => (document.getElementById('log').textContent += a.join(' ') + '\n');

document.getElementById('openPage').addEventListener('click', async () => {
  try {
    const url = chrome.runtime.getURL('mic.html'); // สร้าง URL ที่ถูกต้องของไฟล์ในแพ็กเกจ
    // วิธี 1: เปิดแท็บใหม่
    await chrome.tabs.create({ url });
    log('Opened:', url);
    // วิธี 2 (สำรอง): ถ้าอยากเปิดใน popup เดียวกัน ให้ใช้ window.open(url)
    // window.open(url, '_blank');
  } catch (e) {
    log('open failed:', e.message);
  }
});
