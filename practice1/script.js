const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passInput = document.getElementById('password');

const nameMsg = document.getElementById('nameMsg');
const emailMsg = document.getElementById('emailMsg');
const passMsg = document.getElementById('passMsg');
const submitBtn = document.getElementById('submitBtn');
const clearBtn = document.getElementById('clearBtn');

function show(el, text, ok) {
    el.textContent = text;
    el.className = ok ? 'msg ok' : 'msg bad';
}
function clear(el) {
    el.textContent = '';
    el.className = 'msg';
}

form.onsubmit = function(e) {
    e.preventDefault();
    let okAll = true;

    if (!nameInput.value.trim()) { show(nameMsg, 'Введите имя', false); okAll = false; }
    else { show(nameMsg, 'Ok', true); }

    const em = emailInput.value.trim();
    if (!em || !em.includes('@')) { show(emailMsg, 'Неверный email', false); okAll = false; }
    else { show(emailMsg, 'Ok', true); }

    const p = passInput.value;
    if (p.length < 6) { show(passMsg, 'Короткий пароль (>=6)', false); okAll = false; }
    else { show(passMsg, 'Ok', true); }

    if (okAll) alert('Все верно!');
};

nameInput.oninput = function() {
    if (!nameInput.value.trim()) clear(nameMsg);
    else show(nameMsg, 'Ok', true);
};
emailInput.oninput = function() {
    const v = emailInput.value.trim();
    if (!v) clear(emailMsg);
    else if (!v.includes('@')) show(emailMsg, 'Требуется знак @', false);
    else show(emailMsg, 'Ok', true);
};
passInput.oninput = function() {
    const v = passInput.value;
    if (!v) clear(passMsg);
    else if (v.length < 6) show(passMsg, 'Минимум 6 символов', false);
    else show(passMsg, 'Ok', true);
};

clearBtn.onclick = function() {
    form.reset();
    [nameMsg, emailMsg, passMsg].forEach(clear);
    nameInput.focus();
};

submitBtn.onmouseenter = function() {
    submitBtn.style.background = '#222';
    submitBtn.style.color = '#fff';
};
submitBtn.onmouseleave = function() {
    submitBtn.style.background = '';
    submitBtn.style.color = '';
};