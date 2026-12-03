document.addEventListener("DOMContentLoaded", function () {
  const navbarHTML = `
    <style>
      /* ===== NAVBAR BASE ===== */
      .navbar {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        padding: 1.2rem 6vw;
        display: flex;
        justify-content: space-between;
        align-items: center;
        z-index: 1000;
        transition: all 0.4s cubic-bezier(0.2, 0.9, 0.4, 1);
        background: rgba(255, 255, 255, 0.98);
        border-bottom: 1px solid rgba(184, 146, 58, 0.1);
      }

      .navbar.scrolled {
        padding: 0.8rem 6vw;
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(15px);
        box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
        border-bottom: 1px solid rgba(184, 146, 58, 0.2);
      }

      /* ===== LOGO AREA ===== */
      .nav-logo {
        display: flex;
        align-items: center;
        text-decoration: none;
        flex-shrink: 0;
      }

      .nav-logo img {
        height: 80px;
        width: auto;
        object-fit: contain;
        transition: transform 0.3s ease, height 0.3s ease;
        display: block;
      }

      .navbar.scrolled .nav-logo img {
        height: 35px;
      }

      .nav-logo:hover img {
        transform: scale(1.05);
      }

      /* ===== NAV LINKS ===== */
      .nav-links {
        display: flex;
        align-items: center;
        gap: 2.5rem;
        list-style: none;
        margin: 0;
        padding: 0;
      }

      .nav-links > li {
        position: relative;
      }

      .nav-links a {
        font-family: 'Inter', sans-serif;
        font-size: 0.8rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #0f0f0f;
        text-decoration: none;
        transition: color 0.3s ease;
        position: relative;
        padding: 0.5rem 0;
        display: inline-block;
      }

      .nav-links > li > a::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 0;
        height: 2px;
        background: #b8923a;
        transition: width 0.3s cubic-bezier(0.2, 0.9, 0.4, 1);
      }

      .nav-links > li > a:hover,
      .nav-links > li > a.active {
        color: #b8923a;
      }

      .nav-links > li > a:hover::after,
      .nav-links > li > a.active::after {
        width: 100%;
      }

      /* ===== COUNTRIES DROPDOWN ===== */
      .nav-dropdown {
        position: relative;
      }

      .nav-dropdown > a {
        display: flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
      }

      .nav-dropdown > a .chevron {
        font-size: 0.6rem;
        transition: transform 0.3s ease;
        display: inline-block;
      }

      .nav-dropdown:hover > a .chevron {
        transform: rotate(180deg);
      }

      /* Mega dropdown */
      .dropdown-menu {
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%) translateY(10px);
        background: #ffffff;
        border: 1px solid rgba(184, 146, 58, 0.15);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.12);
        border-radius: 6px;
        padding: 2rem 2.5rem;
        display: grid;
        grid-template-columns: repeat(5, minmax(160px, 1fr));
        gap: 1.8rem 2.5rem;
        opacity: 0;
        visibility: hidden;
        transition: all 0.35s cubic-bezier(0.2, 0.9, 0.4, 1);
        z-index: 1005;
        min-width: 900px;
      }

      .nav-dropdown:hover .dropdown-menu {
        opacity: 1;
        visibility: visible;
        transform: translateX(-50%) translateY(0);
      }

      .dropdown-col h4 {
        font-family: 'Inter', sans-serif;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #b8923a;
        margin: 0 0 0.9rem;
        padding-bottom: 0.5rem;
        border-bottom: 1px solid rgba(184, 146, 58, 0.2);
        white-space: nowrap;
      }

      .dropdown-col ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 0.55rem;
      }

      .dropdown-col ul li a {
        font-size: 0.78rem;
        font-weight: 500;
        letter-spacing: 0.02em;
        text-transform: none;
        color: #444;
        padding: 0.25rem 0;
        display: block;
      }

      .dropdown-col ul li a::after {
        display: none;
      }

      .dropdown-col ul li a:hover {
        color: #b8923a;
        padding-left: 4px;
      }

      /* ===== CTA BUTTON ===== */
      .nav-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.7rem 1.8rem;
        background: #0f0f0f;
        color: #ffffff;
        font-family: 'Inter', sans-serif;
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        text-decoration: none;
        border-radius: 2px;
        transition: all 0.4s cubic-bezier(0.2, 0.9, 0.4, 1);
        position: relative;
        overflow: hidden;
      }

      .nav-btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: #b8923a;
        transition: left 0.4s ease;
        z-index: 1;
      }

      .nav-btn:hover::before {
        left: 0;
      }

      .nav-btn span {
        position: relative;
        z-index: 2;
      }

      .nav-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(184, 146, 58, 0.3);
      }

      /* ===== MOBILE MENU ===== */
      .mobile-menu-btn {
        display: none;
        cursor: pointer;
        flex-direction: column;
        gap: 5px;
        z-index: 1001;
        padding: 0.5rem;
        background: transparent;
        border: none;
      }

      .mobile-menu-btn span {
        width: 26px;
        height: 2px;
        background: #0f0f0f;
        transition: all 0.3s ease;
        border-radius: 2px;
        display: block;
      }

      .mobile-menu-btn.active span:nth-child(1) {
        transform: translateY(7px) rotate(45deg);
      }
      .mobile-menu-btn.active span:nth-child(2) {
        opacity: 0;
      }
      .mobile-menu-btn.active span:nth-child(3) {
        transform: translateY(-7px) rotate(-45deg);
      }

      /* ===== RESPONSIVE ===== */
      @media (max-width: 1100px) {
        .dropdown-menu {
          grid-template-columns: repeat(3, minmax(150px, 1fr));
          min-width: 680px;
        }
      }

      @media (max-width: 900px) {
        .navbar {
          padding: 0.9rem 5vw;
        }

        .nav-links {
          position: fixed;
          top: 0;
          right: -100%;
          width: 100%;
          height: 100dvh; /* better than 100vh on mobile browsers */
          background: #ffffff;
          flex-direction: column;
          justify-content: flex-start;
          padding: 6rem 2rem 3rem;
          align-items: stretch; /* full-width rows look better */
          gap: 0;
          transition: right 0.45s cubic-bezier(0.2, 0.9, 0.4, 1);
          box-shadow: -10px 0 40px rgba(0, 0, 0, 0.1);
          z-index: 1000;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
        }

        .nav-links.active {
          right: 0;
        }

        .nav-links > li {
          width: 100%;
          border-bottom: 1px solid rgba(15, 15, 15, 0.06);
        }

        .nav-links > li > a {
          display: block;
          width: 100%;
          font-size: 1rem;
          letter-spacing: 0.08em;
          padding: 1rem 0;
          color: #0f0f0f;
        }

        .nav-links > li > a::after {
          display: none; /* underline doesn't make sense in mobile list */
        }

        /* Mobile dropdown - expandable */
        .nav-dropdown {
          width: 100%;
          text-align: left;
        }

        .nav-dropdown > a {
          justify-content: space-between; /* chevron pushed right */
          width: 100%;
        }

        /* Disable hover behavior on touch devices */
        .nav-dropdown:hover > a .chevron {
          transform: none;
        }
        .nav-dropdown:hover .dropdown-menu {
          opacity: 0;
          visibility: hidden;
          transform: none;
        }

        .dropdown-menu {
          position: static;
          transform: none;
          opacity: 1;
          visibility: visible;
          box-shadow: none;
          border: none;
          background: transparent;
          display: none;
          grid-template-columns: 1fr;
          gap: 0.75rem;
          padding: 0 0 1rem;
          min-width: auto;
          width: 100%;
          max-height: none;
          overflow: visible;
        }

        /* Only open when .open class is present */
        .nav-dropdown.open .dropdown-menu {
          display: grid;
          opacity: 1;
          visibility: visible;
        }

        .nav-dropdown.open > a .chevron {
          transform: rotate(180deg);
        }

        .dropdown-col {
          text-align: left;
          background: #faf8f3;
          border-radius: 6px;
          padding: 0.9rem 1.2rem;
        }

        .dropdown-col h4 {
          white-space: normal; /* allow wrap on small screens */
          margin-bottom: 0.6rem;
        }

        .dropdown-col ul {
          flex-direction: column; /* vertical list reads better on mobile */
          flex-wrap: nowrap;
          gap: 0.4rem;
        }

        .dropdown-col ul li a {
          padding: 0.45rem 0;
          font-size: 0.85rem;
        }

        .nav-btn {
          display: none;
        }

        .mobile-menu-btn {
          display: flex;
        }

        .navbar.scrolled {
          padding: 0.7rem 5vw;
        }
      }

      @media (max-width: 480px) {
        .navbar { padding: 0.9rem 4vw; }
        .nav-logo img { height: 40px; }
        .navbar.scrolled .nav-logo img { height: 32px; }
        .nav-links { padding: 5.5rem 1.2rem 2rem; }
      }

      /* Prevent body scroll when mobile menu is open */
      body.nav-open {
        overflow: hidden;
      }
    </style>

    <header class="navbar" id="navbar">
      <a href="/index.html" class="nav-logo">
        <img src="https://iili.io/onBvzva.jpg" alt="AL-WAREEN Logo">
      </a>

      <ul class="nav-links" id="navLinks">
        <li><a href="/index.html" data-nav="home">Home</a></li>
        <li><a href="/about.html" data-nav="about">About</a></li>

        <li class="nav-dropdown" id="countriesDropdown">
          <a href="/countries.html" data-nav="countries">
            Countries <span class="chevron">▾</span>
          </a>
          <div class="dropdown-menu">
            <div class="dropdown-col">
              <h4>Saudi Arabia</h4>
              <ul>
                <li><a href="/countries/saudi-arabia/real-estate.html">Real Estate</a></li>
                <li><a href="/countries/saudi-arabia/cab.html">Cab Services</a></li>
                <li><a href="/countries/saudi-arabia/hospitality.html">Hospitality Services</a></li>
              </ul>
            </div>
            <div class="dropdown-col">
              <h4>Pakistan</h4>
              <ul>
                <li><a href="/countries/pakistan/real-estate.html">Real Estate</a></li>
                <li><a href="/countries/pakistan/cab.html">Cab Services</a></li>
                <li><a href="/countries/pakistan/hospitality.html">Hospitality Services</a></li>
              </ul>
            </div>
            <div class="dropdown-col">
              <h4>Iran</h4>
              <ul>
                <li><a href="/countries/iran/real-estate.html">Real Estate</a></li>
                <li><a href="/countries/iran/cab.html">Cab Services</a></li>
                <li><a href="/countries/iran/hospitality.html">Hospitality Services</a></li>
              </ul>
            </div>
            <div class="dropdown-col">
              <h4>Azerbaijan</h4>
              <ul>
                <li><a href="/countries/azerbaijan/real-estate.html">Real Estate</a></li>
                <li><a href="/countries/azerbaijan/cab.html">Cab Services</a></li>
                <li><a href="/countries/azerbaijan/hospitality.html">Hospitality Services</a></li>
              </ul>
            </div>
            <div class="dropdown-col">
              <h4>USA</h4>
              <ul>
                <li><a href="/countries/usa/hospitality.html">Hospitality Services</a></li>
                <li><a href="/countries/usa/cab.html">Cab Services</a></li>
              </ul>
            </div>
          </div>
        </li>

        <li><a href="/why-us.html" data-nav="why-us">Why Us</a></li>
        <li><a href="/contact.html" data-nav="contact">Contact</a></li>
      </ul>

      <a href="/contact.html" class="nav-btn">
        <span>Get in Touch</span>
      </a>

      <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle menu" aria-expanded="false">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  `;

  const placeholder = document.getElementById('navbar-placeholder');
  if (!placeholder) return;

  placeholder.innerHTML = navbarHTML;

  const navbar = document.getElementById('navbar');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const dropdown = document.getElementById('countriesDropdown');
  // FIX: valid selector — direct child anchor
  const dropdownToggle = dropdown.querySelector(':scope > a');

  // ===== HELPERS =====
  const isMobile = () => window.innerWidth <= 900;

  function closeMobileMenu() {
    mobileBtn.classList.remove('active');
    mobileBtn.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('active');
    document.body.classList.remove('nav-open');
    dropdown.classList.remove('open');
  }

  // ===== ACTIVE LINK HANDLING =====
  function setActiveNav() {
    const path = window.location.pathname.toLowerCase();
    const segments = path.split('/').filter(Boolean);
    let last = segments.length ? segments[segments.length - 1] : '';

    // Strip .html so /about.html === /about
    last = last.replace(/\.html$/, '');

    const allTopLinks = document.querySelectorAll('.nav-links > li > a');
    allTopLinks.forEach(l => l.classList.remove('active'));

    let activeNav = null;

    if (!last || last === 'index' || last === 'home') {
      activeNav = 'home';
    } else if (last === 'about') {
      activeNav = 'about';
    } else if (last === 'why-us') {
      activeNav = 'why-us';
    } else if (last === 'contact') {
      activeNav = 'contact';
    } else if (
      last === 'countries' ||
      path.includes('/countries/') ||
      ['real-estate', 'cab', 'hospitality', 'tax'].includes(last)
    ) {
      activeNav = 'countries';
    }

    if (activeNav) {
      const target = document.querySelector(`.nav-links > li > a[data-nav="${activeNav}"]`);
      if (target) target.classList.add('active');
    }
  }

  setActiveNav();

  // ===== SCROLL EFFECT =====
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // ===== MOBILE MENU TOGGLE =====
  mobileBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('active');
    mobileBtn.classList.toggle('active', open);
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
    if (!open) dropdown.classList.remove('open'); // reset dropdown when closing
  });

  // ===== DROPDOWN TOGGLE (MOBILE ONLY) =====
  dropdownToggle.addEventListener('click', (e) => {
    if (isMobile()) {
      e.preventDefault();
      e.stopPropagation(); // don't let the global link-close handler fire
      dropdown.classList.toggle('open');
    }
  });

  // ===== CLOSE MENU ON LINK CLICK (but NOT on the Countries toggle) =====
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
      // Skip the dropdown parent toggle
      if (link === dropdownToggle && isMobile()) return;
      // Skip if user clicked a link inside the dropdown on mobile — menu should close after navigating
      closeMobileMenu();
    });
  });

  // ===== CLOSE DROPDOWN ON OUTSIDE CLICK (mobile) =====
  document.addEventListener('click', (e) => {
    if (isMobile() && !dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });

  // ===== RESET ON RESIZE =====
  let lastIsMobile = isMobile();
  window.addEventListener('resize', () => {
    const nowMobile = isMobile();
    if (nowMobile !== lastIsMobile) {
      closeMobileMenu();
      lastIsMobile = nowMobile;
    }
  });
});
