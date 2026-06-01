/*
================================================================
VEDA RESTAURANT — CORE INTERACTIVITY & ANIMATION ENGINE
Handcrafted for Award-Winning Luxury Experience
================================================================
*/

document.addEventListener("DOMContentLoaded", () => {
    
    // ========== 1. ELEGANT PRELOADER FADE-OUT ==========
    const preloader = document.getElementById("preloader");
    
    // Ensure preloader fades out smoothly on complete asset loading
    window.addEventListener("load", () => {
        setTimeout(() => {
            preloader.classList.add("fade-out");
        }, 600); // Elegant brief buffer to establish design theme
    });

    // Fallback: in case window load event already fired or delayed
    setTimeout(() => {
        if (!preloader.classList.contains("fade-out")) {
            preloader.classList.add("fade-out");
        }
    }, 2500);


    // ========== 2. DYNAMIC SCROLL ACTIONS ==========
    const navbar = document.getElementById("header");
    const scrollProgressBar = document.getElementById("scroll-progress");
    const backToTopBtn = document.getElementById("backToTop");
    const heroBgImage = document.querySelector(".hero-bg-image");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Sticky Header Glassmorphic Transition
        if (scrollTop > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Reading Scroll Progress Indicator
        if (documentHeight > 0) {
            const scrollPercent = (scrollTop / documentHeight) * 100;
            scrollProgressBar.style.width = scrollPercent + "%";
        }

        // Back-to-Top Floating Trigger
        if (scrollTop > 600) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }

        // Subtle Parallax Zoom effect on Hero Image
        if (heroBgImage && scrollTop < window.innerHeight) {
            const scaleVal = 1.05 + (scrollTop / window.innerHeight) * 0.12;
            heroBgImage.style.transform = `scale(${scaleVal})`;
        }

        // Active Link Indicator Update on scroll
        updateActiveNavLink();
    });

    // Back to top scroll execution
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


    // ========== 3. RESPONSIVE MOBILE NAVIGATION DRAWER ==========
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    hamburger.addEventListener("click", () => {
        const isExpanded = hamburger.getAttribute("aria-expanded") === "true";
        hamburger.setAttribute("aria-expanded", !isExpanded);
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close mobile nav drawer when clicking links
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.setAttribute("aria-expanded", "false");
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });


    // ========== 4. STATS COUNTER ACTION (INTERSECTION OBSERVER) ==========
    const statNumbers = document.querySelectorAll(".stat-number");
    
    const countNumber = (element) => {
        const target = parseInt(element.getAttribute("data-target"), 10);
        let start = 0;
        const duration = 2000; // 2 seconds animation time
        const stepTime = Math.max(Math.floor(duration / target), 15);
        
        const counter = setInterval(() => {
            start += Math.ceil(target / (duration / stepTime));
            if (start >= target) {
                element.textContent = target + (element.getAttribute("data-target") === "150" ? "K+" : "+");
                clearInterval(counter);
            } else {
                element.textContent = start;
            }
        }, stepTime);
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countNumber(entry.target);
                observer.unobserve(entry.target); // Animate once only
            }
        });
    }, { threshold: 0.8 });

    statNumbers.forEach(stat => statsObserver.observe(stat));


    // ========== 5. SCROLL-TRIGGERED REVEAL ANIMATIONS ==========
    const revealElements = document.querySelectorAll(".reveal-on-scroll");

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));


    // ========== 6. INFINITE countdown TIMER FOR OFFERS ==========
    const offerCountdown = document.getElementById("offerCountdown");
    if (offerCountdown) {
        let endTimeStr = offerCountdown.getAttribute("data-end-time");
        let endTime = new Date(endTimeStr).getTime();

        // High fidelity check: If target date has expired, dynamically set deadline 5 days ahead
        if (isNaN(endTime) || endTime < Date.now()) {
            const nextSunday = new Date();
            nextSunday.setDate(nextSunday.getDate() + ((7 - nextSunday.getDay()) % 7 || 7)); // Next Sunday
            nextSunday.setHours(23, 59, 59, 999);
            endTime = nextSunday.getTime();
        }

        const timerInterval = setInterval(() => {
            const now = Date.now();
            const timeDiff = endTime - now;

            if (timeDiff <= 0) {
                clearInterval(timerInterval);
                document.getElementById("days").textContent = "00";
                document.getElementById("hours").textContent = "00";
                document.getElementById("minutes").textContent = "00";
                document.getElementById("seconds").textContent = "00";
                return;
            }

            const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

            document.getElementById("days").textContent = String(days).padStart(2, "0");
            document.getElementById("hours").textContent = String(hours).padStart(2, "0");
            document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
            document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

        }, 1000);
    }


    // ========== 7. DUAL-ENGINE MENU SYSTEM (SEARCH & FILTER) ==========
    const menuSearchInput = document.getElementById("menuSearchInput");
    const menuTabs = document.querySelectorAll(".menu-tab");
    const menuItemCards = document.querySelectorAll(".menu-item-card");

    let currentCategory = "all";
    let currentSearchTerm = "";

    const processMenuFiltering = () => {
        menuItemCards.forEach((card, index) => {
            const category = card.getAttribute("data-category");
            const title = card.querySelector(".menu-item-title").textContent.toLowerCase();
            const desc = card.querySelector(".menu-item-desc").textContent.toLowerCase();
            
            const categoryMatches = (currentCategory === "all" || category === currentCategory);
            const searchMatches = (currentSearchTerm === "" || title.includes(currentSearchTerm) || desc.includes(currentSearchTerm));

            if (categoryMatches && searchMatches) {
                card.classList.remove("hide-item");
                // Staggered reveal effect
                setTimeout(() => {
                    card.classList.add("revealed");
                }, index * 40);
            } else {
                card.classList.add("hide-item");
                card.classList.remove("revealed");
            }
        });
    };

    // Category Tabs click trigger
    menuTabs.forEach(tab => {
        tab.addEventListener("click", (e) => {
            menuTabs.forEach(t => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });
            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");
            
            currentCategory = tab.getAttribute("data-filter");
            processMenuFiltering();
        });
    });

    // Live search input trigger
    menuSearchInput.addEventListener("input", (e) => {
        currentSearchTerm = e.target.value.toLowerCase().trim();
        processMenuFiltering();
    });


    // ========== 8. LOCALSTORAGE MENU FAVORITES ENGINE ==========
    const favoriteButtons = document.querySelectorAll(".dish-favorites-btn, .menu-item-fav-btn");

    const getSavedFavorites = () => {
        const favs = localStorage.getItem("veda_favorites");
        return favs ? JSON.parse(favs) : [];
    };

    const saveFavorites = (favsList) => {
        localStorage.setItem("veda_favorites", JSON.stringify(favsList));
    };

    // Initialize favorite icons on boot
    const initFavorites = () => {
        const savedFavorites = getSavedFavorites();
        favoriteButtons.forEach(btn => {
            const itemId = btn.getAttribute("data-id");
            const icon = btn.querySelector("i");
            if (savedFavorites.includes(itemId)) {
                btn.classList.add("active");
                if (icon) {
                    icon.classList.remove("fa-regular");
                    icon.classList.add("fa-solid");
                }
            }
        });
    };

    favoriteButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            e.preventDefault();
            const itemId = btn.getAttribute("data-id");
            const icon = btn.querySelector("i");
            let savedFavorites = getSavedFavorites();

            if (savedFavorites.includes(itemId)) {
                // Remove favorite
                savedFavorites = savedFavorites.filter(id => id !== itemId);
                btn.classList.remove("active");
                if (icon) {
                    icon.classList.remove("fa-solid");
                    icon.classList.add("fa-regular");
                }
            } else {
                // Add favorite
                savedFavorites.push(itemId);
                btn.classList.add("active");
                if (icon) {
                    icon.classList.remove("fa-regular");
                    icon.classList.add("fa-solid");
                }
                
                // Fancy scale click bounce animation
                btn.style.transform = "scale(1.3)";
                setTimeout(() => btn.style.transform = "", 200);
            }
            saveFavorites(savedFavorites);
        });
    });

    initFavorites();


    // ========== 9. MASONRY GALLERY & CAROUSEL LIGHTBOX ==========
    const galleryTabs = document.querySelectorAll(".gallery-tab");
    const galleryItems = document.querySelectorAll(".gallery-item");
    const galleryGrid = document.getElementById("galleryGrid");

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCategory = document.getElementById("lightboxCategory");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    let activeLightboxImages = [];
    let currentLightboxIndex = 0;

    // Gallery Category filtering
    galleryTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            galleryTabs.forEach(t => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });
            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");

            const filter = tab.getAttribute("data-filter");

            galleryItems.forEach(item => {
                const category = item.getAttribute("data-category");
                if (filter === "all" || category === filter) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });

            // Re-reveal grid trigger animation
            galleryGrid.classList.remove("revealed");
            setTimeout(() => {
                galleryGrid.classList.add("revealed");
            }, 100);
        });
    });

    // Construct array of currently visible photos for Lightbox navigation
    const updateActiveLightboxList = () => {
        activeLightboxImages = [];
        galleryItems.forEach(item => {
            if (item.style.display !== "none") {
                const img = item.querySelector(".gallery-img");
                const title = item.querySelector(".gallery-item-title")?.textContent || "";
                const category = item.querySelector(".gallery-item-category")?.textContent || "";
                activeLightboxImages.push({
                    src: img.src,
                    title: title,
                    category: category
                });
            }
        });
    };

    // Open lightbox trigger
    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            updateActiveLightboxList();
            const clickedImgSrc = item.querySelector(".gallery-img").src;
            currentLightboxIndex = activeLightboxImages.findIndex(img => img.src === clickedImgSrc);

            renderLightboxItem();
            
            lightbox.style.display = "flex";
            document.body.style.overflow = "hidden"; // Prevent backpage scrolling
            setTimeout(() => lightbox.classList.add("show"), 50);
        });
    });

    const renderLightboxItem = () => {
        const activeItem = activeLightboxImages[currentLightboxIndex];
        if (activeItem) {
            lightboxImg.src = activeItem.src;
            lightboxCaption.textContent = activeItem.title;
            lightboxCategory.textContent = activeItem.category;
        }
    };

    const nextLightboxItem = () => {
        if (activeLightboxImages.length === 0) return;
        currentLightboxIndex = (currentLightboxIndex + 1) % activeLightboxImages.length;
        renderLightboxItem();
    };

    const prevLightboxItem = () => {
        if (activeLightboxImages.length === 0) return;
        currentLightboxIndex = (currentLightboxIndex - 1 + activeLightboxImages.length) % activeLightboxImages.length;
        renderLightboxItem();
    };

    const closeLightbox = () => {
        lightbox.classList.remove("show");
        setTimeout(() => {
            lightbox.style.display = "none";
            document.body.style.overflow = ""; // Re-enable backpage scrolling
        }, 400);
    };

    lightboxNext.addEventListener("click", nextLightboxItem);
    lightboxPrev.addEventListener("click", prevLightboxItem);
    lightboxClose.addEventListener("click", closeLightbox);
    
    // Close on overlay clicks
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard support
    document.addEventListener("keydown", (e) => {
        if (lightbox.classList.contains("show")) {
            if (e.key === "ArrowRight") nextLightboxItem();
            if (e.key === "ArrowLeft") prevLightboxItem();
            if (e.key === "Escape") closeLightbox();
        }
    });


    // ========== 10. CUSTOM TESTIMONIALS SLIDER ==========
    const carouselTrack = document.getElementById("reviewsCarouselTrack");
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".carousel-dot");
    const prevBtn = document.getElementById("carouselPrev");
    const nextBtn = document.getElementById("carouselNext");

    let currentSlide = 0;
    let autoSlideInterval;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));

        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    // Nav Click events
    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener("click", () => {
        prevSlide();
        resetAutoSlide();
    });

    // Dot indicators trigger
    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            resetAutoSlide();
        });
    });

    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 7000); // Slide every 7 seconds
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    };

    startAutoSlide();


    // ========== 11. TABLE RESERVATION FORM VALIDATION ENGINE ==========
    const resForm = document.getElementById("vedaResForm");
    const successModal = document.getElementById("resSuccessModal");
    const successModalText = document.getElementById("successModalText");

    const validateInput = (input) => {
        const errorMsg = input.nextElementSibling;
        let isValid = true;

        if (input.required && !input.value.trim()) {
            isValid = false;
        }

        if (input.type === "email" && input.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(input.value.trim());
        }

        if (input.type === "tel" && input.value.trim()) {
            // General basic international phone check
            const phoneRegex = /^\+?[0-9\s\-]{8,20}$/;
            isValid = phoneRegex.test(input.value.trim());
        }

        if (input.id === "resDate" && input.value) {
            const chosenDate = new Date(input.value);
            const today = new Date();
            today.setHours(0,0,0,0);
            isValid = chosenDate >= today;
        }

        if (errorMsg && errorMsg.classList.contains("error-msg")) {
            if (!isValid) {
                input.style.borderColor = "#e74c3c";
                errorMsg.style.display = "block";
            } else {
                input.style.borderColor = "";
                errorMsg.style.display = "none";
            }
        }

        return isValid;
    };

    // On-Blur validation triggers
    resForm.querySelectorAll("input, select").forEach(input => {
        input.addEventListener("blur", () => {
            validateInput(input);
        });
        
        input.addEventListener("input", () => {
            // Reset error on keypresses
            input.style.borderColor = "";
            const errorMsg = input.nextElementSibling;
            if (errorMsg && errorMsg.classList.contains("error-msg")) {
                errorMsg.style.display = "none";
            }
        });
    });

    resForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let formValid = true;

        resForm.querySelectorAll("input, select").forEach(input => {
            if (!validateInput(input)) {
                formValid = false;
            }
        });

        if (formValid) {
            const name = document.getElementById("resName").value.trim();
            const guests = document.getElementById("resGuests").value;
            const date = document.getElementById("resDate").value;
            const time = document.getElementById("resTime").value;

            // Trigger modal success screen
            successModalText.innerHTML = `Thank you <strong>${name}</strong>. Your luxury table reservation request at Veda Restaurant for <strong>${guests} guests</strong> on <strong>${date}</strong> at <strong>${time}</strong> has been successfully registered. A confirmation message and dining pass is being sent to your email.`;
            
            successModal.style.display = "flex";
            setTimeout(() => successModal.classList.add("show"), 50);
            resForm.reset();
            
            // Clear cart upon successful reservation booking
            clearCart();
        } else {
            // Smooth vibration effect on error
            const bookingCard = document.getElementById("bookingCard");
            bookingCard.style.animation = "shake 0.4s ease";
            setTimeout(() => bookingCard.style.animation = "", 400);
        }
    });

    // Add styles for shaking card dynamically
    const errorShakeStyle = document.createElement("style");
    errorShakeStyle.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-8px); }
            40%, 80% { transform: translateX(8px); }
        }
    `;
    document.head.appendChild(errorShakeStyle);


    // ========== 12. WHATSAPP BOOKING INTEGRATION ENGINE ==========
    window.triggerWhatsAppBooking = () => {
        let formValid = true;
        
        resForm.querySelectorAll("input, select").forEach(input => {
            // Do validation, skip request text area
            if (input.id !== "resRequests" && !validateInput(input)) {
                formValid = false;
            }
        });

        if (!formValid) {
            const bookingCard = document.getElementById("bookingCard");
            bookingCard.style.animation = "shake 0.4s ease";
            setTimeout(() => bookingCard.style.animation = "", 400);
            return;
        }

        const name = document.getElementById("resName").value.trim();
        const phone = document.getElementById("resPhone").value.trim();
        const email = document.getElementById("resEmail").value.trim();
        const guests = document.getElementById("resGuests").value;
        const date = document.getElementById("resDate").value;
        const time = document.getElementById("resTime").value;
        const occasion = document.getElementById("resOccasion").value || "Casual Dining";
        const requests = document.getElementById("resRequests").value.trim() || "None";

        const whatsappNumber = "919876543210"; // Official Veda Reservation Number

        const msgText = `Hello Veda Restaurant, I would like to book a table:
