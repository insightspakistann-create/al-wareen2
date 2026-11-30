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
        height: 45px;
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
      @media (max-width: 900px) {
        .nav-links {
          position: fixed;
          top: 0;
          right: -100%;
          width: 100%;
          height: 100vh;
          background: #ffffff;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 2rem;
          transition: right 0.5s cubic-bezier(0.2, 0.9, 0.4, 1);
          box-shadow: -10px 0 40px rgba(0, 0, 0, 0.1);
          z-index: 1000;
        }

        .nav-links.active {
          right: 0;
        }

        .nav-links a {
          font-size: 1.2rem;
          letter-spacing: 0.1em;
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
      <a href="index.html" class="nav-logo">
        <img src="https://iili.io/oComGhg.png" alt="AL-WAREEN Logo">
      </a>

      <ul class="nav-links" id="navLinks">
        <li><a href="#home" class="active">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#divisions">Divisions</a></li>
        <li><a href="#why-us">Why Us</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a href="#contact" class="nav-btn">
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
    const links = document.querySelectorAll('.nav-links a');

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

    // Close Menu on Link Click
    links.forEach(link => {
      link.addEventListener('click', () => {
        mobileBtn.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
        
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });
  }
});