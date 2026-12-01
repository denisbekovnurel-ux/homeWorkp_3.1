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
