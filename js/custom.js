// bank slider

$(document).ready(function () {
    var owl = $('.brand_stock_slider');
    owl.owlCarousel({
        items: 8,
        loop: true,
        dots: false,
        margin: 50,
        autoplay: true,
        autoWidth: true,
        slideTransition: 'linear',
        autoplayTimeout: 3000,
        autoplaySpeed: 3000,
        autoplayHoverPause: false
    });
});

// our graduat

$(document).ready(function () {
    var owl = $('.our_graduates_slider');
    owl.owlCarousel({
        items:1,
        loop: true,
        dots: false,
        margin: 20,
        autoplay: true,
        autoWidth: true,
        slideTransition: 'linear',
        autoplayTimeout: 3000,
        autoplaySpeed: 3000,
        autoplayHoverPause: false
    });
});

// webinar slider
$(document).ready(function () {
  $('.webinar_slider').owlCarousel({
    loop: true,
    margin: 20,
    dots: true,
    nav: false,
    responsive: {
      0: {
        items: 1
      },
      576: {
        items: 2
      },
      768: {
        items: 3
      },
      992: {
        items: 4
      }
    },
    onInitialized: setEqualHeight,
    onResized: setEqualHeight,
    onTranslated: setEqualHeight
  });

  // Equal height function
  function setEqualHeight() {
    var elements = document.querySelectorAll('.webinar_blog_item');
    var maxHeight = 0;

    // Reset heights before recalculating
    elements.forEach(function (el) {
      el.style.minHeight = 'auto';
    });

    // Find max height
    elements.forEach(function (el) {
      var height = el.getBoundingClientRect().height;
      if (height > maxHeight) {
        maxHeight = height;
      }
    });

    // Apply max height
    elements.forEach(function (el) {
      el.style.minHeight = maxHeight + 'px';
    });
  }
});


// community slider
$(document).ready(function () {
  $('.community_slider').owlCarousel({
    loop: true,
    margin: 30,
    dots: true,
    nav: false, 
    responsive: {
      0: {
        items: 1.5
      },
      576: {
        items: 2
      },
      768: {
        items: 3
      },
      992: {
        items: 4
      }
    }
  });
});

// faq section  js
$(document).ready(function () {
  $(".faq_question").click(function () {
    var wrapper = $(this).closest(".faqs_wrapper");
    var answer = wrapper.find(".faq_answer");
    var item = $(this).closest(".faqs_item");

    if ($(this).hasClass("faq_active")) {
      // remove all active states
      $(this).removeClass("faq_active");
      answer.slideUp();
      item.removeClass("item_active");
      wrapper.removeClass("wrapper_active");
    } else {
      // close others
      $(".faq_question").removeClass("faq_active");
      $(".faq_answer").slideUp();
      $(".faqs_item").removeClass("item_active");
      $(".faqs_wrapper").removeClass("wrapper_active");

      // open this one
      $(this).addClass("faq_active");
      answer.slideDown();
      item.addClass("item_active");
      wrapper.addClass("wrapper_active");
    }
  });

  // ✅ Trigger click on the first question to make it active by default
  $(".faq_question").first().click();
});


// review slider

$('.student_review_slider').owlCarousel({
    loop: true,
    margin: 30,
    nav: false,
    dots: true,
    center: true,
    responsive: {
        0: { items: 1 },
        768: { items: 2 },
        991: { items: 3 },
        1200: { items: 3.5 },
        1600: { items: 4 }
    },
    onInitialized: setEqualHeight,
    onResized: setEqualHeight,
    onTranslated: setEqualHeight
});
function setEqualHeight() {
    var maxHeight = 0;

    $('.student_review_slider .owl-item .review_item').css('height', 'auto'); // Reset height first

    $('.student_review_slider .owl-item .review_item').each(function () {
        var thisHeight = $(this).outerHeight();
        if (thisHeight > maxHeight) {
            maxHeight = thisHeight;
        }
    });
    $('.student_review_slider .owl-item .review_item').css('height', maxHeight + 'px');
}

// upcoming slider

$(document).ready(function () {
  var owl = $('.upcoming_silder_text');
  owl.owlCarousel({
    loop: true,
    margin: 0,
    autoplay: true,
    autoWidth: true,
    dots: false,
    nav: false,
    slideTransition: 'linear',
    autoplayTimeout: 9000,
    autoplaySpeed: 9000,
    autoplayHoverPause: false,
    items: 1
  });

  $(window).on('resize load', function () {
    owl.trigger('refresh.owl.carousel');
  });
});



// journey slider

$('.journey_slider').owlCarousel({
    items:3,
    loop:true,
    // margin:30,
    nav:false,
    dots: false,
    center:true,
     responsive: {
          0: {
            items: 1.5
          },
          768: {
            items: 2
          },
          1024: {
            items: 3
          }
     }
})

// counter

 // Set the countdown target time (adjust accordingly)
    const countdownDate = new Date().getTime() + (24 * 60 * 60 * 1000); // 24 hours from now

    function updateCountdown() {
      const now = new Date().getTime();
      const distance = countdownDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      document.getElementById("days").textContent = String(days).padStart(2, "0");
      document.getElementById("hours").textContent = String(hours).padStart(2, "0");
      document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
      document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown(); // initial call
    setInterval(updateCountdown, 1000); // update every second