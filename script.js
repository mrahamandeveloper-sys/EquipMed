// Header Section
    //   function handleAccordion(header) {
    //     const item = header.parentElement;
    //     const isActive = item.classList.contains("active");
    //     document.querySelectorAll(".supply-accordion-item").forEach((el) => {
    //       el.classList.remove("active");
    //       el.classList.replace("border-indigo-500", "border-transparent");
    //     });
    //     if (!isActive) {
    //       item.classList.add("active");
    //       item.classList.replace("border-transparent", "border-indigo-500");
    //     }
    //   }
      $(document).ready(function () {
        $("#open-btn-mobile").click(() => {
          $("#side-panel-mobile").addClass("active");
          $(".overlay-mask").fadeIn();
        });
        $("#close-btn-mobile, .overlay-mask").click(() => {
          $("#side-panel-mobile").removeClass("active");
          $(".overlay-mask").fadeOut();
        });
        $(".nav-underline").click(function () {
          $(".nav-underline").removeClass("active-link");
          $(this).addClass("active-link");
        });
      });

// machine section
      $(document).ready(function () {
        let currentIndex = 0;
        const cardCount = $(".product-card").length;
        const track = $("#sliderTrack");
        function machineSlider() {
          const itemsVisible = window.innerWidth >= 768 ? 3 : 1;
          const maxIndex = cardCount - itemsVisible;
          if (currentIndex > maxIndex) currentIndex = 0;
          if (currentIndex < 0) currentIndex = maxIndex;
          const movePercentage = currentIndex * (100 / itemsVisible);
          track.css("transform", `translateX(-${movePercentage}%)`);
        }
        $("#nextBtn").click(function () {
          currentIndex++;
          machineSlider();
        });
        $("#prevBtn").click(function () {
          currentIndex--;
          machineSlider();
        });
        $(window).resize(function () {
          machineSlider();
        });
      });

// Trusted SEction
      function toggleAccordion(header) {
        const item = header.parentElement;
        const isActive = item.classList.contains("active");
        document.querySelectorAll(".accordion-item").forEach((el) => {
          el.classList.remove("active");
          el.classList.replace("border-indigo-500", "border-transparent");
        });
        if (!isActive) {
          item.classList.add("active");
          item.classList.replace("border-transparent", "border-indigo-500");
        }
      }
      
// Rating Section
      $(document).ready(function () {
        const testimonials = [
          {
            quote:
              "Our Diagnostic Centers Rely Heavily On Accurate And Durable Equipment.",
            text: "MedPro Solutions not only provided high-quality devices but also guided us in selecting the right models for our needs. Their team is knowledgeable, transparent, and dedicated to helping healthcare providers like us grow with confidence.",
            name: "Anita Verma",
            role: "Senior Administrator",
          },
          {
            quote:
              "Our Diagnostic Centers Rely Heavily On Accurate And Durable Equipment.",
            text: "MedPro Solutions not only provided high-quality devices but also guided us in selecting the right models for our needs. Their team is knowledgeable, transparent, and dedicated to helping healthcare providers like us grow with confidence.",
            name: "Dr. Aris",
            role: "Clinical Director",
          },
          {
            quote:
              "Our Diagnostic Centers Rely Heavily On Accurate And Durable Equipment.",
            text: "MedPro Solutions not only provided high-quality devices but also guided us in selecting the right models for our needs. Their team is knowledgeable, transparent, and dedicated to helping healthcare providers like us grow with confidence.",
            name: "Sarah J.",
            role: "Hospital Lead",
          },
        ];
        let current = 1;
        function TestimonialCard(index) {
          $(".thumb-item")
            .removeClass("active-testimonial")
            .addClass("border-transparent");
          $(`.thumb-item[data-index="${index}"]`)
            .addClass("active-testimonial")
            .removeClass("border-transparent");
          const data = testimonials[index];
          $("#testimonialContent h3").fadeOut(200, function () {
            $(this)
              .text("“" + data.quote + "”")
              .fadeIn(200);
          });
          $("#testimonialContent p")
            .first()
            .fadeOut(200, function () {
              $(this).text(data.text).fadeIn(200);
            });
          $("#testimonialContent h4").text(data.name);
          $("#testimonialContent p").last().text(data.role);
        }

        $(".thumb-item").on("click", function () {
          current = $(this).data("index");
          TestimonialCard(current);
        });

        $("#testNext").on("click", function () {
          current = (current + 1) % testimonials.length;
          TestimonialCard(current);
        });
        $("#testPrev").on("click", function () {
          current = (current - 1 + testimonials.length) % testimonials.length;
          TestimonialCard(current);
        });
      });

// Team Section
      $(document).ready(function () {
        const $container = $("#carouselContainer");
        $("#teamnextBtn").on("click", function () {
          let scrollAmount = $container.outerWidth() / 4;
          $container.stop().animate(
            {
              scrollLeft: $container.scrollLeft() + scrollAmount,
            },
            500
          );
        });
        $("#teamprevBtn").on("click", function () {
          let scrollAmount = $container.outerWidth() / 4;
          $container.stop().animate(
            {
              scrollLeft: $container.scrollLeft() - scrollAmount,
            },
            500
          );
        });
      });

// Blog section
      $(document).ready(function () {
        const $container = $("#blogContainer");
        $("#blogNext").on("click", function () {
          let scrollAmount = $container.outerWidth() / 3;
          $container.stop().animate(
            {
              scrollLeft: $container.scrollLeft() + scrollAmount,
            },
            500
          );
        });
        $("#blogPrev").on("click", function () {
          let scrollAmount = $container.outerWidth() / 3;
          $container.stop().animate(
            {
              scrollLeft: $container.scrollLeft() - scrollAmount,
            },
            500
          );
        });
      });
  