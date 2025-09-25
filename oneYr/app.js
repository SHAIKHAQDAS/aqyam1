// Mobile-optimized Anniversary Website JavaScript with Real Images
document.addEventListener('DOMContentLoaded', function() {
  
  // Correct anniversary date - September 15, 2024
  const ANNIVERSARY_DATE = new Date('2024-09-15T00:00:00');
  
  // Image paths from provided structure
  const imageData = {
    timeline: [
      "images/timeline/first-meet.jpg",
      "images/timeline/growing-close.jpg",
      "images/timeline/official-couple.jpg",
      
    ],
    gallery: {
      "beautiful-her": [
        "images/gallery/beautiful-her/her-photo-1.jpg",
        "images/gallery/beautiful-her/her-photo-2.jpg",
        "images/gallery/beautiful-her/her-photo-3.jpg",
        "images/gallery/beautiful-her/her-photo-4.jpg"
      ],
      "sweet-moments": [
        "images/gallery/sweet-moments/moment-1.jpg",
        "images/gallery/sweet-moments/moment-2.jpg",
        "images/gallery/sweet-moments/moment-3.jpg",
        "images/gallery/sweet-moments/moment-4.jpg"
      ],
      
      "memories": [
        "images/gallery/memories/memory1.jpg",
        "images/gallery/memories/memory2.jpg",
        "images/gallery/memories/memory3.jpg",
        "images/gallery/memories/memory4.jpg"
      ]
    },
    specialMemories: [
      "images/special-memories/special-1.jpg",
      "images/special-memories/special-2.jpg",
      
    ]
  };
  
  // Data arrays
  const timelineData = [
    { 
      date: "Sept 15, 2024", 
      title: "First Meet", 
      description: "The beautiful day our journey began", 
      icon: "💕",
      image: imageData.timeline[0]
    },
    { 
      date: "October 2024", 
      title: "Growing Close", 
      description: "Every conversation brought us closer", 
      icon: "🌸",
      image: imageData.timeline[1]
    },
    { 
      date: "December 2024", 
      title: "Official Couple", 
      description: "When we chose to be together", 
      icon: "💖",
      image: imageData.timeline[2]
    },
    

  ];

  const galleryCategories = [
    { name: "Beautiful Her ✨", folder: "beautiful-her", displayName: "" },
    { name: "Sweet Moments 💕", folder: "sweet-moments", displayName: "" }, 
    
    { name: "Precious Memories 📸", folder: "memories", displayName: "" }
  ];

  const romanticMessages = [
    // letter 1//
    "Pehli Mohabbat My Maryam, Do you know why my heart beats differently when I think of you? Because you are my first and my last love. From the very first moment you came into my life, I knew something special had started. I didn’t know at that time what name to give this feeling, but now I know — it was love, pure and unconditional. Maryam, when I look back, I realize that every prayer, every wish, and every silent hope was leading me towards you. You came into my life like a gift from Allah, without me even asking. That’s why you are so precious to me. You are not just someone I love, you are someone I respect, admire, and value beyond words. I feel proud to say that my heart chose you, and Allah confirmed my choice by keeping you in my destiny. You are not just my pehli mohabbat, you are my hamesha ki mohabbat. ❤️",


     // letter 2//
    "Tum Meri Zindagi Ho My Beautiful Wife, There are so many things in life that give us joy, but for me, you are my only true happiness. You are not just a part of my life, Maryam — you are my life. Without you, my world feels empty, and with you, everything feels meaningful. Every time I hear your voice, it feels like a tired traveler finally found water in the desert. Every time I see your name on my phone, my heart smiles. And every time I think of you, I feel a sense of peace that nothing else in this world can give me Maryam, if someone asked me to describe you in one word, I would simply say: “My Life.” Because that’s exactly what you are. You are my reason to live, to dream, and to fight for a better tomorrow. I don’t just love you, Maryam — I live you. 🌙",


     // letter 3//
    "Tum Bin Kuch Nahi Maryam, Sometimes I sit and think what my life would be without you — and honestly, I can’t even imagine it. You are in my every thought, in my every breath, in my every dream. Without you, I would be incomplete. You are the smile on my face after a long, tiring day. You are the comfort I need when the world feels heavy. You are the reason why my heart still believes in goodness. Without you, my life is like a body without a soul. Maryam, I want you to know that you are not just my wife — you are my best friend, my confidant, my safe place. I can share everything with you without fear. That is why I say, tum bin kuch nahi. My life only makes sense because you are in it. 💕",


     // letter 4//
    "Har Lamha Tumse Meri Khoobsurat Wifey, Do you know what’s the best part of my day? Every single moment that has you in it. From the time I wake up until I go to sleep, I carry you in my heart and thoughts. Maryam, you live inside me. I see you in the colors of the sky, I feel you in the blowing wind, I hear you in the silence of the night. Even when we are far apart, I feel like you are holding me. Every moment with you is special. Even the fights, even the small disagreements — because at the end, they only bring us closer and make our love stronger. My love, every lamha of my life belongs to you. And I want to spend not just this life, but every life that comes after, with only you. 🌸",


     // letter 5//
    "Tum Mera Ghar Ho Maryam, When I think about the word “home,” the first face that comes in my mind is yours. You are my home, Maryam. Not the four walls, not the roof, not the place where I live — but you. Wherever you are, that is where my peace is. When you smile at me, it feels like the warmth of home after a long journey. When you hug me, it feels like all my worries vanish. Maryam, life can throw a thousand challenges at me, but if you are standing beside me, I will never feel weak. Because your love gives me strength, and your presence gives me courage. You are not just my wife, you are my safe place, my shelter, my forever home. 🏡❤️ ",


     // letter 6//
    "Tum Meri Dua Ho Jaaneman, There are things in life we ask for, and there are things that Allah blesses us with even before we think of them. You are that blessing for me. You are my dua that I didn’t even know how to ask for. Maryam, every time I look at you, I see the kindness of Allah in my life. He gave me someone who cares for me more than anyone else. Someone who stands by me in every storm. Someone who loves me without conditions. You are my dua, my amanat, my rehmat. And I promise to always value you, respect you, protect you, and love you with everything I have. I will never let you feel alone, because you are the most important person in my world. And I will keep loving you until my last breath, and even beyond. 🌍💗"
  ];

  const specialMemories = [
    { title: "Special Memory 1", description: "Special Memory 1", image: imageData.specialMemories[0] },
    { title: "Special Memory 2", description: "Special Memory 2", image: imageData.specialMemories[1] },
    { title: "Special Memory 3", description: "Special Memory 3", image: imageData.specialMemories[2] }
  ];

  // Enhanced Mobile Navigation - FIXED
  function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    console.log('Initializing navigation...', { hamburger, navMenu });
    
    if (!hamburger || !navMenu) {
      console.error('Navigation elements not found');
      return;
    }
    
    // Ensure hamburger is visible
    hamburger.style.display = 'flex';
    hamburger.style.visibility = 'visible';
    hamburger.style.opacity = '1';
    
    hamburger.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      const isHidden = navMenu.classList.contains('hidden');
      console.log('Menu toggle clicked, currently hidden:', isHidden);
      
      if (isHidden) {
        navMenu.classList.remove('hidden');
        this.style.transform = 'rotate(90deg)';
        this.innerHTML = '✕';
      } else {
        navMenu.classList.add('hidden');
        this.style.transform = 'rotate(0deg)';
        this.innerHTML = '☰';
      }
      
      // Haptic feedback
      if ('vibrate' in navigator) {
        navigator.vibrate(50);
      }
    });

    // Close menu when clicking nav links
    navMenu.addEventListener('click', function(e) {
      if (e.target.tagName === 'A') {
        navMenu.classList.add('hidden');
        hamburger.style.transform = 'rotate(0deg)';
        hamburger.innerHTML = '☰';
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.add('hidden');
        hamburger.style.transform = 'rotate(0deg)';
        hamburger.innerHTML = '☰';
      }
    });
  }

  // Enhanced Heart Animation System
  let heartCount = 0;
  const MAX_HEARTS = 15;
  
  function createHeart(x, y) {
    if (heartCount >= MAX_HEARTS) return;
    
    const heart = document.createElement('div');
    heart.className = 'heart will-change-transform';
    const heartEmojis = ['💖', '💕', '💗', '💝', '💘', '💞', '🌹', '💐'];
    heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    
    if (x !== undefined && y !== undefined) {
      heart.style.left = x + 'px';
      heart.style.top = y + 'px';
    } else {
      heart.style.left = Math.random() * 100 + '%';
      heart.style.top = '100vh';
    }
    
    heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
    heart.style.opacity = Math.random() * 0.7 + 0.3;
    
    const heartsContainer = document.getElementById('hearts');
    if (heartsContainer) {
      heartsContainer.appendChild(heart);
      heartCount++;
      
      setTimeout(() => {
        if (heart.parentNode) {
          heart.parentNode.removeChild(heart);
          heartCount--;
        }
      }, 5000);
    }
  }

  // Hero Section with Touch Interactions
  function initializeHero() {
    const heroHeartBtn = document.getElementById('hero-heart');
    const anniversaryDateEl = document.getElementById('anniversary-date');
    
    // Set correct anniversary date
    if (anniversaryDateEl) {
      anniversaryDateEl.textContent = 'September 15, 2024';
    }
    
    if (heroHeartBtn) {
      heroHeartBtn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        // Create burst of hearts
        for (let i = 0; i < 8; i++) {
          setTimeout(() => {
            createHeart(
              x + (Math.random() - 0.5) * 150, 
              y + (Math.random() - 0.5) * 100
            );
          }, i * 100);
        }
        
        // Button feedback with scale animation
        this.style.animation = 'pulse 0.6s ease-in-out';
        setTimeout(() => {
          this.style.animation = '';
        }, 600);

        // Haptic feedback
        if ('vibrate' in navigator) {
          navigator.vibrate([50, 30, 50]);
        }
      });
    }

    // Periodic background hearts
    setInterval(() => createHeart(), 4000);
  }

  // Anniversary Special Section with Swipe Support
  function initializeAnniversarySpecial() {
    const slider = document.getElementById('anniversary-slider');
    const dots = document.querySelectorAll('.dot');
    const slides = document.querySelectorAll('.comparison-slide');
    let currentSlide = 0;

    function showSlide(index) {
      slides.forEach(slide => slide.classList.remove('active'));
      dots.forEach(dot => dot.classList.remove('active'));
      
      if (slides[index]) {
        slides[index].classList.add('active');
        dots[index]?.classList.add('active');
        currentSlide = index;
      }
    }

    // Dot navigation with haptic feedback
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showSlide(index);
        if ('vibrate' in navigator) {
          navigator.vibrate(30);
        }
      });
    });

    // Touch/swipe support
    let startX = 0;
    let endX = 0;

    if (slider) {
      slider.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
      }, { passive: true });

      slider.addEventListener('touchmove', (e) => {
        e.preventDefault();
      });

      slider.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        const diff = startX - endX;
        
        if (Math.abs(diff) > 50) {
          if (diff > 0 && currentSlide < slides.length - 1) {
            showSlide(currentSlide + 1);
          } else if (diff < 0 && currentSlide > 0) {
            showSlide(currentSlide - 1);
          }
          
          if ('vibrate' in navigator) {
            navigator.vibrate(30);
          }
        }
      });
    }

    // Auto-advance every 8 seconds
    setInterval(() => {
      showSlide((currentSlide + 1) % slides.length);
    }, 8000);
  }

  // FIXED: About Her Cards - Use existing HTML elements and add flip functionality
  function initializeAboutHerCards() {
    const cards = document.querySelectorAll('.about-her-card');
    console.log('Found about her cards:', cards.length);
    
    cards.forEach((card, index) => {
      card.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('Card clicked:', index, 'Currently flipped:', this.classList.contains('flipped'));
        
        this.classList.toggle('flipped');
        
        // Create heart when flipped
        if (this.classList.contains('flipped')) {
          createHeart();
        }
        
        // Haptic feedback
        if ('vibrate' in navigator) {
          navigator.vibrate(50);
        }
      });
    });
  }

  // Time Counter with Correct Anniversary Date
  let counterFormat = 0;
  const COUNTER_FORMATS = ['Detailed View', 'Simple View', 'Total Days'];
  
  function updateTimeCounter() {
    const counterContainer = document.getElementById('time-counter');
    if (!counterContainer) return;
    
    const now = new Date();
    const diff = now - ANNIVERSARY_DATE;
    
    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    const totalHours = Math.floor(diff / (1000 * 60 * 60));
    
    const years = Math.floor(totalDays / 365);
    const months = Math.floor((totalDays % 365) / 30);
    const days = totalDays % 30;
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    let html = '';
    
    if (counterFormat === 0) {
      // Detailed view
      html = `
        <div class="counter-item">
          <span class="counter-number">${years}</span>
          <span class="counter-label">Year${years !== 1 ? 's' : ''}</span>
        </div>
        <div class="counter-item">
          <span class="counter-number">${months}</span>
          <span class="counter-label">Month${months !== 1 ? 's' : ''}</span>
        </div>
        <div class="counter-item">
          <span class="counter-number">${days}</span>
          <span class="counter-label">Day${days !== 1 ? 's' : ''}</span>
        </div>
        <div class="counter-item">
          <span class="counter-number">${hours}</span>
          <span class="counter-label">Hour${hours !== 1 ? 's' : ''}</span>
        </div>
        <div class="counter-item">
          <span class="counter-number">${minutes}</span>
          <span class="counter-label">Minute${minutes !== 1 ? 's' : ''}</span>
        </div>
        <div class="counter-item">
          <span class="counter-number">${seconds}</span>
          <span class="counter-label">Second${seconds !== 1 ? 's' : ''}</span>
        </div>
      `;
    } else if (counterFormat === 1) {
      // Simple view
      html = `
        <div class="counter-item">
          <span class="counter-number">${years}</span>
          <span class="counter-label">Years</span>
        </div>
        <div class="counter-item">
          <span class="counter-number">${months}</span>
          <span class="counter-label">Months</span>
        </div>
        <div class="counter-item">
          <span class="counter-number">${days}</span>
          <span class="counter-label">Days</span>
        </div>
      `;
    } else {
      // Total days view
      html = `
        <div class="counter-item" style="grid-column: span 2;">
          <span class="counter-number">${totalDays}</span>
          <span class="counter-label">Days Together</span>
        </div>
        <div class="counter-item" style="grid-column: span 2;">
          <span class="counter-number">${totalHours.toLocaleString()}</span>
          <span class="counter-label">Hours Together</span>
        </div>
      `;
    }
    
    counterContainer.innerHTML = html;
  }

  function initializeCounter() {
    const counterBtn = document.getElementById('counter-format');
    
    if (counterBtn) {
      counterBtn.addEventListener('click', function() {
        counterFormat = (counterFormat + 1) % 3;
        this.textContent = COUNTER_FORMATS[counterFormat];
        updateTimeCounter();
        createHeart();
        
        if ('vibrate' in navigator) {
          navigator.vibrate(30);
        }
      });
    }

    updateTimeCounter();
    setInterval(updateTimeCounter, 1000);
  }

  // Timeline with Real Images and Touch Navigation
  let currentTimelineIndex = 0;
  
  function generateTimeline() {
    const container = document.getElementById('timeline-cards');
    if (!container) return;
    
    container.innerHTML = timelineData.map((item, index) => `
      <div class="timeline-card card ${index === 0 ? 'active' : ''}" data-index="${index}">
        <div class="timeline-image">
          <img src="${item.image}" alt="${item.title}" class="timeline-img" loading="lazy" />
        </div>
        <div class="timeline-content">
          <div class="timeline-icon">${item.icon}</div>
          <div class="timeline-date">${item.date}</div>
          <h4>${item.title}</h4>
          <p>${item.description}</p>
        </div>
      </div>
    `).join('');

    const prevBtn = document.getElementById('timeline-prev');
    const nextBtn = document.getElementById('timeline-next');
    
    function scrollToCard(index) {
      const cards = document.querySelectorAll('.timeline-card');
      if (cards[index]) {
        cards[index].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        cards.forEach(card => card.classList.remove('active'));
        cards[index].classList.add('active');
        currentTimelineIndex = index;
        createHeart();
        
        if ('vibrate' in navigator) {
          navigator.vibrate(30);
        }
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const newIndex = Math.max(0, currentTimelineIndex - 1);
        scrollToCard(newIndex);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const newIndex = Math.min(timelineData.length - 1, currentTimelineIndex + 1);
        scrollToCard(newIndex);
      });
    }

    // Enhanced touch/swipe support for timeline
    let startX = 0;
    
    container.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    
    container.addEventListener('touchend', (e) => {
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      
      if (Math.abs(diff) > 50) {
        if (diff > 0 && currentTimelineIndex < timelineData.length - 1) {
          scrollToCard(currentTimelineIndex + 1);
        } else if (diff < 0 && currentTimelineIndex > 0) {
          scrollToCard(currentTimelineIndex - 1);
        }
      }
    });
  }

  // Gallery with Real Images and Categories
  let currentCategory = 0;
  
  function generateGallery() {
    const categoriesContainer = document.getElementById('gallery-categories');
    const galleryContainer = document.getElementById('gallery-grid');
    
    if (!categoriesContainer || !galleryContainer) return;

    categoriesContainer.innerHTML = galleryCategories.map((category, index) => `
      <div class="category-tab ${index === 0 ? 'active' : ''}" data-category="${index}">
        ${category.name}
      </div>
    `).join('');

    function showCategory(categoryIndex) {
      const category = galleryCategories[categoryIndex];
      const images = imageData.gallery[category.folder];
      
      galleryContainer.innerHTML = images.map((imagePath, index) => `
        <div class="gallery-card card" data-caption="${category.displayName} - Photo ${index + 1}" data-image="${imagePath}">
          <img src="${imagePath}" alt="${category.displayName} - Photo ${index + 1}" class="gallery-img" loading="lazy" />
          <div class="gallery-overlay">${category.displayName} ${index + 1}</div>
        </div>
      `).join('');

      // Add click handlers to gallery cards
      document.querySelectorAll('.gallery-card').forEach((card) => {
        card.addEventListener('click', function() {
          openLightbox(this.dataset.caption, this.dataset.image);
          createHeart();
          
          if ('vibrate' in navigator) {
            navigator.vibrate(50);
          }
        });
      });
    }

    document.querySelectorAll('.category-tab').forEach(tab => {
      tab.addEventListener('click', function() {
        document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        const categoryIndex = parseInt(this.dataset.category);
        showCategory(categoryIndex);
        currentCategory = categoryIndex;
        
        if ('vibrate' in navigator) {
          navigator.vibrate(30);
        }
      });
    });

    showCategory(0);
  }

  // Love Notes with Modal
  function generateLoveNotes() {
    const container = document.querySelector('.love-notes-grid');
    if (!container) return;
    
    container.innerHTML = romanticMessages.map((message, index) => `
      <div class="love-note-card card" data-message="${message}">
        <div class="envelope-seal" style="background: var(--color-primary); color: var(--color-btn-primary-text); padding: var(--space-4) var(--space-12); border-radius: var(--radius-full); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); margin-bottom: var(--space-8);">
          Love Letter ${index + 1}
        </div>
        <p style="color: var(--color-text-secondary);">Tap to open 💌</p>
      </div>
    `).join('');

    document.querySelectorAll('.love-note-card').forEach(card => {
      card.addEventListener('click', function() {
        openLoveLetter(this.dataset.message);
        createHeart();
        
        if ('vibrate' in navigator) {
          navigator.vibrate([50, 30, 50]);
        }
      });
    });
  }

  // Special Memories Carousel with Real Images
  function generateSpecialMemories() {
    const container = document.getElementById('special-carousel');
    if (!container) return;
    
    container.innerHTML = specialMemories.map((memory, index) => `
      <div class="special-carousel-item card" data-caption="${memory.title}" data-image="${memory.image}">
        <img src="${memory.image}" alt="${memory.title}" class="special-memory-img" loading="lazy" />
        <div class="special-memory-content">
          <h4>${memory.title}</h4>
          <small>${memory.description}</small>
        </div>
      </div>
    `).join('');

    // Add click handlers to special memory items
    document.querySelectorAll('.special-carousel-item').forEach((item) => {
      item.addEventListener('click', function() {
        openLightbox(this.dataset.caption, this.dataset.image);
        createHeart();
        
        if ('vibrate' in navigator) {
          navigator.vibrate(50);
        }
      });
    });

    // Enhanced touch support for carousel
    let isDown = false;
    let startX;
    let scrollLeft;

    container.addEventListener('mousedown', (e) => {
      isDown = true;
      container.style.cursor = 'grabbing';
      startX = e.pageX - container.offsetLeft;
      scrollLeft = container.scrollLeft;
    });

    container.addEventListener('mouseleave', () => {
      isDown = false;
      container.style.cursor = 'grab';
    });

    container.addEventListener('mouseup', () => {
      isDown = false;
      container.style.cursor = 'grab';
    });

    container.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 2;
      container.scrollLeft = scrollLeft - walk;
    });

    // Touch events with improved momentum
    let touchStartX = 0;
    let touchStartTime = 0;
    
    container.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].clientX;
      touchStartTime = Date.now();
    }, { passive: true });

    container.addEventListener('touchend', e => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndTime = Date.now();
      const diff = touchStartX - touchEndX;
      const timeDiff = touchEndTime - touchStartTime;
      const velocity = Math.abs(diff) / timeDiff;
      
      if (Math.abs(diff) > 30) {
        const scrollDistance = velocity > 1 ? 400 : 200;
        if (diff > 0) {
          container.scrollLeft += scrollDistance;
        } else {
          container.scrollLeft -= scrollDistance;
        }
        
        if ('vibrate' in navigator) {
          navigator.vibrate(30);
        }
      }
    });
  }

  // Modal Functions
  function openLoveLetter(message) {
    const modal = document.getElementById('love-letter-modal');
    const letterText = document.getElementById('letter-text');
    
    if (modal && letterText) {
      letterText.innerHTML = `<p style="font-size: clamp(var(--font-size-base), 4vw, var(--font-size-lg));">${message}</p>`;
      modal.classList.remove('hidden');
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function openLightbox(caption, imagePath) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    
    if (lightbox && lightboxImage && lightboxCaption) {
      // Create actual image element for lightbox
      lightboxImage.innerHTML = `<img src="${imagePath}" alt="${caption}" class="lightbox-img" loading="eager" />`;
      lightboxCaption.textContent = caption;
      lightbox.classList.remove('hidden');
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      setTimeout(() => {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
      }, 250);
    }
  }

  // Event Listeners for Modals
  function initializeModals() {
    const closeModalBtn = document.querySelector('.close-modal');
    const closeLightboxBtn = document.querySelector('.close-lightbox');
    const loveLetterModal = document.getElementById('love-letter-modal');
    const lightbox = document.getElementById('lightbox');

    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', () => closeModal('love-letter-modal'));
    }

    if (closeLightboxBtn) {
      closeLightboxBtn.addEventListener('click', () => closeModal('lightbox'));
    }

    if (loveLetterModal) {
      loveLetterModal.addEventListener('click', function(e) {
        if (e.target === this) closeModal('love-letter-modal');
      });
    }

    if (lightbox) {
      lightbox.addEventListener('click', function(e) {
        if (e.target === this || e.target.classList.contains('lightbox-content')) {
          closeModal('lightbox');
        }
      });
    }

    // Keyboard support
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        closeModal('love-letter-modal');
        closeModal('lightbox');
      }
    });
  }

  // Smooth scrolling for navigation links
  function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          const headerOffset = 80;
          const elementPosition = target.offsetTop;
          const offsetPosition = elementPosition - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      });
    });
  }

  // Navbar background on scroll with performance optimization
  function initializeScrollEffects() {
    let ticking = false;
    
    function updateNavbar() {
      const scrolled = window.pageYOffset;
      const navbar = document.querySelector('.navbar');
      
      if (navbar) {
        const opacity = Math.min(scrolled / 100, 0.98);
        navbar.style.background = `rgba(255, 255, 255, ${opacity})`;
      }
      ticking = false;
    }
    
    window.addEventListener('scroll', function() {
      if (!ticking) {
        requestAnimationFrame(updateNavbar);
        ticking = true;
      }
    }, { passive: true });
  }

  // Initialize everything
  function initialize() {
    console.log('🚀 Initializing mobile-optimized anniversary website with real images...');
    console.log('📅 Anniversary Date: September 15, 2024');
    console.log('📸 Total Images: 35 (8 couple + 27 individual)');
    
    // Initialize all components
    initializeNavigation();
    initializeHero();
    initializeAnniversarySpecial();
    initializeAboutHerCards(); // Fixed version
    initializeCounter();
    generateTimeline();
    generateGallery();
    generateLoveNotes();
    generateSpecialMemories();
    initializeModals();
    initializeSmoothScrolling();
    initializeScrollEffects();

    console.log('✅ Anniversary website loaded successfully with real images!');
    console.log('📱 Mobile-optimized with touch interactions and lazy loading');
    console.log('⏰ Time counter working from correct date');
    console.log('🖼️ All 35 photos loaded from correct paths');
    console.log('🍔 Hamburger menu initialized and visible');
  }

  // Start the application
  initialize();
  
  console.log('💖 One Year Anniversary Website Ready with Real Images!');
  console.log('Touch, swipe, and explore all the beautiful photos!');
});