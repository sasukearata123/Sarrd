window.registerTemplate('business', {
    schema: {
        "name": "Corporate Pro",
        "version": "2.1",
        "fields": [
            { "id": "company_name", "label": "Company Name", "type": "text", "required": true, "default": "NexGen Solutions" },
            { "id": "tagline", "label": "Hero Tagline", "type": "text", "default": "Building the digital future together." },
            { "id": "hero_desc", "label": "Hero Description", "type": "textarea", "default": "We deliver enterprise-grade consulting and technology strategies to help your business scale globally." },
            { "id": "cta_text", "label": "Primary CTA Text", "type": "text", "default": "Schedule Consultation" },
            { "id": "cta_link", "label": "Primary CTA Link", "type": "url", "default": "#contact" },
            { "id": "service_1_title", "label": "Service 1 Title", "type": "text", "default": "Strategic Consulting" },
            { "id": "service_1_desc", "label": "Service 1 Description", "type": "textarea", "default": "Identify growth opportunities and optimize operations with our expert analysis." },
            { "id": "service_2_title", "label": "Service 2 Title", "type": "text", "default": "Digital Transformation" },
            { "id": "service_2_desc", "label": "Service 2 Description", "type": "textarea", "default": "Modernize your legacy systems with cutting-edge cloud infrastructure." },
            { "id": "service_3_title", "label": "Service 3 Title", "type": "text", "default": "Market Analytics" },
            { "id": "service_3_desc", "label": "Service 3 Description", "type": "textarea", "default": "Data-driven insights to help you make informed decisions across markets." },
            { "id": "contact_email", "label": "Contact Email", "type": "text", "default": "contact@nexgen.com" },
            { "id": "primary_color", "label": "Brand Color", "type": "color", "default": "#155e75" }
        ]
    },
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{company_name}}</title>
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Manrope:wght@300;400;500;600;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: {{primary_color}};
            --text-dark: #1f2937;
            --text-light: #6b7280;
            --bg-light: #f3f4f6;
            --white: #ffffff;
        }

        /* Reset & Base */
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Manrope', sans-serif; color: var(--text-dark); background: var(--white); line-height: 1.6; overflow-x: hidden; }
        a { text-decoration: none; color: inherit; transition: .3s; }
        
        /* Layout Utilities */
        .container { max-width: 1200px; margin: 0 auto; padding: 0 32px; }
        .grid { display: grid; gap: 40px; }
        .grid-3 { grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); }
        
        /* Typography */
        h1, h2, h3 { line-height: 1.2; font-weight: 800; color: #111827; }
        h1 { font-family: 'Manrope', sans-serif; font-size: 4.5rem; margin-bottom: 32px; letter-spacing: -0.02em; }
        h2 { font-size: 2.5rem; margin-bottom: 24px; text-align: center; }
        p { color: var(--text-light); font-size: 1.15rem; }

        /* Navigation */
        nav { padding: 32px 0; position: absolute; width: 100%; top: 0; z-index: 10; }
        nav .container { display: flex; justify-content: space-between; align-items: center; }
        .logo { font-weight: 800; font-size: 1.5rem; letter-spacing: -0.01em; color: #111827; display: flex; align-items: center; gap: 10px; }
        .logo span { width: 12px; height: 12px; background: var(--primary); display: block; }
        .nav-link { font-weight: 600; margin-left: 32px; font-size: 0.95rem; }
        .nav-link:hover { color: var(--primary); }

        /* Hero Section */
        header { 
            padding: 200px 0 120px; 
            background: linear-gradient(180deg, #f9fafb 0%, rgba(255,255,255,0) 100%);
            position: relative;
        }
        .hero-content { max-width: 850px; }
        .btn { display: inline-block; background: var(--text-dark); color: white; padding: 20px 42px; font-size: 1rem; font-weight: 600; margin-top: 40px; }
        .btn:hover { background: var(--primary); }

        /* Statistics Strip */
        .stats { border-top: 1px solid #e5e7eb; border-bottom: 1px solid #e5e7eb; padding: 80px 0; }
        .stat-item { border-left: 4px solid var(--primary); padding-left: 24px; }
        .stat-item h3 { font-size: 3.5rem; color: var(--text-dark); margin-bottom: 8px; font-family: 'Manrope'; }
        .stat-item p { font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.15em; font-weight: 700; color: var(--text-light); }

        /* Services Section */
        .services { padding: 140px 0; background: #111827; color: white; margin-top: 100px; }
        .services h2 { color: white; margin-bottom: 80px; text-align: left; }
        .services p.intro { max-width: 600px; margin-bottom: 80px; color: #9ca3af; }
        
        .service-card { border-top: 1px solid rgba(255,255,255,0.2); padding-top: 32px; transition: .3s; }
        .service-card:hover { border-color: var(--primary); }
        .service-card h3 { font-size: 1.75rem; margin-bottom: 16px; color: white; font-weight: 500; }
        .service-card p { color: #9ca3af; font-size: 1.05rem; max-width: 300px; }
        .num { font-size: 0.9rem; color: var(--primary); margin-bottom: 16px; display: block; font-family: monospace; }
        
        /* Image Break */
        .img-break { height: 600px; background: url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80'); background-size: cover; background-position: center; background-attachment: fixed; }

        /* Contact Section */
        .contact { padding: 140px 0; text-align: center; }
        .contact h2 { max-width: 700px; margin: 0 auto 32px; }
        .contact-link { font-size: 2.5rem; font-weight: 700; color: var(--text-dark); border-bottom: 3px solid var(--primary); padding-bottom: 4px; }
        .contact-link:hover { color: var(--primary); }

        /* Footer */
        footer { padding: 80px 0 40px; background: #f9fafb; border-top: 1px solid #e5e7eb; }
        .footer-cols { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 60px; }
        .footer-brand h4 { font-size: 1.25rem; font-weight: 800; margin-bottom: 16px; text-transform: uppercase; letter-spacing: 0.05em; }
        .footer-links ul { list-style: none; }
        .footer-links li { margin-bottom: 12px; }
        .copyright { margin-top: 80px; padding-top: 40px; border-top: 1px solid #e5e7eb; text-align: center; font-size: 0.85rem; color: #9ca3af; }

        /* Responsive */
        @media(max-width: 768px) {
            h1 { font-size: 3rem; }
            .grid-3 { grid-template-columns: 1fr; }
            .footer-cols { grid-template-columns: 1fr; gap: 40px; }
            .stats .grid-3 { gap: 60px; }
            .stat-item { border-left: none; border-top: 4px solid var(--primary); padding-left: 0; padding-top: 24px; }
            .img-break { height: 400px; background-attachment: scroll; }
        }
    </style>
</head>
<body>

    <nav>
        <div class="container">
            <div class="logo"><span></span>{{company_name}}</div>
            <div>
                 <a href="#services" class="nav-link">Expertise</a>
                 <a href="#contact" class="nav-link">Contact</a>
            </div>
        </div>
    </nav>

    <header>
        <div class="container">
            <div class="hero-content">
                <h1>{{tagline}}</h1>
                <p>{{hero_desc}}</p>
                <a href="{{cta_link}}" class="btn">{{cta_text}}</a>
            </div>
        </div>
    </header>
    
    <div class="img-break"></div>

    <div class="stats">
        <div class="container">
            <div class="grid grid-3">
                <div class="stat-item">
                    <h3>$500M+</h3>
                    <p>Value Created</p>
                </div>
                <div class="stat-item">
                    <h3>120+</h3>
                    <p>Global Enterprises</p>
                </div>
                <div class="stat-item">
                    <h3>10 Years</h3>
                    <p>Proven Track Record</p>
                </div>
            </div>
        </div>
    </div>

    <section class="services" id="services">
        <div class="container">
            <h2>Our Expertise</h2>
            <p class="intro">We don't just advise; we execute. Our multidisciplinary teams work alongside you to solve your toughest challenges.</p>
            <div class="grid grid-3">
                <div class="service-card">
                    <span class="num">01.</span>
                    <h3>{{service_1_title}}</h3>
                    <p>{{service_1_desc}}</p>
                </div>
                <div class="service-card">
                    <span class="num">02.</span>
                    <h3>{{service_2_title}}</h3>
                    <p>{{service_2_desc}}</p>
                </div>
                <div class="service-card">
                    <span class="num">03.</span>
                    <h3>{{service_3_title}}</h3>
                    <p>{{service_3_desc}}</p>
                </div>
            </div>
        </div>
    </section>

    <section class="contact" id="contact">
        <div class="container">
            <h2>Ready to transform your business?</h2>
            <p style="margin-bottom: 60px;">Partner with us for your next breakthrough.</p>
            <a href="mailto:{{contact_email}}" class="contact-link">Let's Talk</a>
        </div>
    </section>

    <footer>
        <div class="container">
            <div class="footer-cols">
                <div class="footer-brand">
                    <h4>{{company_name}}</h4>
                    <p>New York • London • Tokyo</p>
                </div>
                <div class="footer-links">
                    <ul>
                        <li><a href="#">About Firm</a></li>
                        <li><a href="#">Leadership</a></li>
                        <li><a href="#">Insights</a></li>
                    </ul>
                </div>
                <div class="footer-links">
                    <ul>
                        <li><a href="#">LinkedIn</a></li>
                        <li><a href="#">Twitter</a></li>
                        <li><a href="#">Legal</a></li>
                    </ul>
                </div>
            </div>
            <div class="copyright">
                &copy; {{company_name}}. All rights reserved.
            </div>
        </div>
    </footer>

</body>
</html>`
});
