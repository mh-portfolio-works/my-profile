// アニメーションさせる要素を取得
const targets = document.querySelectorAll(
    '.section-number, h2, .about-text, .experience-item, .skills h3, .skill-tags, .qualification-list, .work-card, .vision p:last-child'
);

// 各要素にfade-inクラスを追加
targets.forEach((target) => {
    target.classList.add('fade-in');
});

// 要素が画面内に入ったか監視
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

// 各要素の監視を開始
targets.forEach((target) => {
    observer.observe(target);
});