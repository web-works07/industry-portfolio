// script.js
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.l-header__hamburger');
  const nav = document.querySelector('.l-header__nav');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('is-open');
    nav.classList.toggle('is-open');

    // アクセシビリティ対応
    const isOpen = hamburger.classList.contains('is-open');
    hamburger.setAttribute('aria-expanded', isOpen);
    nav.setAttribute('aria-hidden', !isOpen);
  });

    /* 追記：各リンクをクリックした時にメニューを閉じる */
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      // メニューが開いている時だけ処理
      if (nav.classList.contains('is-open')) {
        hamburger.classList.remove('is-open');
        nav.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', false);
        nav.setAttribute('aria-hidden', true);
      }
    });
  });

  // メニューの外側をクリックした時の処理
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.l-header__nav') && !e.target.closest('.l-header__hamburger') && nav.classList.contains('is-open')) {
      hamburger.classList.remove('is-open');
      nav.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', false);
      nav.setAttribute('aria-hidden', true);
    }
  });
});


// 既存のVanilla JS記述（ここは変更なしでOKですが、必要ならGSAPに統合も可能です）
window.addEventListener('scroll', function(){
  const scroll = window.scrollY;
  const windowHeight = window.innerHeight;
  const boxes = document.querySelectorAll('.images');

  boxes.forEach(function(box) {
    const distanceToBox = box.offsetTop;
    if(scroll + windowHeight > distanceToBox) {
      box.classList.add('is-active');
    }
  });
});

gsap.registerPlugin(ScrollTrigger);

// MatchMediaの作成
let mm = gsap.matchMedia();

// ----------------------------------------------------
// PC・タブレット用 (768px以上)
// ----------------------------------------------------
mm.add("(min-width: 768px)", () => {
  
  const panels = gsap.utils.toArray(".panel");
  const wrapper = document.querySelector(".horizontal-wrap");

  // 横スクロールの定義
  const scrollTween = gsap.to(wrapper, {
    xPercent: -25 * (panels.length - 1), // パネル数に応じた移動量
    ease: "none",
    scrollTrigger: {
      trigger: ".p-facilities",
      pin: true,
      scrub: 1,
      start: "top top",
      end: "+=1000", 
      invalidateOnRefresh: true, // リサイズ時の再計算をより正確にする
    }
  });

  // 横スクロール内のフェードアニメーション
  gsap.utils.toArray(".fade-item").forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 6,
      ease: "none",
      scrollTrigger: {
        trigger: item,
        containerAnimation: scrollTween, // 横スクロールと連動
        start: "left 90%",
        scrub: true,
      }
    });
  });

});

// ----------------------------------------------------
// SP用 (767px以下) - 必要であれば記述
// ----------------------------------------------------
mm.add("(max-width: 767px)", () => {
  // ここにSP時の挙動を書きます。
  // 横スクロールを解除したため、通常は縦に並ぶだけになります。
  
  // もしSP時も「.fade-item」をふわっと出したい場合は、
  // containerAnimationを使わない通常のScrollTriggerをここで設定します。
  /*
  gsap.utils.toArray(".fade-item").forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      scrollTrigger: {
        trigger: item,
        start: "top 80%", // 通常の縦スクロール判定
        toggleActions: "play none none reverse"
      }
    });
  });
  */
});