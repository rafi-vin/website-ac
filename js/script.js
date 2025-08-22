document.addEventListener("DOMContentLoaded", function () {
  // Mobile Menu Toggle
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger) {
    hamburger.addEventListener("click", function () {
      navLinks.classList.toggle("active");
      hamburger.classList.toggle("active");
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all FAQ items
      faqItems.forEach((faqItem) => {
        faqItem.classList.remove("active");
      });

      // If the clicked item wasn't active, make it active
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });

  // Activate the first FAQ item by default
  if (faqItems.length > 0) {
    faqItems[0].classList.add("active");
  }

  // Testimonial Slider
  const testimonialDots = document.querySelectorAll(".testimonial-dots .dot");
  const testimonialCards = document.querySelector(".testimonial-cards");

  if (testimonialDots.length > 0 && testimonialCards) {
    testimonialDots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        // Remove active class from all dots
        testimonialDots.forEach((d) => d.classList.remove("active"));

        // Add active class to clicked dot
        dot.classList.add("active");

        // Calculate scroll position
        const cardWidth =
          testimonialCards.querySelector(".testimonial-card").offsetWidth;
        const gap = 30; // Same as the gap in CSS
        const scrollPosition = index * (cardWidth + gap);

        // Scroll to the position
        testimonialCards.scrollTo({
          left: scrollPosition,
          behavior: "smooth",
        });
      });
    });
  }

  // Scroll to top button
  const scrollBtn = document.createElement("button");
  scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  scrollBtn.className = "scroll-top-btn";
  document.body.appendChild(scrollBtn);

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollBtn.classList.add("show");
    } else {
      scrollBtn.classList.remove("show");
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Add styles for scroll to top button
  const style = document.createElement("style");
  style.textContent = `
        .scroll-top-btn {
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: #1a3c6e;
            color: white;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 999;
        }
        
        .scroll-top-btn.show {
            opacity: 1;
            visibility: visible;
        }
        
        .scroll-top-btn:hover {
            background-color: #15305a;
        }
    `;
  document.head.appendChild(style);

  // Add responsive styles for mobile menu
  const mobileStyle = document.createElement("style");
  mobileStyle.textContent = `
        @media (max-width: 768px) {
            .nav-links {
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background-color: #1a3c6e;
                flex-direction: column;
                padding: 20px;
                display: none;
                z-index: 100;
            }
            
            .nav-links.active {
                display: flex;
            }
            
            .nav-links li {
                margin: 10px 0;
            }
            
            .hamburger.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .hamburger.active span:nth-child(2) {
                opacity: 0;
            }
            
            .hamburger.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        }
    `;
  document.head.appendChild(mobileStyle);
});
