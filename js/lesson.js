const tabs = document.querySelectorAll(".tab_content_item");
const contents = document.querySelectorAll(".tab_content_block");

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

const TOTAL_CARDS = 200;
const CARDS_API = "https://jsonplaceholder.typicode.com/todos";

const cardEl = document.querySelector(".card");
const btnPrev = document.querySelector("#btn-prev");
const btnNext = document.querySelector("#btn-next");
let cardId = 1;

const loadCard = async (id) => {
  cardId = id;
  try {
    const res = await fetch(`${CARDS_API}/${id}`);
    if (!res.ok) throw new Error(res.status);
    const { title, completed } = await res.json();
    cardEl.innerHTML = `
      <p>${title}</p>
      <span>#${id} — ${completed ? "✅" : "❌"}</span>
    `;
  } catch (e) {
    cardEl.innerHTML = "<p>Ошибка загрузки</p>";
  }
};

const switchCard = (step) =>
  loadCard(((cardId - 1 + step + TOTAL_CARDS) % TOTAL_CARDS) + 1);

btnNext.onclick = () => switchCard(1);
btnPrev.onclick = () => switchCard(-1);

loadCard(cardId);

const converterInputs = document.querySelectorAll(".inner_converter input");

const initConverter = async () => {
  try {
    const res = await fetch("../data/converter.json");
    if (!res.ok) throw new Error(res.status);
    const rates = { som: 1, ...(await res.json()) };

    converterInputs.forEach((input) => {
      input.oninput = () => {
        if (input.value === "") {
          converterInputs.forEach((i) => (i.value = ""));
          return;
        }
        const inSom = input.value * rates[input.id];
        converterInputs.forEach((other) => {
          if (other !== input) {
            other.value = (inSom / rates[other.id]).toFixed(2);
          }
        });
      };
    });
  } catch (e) {
    console.error("Converter error:", e);
  }
};

initConverter();
