function initGmail() {
  const input = document.querySelector("#gmail_input");
  const button = document.querySelector("#gmail_button");
  const result = document.querySelector("#gmail_result");
  if (!input || !button || !result) return;

  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  button.addEventListener("click", () => {
    if (gmailRegex.test(input.value.trim())) {
      result.textContent = "Почта валидна";
      result.style.color = "green";
    } else {
      result.textContent = "Неверная gmail почта";
      result.style.color = "red";
    }
  });
}

function initBox() {
  const parent = document.querySelector(".parent_block");
  const child = document.querySelector(".child_block");
  if (!parent || !child) return;

  const maxX = parent.clientWidth - child.offsetWidth;
  const maxY = parent.clientHeight - child.offsetHeight;
  const step = 2;

  let x = 0;
  let y = 0;
  let direction = "right";

  function moveAround() {
    if (direction === "right") {
      x = Math.min(x + step, maxX);
      if (x >= maxX) direction = "down";
    } else if (direction === "down") {
      y = Math.min(y + step, maxY);
      if (y >= maxY) direction = "left";
    } else if (direction === "left") {
      x = Math.max(x - step, 0);
      if (x <= 0) direction = "up";
    } else if (direction === "up") {
      y = Math.max(y - step, 0);
      if (y <= 0) direction = "right";
    }

    child.style.left = `${x}px`;
    child.style.top = `${y}px`;

    requestAnimationFrame(moveAround);
  }

  moveAround();
}

function initStopwatch() {
  const secondsEl = document.querySelector("#seconds");
  const startBtn = document.querySelector("#start");
  const stopBtn = document.querySelector("#stop");
  const resetBtn = document.querySelector("#reset");
  if (!secondsEl || !startBtn || !stopBtn || !resetBtn) return;

  let seconds = 0;
  let intervalId = null;

  startBtn.addEventListener("click", () => {
    if (intervalId !== null) return;
    intervalId = setInterval(() => {
      seconds++;
      secondsEl.textContent = seconds;
    }, 1000);
  });

  stopBtn.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = null;
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = null;
    seconds = 0;
    secondsEl.textContent = seconds;
  });
}

function initTabSlider() {
  const tabs = document.querySelectorAll(".tab_content_item");
  const contents = document.querySelectorAll(".tab_content_block");
  if (!tabs.length || !contents.length) return;

  let index = 0;
  let timerId = null;

  function showTab(i) {
    contents.forEach((content) => (content.style.display = "none"));
    tabs.forEach((tab) => tab.classList.remove("tab_content_item_active"));

    contents[i].style.display = "block";
    tabs[i].classList.add("tab_content_item_active");
    index = i;
  }

  function startAuto() {
    clearInterval(timerId);
    timerId = setInterval(() => {
      showTab((index + 1) % tabs.length);
    }, 3000);
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      showTab(i);
      startAuto();
    });
  });

  showTab(0);
  startAuto();
}

