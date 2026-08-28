jQuery(function () {
    initDrawerContent();
    initAboutSwiper();
    initModal();
    initSpotsSwiper();
    initAccordion();
    initFormValidation();
    initPageTop();
    initSmoothScroll();
})
//====================
//ドロワーの開閉
//====================
function initDrawerContent() {
    const drawerIcon = jQuery("#js-drawer-icon");
    const drawerContents = jQuery("#js-drawer-content");
    drawerIcon.on("click", function () {
        drawerIcon.toggleClass("is-open");
        drawerContents.slideToggle(300);
        jQuery("body").toggleClass("is-fixed");
    });

    drawerContents.find("a").on("click", function (e) {
        e.preventDefault();
        drawerIcon.trigger("click");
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
    jQuery('.js-modal-open').on('click', function (e) {
        e.preventDefault();

        const dialogId = jQuery(this).data('dialog');
        const dialog = document.getElementById(dialogId);

        if (dialog) {
            dialog.showModal();
        }

        jQuery('html, body').addClass('is-fixed');
    });

    jQuery('.js-modal-close').on('click', function (e) {
        e.preventDefault();

        jQuery(this).closest('dialog')[0]?.close();
        jQuery('html, body').removeClass('is-fixed');
        jQuery(document.activeElement).blur();
    });

    jQuery('.js-prizes-modal').on('click', function (e) {
        if (e.target === this) {
            this.close?.();
        }
        jQuery('html, body').removeClass('is-fixed');
        jQuery(document.activeElement).blur();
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
    jQuery('.js-accordion').on('click', function (e) {
        e.preventDefault();

        jQuery(this).toggleClass('is-open');
        jQuery(this).next('.p-qa-box__body').stop(true, true).slideToggle();
    });
}

//================================
//フォームバリデーション
//================================
function initFormValidation() {
    const form = jQuery("#js-form");
    const inputElements = form.find(".js-form-input");

    form.on("submit", function (e) {
        e.preventDefault();

        inputElements.removeClass("is-error");
        const isValid = form[0].checkValidity();
        if (isValid) {
            alert("送信完了");
            form[0].reset();
        }
    });

    inputElements.on("invalid", function () {
        jQuery(this).addClass("is-error")
    });

    inputElements.on("input", function () {
        if (this.checkValidity()) {
            jQuery(this).removeClass("is-error");
        }
    });
}


//================================
//ページトップへ戻るボタン
//================================
function initPageTop() {
    const pagetop = jQuery("#js-pagetop-button");

    jQuery(window).on("scroll", function () {
        if (jQuery(this).scrollTop() > 300) {
            pagetop.fadeIn();
        } else {
            pagetop.fadeOut();
        }
    });

    pagetop.on("click", function (e) {
        e.preventDefault();

        jQuery("html, body").animate(
            {scrollTop: 0,}, 500
        );
    });
}

//================================
//スムーススクロール
//================================
function initSmoothScroll() {
    jQuery('a[href^="#"]').on("click", function (e) {
        e.preventDefault();

        const header = jQuery("#js-header");
        const headerHeight = header.css("position") === "fixed"
            ? header.innerHeight()
            : 0;

        const href = jQuery(this).attr("href");
        const target = href === "#"
            ? jQuery("html")
            : jQuery(href);

        if (!target.length) return;

        let position = target.offset().top - headerHeight;

        if (position < 0) {
            position = 0;
        }

        jQuery("html, body").animate(
            { scrollTop: position }, 500, "swing"
        );
    });
}