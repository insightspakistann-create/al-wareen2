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
      }

      .nav-logo img {
        height: 80px;
        width: auto;
        object-fit: contain;
        transition: transform 0.3s ease;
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

      .nav-links a::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 0;
        height: 2px;
        background: #b8923a;
        transition: width 0.3s cubic-bezier(0.2, 0.9, 0.4, 1);
      }

      .nav-links a:hover {
        color: #b8923a;
      }

      .nav-links a:hover::after {
        width: 100%;
      }

      .nav-links a.active {
        color: #b8923a;
      }
      .nav-links a.active::after {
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
        margin-bottom: 0.9rem;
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
      }

      .mobile-menu-btn span {
        width: 26px;
        height: 2px;
        background: #0f0f0f;
        transition: all 0.3s ease;
        border-radius: 2px;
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
        .nav-links {
          position: fixed;
          top: 0;
          right: -100%;
          width: 100%;
          height: 100vh;
          background: #ffffff;
          flex-direction: column;
          justify-content: flex-start;
          padding: 6rem 2rem 2rem;
          align-items: center;
          gap: 1.5rem;
          transition: right 0.5s cubic-bezier(0.2, 0.9, 0.4, 1);
          box-shadow: -10px 0 40px rgba(0, 0, 0, 0.1);
          z-index: 1000;
          overflow-y: auto;
        }

        .nav-links.active {
          right: 0;
        }

        .nav-links a {
          font-size: 1.1rem;
          letter-spacing: 0.1em;
        }

        /* Mobile dropdown - expandable */
        .nav-dropdown {
          width: 100%;
          text-align: center;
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
          gap: 1rem;
          padding: 1rem 0 0;
          min-width: auto;
          width: 100%;
          max-height: 55vh;
          overflow-y: auto;
        }

        .nav-dropdown.open .dropdown-menu {
          display: grid;
        }

        .nav-dropdown:hover .dropdown-menu {
          transform: none;
        }

        .dropdown-col {
          text-align: left;
          background: #faf8f3;
          border-radius: 6px;
          padding: 0.9rem 1.2rem;
        }

        .dropdown-col ul {
          flex-direction: row;
          flex-wrap: wrap;
          gap: 0.4rem 1.2rem;
        }

        .nav-btn {
          display: none;
        }

        .mobile-menu-btn {
          display: flex;
        }

        .navbar.scrolled {
          padding: 0.8rem 5vw;
        }
      }

      @media (max-width: 480px) {
        .navbar { padding: 1rem 5vw; }
        .nav-logo img { height: 35px; }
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

      <div class="mobile-menu-btn" id="mobileMenuBtn">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </header>
  `;

  // Inject Navbar into placeholder
  const placeholder = document.getElementById('navbar-placeholder');
  if (placeholder) {
    placeholder.innerHTML = navbarHTML;

    const navbar = document.getElementById('navbar');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const dropdown = document.getElementById('countriesDropdown');
    const dropdownToggle = dropdown.querySelector('> a');

    // ===== ACTIVE LINK HANDLING =====
    // Get current page path (strip query string and hash)
    function getCurrentPath() {
      let path = window.location.pathname;
      // Remove trailing slash except for root
      if (path.length > 1 && path.endsWith('/')) {
        path = path.slice(0, -1);
      }
      // Handle root as home
      if (path === '' || path === '/') {
        return 'home';
      }
      // Get the last segment (filename or folder)
      const segments = path.split('/').filter(Boolean);
      const last = segments[segments.length - 1] || '';
      return last.toLowerCase();
    }

    // Determine which nav item is active
    function setActiveNav() {
      const current = getCurrentPath();
      const path = window.location.pathname.toLowerCase(); // ✅ FIX: define path
      const allNavLinks = document.querySelectorAll('.nav-links > li > a');

      // Remove existing active from all
      allNavLinks.forEach(l => l.classList.remove('active'));

      // Map current page to nav item
      let activeNav = null;

      if (current === 'home' || current === 'index.html' || current === '') {
        activeNav = 'home';
      } else if (current === 'about.html' || current === 'about') {
        activeNav = 'about';
      } else if (current === 'why-us.html' || current === 'why-us') {
        activeNav = 'why-us';
      } else if (current === 'contact.html' || current === 'contact') {
        activeNav = 'contact';
      } else if (
        current === 'countries.html' || current === 'countries' ||
        path.includes('/countries/') ||
        current === 'real-estate.html' || current === 'cab.html' ||
        current === 'hospitality.html' || current === 'tax.html'
      ) {
        activeNav = 'countries';
      }

      // Apply active class
      if (activeNav) {
        const target = document.querySelector(`.nav-links > li > a[data-nav="${activeNav}"]`);
        if (target) target.classList.add('active');
      }
    }

    // Run on load
    setActiveNav();

    // Scroll Effect
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    // Mobile Menu Toggle
    mobileBtn.addEventListener('click', () => {
      mobileBtn.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Toggle countries dropdown on mobile (click instead of hover)
    dropdownToggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        dropdown.classList.toggle('open');
      }
    });

    // Close Menu on Link Click
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        mobileBtn.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close mobile dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 900 && !dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
      }
    });
  }
});