function initRegForm() {
  const form = document.querySelector("#reg_form");
  const agree = document.querySelector("#agree");
  const result = document.querySelector("#form_result");
  const buttons = document.querySelectorAll("#reg_form button[data-mode]");
  if (!form || !agree || !result || !buttons.length) return;

  const URL = "https://jsonplaceholder.typicode.com/posts";
  const TIMEOUT_MS = 8000;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let busy = false;

  const setResult = (text, color) => {
    result.textContent = text;
    result.style.color = color;
  };

  const updateButtons = () => {
    buttons.forEach((btn) => (btn.disabled = !agree.checked || busy));
  };

  const validate = (data) => {
    const errors = [];
    const age = Number(data.age);

    if (data.name.trim().length < 2) errors.push("Имя: минимум 2 символа");
    if (!emailRegex.test(data.email.trim())) errors.push("Email некорректный");
    if (data.password.length < 6) errors.push("Пароль: минимум 6 символов");
    if (!data.age || !Number.isInteger(age) || age < 1 || age > 120) {
      errors.push("Возраст: целое число от 1 до 120");
    }
    if (!data.gender) errors.push("Выберите пол");

    return errors;
  };

  const buildRequest = (mode, formData) => {
    if (mode === "json") {
      const data = Object.fromEntries(formData);
      data.age = Number(data.age);
      return {
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      };
    }
    return { body: formData, headers: {} };
  };

  const getErrorMessage = (err) => {
    if (err.name === "AbortError") return "Превышено время ожидания ответа";
    if (err instanceof SyntaxError) return "Сервер вернул некорректный ответ";
    if (err instanceof TypeError) return "Нет соединения или сервер недоступен";
    return err.message;
  };

  const send = async (mode) => {
    if (!agree.checked) {
      setResult("Нужно согласие на обработку данных", "red");
      return;
    }

    const formData = new FormData(form);
    const errors = validate(Object.fromEntries(formData));
    if (errors.length) {
      setResult(errors.join("; "), "red");
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);
    busy = true;
    updateButtons();
    setResult("Отправка...", "white");

    try {
      const { body, headers } = buildRequest(mode, formData);
      const res = await fetch(URL, {
        method: "POST",
        headers,
        body,
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Сервер вернул ошибку ${res.status}`);

      const data = await res.json();
      console.log(`Ответ сервера (${mode}):`, data);
      setResult(`Успешно отправлено (${mode}), id: ${data.id}`, "green");
      form.reset();
    } catch (err) {
      setResult(getErrorMessage(err), "red");
    } finally {
      clearTimeout(timeoutId);
      busy = false;
      updateButtons();
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => send(btn.dataset.mode));
  });
  agree.addEventListener("change", updateButtons);
  form.addEventListener("submit", (e) => e.preventDefault());

  updateButtons();
}

function delay(value, ms, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldFail
        ? reject(new Error(`Ошибка при обработке: ${value}`))
        : resolve(value);
    }, ms);
  });
}

function task1() {
  return delay(1, 500)
    .then((v) => {
      console.log("шаг 1:", v);
      return delay(v + 1, 500, true);
    })
    .then((v) => {
      console.log("шаг 2:", v);
      return delay(v + 1, 500);
    })
    .then((v) => console.log("шаг 3:", v))
    .catch((err) => console.log("catch:", err.message))
    .finally(() => console.log("finally: сработал в любом случае"));
}

async function task2a() {
  try {
    const a = await delay(1, 500);
    const b = await delay(a + 1, 500, true);
    const c = await delay(b + 1, 500);
    console.log(c);
  } catch (err) {
    console.log("catch:", err.message);
  } finally {
    console.log("finally");
  }
}

async function task2b(values) {
  const results = [];
  for (const value of values) {
    try {
      const res = await delay(value, 300, Math.random() > 0.7);
      results.push({ value: res, error: null });
    } catch (err) {
      results.push({ value, error: err.message });
    }
  }
  return results;
}

const makeTasks = () => [
  delay("A", 1000),
  delay("B", 500),
  delay("C", 700, true),
  delay("D", 1200),
];

async function task3All() {
  try {
    const results = await Promise.all(makeTasks());
    console.log("all:", results);
  } catch (err) {
    console.log("all catch:", err.message);
  }
}

async function task3AllSettled() {
  const settled = await Promise.allSettled(makeTasks());

  const succeeded = settled
    .filter((r) => r.status === "fulfilled")
    .map((r) => r.value);
  const failed = settled
    .filter((r) => r.status === "rejected")
    .map((r) => r.reason.message);

  console.log("succeeded:", succeeded);
  console.log("failed:", failed);
}

async function task3Race() {
  try {
    const result = await Promise.race([
      delay("полезный результат", 2000),
      delay("таймаут", 500, true),
    ]);
    console.log("race:", result);
  } catch (err) {
    console.log("race catch:", err.message);
  }
}

async function runPromises() {
  console.log("--- 1 ---");
  await task1();
  console.log("--- 2a ---");
  await task2a();
  console.log("--- 2b ---");
  console.log(await task2b([1, 2, 3, 4]));
  console.log("--- 3: all ---");
  await task3All();
  console.log("--- 3: allSettled ---");
  await task3AllSettled();
  console.log("--- 3: race ---");
  await task3Race();
}

initGmail();
initBox();
initStopwatch();
initTabSlider();
initRegForm();
runPromises();
