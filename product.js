const picker = document.querySelector('.mini-picker');
const photo = document.getElementById('style-photo');
const caption = document.getElementById('style-caption');

function updatePhoto() {
  const { shape, color } = picker.elements;
  const styleLabel = shape.value.toUpperCase() + ' 款';
  const colorLabel = color.value === 'black' ? '黑色' : '白色';
  photo.src = 'assets/product/mini-' + shape.value + '-' + color.value + '.webp';
  photo.alt = styleLabel + colorLabel + ' KU-1，蓝绿色方眼亮起，安装在 BJD 素体上';
  caption.textContent = styleLabel + ' · ' + colorLabel;
}

picker.addEventListener('change', updatePhoto);
window.addEventListener('pageshow', updatePhoto);
