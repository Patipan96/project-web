const product = document.querySelector('#product');
const details = document.querySelector('#details');
const form = document.querySelector('#quote-form');
const result = document.querySelector('#result');
const message = document.querySelector('#message');
const status = document.querySelector('#status');

function clearDraft() {
  result.hidden = true;
  status.textContent = '';
}

form.addEventListener('input', clearDraft);

document.querySelectorAll('[data-product]').forEach((link) => {
  link.addEventListener('click', () => {
    product.value = link.dataset.product;
    clearDraft();
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const projectDetails = details.value.trim();
  if (!projectDetails) {
    status.textContent = 'กรุณาระบุรายละเอียดโครงการ';
    details.focus();
    return;
  }

  const productName = product.selectedOptions[0].textContent;
  message.value = [
    'สวัสดีครับ/ค่ะ ต้องการขอใบเสนอราคาตู้ไฟฟ้า',
    'ประเภทตู้: ' + productName,
    'รายละเอียดโครงการ: ' + projectDetails,
  ].join('\n');
  result.hidden = false;
  status.textContent = 'ข้อความพร้อมคัดลอกแล้ว';
});

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = 'คัดลอกข้อความแล้ว';
  } catch {
    message.focus();
    message.select();
    status.textContent = 'เลือกข้อความแล้ว กรุณาคัดลอกด้วยคำสั่งของอุปกรณ์';
  }
});
