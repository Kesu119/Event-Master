  //PORTFOLIO PAGE JS  .......................
  //gallary part-----

const filterButtons = document.querySelectorAll('.filter-btn');
const items = document.querySelectorAll('.event-item');
const noResultsMessage = document.getElementById('noResultsMessage');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Set active class
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.getAttribute('data-filter');
    let visibleCount = 0;

    items.forEach(item => {
      if (filter === 'all' || item.classList.contains(filter)) {
        item.classList.add('show');
        visibleCount++;
      } else {
        item.classList.remove('show');
      }
    });

    // Show or hide the 'No Events Found' message
    if (visibleCount === 0) {
      noResultsMessage.style.display = 'block';
    } else {
      noResultsMessage.style.display = 'none';
    }
  });
});

 

window.addEventListener('DOMContentLoaded', () => {
  const defaultBtn = document.querySelector('.filter-btn[data-filter="all"]');
  if (defaultBtn) defaultBtn.click();
});

 
// increse counter-part js -----
  document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter-number-portfolio");
    let started = false;

    const startCounters = () => {
      counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        const suffix = counter.getAttribute("data-suffix") || "";
        let count = 0;
        const increment = target / 100;

        const updateCount = () => {
          if (count < target) {
            count += increment;
            counter.innerText = Math.ceil(count) + suffix;
            setTimeout(updateCount, 20);
          } else {
            counter.innerText = target + suffix;
          }
        };

        updateCount();
      });
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !started) {
          started = true;
          startCounters();
        }
      });
    }, {
      threshold: 0.5 
    });

    const section = document.getElementById("counter-section-portfolio");
    if (section) observer.observe(section);
  });


  // PRICING PAGE JS

  document.addEventListener("DOMContentLoaded", function () {
    const pricingButtons = document.querySelectorAll('.filter-btn');
    const pricingCards = document.querySelectorAll('.price-package');

    pricingButtons.forEach(button => {
      button.addEventListener('click', function () {
        // Remove 'active' from all buttons
        pricingButtons.forEach(btn => btn.classList.remove('active'));
        // Add 'active' to clicked button
        this.classList.add('active');

        const category = this.getAttribute('data-filter');

        pricingCards.forEach(card => {
          if (card.classList.contains(category)) {
            card.classList.remove('d-none');
          } else {
            card.classList.add('d-none');
          }
        });
      });
    });
  });


  // INDEX PAGE JS............
  //Swiper js---



document.addEventListener('DOMContentLoaded', function () {
  const swiperContainer = document.querySelector('.gallary-swiper');
  if (swiperContainer) {
    new Swiper('.gallary-swiper', {
      spaceBetween: 10,
    loop: true,
    centeredSlides: true,
    grabCursor: true,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 4.5,
      },
    }
    });
  }
});




const testimonialSwiper = document.querySelector('.testimonial-swiper');
if (testimonialSwiper) {
  new Swiper(".testimonial-swiper", {
    spaceBetween: 0,
      loop:true,
      centeredSlides: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".testimonial-swiper .swiper-pagination",
        clickable: true,
      },
  });
}







//number incresing js
  
  document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter-number");
    let hasAnimated = false;

    const animateAllCounters = () => {
      const duration = 2000; 
      const frameRate = 20; 
      const totalSteps = duration / frameRate;

      let currentStep = 0;

      const counterData = Array.from(counters).map(counter => {
        const target = +counter.getAttribute("data-target");
        const suffix = counter.getAttribute("data-suffix") || "";
        return { el: counter, target, suffix };
      });

      const updateCounters = () => {
        currentStep++;

        counterData.forEach(({ el, target, suffix }) => {
          const value = Math.round((target / totalSteps) * currentStep);
          el.innerText = (value >= target ? target : value) + suffix;
        });

        if (currentStep < totalSteps) {
          setTimeout(updateCounters, frameRate);
        } else {
          // Ensure final values are exact
          counterData.forEach(({ el, target, suffix }) => {
            el.innerText = target + suffix;
          });
        }
      };

      updateCounters();
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          animateAllCounters();
        }
      });
    }, {
      threshold: 0.5
    });

    const section = document.getElementById("counter-section");
    if (section) observer.observe(section);
  });


  // SERVICE PAGE carousel

  
const carousel = document.querySelector('#multiEventCarousel');
if (carousel) {
  const bsCarousel = new bootstrap.Carousel(carousel, {
    interval: 3000,
    ride: 'carousel',
    pause: false,
    wrap: true
  });
}


  