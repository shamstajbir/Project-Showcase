function headerScroll(header_position, header_height) {
  $(window).on("scroll load", (event) => {
    var scroll = $(window).scrollTop();

    if (scroll > header_position) {
      $(".header").addClass("is-sticky");
      $(".body").css("padding-top", header_height);
    } else {
      $(".header").removeClass("is-sticky");
      $(".body").css("padding-top", 0);
    }
  });
}

function onePageClick() {
  $(".main-menu .menu-item a").on("click", (event) => {
    // event.preventDefault();
    var link = $(event.currentTarget).attr("href"),
      position = $(link).offset().top - $(".header").height();

    $("html, body").animate(
      {
        scrollTop: position,
      },
      1000
    );
  });
}

function headerSticky() {
  var header_position,
    header_height = $(".header").outerHeight();

  setTimeout(function () {
    header_position = $(".header").outerHeight();

    headerScroll(header_position, header_height);
  }, 1000);
}

function headerSidebar() {
  $("#nav-menu-icon .icon-nav").on("click", (event) => {
    $(".bg-overlay").removeClass("hidden");
    $(".header-sidebar").removeClass("hidden");
    $("body").addClass("disable-scrolling");
  });

  $(".header-sidebar .close-menu").on("click", (event) => {
    event.preventDefault();

    $(".bg-overlay").addClass("hidden");
    $(".header-sidebar").addClass("hidden");
    $("body").removeClass("disable-scrolling");
  });

  $(".bg-overlay").on("click", (event) => {
    $(".bg-overlay").addClass("hidden");
    $(".header-sidebar").addClass("hidden");
    $("body").removeClass("disable-scrolling");
  });
}

function tableFeature() {
  if ($(".themevale_table .feature").length > 11) {
    $("a[data-table-scroll-more]").on("click", (event) => {
      event.preventDefault();

      var rows = $("table .feature"),
        lastActiveIndex = rows.filter(".active:last").index();

      rows.filter(":lt(" + (lastActiveIndex + 3) + ")").addClass("active");

      if (rows.filter(":hidden").length == 0) {
        $(".themevale_table .show-feature").hide();
        $(".themevale_table tfoot").addClass("has-border");
      }
    });
  } else {
    $(".themevale_table .show-feature").hide();
    $(".themevale_table tfoot").addClass("has-border");
  }
}

