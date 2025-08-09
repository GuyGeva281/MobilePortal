
function initGallery(container){
    const $slider = $(container);
    $slider.addClass("gallery-slider");
    const $items = $slider.children();
    
    // Wrap items in a track container
    $items.wrapAll('<div class="slider-track"></div>');
    const $track = $slider.find(".slider-track");
    $items.addClass("slider-item");

    let currentIndex = 0;
    const total = $items.length;

    // Add arrows
    const $prev = $('<button class="slider-arrow arrow-prev"><i class="fa fa-chevron-left"></i></button>');
    const $next = $('<button class="slider-arrow arrow-next"><i class="fa fa-chevron-right"></i></button>');
    $slider.append($prev, $next);

    function updateSlide() {
      $track.css("transform", `translateX(${-currentIndex * 100}%)`);
    }

    function goPrev() {
      if (currentIndex > 0) {
        currentIndex--;
        console.log("down", currentIndex);
      } else {
        currentIndex = total - 1; // loop
      }
      updateSlide();
    }

    function goNext() {
      if (currentIndex < total-1) {
        currentIndex++;
        console.log("up", currentIndex);

      } else {
        currentIndex = 0; // loop
      }
      updateSlide();
    }

    $prev.on("click", goPrev);
    $next.on("click", goNext);

    // Swipe handling
    let startX = -1;
    let endX = -1;

    $slider.on("touchstart", function (e) {
      startX = e.originalEvent.touches[0].clientX;
    });

    $slider.on("touchmove", function (e) {
      endX = e.originalEvent.touches[0].clientX;
    });

    $slider.on("touchend", function () {
      if(startX <0 || endX <0) return;

      const diff = startX - endX;
      if (Math.abs(diff) > 50) { // swipe threshold
        if (diff > 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    });

    updateSlide();
}