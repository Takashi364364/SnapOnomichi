document.addEventListener("DOMContentLoaded", () => {
    initDrawerContent();
    initAboutSwiper();
    initModal();
    initSpotsSwiper();
    initAccordion();
    initFormValidation();
    initPageTop();
    initSmoothScroll();

});

//====================
//ドロワーの開閉
//====================
function initDrawerContent() {
    const drawerIcon = document.getElementById("js-drawer-icon");
    const drawerContents = document.getElementById("js-drawer-content");

    if (!drawerIcon || !drawerContents) return;

    drawerIcon.addEventListener("click", () => {
        const isOpen =drawerIcon.classList.toggle("is-open");

        drawerContents.classList.toggle("is-open", isOpen);
        document.body.classList.toggle("is-fixed", isOpen);
    });

    drawerContents.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            drawerIcon.click();
        });
    });

}


//====================
//Aboutスライダー
//====================
function initAboutSwiper() {
    const aboutSwiper = new Swiper('#js-about-swiper', {
        // Optional parameters
        loop: true,
        // loopAdditionalSlides: 5,
        slidesPerView: 'auto', // CSSで指定したwidthを使用
        spaceBetween: 10,
        speed: 3000,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        breakpoints: {
            900: {
                spaceBetween: 20,
            },
        },
    });
    // 動きを滑らかにするCSS
    aboutSwiper.wrapperEl.style.transitionTimingFunction = 'linear';
}

//====================
//モーダル
//====================
function initModal() {
    const modalOpenButtons = document.querySelectorAll(".js-modal-open");
    const modalCloseButtons = document.querySelectorAll(".js-modal-close");
    const modals = document.querySelectorAll(".js-prizes-modal");

    //モーダルを開く
    modalOpenButtons.forEach((button) => {
        button.addEventListener("click", (e) => {
            e.preventDefault();

            const dialogId = button.dataset.dialog;
            const dialog = document.getElementById(dialogId);

            if (!dialog) return;

            dialog.showModal();

            document.documentElement.classList.add("is-fixed");
            document.body.classList.add("is-fixed");
        });
    });

    //モーダルを閉じる
    modalCloseButtons.forEach((button) => {
        button.addEventListener("click", (e) => {
            e.preventDefault();

            const dialog = button.closest("dialog");

            if (dialog) {
                dialog.close();
            }
        });
    });

    //モーダルの背景をクリックしたとき
    modals.forEach((dialog) => {
        dialog.addEventListener("click", (e) => {
            if (e.target === dialog) {
                dialog.close();
            }
        });

        //モーダルが閉じたとき
        dialog.addEventListener("close", () => {
            document.documentElement.classList.remove("is-fixed");
            document.body.classList.remove("is-fixed");

            document.activeElement.blur();
        });
    });
}

//================================
//おすすめスポットのスライダー
//================================
function initSpotsSwiper() {
    const spotsSwiper = new Swiper('#js-spots-swiper', {
        loop: true,
        slidesPerView: 'auto', // CSSで指定したwidthを使用
        spaceBetween: 16,
        centeredSlides: true,
        navigation: {
            nextEl: '#js-spots-prev',
            prevEl: '#js-spots-next',
          },
        breakpoints: {
            600: {
                spaceBetween: 32,
                centeredSlides: false,
            },
            900: {
                spaceBetween: 32,
                centeredSlides: false,
            },
        },
    });
}

//================================
//アコーディオン
//================================
function initAccordion() {
    const accordionButtons = document.querySelectorAll(".js-accordion");

    accordionButtons.forEach((button) => {
        const body = button.nextElementSibling;

        if (!body || !body.classList.contains("p-qa-box__body")) return;

        //初期状態を設定
        const isOpen = button.classList.contains("is-open");

        body.classList.toggle("is-open", isOpen);
        button.setAttribute("aria-expanded", isOpen);

        //クリックイベント
        button.addEventListener("click", () => {
            const isOpen = button.classList.toggle("is-open");

            body.classList.toggle("is-open", isOpen);
            body.inert = !isOpen;

            button.setAttribute("aria-expanded", isOpen);
        });
    });
}

//================================
//フォームバリデーション
//================================
function initFormValidation() {
    const form = document.getElementById("js-form");

    if (!form) return;

    const inputElements = form.querySelectorAll(".js-form-input");

    //フォーム送信時
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        inputElements.forEach((input) => {
            input.classList.remove("is-error");
        });

        if (form.checkValidity()) {
            alert("送信完了");
            form.reset();
        }
    });

    //入力内容が無効な場合
    inputElements.forEach((input) => {
        input.addEventListener("invalid", () => {
            input.classList.add("is-error");
        });

        //入力内容が有効になった場合
        const removeError = () => {
            if (input.checkValidity()) {
                input.classList.remove("is-error");
            }
        };

        input.addEventListener("input", removeError);
        input.addEventListener("change", removeError);
    });
}


//================================
//ページトップへ戻るボタン
//================================
function initPageTop() {
    const pageTopButton = document.getElementById("js-pagetop-button");

    if (!pageTopButton) return;

    //スクロール位置に応じて表示・非表示の切り替え
    const togglePageTopButton = () => {
        const isVisible = window.scrollY > 300;

        pageTopButton.classList.toggle("is-visible", isVisible);
    };

    window.addEventListener("scroll", togglePageTopButton, {
        passive: true
    });

    //初期状態を確認
    togglePageTopButton();

    //ページトップに戻る
    pageTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

//================================
//スムーススクロール
//================================
function initSmoothScroll() {
    const header = document.getElementById("js-header");
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            const href = link.getAttribute("href");

            const target = href === "#"
                ? document.documentElement
                : document.getElementById(href.slice(1));

            if (!target) return;

            const headerHeight = header &&
                window.getComputedStyle(header).position === "fixed"
                ? header.offsetHeight
                : 0;

            const targetTop = target === document.documentElement
                ? 0
                : window.scrollY + target.getBoundingClientRect().top;

            const position = Math.max(targetTop - headerHeight, 0);

            //スムーススクロール
            window.scrollTo({
                top: position,
                behavior: "smooth"
            });
        });
    });
}