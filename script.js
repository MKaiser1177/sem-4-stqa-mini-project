
lucide.createIcons();






document.querySelectorAll("[data-topic]").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll("[data-topic]").forEach(item => {
      item.classList.remove("active");
      item.classList.add("text-slate-600");
    });

    button.classList.add("active");
    button.classList.remove("text-slate-600");

  });

});






document.querySelectorAll("[data-time]").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll("[data-time]").forEach(item => {
      item.classList.remove("active");
      item.classList.add("text-slate-600");
    });

    button.classList.add("active");
    button.classList.remove("text-slate-600");

  });

});






const dedupToggle = document.getElementById("dedupToggle");
const dedupDescription = document.getElementById("dedupDescription");

dedupToggle.addEventListener("change", () => {

  if (dedupToggle.checked) {

    dedupDescription.textContent =
      "(Active: 184 unique threads from 1,420 articles, 0 duplicates shown)";

  } else {

    dedupDescription.textContent =
      "(Inactive: Duplicate articles are now included in the feed)";

  }

});






const dropdownButton =
  document.getElementById("sourceDropdownButton");

const dropdown =
  document.getElementById("sourceDropdown");

const dropdownOptions =
  document.getElementById("dropdownSourceOptions");

const sourceNames = [
  "Reuters",
  "AP News",
  "BBC News",
  "Bloomberg",
  "Financial Times",
  "The Guardian",
  "NPR"
];

sourceNames.forEach(name => {

  const button = document.createElement("button");

  button.textContent = name;

  button.className =
    "w-full text-left px-3 py-2 rounded-lg text-xs " +
    "hover:bg-blue-50 hover:text-blue-600";

  button.addEventListener("click", () => {

    dropdownButton.innerHTML =
      name + ' <i data-lucide="chevron-down" class="w-3.5 h-3.5"></i>';

    dropdown.classList.remove("show");

    lucide.createIcons();

  });

  dropdownOptions.appendChild(button);

});


dropdownButton.addEventListener("click", (event) => {

  event.stopPropagation();

  dropdown.classList.toggle("show");

});


document.querySelector('[data-source-option="all"]')
  .addEventListener("click", () => {

    dropdownButton.innerHTML =
      'All Sources <i data-lucide="chevron-down" class="w-3.5 h-3.5"></i>';

    dropdown.classList.remove("show");

    lucide.createIcons();

  });


document.addEventListener("click", (event) => {

  if (!dropdown.contains(event.target) &&
      !dropdownButton.contains(event.target)) {

    dropdown.classList.remove("show");

  }

});






const mobileMenuButton =
  document.getElementById("mobileMenuButton");

const sidebar =
  document.getElementById("sidebar");

const mobileOverlay =
  document.getElementById("mobileOverlay");


function openSidebar() {

  sidebar.classList.remove("-translate-x-full");
  mobileOverlay.classList.remove("hidden");

  mobileMenuButton.innerHTML =
    '<i data-lucide="x" class="w-5 h-5"></i>';

  lucide.createIcons();

}


function closeSidebar() {

  sidebar.classList.add("-translate-x-full");
  mobileOverlay.classList.add("hidden");

  mobileMenuButton.innerHTML =
    '<i data-lucide="menu" class="w-5 h-5"></i>';

  lucide.createIcons();

}


mobileMenuButton.addEventListener("click", () => {

  if (sidebar.classList.contains("-translate-x-full")) {
    openSidebar();
  } else {
    closeSidebar();
  }

});


mobileOverlay.addEventListener("click", closeSidebar);




document.querySelectorAll("[data-topic]").forEach(button => {

  button.addEventListener("click", () => {

    if (window.innerWidth < 768) {
      closeSidebar();
    }

  });

});






const tabs = document.querySelectorAll(".feed-tab");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  });
});






const questionBox = document.getElementById("question-box");
const suggestButtons = document.querySelectorAll(".suggest-btn");

suggestButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    questionBox.value = btn.textContent;
  });
});

document.getElementById("ask-btn").addEventListener("click", () => {
  const question = questionBox.value.trim();

  if (question === "") {
    alert("Please type a question first.");
  } else {
    alert("You asked: " + question + "\n\nAnswer: This is a demo response. The real AI answer will come from the backend later.");
  }
});


document.getElementById("headerAskButton").addEventListener("click", () => {
  document.getElementById("askNewsPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  questionBox.focus();
});
