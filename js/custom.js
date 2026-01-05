(function () {
	"use strict";

	// Header Sticky
	const getNavbarId = document.getElementById("navbar");
	if (getNavbarId) {
		window.addEventListener('scroll', event => {
			const height = 150;
			const { scrollTop } = event.target.scrollingElement;
			document.querySelector('#navbar').classList.toggle('sticky', scrollTop >= height);
		});
	}

	// Dropdown Hover JS
	document.addEventListener('DOMContentLoaded', function () {
		var elems = document.querySelectorAll('.dropdown-trigger-hover');
		var options = {
			hover: true, // Show on hover
			coverTrigger: false // Optional: prevents dropdown from covering trigger
		};
		M.Dropdown.init(elems, options);
	});

	// Dropdown Click JS
	document.addEventListener('DOMContentLoaded', function () {
		var elems = document.querySelectorAll('.dropdown-trigger');
		var instances = M.Dropdown.init(elems); // removed `options`
	});

	// Sidenav JS
	const getMobileSidebarId = document.getElementById('mobile-sidebar')
		if (getMobileSidebarId) {

			document.addEventListener('DOMContentLoaded', function () {
			var elems = document.querySelectorAll('.sidenav');
			var instances = M.Sidenav.init(elems);

			// Automatically close sidenav when link is clicked
			document.querySelectorAll('.sidenav-close-link').forEach(function (el) {
				el.addEventListener('click', function () {
					var sidenavInstance = M.Sidenav.getInstance(document.querySelector('.sidenav'));
					sidenavInstance.close();
				});
			});

			// Optional: Close on custom button (like your .sidebar-close)
			document.querySelector('.sidebar-close')?.addEventListener('click', function () {
				var sidenavInstance = M.Sidenav.getInstance(document.querySelector('.sidenav'));
				sidenavInstance.close();
			});
		});

	}
	
	// Sidebar Info JS
	const getSidebarInfoId = document.getElementById('sidebar-info')
		if (getSidebarInfoId) {

			document.addEventListener('DOMContentLoaded', function () {
			var elems = document.querySelectorAll('.sidenavs');
			var instances = M.Sidenav.init(elems);

			// Automatically close sidenav when link is clicked
			document.querySelectorAll('.sidenav-close-link').forEach(function (el) {
				el.addEventListener('click', function () {
					var sidenavInstance = M.Sidenav.getInstance(document.querySelector('.sidenavs'));
					sidenavInstance.close();
				});
			});

			// Optional: Close on custom button (like your .sidebar-close)
			document.querySelector('.sidebar-close2')?.addEventListener('click', function () {
				var sidenavInstance = M.Sidenav.getInstance(document.querySelector('.sidenavs'));
				sidenavInstance.close();
			});
		});

	}

	// Collapsible JS
	document.addEventListener('DOMContentLoaded', function () {
		var elems = document.querySelectorAll('.collapsible');
		var instances = M.Collapsible.init(elems); // removed `options`
	});

	// Modal JS
	document.addEventListener('DOMContentLoaded', function () {
		var elems = document.querySelectorAll('.modal');
		var instances = M.Modal.init(elems); // no options passed
	});

	// Only Light & Dark
	const getToggleId = document.getElementById('light-dark');
	if (getToggleId) {
		const switchtoggle = document.querySelector(".light-dark");
		const savedTheme = localStorage.getItem("theme");
		if (savedTheme) {
			document.body.setAttribute("dark-light-data-theme", savedTheme);
		}
		switchtoggle.addEventListener("click", function () {
			if (document.body.getAttribute("dark-light-data-theme") === "dark") {
				document.body.setAttribute("dark-light-data-theme", "light");
				localStorage.setItem("theme", "light");
			} else {
				document.body.setAttribute("dark-light-data-theme", "dark");
				localStorage.setItem("theme", "dark");
			}
		});
	}

	// Select all buttons with the class 'like-button' Favorite Button
	document.querySelectorAll('.slide-active').forEach(button => {
		// Add click event listener to each button
		button.addEventListener('click', () => {
			// Toggle 'liked' class
			button.classList.toggle('active');
		});
	});

	// Hover JS
	try {
		var elements = document.querySelectorAll("[id^='hover-active']");
		elements.forEach(function (element) {
			element.addEventListener("mouseover", function () {
				elements.forEach(function (el) {
					el.classList.remove("active");
				});
				element.classList.add("active");
			});
		});
	} catch (err) { }

	// Split Text JS
	document.addEventListener("DOMContentLoaded", function () {
		gsap.registerPlugin(ScrollTrigger, SplitText);

		const allTexts = document.querySelectorAll(".fade-text");

		allTexts.forEach(textElem => {
			const split = new SplitText(textElem, { type: "chars, words" });
			const chars = split.chars;
			const maxStartTime = 0.8 - 0.13;

			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: textElem,
					start: "top 80%", // Adjust as needed
					toggleActions: "play none none none", // Only animate once
				},
				defaults: { duration: 1, ease: "linear" }
			});

			chars.forEach(char => {
				const randomStartTime = Math.random() * maxStartTime;
				tl.from(char, { opacity: 0 }, randomStartTime);
			});
		});
	});

	// Testimonial Slide Wrap
	document.querySelectorAll('.testimonial-slider-wrap').forEach(slider => {
		slider.addEventListener('mouseenter', () => {
			slider.querySelector('.slide-group').style.animationPlayState = 'paused';
		});
		slider.addEventListener('mouseleave', () => {
			slider.querySelector('.slide-group').style.animationPlayState = 'running';
		});
	});

	// sticky JS
	var sticky = new Sticky('.sticky');

	document.addEventListener("DOMContentLoaded", function () {
    	new Sticky('.sticky-element'); // Use your selector
  	});

	// Back to Top JS
	const getId = document.getElementById("backtotop");
	if (getId) {
		const topbutton = document.getElementById("backtotop");
		topbutton.onclick = function (e) {
			window.scrollTo({ top: 0, behavior: "smooth" });
		};
		window.onscroll = function () {
			if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
				topbutton.style.opacity = "1";
			} else {
				topbutton.style.opacity = "0";
			}
		};
	}

	// Any Active
	const getAnyActiveId = document.getElementById('any-active')
		if (getAnyActiveId) {
		try {
			
			gsap.to(".any-active", {
				scrollTrigger: {
					trigger: ".any-active",
					start: "top -97%", // Add active when top hits 90% of viewport
					markers: false,
					toggleActions: "restart pause reverse pause",
					scrub: 2,
					onEnter: (self) => {
						self.trigger.classList.add("active");
					},
					onLeaveBack: (self) => {
						self.trigger.classList.remove("active");
					},
				},
				opacity: 1,
				ease: "power1.out",
			});
		} catch (e) {
			console.error(e);
		}
	}

	// Any Active 4
	const getAnyActive4Id = document.getElementById('any-active4')
		if (getAnyActive4Id) {
		try {
			
			gsap.to(".any-active4", {
				scrollTrigger: {
					trigger: ".any-active4",
					start: "top -1%", // Add active when top hits 90% of viewport
					markers: false,
					toggleActions: "restart pause reverse pause",
					scrub: 2,
					onEnter: (self) => {
						self.trigger.classList.add("active4");
					},
					onLeaveBack: (self) => {
						self.trigger.classList.remove("active4");
					},
				},
				opacity: 1,
				ease: "power1.out",
			});
		} catch (e) {
			console.error(e);
		}
	}

	// Tabs
	var el = document.querySelectorAll('.tabs');
	var options = {};
	var instance = M.Tabs.init(el, options);

	// Scroll Button
	try {
		document.querySelectorAll('.scroll-btn').forEach(function(element) {
		element.addEventListener('click', function(e) {
			e.preventDefault();
			const targetId = this.getAttribute('href');
			const targetElement = document.querySelector(targetId);

			if (targetElement) {
				const offsetTop = targetElement.offsetTop - 80;
				window.scrollTo({
					top: offsetTop,
					behavior: 'smooth'
				});
			}
		});
	});
	} catch { }

	// Preloader JS
	const getPreloaderId = document.getElementById('preloader');
	if (getPreloaderId) {
		getPreloaderId.style.display = 'none';
	}

	// Testimonials Slide JS
	var swiper = new Swiper(".testimonials-slide", {
        slidesPerView: 1,
        spaceBetween: 24,
		centeredSlides: false,
		preventClicks: true,
		loop: false,

		autoplay: {
			delay: 8000,
			disableOnInteraction: false,
			pauseOnMouseEnter: true,
		},

		breakpoints: {
			0: {
				slidesPerView: 1,
			},
			576: {
				slidesPerView: 2,
			},
			768: {
				slidesPerView: 2,
			},
			992: {
				slidesPerView: 3,
			},
			1200: {
				slidesPerView: 3,
			},
			1440: {
				slidesPerView: 4,
			},
		}
    });

	// Testimonial Slider
	const getTestimonialsId = document.getElementById('testimonial-slider');
	if (getTestimonialsId) {
		
		const track = document.querySelector('.custom-slider-track');
		const slides = document.querySelectorAll('.testimonial-slide');
		const prev = document.querySelector('.slider-nav.prev');
		const next = document.querySelector('.slider-nav.next');

		let currentIndex = 0;

		function updateSlider() {
			const slideWidth = slides[0].offsetWidth + 20; // width + gap
			track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
		}

		next.addEventListener('click', () => {
			if (currentIndex < slides.length - 1) {
			currentIndex++;
			updateSlider();
			}
		});

		prev.addEventListener('click', () => {
			if (currentIndex > 0) {
			currentIndex--;
			updateSlider();
			}
		});

		window.addEventListener('resize', updateSlider);
	}

	// Case Studies Slide JS
	var swiper = new Swiper(".case-studies-slide", {
        slidesPerView: 1,
        spaceBetween: 24,
		centeredSlides: false,
		preventClicks: true,
		loop: false,

		autoplay: {
			delay: 8000,
			disableOnInteraction: false,
			pauseOnMouseEnter: true,
		},

		navigation: {
			nextEl: ".prev2",
			prevEl: ".next2",
		},

		breakpoints: {
			0: {
				slidesPerView: 1,
			},
			1300: {
				slidesPerView: 2,
			},
		}
    });

	// Case Studies Slide JS
	var swiper = new Swiper(".banner-slide", {
        slidesPerView: 1,
        spaceBetween: 0,
		centeredSlides: false,
		preventClicks: true,
		loop: false,

		autoplay: {
			delay: 8000,
			disableOnInteraction: false,
			pauseOnMouseEnter: true,
		},

		navigation: {
			nextEl: ".prev3",
			prevEl: ".next3",
		},
    });

	// Case Studies Slide JS
	document.addEventListener("DOMContentLoaded", function () {
		const cards = document.querySelectorAll('.col-lg-25');

		cards.forEach(card => {
			card.addEventListener('mouseenter', () => {
				cards.forEach(c => c.classList.remove('active'));
				card.classList.add('active');
			});
		});
	});

})();


try {
	// function to set a given theme/color-scheme
	function setTheme(themeName) {
		localStorage.setItem('rtl', themeName);
		document.documentElement.className = themeName;
	}
	// function to toggle between light and dark theme
	function toggleTheme() {
		if (localStorage.getItem('rtl') === 'rtl') {
			setTheme('ltr');
		} else {
			setTheme('rtl');
		}
	}

	// Immediately invoked function to set the theme on initial load
	(function () {
		if (localStorage.getItem('rtl') === 'rtl') {
			setTheme('rtl');
			document.getElementById('slider-rtl').checked = false;
		} else {
			setTheme('ltr');
			document.getElementById('slider-rtl').checked = true;
		}
	})();
} catch { }