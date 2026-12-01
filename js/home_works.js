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
runPromises();
