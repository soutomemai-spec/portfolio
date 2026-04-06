/* ===== スクロール ===== */
const panels = document.querySelectorAll(".panel");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

panels.forEach(panel => observer.observe(panel));

/* ===== モーダル ===== */
const data = [
  {
    title: "幼少期",
    img: "https://picsum.photos/id/1011/400",
    text: "周囲に勧められる形で、さまざまなことに挑戦してきました。"
  },
  {
    title: "学生時代",
    img: "https://picsum.photos/id/1015/400",
    text: `ここに長文`
  },
  {
    title: "ITとの出会い",
    img: "https://picsum.photos/id/1016/400",
    text: `ここに長文`
  },
  {
    title: "専門学校",
    img: "https://picsum.photos/id/1018/400",
    text: `ここに長文`
  },
  {
    title: "現在",
    img: "https://picsum.photos/id/1020/400",
    text: `ここに長文`
  }
];

function openModal(index) {
 document.getElementById("modal").style.display = "flex";
 document.getElementById("modal-title").innerHTML = data[index].title;
 document.getElementById("modal-img").src = data[index].img;
 document.getElementById("modal-text").innerHTML = data[index].text;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function outsideClose(e) {
  if (e.target.id === "modal") {
    closeModal();
  }
}
const aboutData = 
{
title:"自己紹介",
img:"https://picsum.photos/200?1",
text:`
<table>
<tr><th>出身</th><td>栃木県栃木市</td></tr>
<tr><th>性格</th><td>明るくポジティブ</td></tr>
<tr><th>強み</th><td>挑戦力</td></tr>
</table>
`
}
if (entry.target.classList.contains("last-panel")) {
  mainSite.classList.add("show");
}

