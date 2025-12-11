function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
}

const items = document.querySelectorAll('.faq-item');

items.forEach(item => {
  item.querySelector('.faq-question').onclick = () => {
    item.classList.toggle('active');
    const answer = item.querySelector('.faq-answer');

    if (item.classList.contains('active')) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = null;
    }
  };
});

const input = document.querySelector(".js-input");
const display = document.querySelector(".js-display");

input.addEventListener("input", () => {
  const email = input.value;
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (email === "") {
    display.textContent = "";
    input.classList.remove("error");
    return;
  }

  if (!valid) {
    display.textContent = "Whoops, make sure it's an email";
    input.classList.add("error");
  } else {
    display.textContent = "";
    input.classList.remove("error");
  }
});

const tabs = document.querySelectorAll('.tab');
const featureImg = document.getElementById('feature-img');
const featureTitle = document.getElementById('feature-title');
const featureDesc = document.getElementById('feature-desc');

// Data for each tab
const tabData = {
  1: {
    img: 'images/illustration-features-tab-1.svg',
    title: 'Bookmark in one click',
    desc: `Organize your bookmarks however you like.<br>
           Our simple drag-and-drop interface gives<br>
           you complete control over how you manage<br>
           your favourite sites.`
  },
  2: {
    img: 'images/illustration-features-tab-2.svg',
    title: 'Speedy Searching',
    desc: `Our powerful search feature helps you find<br>
           saved sites instantly. No more endless scrolling.`
  },
  3: {
    img: 'images/illustration-features-tab-3.svg',
    title: 'Easy Sharing',
    desc: `Share your bookmarks with friends and colleagues<br>
           with a single click. Collaboration made simple.`
  }
};

// Add click event to each tab
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active class from all tabs
    tabs.forEach(t => t.classList.remove('active'));
    // Add active to clicked tab
    tab.classList.add('active');

    // Get tab id
    const tabId = tab.getAttribute('data-tab');
    // Update content
    featureImg.src = tabData[tabId].img;
    featureTitle.innerHTML = tabData[tabId].title;
    featureDesc.innerHTML = tabData[tabId].desc;
  });
});




