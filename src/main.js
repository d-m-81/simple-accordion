import './style.scss';

document.addEventListener('DOMContentLoaded', ()=> {
  
  const target = document.querySelectorAll('.accordion--01');

  target.forEach(v=> {

    accordion(v);
  });
});

window.addEventListener('load', ()=> {
  
  document.body.style.opacity = '';
});

/**
 * コンテンツを表示・非表示させるアコーディオン機能
 * 入れ子のアコーディオンも可能
 * @param {HTMLElement} target - 処理対象のElementオブジェクト
 */
const accordion = (target) => {

  if (!target) return;

  const className = {
    header: '.accordion-header',
    button: '.accordion-button',
    contents: '.accordion-contents',
    inner: '.accordion-inner',
    show: 'accordion_show',// コンテンツを表示させる
    hover: 'accordion_hover',// マウスオーバーしたとき
    inProgress: 'accordion_inProgress',// コンテンツの開閉アニメーション中
  };
  const root = target;
  const header = root.querySelector(className.header);
  const button = header.querySelector(className.button);
  const contents = root.querySelector(className.contents);
  const inner = contents.querySelector(className.inner);

  // 初期状態でコンテンツを表示
  if (root.classList.contains(className.show)) {
    contents.style.height = inner.offsetHeight + 'px';
  
  // 初期状態でコンテンツを非表示
  } else {
    contents.style.height = 0;
  }

  // 開閉ボタンがクリックされたとき
  button.addEventListener('click', ()=> {

    if (root.classList.contains(className.inProgress)) return false;

    root.classList.add(className.inProgress);
    contents.style.height = inner.offsetHeight + 'px';

    setTimeout(() => {

      if (!root.classList.contains(className.show)) {
        root.classList.add(className.show);
        contents.style.height = inner.offsetHeight + 'px';
      } else {
        root.classList.remove(className.show);
        contents.style.height = 0;
      }
    })
  });

  // 表示・非表示されるコンテンツの遷移
  contents.addEventListener('transitionend', e=> {

    if (root.classList.contains(className.inProgress) 
      && e.propertyName == 'height') {
      root.classList.remove(className.inProgress);
      if (!root.classList.contains(className.show)) {
        contents.style.height = 0;
      } else {
        contents.style.height = '';
      }
    }
  });

  // アコーディオンヘッダーのボタンにホバーしたとき
  header.addEventListener('mouseenter', ()=> {

    root.classList.add(className.hover);
  });

  // アコーディオンヘッダーのボタンから離れたとき
  header.addEventListener('mouseleave', ()=> {

    root.classList.remove(className.hover);
  });

  // ウィンドウがリサイズされたとき
  window.addEventListener('resize', ()=> {

    if (root.classList.contains(className.show) 
      && root.classList.contains(className.inProgress)) contents.style.height = inner.offsetHeight + 'px';
  });
};