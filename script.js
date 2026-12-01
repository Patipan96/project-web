const product = document.querySelector('#product');
const details = document.querySelector('#details');
const quantity = document.querySelector('#quantity');
const locationField = document.querySelector('#location');
const detailsHelp = document.querySelector('#details-help');
const form = document.querySelector('#quote-form');
const result = document.querySelector('#result');
const message = document.querySelector('#message');
const status = document.querySelector('#status');
const defaultHint = detailsHelp.textContent;
const productHints = {
  MDB: 'ถ้ามีแบบ ให้ระบุพิกัดเมนเบรกเกอร์และจำนวนสายป้อนออก',
  DB: 'ถ้าทราบ ให้ระบุจำนวนวงจรย่อยและอุปกรณ์ที่จะใช้ไฟ',
  CONTROL: 'ถ้าทราบ ให้ระบุจำนวนและขนาดมอเตอร์ พร้อมลำดับการทำงาน',
};

function showProductHint() {
  const hint = productHints[product.value];
  detailsHelp.textContent = hint ? defaultHint + ' ' + hint : defaultHint;
}

function clearDraft() {
  result.hidden = true;
  status.textContent = '';
}

form.addEventListener('input', clearDraft);
product.addEventListener('change', showProductHint);
showProductHint();

document.querySelectorAll('[data-product]').forEach((link) => {
  link.addEventListener('click', () => {
    product.value = link.dataset.product;
    showProductHint();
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
  const lines = [
    'สวัสดีครับ/ค่ะ ต้องการขอใบเสนอราคาตู้ไฟฟ้า',
    'ประเภทตู้: ' + productName,
  ];
  if (quantity.value) lines.push('จำนวน: ' + quantity.value + ' ตู้');
  const province = locationField.value.trim();
  if (province) lines.push('จังหวัดที่ติดตั้ง: ' + province);
  lines.push('รายละเอียดโครงการ: ' + projectDetails);
  message.value = lines.join('\n');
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