• Name: ${name}
• Phone: ${phone}
• Email: ${email}
• Size: ${guests} Guests
• Date: ${date}
• Slot: ${time}
• Occasion: ${occasion}
• Custom Requests: ${requests}`;

        const encodedMsg = encodeURIComponent(msgText);
        window.open(`https://wa.me/${whatsappNumber}?text=${encodedMsg}`, "_blank");
        resForm.reset();
        clearCart();
    };

    // Quick direct trigger from floating whatsapp button
    window.triggerFloatingWhatsApp = () => {
        const whatsappNumber = "919876543210";
        const directText = encodeURIComponent("Hello Veda Restaurant! I would like to inquire about booking a table for an upcoming dining experience.");
        window.open(`https://wa.me/${whatsappNumber}?text=${directText}`, "_blank");
    };


    // ========== 13. MODAL DISMISS TRIGGERS ==========
    window.closeSuccessModal = () => {
        successModal.classList.remove("show");
        setTimeout(() => successModal.style.display = "none", 400);
    };

    // Preloader and modal helpers
    window.prefillOccasion = (val) => {
        const select = document.getElementById("resOccasion");
        if (select) select.value = val;
    };

    window.addComboToRequest = () => {
        const textarea = document.getElementById("resRequests");
        if (textarea) {
            textarea.value = "I would like to request the Weekend Family Combo offer!";
        }
    };


    // ========== 14. DYNAMIC NAVIGATION ACTIVE UPDATER ==========
    const sections = document.querySelectorAll("section");
    
    const updateActiveNavLink = () => {
        let currentSectionId = "hero";
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    };


    // ================================================================
    // ========== 15. INTERACTIVE SHOPPING CART ENGINE ==========
    // ================================================================

    // DOM Selections for Cart
    const cartNavBtn = document.getElementById("cartNavBtn");
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");
    const cartDrawerClose = document.getElementById("cartDrawerClose");
    const cartItemsList = document.getElementById("cartItemsList");
    const cartTotalAmount = document.getElementById("cartTotalAmount");
    const cartBadge = document.getElementById("cartBadge");
    const cartCheckoutBtn = document.getElementById("cartCheckoutBtn");

    let cart = [];

    // Load cart from LocalStorage on load
    const loadCart = () => {
        const savedCart = localStorage.getItem("veda_cart");
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }
        updateCartUI();
    };

    // Save cart state
    const saveCart = () => {
        localStorage.setItem("veda_cart", JSON.stringify(cart));
    };

    // Clear cart completely
    const clearCart = () => {
        cart = [];
        saveCart();
        updateCartUI();
    };

    // Open slide-out drawer
    const openCart = () => {
        cartDrawer.classList.add("active");
        cartOverlay.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent background scroll
    };

    // Close slide-out drawer
    const closeCart = () => {
        cartDrawer.classList.remove("active");
        cartOverlay.classList.remove("active");
        document.body.style.overflow = ""; // Restore background scroll
    };

    // Update entire Shopping Cart HTML & badge count
    const updateCartUI = () => {
        if (!cartItemsList) return;

        // Clear list
        cartItemsList.innerHTML = "";

        if (cart.length === 0) {
            // Render Empty State
            cartItemsList.innerHTML = `
                <div class="cart-empty-state">
                    <i class="fa-solid fa-cookie-bite cart-empty-icon"></i>
                    <p>Your culinary selection is empty.</p>
                    <p class="sub-text">Browse our menu and add fine gourmet selections to your table request.</p>
                </div>
            `;
            cartTotalAmount.textContent = "₹0";
            
            // Hide badge in navigation
            cartBadge.textContent = "0";
            cartBadge.classList.remove("active");
            return;
        }

        let totalAmount = 0;
        let totalItemsCount = 0;

        // Render each item row
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalAmount += itemTotal;
            totalItemsCount += item.quantity;

            const itemRow = document.createElement("div");
            itemRow.className = "cart-item";
            itemRow.innerHTML = `
                <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-price">₹${item.price.toLocaleString("en-IN")}</span>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="changeQty('${item.name}', -1)" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQty('${item.name}', 1)" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart('${item.name}')" aria-label="Remove item"><i class="fa-regular fa-trash-can"></i></button>
            `;
            cartItemsList.appendChild(itemRow);
        });

        // Set subtotal
        cartTotalAmount.textContent = `₹${totalAmount.toLocaleString("en-IN")}`;

        // Set navigation bag count badge
        cartBadge.textContent = totalItemsCount;
        cartBadge.classList.add("active");
    };

    // Public Cart Add Action
    window.addToCart = (itemName, price, itemImg) => {
        // Fallback thumbnail if missing
        const img = itemImg || "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=150&q=80";
        
        const existingItem = cart.find(item => item.name === itemName);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: itemName,
                price: price,
                img: img,
                quantity: 1
            });
        }

        saveCart();
        updateCartUI();

        // Bounce/pop active cart button
        if (cartNavBtn) {
            cartNavBtn.style.transform = "scale(1.15)";
            setTimeout(() => {
                cartNavBtn.style.transform = "";
            }, 250);
        }

        // Slide open the cart automatically for instant feedback!
        openCart();
    };

    // Quantity adjustments inside drawer rows
    window.changeQty = (itemName, delta) => {
        const item = cart.find(item => item.name === itemName);
        if (!item) return;

        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.name !== itemName);
        }

        saveCart();
        updateCartUI();
    };

    // Remove single row completely
    window.removeFromCart = (itemName) => {
        cart = cart.filter(item => item.name !== itemName);
        saveCart();
        updateCartUI();
    };

    // Cart checkout button action: smooth scroll to Reservation & pre-fill Special Requests!
    if (cartCheckoutBtn) {
        cartCheckoutBtn.addEventListener("click", () => {
            if (cart.length === 0) return;

            // Close the cart
            closeCart();

            // Prefill Reservation details
            const textarea = document.getElementById("resRequests");
            const occasionSelect = document.getElementById("resOccasion");

            let orderSummaryText = "I would like to place a dining order request alongside my table booking:\n";
            let totalSum = 0;
            
            cart.forEach(item => {
                const rowSum = item.price * item.quantity;
                totalSum += rowSum;
                orderSummaryText += `- ${item.quantity}x ${item.name} (₹${(item.price * item.quantity).toLocaleString("en-IN")})\n`;
            });
            orderSummaryText += `Subtotal Culinary Order: ₹${totalSum.toLocaleString("en-IN")}.\nPlease prepare these items accordingly.`;

            if (textarea) {
                textarea.value = orderSummaryText;
            }

            if (occasionSelect) {
                occasionSelect.value = "casual"; // Select dining selector
            }

            // Scroll down to booking section smoothly
            const bookingCardSection = document.getElementById("reservation");
            if (bookingCardSection) {
                setTimeout(() => {
                    bookingCardSection.scrollIntoView({ behavior: "smooth" });
                    
                    // Golden glow pulse feedback on the Reservation card!
                    const bookingCard = document.getElementById("bookingCard");
                    bookingCard.style.boxShadow = "0 0 35px rgba(212, 175, 55, 0.4)";
                    setTimeout(() => {
                        bookingCard.style.boxShadow = "";
                    }, 2000);
                }, 400);
            }
        });
    }

    // Toggle click listeners
    if (cartNavBtn) cartNavBtn.addEventListener("click", openCart);
    if (cartDrawerClose) cartDrawerClose.addEventListener("click", closeCart);
    if (cartOverlay) cartOverlay.addEventListener("click", closeCart);

    // Load initial cart state
    loadCart();

});

// ========== 16. DYNAMIC FOOTER YEAR UPDATER ==========
const currentYearText = document.getElementById("currentYear");
if (currentYearText) {
    currentYearText.textContent = new Date().getFullYear();
}

// ========== 17. NEWSLETTER SUBSCRIPTION FORM HANDLING ==========
window.subscribeNewsletterForm = () => {
    const input = document.getElementById("newsletterEmail");
    if (!input || !input.value.trim()) return;

    // Feedback
    const toast = document.createElement("div");
    toast.style.cssText = `
        position: fixed;
        bottom: 110px;
        left: 35px;
        background-color: var(--soft-black);
        border: 1px solid var(--primary-gold);
        color: #fff;
        padding: 15px 30px;
        font-family: 'Poppins', sans-serif;
        font-size: 0.85rem;
        font-weight: 500;
        letter-spacing: 1px;
        text-transform: uppercase;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        z-index: 1000;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    toast.innerHTML = `<i class="fa-solid fa-envelope-open-text" style="color: var(--primary-gold); margin-right: 8px;"></i> Thank you! Subscribed to Veda Gazette.`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
    }, 50);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(20px)";
        setTimeout(() => toast.remove(), 500);
    }, 4000);

    input.value = "";
};
