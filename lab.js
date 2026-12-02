const screen = document.getElementById('screen');
const context = screen.getContext('2d');
const play = document.getElementById('play');
const save = document.getElementById('save');
const expressions = {
  square: { name: '方眼', color: '#36d4ed', pixels: ['0111110','1111111','1111111','1111111','1111111','1111111','1111111','0111110'] },
  smile: { name: '弯弯眼', color: '#56e0cc', pixels: ['0011100','0111110','1100011','1000001'] },
  heart: { name: '爱心', color: '#fc789c', pixels: ['0110110','1111111','1111111','0111110','0011100','0001000'] },
  sleep: { name: '瞌睡', color: '#9eaefa', pixels: ['1100000','1111111','0011111'] }
};
let expression = 'square';
let playing = false;
let timer;

function draw(closed = false) {
  const face = expressions[expression];
  const grid = closed ? ['1111111'] : face.pixels;
  const unit = 4;
  context.fillStyle = '#10171a';
  context.fillRect(0, 0, screen.width, screen.height);
  context.fillStyle = face.color;
  for (const center of [54, 106]) {
    grid.forEach((row, y) => {
      [...row].forEach((pixel, x) => {
        if (pixel === '1') context.fillRect(center - 14 + x * unit, 40 - grid.length * unit / 2 + y * unit, unit, unit);
      });
    });
  }
  screen.setAttribute('aria-label', face.name + '表情的像素预览');
  save.download = 'KU-1-' + face.name + '.png';
  save.href = screen.toDataURL('image/png');
}

function blink() {
  draw(true);
  timer = setTimeout(() => {
    draw();
    timer = setTimeout(blink, 1900);
  }, 145);
}

function setPlaying(active) {
  clearTimeout(timer);
  playing = active;
  play.setAttribute('aria-pressed', String(active));
  play.textContent = active ? '暂停眨眼' : '播放眨眼';
  if (active) blink();
  else draw();
}

document.querySelector('.face-list').addEventListener('change', event => {
  expression = event.target.value;
  draw();
});
play.addEventListener('click', () => setPlaying(!playing));
window.addEventListener('pagehide', () => setPlaying(false));
draw();
