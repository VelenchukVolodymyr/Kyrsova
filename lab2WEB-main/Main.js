const data = [
  { type: 'date', name: 'Ввід дати' },
  { type: 'canvas', name: '2D графіка' },
  { type: 'text', name: 'Робота з текстом' }
];

let visibleCount = 1;

function renderCards(filter = 'all') {
  const container = document.getElementById('card-container');
  container.innerHTML = '';

  const filtered = data.slice(0, visibleCount);

  filtered.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'card open';

    const inputId = 'date-input-' + index;

    let content = `
      <div class="desc">
        <strong>${item.name}</strong><br>
        <input type="text" id="${inputId}" placeholder="12/03/2026" maxlength="10"><br>

        <label><input type="checkbox" class="normal"> Звичайна</label>
        <label><input type="checkbox" class="reverse"> Реверсивна</label>
      </div>

      <button class="add-btn" style="font-size:12px;padding:3px 6px;">➕ Додати</button>
      <button class="delete-btn" style="font-size:12px;padding:3px 6px;">❌</button>
    `;

    card.innerHTML = content;

    const input = card.querySelector(`#${inputId}`);
    const normalCb = card.querySelector('.normal');
    const reverseCb = card.querySelector('.reverse');
    const addBtn = card.querySelector('.add-btn');

    // 🔢 Автоформат введення (додає /)
    input.addEventListener('input', () => {
      let value = input.value.replace(/\D/g, '');

      if (value.length > 2) value = value.slice(0,2) + '/' + value.slice(2);
      if (value.length > 5) value = value.slice(0,5) + '/' + value.slice(5,9);

      input.value = value;
    });

    // 🔁 Функція зміни формату
    function updateFormat() {
      let value = input.value;
      if (value.length !== 10) return;

      let [day, month, year] = value.split('/');

      // тільки одна галочка активна
      if (this === normalCb) reverseCb.checked = false;
      if (this === reverseCb) normalCb.checked = false;

      // 🟢 звичайна
      if (normalCb.checked) {
        input.value = `${day}/${month}/${year}`;
      }

      // 🔵 реверсивна
      if (reverseCb.checked) {
        input.value = `${year}/${month}/${day}`;
      }
    }

    normalCb.addEventListener('change', updateFormat);
    reverseCb.addEventListener('change', updateFormat);

    // ➕ ДОДАТИ (локальна кнопка)
    addBtn.addEventListener('click', () => {
      visibleCount++;
      renderCards();
    });

    // ❌ ВИДАЛИТИ
    card.querySelector('.delete-btn').addEventListener('click', () => {
      if (visibleCount > 0) {
        visibleCount--;
        renderCards();
      }
    });

    container.appendChild(card);
  });
}

// ➕ Load more
document.getElementById('load-more').addEventListener('click', () => {
  visibleCount += 1;
  renderCards();
});

let currentFilter = 'all';
renderCards();


// Tooltip (без змін)
const logo = document.getElementById('logo');
const tooltip = document.getElementById('tooltip');
logo.addEventListener('mouseover', () => tooltip.style.display = 'block');
logo.addEventListener('mouseout', () => tooltip.style.display = 'none');


// Subscription (без змін)
window.addEventListener('load', () => {
  if (!localStorage.getItem('subscribed')) {
    setTimeout(() => {
      document.getElementById('subscription-popup').style.display = 'block';
    }, 3000);
  }
});

document.getElementById('accept-subscription').onclick = () => {
  localStorage.setItem('subscribed', 'true');
  document.getElementById('subscription-popup').style.display = 'none';
  alert('Дякуємо за підписку!');
};

document.getElementById('decline-subscription').onclick = () => {
  document.getElementById('subscription-popup').style.display = 'none';
};


// Ad Modal (без змін)
setTimeout(() => {
  const modal = document.getElementById('ad-modal');
  const closeBtn = document.getElementById('close-ad');
  const timer = document.getElementById('timer');
  modal.style.display = 'block';

  let timeLeft = 5;
  const interval = setInterval(() => {
    timeLeft--;
    timer.textContent = timeLeft;
    if (timeLeft <= 0) {
      closeBtn.disabled = false;
      clearInterval(interval);
    }
  }, 1000);

  closeBtn.addEventListener('click', () => modal.style.display = 'none');
}, 7000);


// Hash (залишив, але фільтр тепер не використовується)
window.addEventListener('DOMContentLoaded', () => {
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    currentFilter = hash;
    renderCards(currentFilter);
  }
});