function slickSlider() {
  if ($(window).width() <= 1024) {
    $(".themevale_app.themevale_grid").slick({
      dots: true,
      arrows: false,
      slidesToShow: 2,
      slidesToScroll: 1,
      centerMode: false,
      centerPadding: 0,
      prevArrow:
        '<div class="prev slick-arrow"><svg x="0px" y="0px" viewBox="0 0 512.006 512.006"><g><g><path d="M388.419,475.59L168.834,256.005L388.418,36.421c8.341-8.341,8.341-21.824,0-30.165s-21.824-8.341-30.165,0 L123.586,240.923c-8.341,8.341-8.341,21.824,0,30.165l234.667,234.667c4.16,4.16,9.621,6.251,15.083,6.251 c5.461,0,10.923-2.091,15.083-6.251C396.76,497.414,396.76,483.931,388.419,475.59z"/> </g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g></svg></div>',
      nextArrow:
        '<div class="next slick-arrow"><svg x="0px" y="0px" viewBox="0 0 512.005 512.005"><g><g><path d="M388.418,240.923L153.751,6.256c-8.341-8.341-21.824-8.341-30.165,0s-8.341,21.824,0,30.165L343.17,256.005 L123.586,475.589c-8.341,8.341-8.341,21.824,0,30.165c4.16,4.16,9.621,6.251,15.083,6.251c5.461,0,10.923-2.091,15.083-6.251 l234.667-234.667C396.759,262.747,396.759,249.264,388.418,240.923z"/> </g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g></svg></div>',
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            autoplay: true,
            autoplaySpeed: 3000,
          },
        },
      ],
    });
  }

  $(".themevale_store").on("init", (event, slider, i) => {
    $(slider.$slides[0]).addClass("active");
    $(slider.$slides[0]).prev().addClass("active");
  });

  $(".themevale_testimonies").slick({
    centerMode: true,
    centerPadding: "15%",
    slidesToShow: 2,
    dots: true,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow:
      '<div class="prev slick-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M447.1 256C447.1 273.7 433.7 288 416 288H109.3l105.4 105.4c12.5 12.5 12.5 32.75 0 45.25C208.4 444.9 200.2 448 192 448s-16.38-3.125-22.62-9.375l-160-160c-12.5-12.5-12.5-32.75 0-45.25l160-160c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25L109.3 224H416C433.7 224 447.1 238.3 447.1 256z"/></svg></div>',
    nextArrow:
      '<div class="next slick-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M447.1 256C447.1 273.7 433.7 288 416 288H109.3l105.4 105.4c12.5 12.5 12.5 32.75 0 45.25C208.4 444.9 200.2 448 192 448s-16.38-3.125-22.62-9.375l-160-160c-12.5-12.5-12.5-32.75 0-45.25l160-160c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25L109.3 224H416C433.7 224 447.1 238.3 447.1 256z"/></svg></div>',
    responsive: [
      {
        breakpoint: 1025,
        settings: {
          arrows: false,
          centerMode: true,
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          centerMode: false,
          centerPadding: "40px",
          adaptiveHeight: true,
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          arrows: false,
          centerMode: false,
          centerPadding: "40px",
          adaptiveHeight: true,
          slidesToShow: 1,
        },
      },
    ],
  });

  $(".macbook-slider").slick({
    dots: false,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: 0,
    speed: 1000,
    prevArrow:
      '<div class="prev slick-arrow"><svg x="0px" y="0px" viewBox="0 0 512.006 512.006"><g><g><path d="M388.419,475.59L168.834,256.005L388.418,36.421c8.341-8.341,8.341-21.824,0-30.165s-21.824-8.341-30.165,0 L123.586,240.923c-8.341,8.341-8.341,21.824,0,30.165l234.667,234.667c4.16,4.16,9.621,6.251,15.083,6.251 c5.461,0,10.923-2.091,15.083-6.251C396.76,497.414,396.76,483.931,388.419,475.59z"/> </g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g></svg></div>',
    nextArrow:
      '<div class="next slick-arrow"><svg x="0px" y="0px" viewBox="0 0 512.005 512.005"><g><g><path d="M388.418,240.923L153.751,6.256c-8.341-8.341-21.824-8.341-30.165,0s-8.341,21.824,0,30.165L343.17,256.005 L123.586,475.589c-8.341,8.341-8.341,21.824,0,30.165c4.16,4.16,9.621,6.251,15.083,6.251c5.461,0,10.923-2.091,15.083-6.251 l234.667-234.667C396.759,262.747,396.759,249.264,388.418,240.923z"/> </g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g></svg></div>',
    responsive: [],
  });

  $(".iphone-slider").slick({
    dots: false,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: 0,
    speed: 1000,
    prevArrow:
      '<div class="prev slick-arrow"><svg x="0px" y="0px" viewBox="0 0 512.006 512.006"><g><g><path d="M388.419,475.59L168.834,256.005L388.418,36.421c8.341-8.341,8.341-21.824,0-30.165s-21.824-8.341-30.165,0 L123.586,240.923c-8.341,8.341-8.341,21.824,0,30.165l234.667,234.667c4.16,4.16,9.621,6.251,15.083,6.251 c5.461,0,10.923-2.091,15.083-6.251C396.76,497.414,396.76,483.931,388.419,475.59z"/> </g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g></svg></div>',
    nextArrow:
      '<div class="next slick-arrow"><svg x="0px" y="0px" viewBox="0 0 512.005 512.005"><g><g><path d="M388.418,240.923L153.751,6.256c-8.341-8.341-21.824-8.341-30.165,0s-8.341,21.824,0,30.165L343.17,256.005 L123.586,475.589c-8.341,8.341-8.341,21.824,0,30.165c4.16,4.16,9.621,6.251,15.083,6.251c5.461,0,10.923-2.091,15.083-6.251 l234.667-234.667C396.759,262.747,396.759,249.264,388.418,240.923z"/> </g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g></svg></div>',
    responsive: [],
  });

  if ($(window).width() <= 1024) {
    $(".achievements").slick({
      slidesToShow: 2,
      slidesToScroll: 1,
      dots: true,
      prevArrow:
        '<div class="prev slick-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M447.1 256C447.1 273.7 433.7 288 416 288H109.3l105.4 105.4c12.5 12.5 12.5 32.75 0 45.25C208.4 444.9 200.2 448 192 448s-16.38-3.125-22.62-9.375l-160-160c-12.5-12.5-12.5-32.75 0-45.25l160-160c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25L109.3 224H416C433.7 224 447.1 238.3 447.1 256z"/></svg></div>',
      nextArrow:
        '<div class="next slick-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M447.1 256C447.1 273.7 433.7 288 416 288H109.3l105.4 105.4c12.5 12.5 12.5 32.75 0 45.25C208.4 444.9 200.2 448 192 448s-16.38-3.125-22.62-9.375l-160-160c-12.5-12.5-12.5-32.75 0-45.25l160-160c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25L109.3 224H416C433.7 224 447.1 238.3 447.1 256z"/></svg></div>',
      responsive: [
        {
          breakpoint: 767,
          settings: {
            arrows: false,
            slidesToShow: 1,
          },
        },
      ],
    });
  }

  $(".themevale_mutipleChildtheme").slick({
    speed: 700,
    dots: false,
    arrows: true,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    adaptiveHeight: true,
    nextArrow:
      "<svg id='icon-slick-next' class='slick-next slick-arrow' viewBox='0 0 47.255 47.255'><g><path d='M12.314,47.255c-0.256,0-0.512-0.098-0.707-0.293c-0.391-0.391-0.391-1.023,0-1.414l21.92-21.92l-21.92-21.92 c-0.391-0.391-0.391-1.023,0-1.414s1.023-0.391,1.414,0L35.648,22.92c0.391,0.391,0.391,1.023,0,1.414L13.021,46.962 C12.825,47.157,12.57,47.255,12.314,47.255z'/></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g></svg>",
    prevArrow:
      "<svg id='icon-slick-prev' class='slick-prev slick-arrow' viewBox='0 0 47.255 47.255'><g><path d='M34.941,47.255c-0.256,0-0.512-0.098-0.707-0.293L11.607,24.334c-0.391-0.391-0.391-1.023,0-1.414L34.234,0.293 c0.391-0.391,1.023-0.391,1.414,0s0.391,1.023,0,1.414l-21.92,21.92l21.92,21.92c0.391,0.391,0.391,1.023,0,1.414 C35.453,47.157,35.197,47.255,34.941,47.255z'/></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g></svg>",
    responsive: [
      {
        breakpoint: 1401,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          arrows: false,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows: false,
          dots: true,
        },
      },
      {
        breakpoint: 481,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          dots: true,
        },
      },
    ],
  });

  if ($(window).width() <= 1199) {
    slickSlider2();
  }

  const thisMedia = window.matchMedia("(max-width: 1199px)");

  window.matchMedia("(max-width: 1199px)").addEventListener("change", () => {
    if (thisMedia.matches) {
      if ($(".themevale-contact .list-items").hasClass("slick-initialized"))
        return;
      slickSlider2();
    } else {
      $(".themevale-contact .list-items").slick("unslick");
    }
  });
}

