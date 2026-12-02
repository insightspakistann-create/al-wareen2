document.addEventListener("DOMContentLoaded", function () {
  const footerHTML = `
    <style>
      /* ===== FOOTER BASE ===== */
      .footer {
        position: relative;
        background: #ffffff;
        font-family: 'Inter', sans-serif;
        border-top: 1px solid rgba(184, 146, 58, 0.15);
        overflow: hidden;
        isolation: isolate;
      }

      /* Soft Background Glow */
      .footer::before {
        content: '';
        position: absolute;
        bottom: -20%;
        left: -10%;
        width: 40vw;
        height: 40vw;
        background: radial-gradient(circle, rgba(184, 146, 58, 0.04) 0%, transparent 60%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
      }

      .footer-container {
        max-width: 1400px;
        margin: 0 auto;
        padding: 6rem 6vw 3rem;
        position: relative;
        z-index: 1;
      }

      /* ===== TOP SECTION (GRID) ===== */
      .footer-grid {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr 1.5fr;
        gap: 4rem;
        margin-bottom: 4rem;
      }

      /* Brand Column */
      .footer-brand {
        display: flex;
        flex-direction: column;
      }

      .footer-logo {
        display: inline-block;
        margin-bottom: 1.5rem;
      }

      .footer-logo img {
        height: 90px;
        width: auto;
        object-fit: contain;
        display: block;
      }

      .footer-desc {
        color: rgba(0, 0, 0, 0.6);
        line-height: 1.8;
        font-size: 0.95rem;
        max-width: 320px;
        margin-bottom: 2rem;
        font-weight: 400;
      }

      /* Social Links */
      .footer-socials {
        display: flex;
        gap: 1rem;
      }

      .social-link {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: #faf9f6;
        border: 1px solid rgba(0, 0, 0, 0.06);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #0f0f0f;
        transition: all 0.4s cubic-bezier(0.2, 0.9, 0.4, 1);
        text-decoration: none;
      }

      .social-link:hover {
        background: #b8923a;
        border-color: #b8923a;
        color: #ffffff;
        transform: translateY(-5px) scale(1.05);
        box-shadow: 0 10px 20px rgba(184, 146, 58, 0.3);
      }

      .social-link svg {
        width: 18px;
        height: 18px;
      }

      /* Link Columns */
      .footer-col h4 {
        font-family: 'Playfair Display', serif;
        font-size: 1.2rem;
        color: #0f0f0f;
        font-weight: 700;
        margin-bottom: 1.8rem;
        position: relative;
        padding-bottom: 0.5rem;
      }

      .footer-col h4::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 30px;
        height: 2px;
        background: #b8923a;
      }

      .footer-links {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .footer-links a {
        color: rgba(0, 0, 0, 0.6);
        text-decoration: none;
        font-size: 0.9rem;
        transition: all 0.3s ease;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
      }

      .footer-links a::before {
        content: '→';
        font-size: 0.8rem;
        opacity: 0;
        transform: translateX(-10px);
        transition: all 0.3s ease;
        color: #b8923a;
      }

      .footer-links a:hover {
        color: #b8923a;
        transform: translateX(5px);
      }

      .footer-links a:hover::before {
        opacity: 1;
        transform: translateX(0);
      }

      /* Contact Column */
      .footer-contact-item {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        margin-bottom: 1.2rem;
        color: rgba(0, 0, 0, 0.6);
        font-size: 0.9rem;
        line-height: 1.6;
      }

      .footer-contact-item svg {
        width: 18px;
        height: 18px;
        color: #b8923a;
        flex-shrink: 0;
        margin-top: 3px;
      }

      .footer-contact-item a {
        color: rgba(0, 0, 0, 0.6);
        text-decoration: none;
        transition: color 0.3s ease;
      }

      .footer-contact-item a:hover {
        color: #b8923a;
      }

      /* ===== BOTTOM BAR ===== */
      .footer-bottom {
        border-top: 1px solid rgba(0, 0, 0, 0.06);
        padding-top: 2rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 1rem;
      }

      .footer-copy {
        color: rgba(0, 0, 0, 0.5);
        font-size: 0.85rem;
      }

      .footer-copy span {
        color: #b8923a;
        font-weight: 600;
      }

      .footer-legal {
        display: flex;
        gap: 2rem;
      }

      .footer-legal a {
        color: rgba(0, 0, 0, 0.5);
        font-size: 0.85rem;
        text-decoration: none;
        transition: color 0.3s ease;
      }

      .footer-legal a:hover {
        color: #b8923a;
      }

      /* Back to Top Button */
      .back-to-top {
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 45px;
        height: 45px;
        background: #0f0f0f;
        color: #ffffff;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.4s cubic-bezier(0.2, 0.9, 0.4, 1);
        z-index: 999;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
      }

      .back-to-top.show {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }

      .back-to-top:hover {
        background: #b8923a;
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(184, 146, 58, 0.4);
      }

      .back-to-top svg {
        width: 20px;
        height: 20px;
      }

      /* ===== RESPONSIVE ===== */
      @media (max-width: 1024px) {
        .footer-grid {
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
        }
      }

      @media (max-width: 768px) {
        .footer-container { padding: 5rem 5vw 2rem; }
        .footer-grid { grid-template-columns: 1fr; gap: 2.5rem; }
        .footer-desc { max-width: 100%; }
        .footer-bottom { flex-direction: column; text-align: center; }
        .footer-legal { justify-content: center; }
        .back-to-top { bottom: 1.5rem; right: 1.5rem; }
      }
    </style>

    <footer class="footer">
      <div class="footer-container">
        
        <!-- TOP GRID -->
        <div class="footer-grid">
          
          <!-- Brand Column -->
          <div class="footer-brand">
            <a href="index.html" class="footer-logo">
              <img src="https://iili.io/onBvzva.jpg" alt="AL-WAREEN Logo">
            </a>
            <p class="footer-desc">
              A diversified Saudi business group connecting six service divisions through a commitment to trust, quality and thoughtful delivery.
            </p>
            <div class="footer-socials">
              <a href="#" class="social-link" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" class="social-link" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
              <a href="#" class="social-link" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul class="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#divisions">Our Divisions</a></li>
              <li><a href="#why-us">Why Choose Us</a></li>
            </ul>
          </div>

          <!-- Services -->
          <div class="footer-col">
            <h4>Services</h4>
            <ul class="footer-links">
              <li><a href="#transportation">Transportation</a></li>
              <li><a href="#construction">Construction</a></li>
              <li><a href="#it">IT Solutions</a></li>
              <li><a href="#logistics">Logistics</a></li>
            </ul>
          </div>

          <!-- Contact Info -->
          <div class="footer-col">
            <h4>Get In Touch</h4>
            <div class="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <div>King Fahd Road, Tower 12<br>Riyadh, Saudi Arabia</div>
            </div>
            <div class="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <div><a href="tel:+966112345678">+966 11 234 5678</a></div>
            </div>
            <div class="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              <div><a href="mailto:ceo@alwareen.com">ceo@alwareen.com</a></div>
            </div>
          </div>

        </div>

        <!-- BOTTOM BAR -->
        <div class="footer-bottom">
          <p class="footer-copy">
            &copy; <span id="footerYear"></span> AL-WAREEN. All rights reserved.
          </p>
          <div class="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>

    <!-- Back to Top Button -->
    <a href="#home" class="back-to-top" id="backToTop" aria-label="Back to Top">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="12" y1="19" x2="12" y2="5"></line>
        <polyline points="5 12 12 5 19 12"></polyline>
      </svg>
    </a>
  `;

  // Inject into placeholder
  const placeholder = document.getElementById('footer-placeholder');
  if (placeholder) {
    placeholder.innerHTML = footerHTML;

    // Auto Update Year
    const yearSpan = document.getElementById('footerYear');
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
    }

    // Back to Top Logic
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
