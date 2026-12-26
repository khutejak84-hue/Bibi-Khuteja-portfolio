$(function () {
  // 1. Highlight active navigation link based on current page
  var pathParts = window.location.pathname.split("/");
  var currentPage = pathParts[pathParts.length - 1] || "index.html";
  if (currentPage === "") {
    currentPage = "index.html";
  }

  $(".nav-link").each(function () {
    var href = $(this).attr("href");
    if (href === currentPage) {
      $(this).addClass("active").attr("aria-current", "page");
    } else {
      $(this).removeClass("active").removeAttr("aria-current");
    }
  });

  // 2. Mobile hamburger menu toggle
  var $navToggle = $("#navToggle");
  var $navLinks = $("#navLinks");

  $navToggle.on("click", function () {
    var isOpen = $navLinks.toggleClass("is-open").hasClass("is-open");
    $navToggle.attr("aria-expanded", isOpen ? "true" : "false");
  });

  $navLinks.on("click", ".nav-link", function () {
    if ($navLinks.hasClass("is-open")) {
      $navLinks.removeClass("is-open");
      $navToggle.attr("aria-expanded", "false");
    }
  });

  // 3. Subtle floating lantern / firefly particle ambience
  var $particleContainer = $("#lanternParticles");
  if ($particleContainer.length) {
    var particleCount = 18;
    for (var i = 0; i < particleCount; i++) {
      var size = (Math.random() * 4 + 3).toFixed(1);
      var leftPos = (Math.random() * 96 + 2).toFixed(2);
      var topPos = (Math.random() * 88 + 8).toFixed(2);
      var duration = (Math.random() * 9 + 9).toFixed(2);
      var delay = (Math.random() * 7).toFixed(2);

      $("<span/>", {
        class: "firefly",
        "aria-hidden": "true"
      })
        .css({
          width: size + "px",
          height: size + "px",
          left: leftPos + "%",
          top: topPos + "%",
          animationDuration: duration + "s",
          animationDelay: delay + "s"
        })
        .appendTo($particleContainer);
    }
  }

  // 4. Smooth fade-in reveal animations on load and scroll
  function revealVisibleItems() {
    var windowBottom = $(window).scrollTop() + $(window).height();
    $(".reveal-item").each(function (index) {
      var $el = $(this);
      if ($el.hasClass("is-visible")) {
        return;
      }
      var elTop = $el.offset().top;
      if (elTop < windowBottom - 20) {
        setTimeout(function () {
          $el.addClass("is-visible");
        }, Math.min(index * 70, 280));
      }
    });
  }

  revealVisibleItems();
  $(window).on("scroll resize", revealVisibleItems);

  // 5. Interactive Print / Save as PDF button
  $("#printPdfBtn").on("click", function () {
    window.print();
  });
});