function slickSlider2() {
  $(".themevale-contact .list-items").slick({
    dots: true,
    infinite: true,
    speed: 300,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 2,
    centerMode: true,
    centerPadding: "60px",
    adaptiveHeight: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });
}

function wowAnimation() {
  new WOW().init();
}

function backToTop() {
  var offset = $(window).height() / 2,
    backToTop = $("#back-to-top");

  $(window).on("scroll load", (event) => {
    $(event.currentTarget).scrollTop() > offset
      ? backToTop.addClass("is-visible")
      : backToTop.removeClass("is-visible");
  });

  backToTop.on("click", (event) => {
    event.preventDefault();

    $("body,html").animate(
      {
        scrollTop: 0,
      },
      1000
    );
  });
}

function mobileFirstActive() {
  const uniqueMobileFeatures = [
    ...document.querySelectorAll("[data-unique-feature] .item"),
  ];
  const uniqueMobileImages = [
    ...document.querySelectorAll("[data-mobile-view] img"),
  ];
  uniqueMobileFeatures[0].click();
  uniqueMobileFeatures.forEach((currentFeature) => {
    currentFeature.addEventListener("click", () => {
      uniqueMobileFeatures.forEach((feature) => {
        feature.classList.remove("active");
      });
      currentFeature.classList.add("active");
      const featureName = currentFeature.dataset.feature;
      const activeMobileImage = uniqueMobileImages.find(
        (image) => image.dataset.feature === featureName
      );
      uniqueMobileImages.forEach((image) => image.classList.remove("active"));
      activeMobileImage?.classList.add("active");
      scrollToImage(activeMobileImage);
      currentFeature.scrollIntoView({ block: "nearest" });
    });
  });
}

function scrollToImage(image) {
  if (window.innerWidth > 767) return;
  const imageBoxTop = image.getBoundingClientRect().top;
  const currentWindTop = document.documentElement.scrollTop;
  const offset = imageBoxTop + currentWindTop - 70;
  window.scrollTo({
    top: offset,
    behavior: "smooth",
  });
}

