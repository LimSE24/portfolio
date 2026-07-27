const sections = document.querySelectorAll(".section");

let currentIndex = 0;
let isScrolling = false;

function moveSection(index) {
  window.scrollTo({
    top: sections[index].offsetTop,
    behavior: "smooth"
  });
}

window.addEventListener("wheel", (e) => {

  // 모바일에서는 풀페이지 이동 끄기
  if (window.innerWidth <= 500) return;

  if (isScrolling) return;

  if (e.deltaY > 0) {
    currentIndex++;
  } else {
    currentIndex--;
  }

  if (currentIndex < 0) currentIndex = 0;
  if (currentIndex >= sections.length) {
    currentIndex = sections.length - 1;
  }

  moveSection(currentIndex);

  isScrolling = true;

  setTimeout(() => {
    isScrolling = false;
  }, 700);

});

const menuItems = document.querySelectorAll(".side .bar li");

menuItems.forEach(item => {
  item.addEventListener("click", () => {

    menuItems.forEach(li => li.classList.remove("active"));

    item.classList.add("active");

  });
});

const menuBtn = document.querySelector(".menubtn");
const side = document.querySelector(".side");
const overlay = document.querySelector(".overlay");
const xbtn = document.querySelector(".xbtn");

menuBtn.addEventListener("click", () => {
  side.classList.toggle("active");
  overlay.classList.toggle("active");
});

const menuLinks = document.querySelectorAll(".side a");

menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    side.classList.remove("active");
    overlay.classList.remove("active");
  });
});

overlay.addEventListener("click", () => {
  side.classList.remove("active");
  overlay.classList.remove("active");
});

xbtn.addEventListener("click", () => {
  side.classList.remove("active");
  overlay.classList.remove("active");
});

emailjs.init({
  publicKey: "xGWf7CnsUGDBkKJ-E",
});


document.querySelector("#contact-form").addEventListener("submit", function(e){
  e.preventDefault();

  const name = this.name.value.trim();
  const email = this.email.value.trim();
  const message = this.message.value.trim();

  if (!name || !email || !message) {
    alert("모든 항목을 입력해주세요!");
    return;
  }

  emailjs.sendForm(
    "service_2bucpqj",
    "template_31qi4if",
    this
  )
  .then(() => {
    alert("메일이 성공적으로 전송되었습니다!");
    this.reset();
  })
  .catch((error) => {
    console.log(error);
    alert("메일 전송에 실패했습니다.");
  });
});

