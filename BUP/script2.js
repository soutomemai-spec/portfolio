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
 document.getElementById("modal-title").innerText = data[index].title;
 document.getElementById("modal-img").src = data[index].img;
 document.getElementById("modal-text").innerText = data[index].text;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function outsideClose(e) {
  if (e.target.id === "modal") {
    closeModal();
  }
}
const aboutData = [
{
title: "自己紹介",
img: "https://picsum.photos/200?1",
text: `栃木県栃木市出身です。

前向きな性格で、
新しいことにも積極的に挑戦します。`
},
{
title: "強み",
img: "https://picsum.photos/200?2",
text: `挑戦し続ける行動力があります。

新しい環境でも成長できるよう、
努力を続けています。`
},
{
title: "スキル",
img: "https://picsum.photos/200?3",
text: `HTML・CSS・JavaScriptの基礎を習得しています。

現在はWeb制作を中心にスキルを磨いています。`
},
{
title: "取得検定",
img: "https://picsum.photos/200?4",
text: `基本情報技術者試験に向けて勉強中です。`
},
{
title: "U-NEXT志望",
img: "https://picsum.photos/200?5",
text: `人々の生活を豊かにするサービスに関わりたいと考えています。

その中で、自分のスキルを活かしながら成長したいです。`
}
];