function parallaxMouseMove() {
  if ($(window).width() <= 1024) return;
  const imagesContainer = document.querySelector(
    "[data-purchase-icons-container]"
  );
  const purchaseHome = document.querySelector("[data-purchase-home]");
  const purchaseIconsLayer = document.querySelector(
    "[data-purchase-icons-layer]"
  );

  imagesContainer.addEventListener("mousemove", (e) => {
    const purchaseHomeBox = purchaseHome.getBoundingClientRect();

    const yCenter = purchaseHomeBox.top + purchaseHomeBox.height / 2;
    const xCenter = purchaseHomeBox.left + purchaseHomeBox.width / 2;

    const offsetX = (xCenter - e.clientX) / 25;
    const offsetY = (yCenter - e.clientY) / 25;

    purchaseHome.style.setProperty("--x-rotation", offsetY);
    purchaseHome.style.setProperty("--y-rotation", offsetX);
    purchaseIconsLayer.style.setProperty("--x-rotation", offsetY);
    purchaseIconsLayer.style.setProperty("--y-rotation", offsetX);
  });

  imagesContainer.addEventListener("mouseleave", () => {
    purchaseHome.style.setProperty("--x-rotation", 0);
    purchaseHome.style.setProperty("--y-rotation", 0);
    purchaseIconsLayer.style.setProperty("--x-rotation", 0);
    purchaseIconsLayer.style.setProperty("--y-rotation", 0);
  });
}

function initTestimonyShowMore() {
  const showMoreBtns = document.querySelectorAll("[data-read-more-btn]");
  const testimonies = document.querySelectorAll("[data-testimony]");
  testimonies.forEach((testimony, index) => {
    if (index === 4) {
      console.log(testimony.scrollHeight, testimony.clientHeight);
    }
    if (testimony.scrollHeight > testimony.clientHeight) {
      const card = testimony.closest(".testimony-card");
      card.classList.add("has-show-more");
    }
  });

  showMoreBtns.forEach((button) => {
    button.addEventListener("click", handleShowMoreClick);
  });
}

function handleShowMoreClick(e) {
  const button = e.target;
  const card = button.closest(".testimony-card");
  const testimonyContent = card.querySelector("[data-testimony]");

  if (card.classList.contains("expanded")) {
    button.textContent = "Read More";
    card.classList.remove("expanded");
  } else {
    button.textContent = "Read Less";
    card.classList.add("expanded");
  }

  if ($(window).width() < 768) {
    $(".themevale_testimonies")[0].slick.refresh();
  }
}

function buttonClickAnimation() {
  const animatedBtns = document.querySelectorAll("[data-animated-btn]");
  animatedBtns.forEach((btn) => {
    btn.addEventListener("mouseenter", (e) => {
      const btnBox = btn.getBoundingClientRect();
      const xPos = e.clientX - btnBox.left;
      const yPos = e.clientY - btnBox.top;

      const ripples = document.createElement("span");
      ripples.classList.add("ripples");
      ripples.style.left = xPos + "px";
      ripples.style.top = yPos + "px";

      btn.appendChild(ripples);
      setTimeout(() => {
        ripples.remove();
      }, 1000);
    });
  });
}

function closeButton() {
  const closeButtons = document.querySelectorAll("[data-close-btn]");
  closeButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const container = e.target.closest("[data-container]");
      container.classList.remove("show");
    });
  });
}

function slowAppear() {
  const dataSlowAppearElements =
    document.querySelectorAll("[data-slow-appear]");
  dataSlowAppearElements.forEach((element) => {
    const time = parseInt(element.dataset.slowAppear);
    setTimeout(() => {
      element.classList.add("show");
    }, time);
  });
}

