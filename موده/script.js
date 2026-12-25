document.addEventListener("DOMContentLoaded", () => {
  // 1. تحديث السنة تلقائياً في التذييل
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. زر تحميل/طباعة CV كـ PDF
  const printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.firebaseServices?.trackEvent("cv_print_click");
      window.print();
    });
  }

  // 3. قائمة الموبايل (Hamburger Menu) مع تبديل الأيقونة
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  const setMenuState = (open) => {
    if (!menuToggle || !mobileMenu) return;
    const icon = menuToggle.querySelector("i");
    if (open) {
      mobileMenu.removeAttribute("hidden");
      menuToggle.setAttribute("aria-expanded", "true");
      if (icon) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
      }
    } else {
      mobileMenu.setAttribute("hidden", "");
      menuToggle.setAttribute("aria-expanded", "false");
      if (icon) {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
      }
    }
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      setMenuState(mobileMenu.hasAttribute("hidden"));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenuState(false);
    });
  }

  // 4. تأثير شريط التنقل عند التمرير + زر العودة للأعلى
  const navbar = document.getElementById("navbar");
  const scrollTopBtn = document.getElementById("scrollTop");
  let ticking = false;

  const updateOnScroll = () => {
    const scrollY = window.scrollY;
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 40);
      navbar.classList.toggle("shadow-soft", scrollY > 40);
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("show", scrollY > 400);
    }
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 5. تمييز القسم النشط في شريط التنقل أثناء التمرير
  const navItems = document.querySelectorAll("[data-nav-link]");
  const sections = document.querySelectorAll("main section[id]");
  if (navItems.length && sections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navItems.forEach((link) => {
              const isActive = link.getAttribute("href") === "#" + id;
              if (link.getAttribute("href") !== "#contact") {
                link.classList.toggle("text-light-primary", isActive);
                link.classList.toggle("text-light-on-surface-variant", !isActive);
              }
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  // 6. حركات الظهور الناعمة عند التمرير (Intersection Observer)
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // 7. فلترة المشاريع في قسم الأعمال (Filter Projects)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      window.firebaseServices?.trackEvent("project_filter_click", {
        category: filter || "all"
      });

      filterBtns.forEach((other) => {
        const isSelected = other === btn;
        other.setAttribute("aria-pressed", isSelected ? "true" : "false");
        other.classList.toggle("bg-light-primary", isSelected);
        other.classList.toggle("text-light-on-primary", isSelected);
        other.classList.toggle("border", !isSelected);
        other.classList.toggle("border-light-outline-variant", !isSelected);
        other.classList.toggle("bg-light-surface-container-lowest", !isSelected);
        other.classList.toggle("text-light-on-surface-variant", !isSelected);
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.removeAttribute("hidden");
        } else {
          card.setAttribute("hidden", "");
        }
      });
    });
  });

  // 8. تفعيل نموذج التواصل وربطه بـ Firebase Firestore
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  let statusTimer;

  const setStatus = (text, isError = false) => {
    if (!formStatus) return;
    formStatus.textContent = text;
    formStatus.classList.toggle("text-light-error", isError);
    formStatus.classList.toggle("text-light-tertiary", !isError);
    clearTimeout(statusTimer);
    if (text) {
      statusTimer = setTimeout(() => {
        formStatus.textContent = "";
      }, 6000);
    }
  };

  if (contactForm && formStatus) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("name")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";
      const message = document.getElementById("message")?.value.trim() || "";

      if (!name || !email || !message) {
        setStatus("يرجى ملء جميع الحقول المطلوبة.", true);
        return;
      }

      // إذا تم تشغيل الموقع عبر خادم ويب وتوفر Firebase
      if (window.firebaseServices?.submitContactMessage) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.classList.add("opacity-70", "cursor-not-allowed");
        }
        setStatus("جاري إرسال رسالتكِ...");

        try {
          await window.firebaseServices.submitContactMessage({
            name,
            email,
            message
          });
          setStatus(`شكراً لكِ يا ${name}، تم إرسال رسالتكِ وحفظها بنجاح.`);
          contactForm.reset();
        } catch (err) {
          console.error("Firestore submit error:", err);
          setStatus(
            "تعذر إرسال الرسالة عبر Firebase. تأكدي من تفعيل Cloud Firestore وقواعد الأمان.",
            true
          );
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove("opacity-70", "cursor-not-allowed");
          }
        }
      } else {
        // وضع المعاينة المحلية المباشرة (file://)
        setStatus(
          `شكراً لكِ يا ${name}، تم استلام الرسالة محلياً. شغّلي الموقع عبر خادم محلي أو Firebase Hosting للحفظ في قاعدة البيانات.`
        );
        contactForm.reset();
      }
    });
  }
});