function initBannerPlayButton() {
  var bannerSliderInterval;
  var currentMacbookSlideIndex = 0;
  var currentIPhoneSlideIndex = 0;

  $(".macbook-slider").on(
    "afterChange",
    function (event, slick, currentSlide, nextSlide) {
      currentMacbookSlideIndex = currentSlide;
    }
  );

  $(".iphone-slider").on(
    "afterChange",
    function (event, slick, currentSlide, nextSlide) {
      currentIPhoneSlideIndex = currentSlide;
    }
  );

  $(".parallax-play-pause-buttons").on("click", () => {
    if ($(".parallax-play-pause-buttons").hasClass("playing")) {
      $(".parallax-play-pause-buttons").removeClass("playing");
      clearInterval(bannerSliderInterval);
    } else {
      $(".parallax-play-pause-buttons").addClass("playing");
      let totalTime = 0;
      bannerSliderInterval = setInterval(() => {
        totalTime += 10;
        if (totalTime >= 3000 - 600) {
          totalTime = 0;
          $(".macbook-slider").slick("slickGoTo", currentMacbookSlideIndex + 1);
          $(".iphone-slider").slick("slickGoTo", currentIPhoneSlideIndex + 1);
        }
        var percent = (totalTime / 3000) * 100;
        $(".spinner-pause-btn .spinner")
          .get(0)
          .style.setProperty("--spinner-percent", percent);
      }, 10);
    }
  });

  setTimeout(() => {
    $(".parallax-play-pause-buttons").trigger("click");
  }, 350);
}

function initHeaderWordChange() {
  if ($(".typed").length == 1) {
    var typed3 = new Typed(".typed", {
      strings: [
        '<span class="theme-color">Shopify</span>',
        '<span class="theme-color">Pet</span>',
        '<span class="theme-color">Furniture</span>',
        '<span class="theme-color">Fashion</span>',
      ],
      typeSpeed: 100,
      startDelay: 500,
      backSpeed: 100,
      backDelay: 500,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });
  }
}

function initPopupRedirect() {
  var redirectPopup = $("#redirect-popup");

  $(".theme-demo a").on("click", function (e) {
    e.preventDefault();

    var $target = $(e.currentTarget);
    var url = $target.attr("href");
    redirectPopup.find("#redirect-btn").attr("href", url);
    redirectPopup.addClass("show");
    $(".bg-overlay").removeClass("hidden");
    $("body").addClass("disable-scrolling");
  });

  $(".bg-overlay").on("click", function () {
    redirectPopup.removeClass("show");
    $(".bg-overlay").addClass("hidden");
    $("body").removeClass("disable-scrolling");
  });

  $(".close-popup-button").on("click", function () {
    redirectPopup.removeClass("show");
    $(".bg-overlay").addClass("hidden");
    $("body").removeClass("disable-scrolling");
  });
}

function scrollImage_hover() {
  const themeDemos = document.querySelectorAll(".theme-demo:not(.pending)");

  themeDemos.forEach((demo) => {
    demo.addEventListener("mouseenter", (e) => {
      const demo = e.currentTarget;
      let height;
      let image;

      if (demo.closest(".themevale-contact")) {
        image = demo.querySelector("img");
        height = 343 - image.scrollHeight;
      } else {
        imageWrapper = demo.querySelector(".image-wrapper");
        image = imageWrapper.querySelector("img");
        height = imageWrapper.clientHeight - image.scrollHeight;
      }

      if (height < 0) {
        image.style.setProperty("--duration", `${height * -0.0055}s`);
        image.style.setProperty("--translate-y", height);
      }
    });

    demo.addEventListener("mouseleave", (e) => {
      const demo = e.currentTarget;
      let image;
      if (demo.closest(".themevale-contact")) {
        image = demo.querySelector("img");
      } else {
        const imageWrapper = demo.querySelector(".image-wrapper");
        image = imageWrapper.querySelector("img");
      }

      image.style.setProperty("--translate-y", 0);
      image.style.setProperty("--duration", "2.5s");
    });
  });
}

function openAdminPopup() {
  const element = document.querySelector(".admin-popup-btn");

  element.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    event.currentTarget
      .closest(".admin-popup-iframe")
      .classList.toggle("is-active");
  });
}

function addClassToListItems() {
  listItems.forEach((item) => {
    item.classList.remove("active");
  });

  listItems[currentIndex].classList.add("active");

  currentIndex = (currentIndex + 1) % listItems.length;
}

const listItems = document.querySelectorAll(
  ".themevale-contact .list-items .item"
);
let currentIndex = 1;
if ($(window).width() > 1200) {
  setInterval(addClassToListItems, 2000);
}

$(document).ready(function () {
  wowAnimation();
  headerSticky();
  headerSidebar();
  slickSlider();
  onePageClick();
  backToTop();
  tableFeature();
  mobileFirstActive();
  parallaxMouseMove();
  initTestimonyShowMore();
  buttonClickAnimation();
  slowAppear();
  closeButton();
  initBannerPlayButton();
  initHeaderWordChange();
  scrollImage_hover();
  openAdminPopup();
});

window.onload = function () {
  if ($(window).scrollTop() > $(window).height()) {
    $(".header").addClass("is-sticky");
  }
};
