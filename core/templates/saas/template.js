window.registerTemplate('saas', {
    schema: {
        "name": "SaaS Enterprise",
        "version": "2.1",
        "fields": [
            { "id": "product_name", "label": "Product Name", "type": "text", "required": true, "default": "Vortex AI" },
            { "id": "headline", "label": "Hero Headline", "type": "text", "default": "Automate your workflow with intelligent agents" },
            { "id": "subheadline", "label": "Hero Subheadline", "type": "textarea", "default": "Stop wasting time on manual tasks. specialized AI agents handle your data entry, customer support, and analysis in real-time." },
            { "id": "primary_color", "label": "Brand Color", "type": "color", "default": "#6366f1" },
            { "id": "cta_text", "label": "CTA Text", "type": "text", "default": "Start Free Trial" },
            { "id": "cta_url", "label": "CTA URL", "type": "url", "default": "#" },
            { "id": "feature_1", "label": "Feature 1 Title", "type": "text", "default": "Real-time Analytics" },
            { "id": "feature_1_desc", "label": "Feature 1 Text", "type": "textarea", "default": "Gain actionable insights with our live dashboard. Track performance metrics, user engagement, and conversion rates as they happen." },
            { "id": "feature_2", "label": "Feature 2 Title", "type": "text", "default": "Team Collaboration" },
            { "id": "feature_2_desc", "label": "Feature 2 Text", "type": "textarea", "default": "Work together seamlessly. Share reports, annotate data, and communicate contextually without leaving the platform." },
            { "id": "price_basic", "label": "Basic Plan Price ($)", "type": "text", "default": "29" },
            { "id": "price_pro", "label": "Pro Plan Price ($)", "type": "text", "default": "79" }
        ]
    },
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{product_name}}</title>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --brand: {{primary_color}};
            --dark: #0f172a;
            --light: #f8fafc;
            --text-main: #334155;
            --text-muted: #64748b;
            --border: #e2e8f0;
        }
        
        body { margin: 0; font-family: 'Plus Jakarta Sans', sans-serif; background: #ffffff; color: var(--dark); overflow-x: hidden; -webkit-font-smoothing: antialiased; }
        a { text-decoration: none; color: inherit; transition: .2s; }

        /* Navbar */
        nav { display: flex; justify-content: space-between; align-items: center; padding: 20px 40px; position: fixed; width: 100%; top: 0; background: rgba(255,255,255,0.9); backdrop-filter: blur(12px); z-index: 100; border-bottom: 1px solid var(--border); box-sizing: border-box; }
        .logo { font-weight: 800; font-size: 1.25rem; letter-spacing: -0.02em; display: flex; align-items: center; gap: 10px; }
        .logo-icon { width: 32px; height: 32px; background: linear-gradient(135deg, var(--brand), #a855f7); border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
        .nav-items { display: flex; gap: 32px; font-weight: 600; font-size: 0.9rem; color: var(--text-muted); }
        .nav-items a:hover { color: var(--brand); }
        .nav-btn { background: var(--dark); color: white; padding: 10px 24px; border-radius: 8px; font-weight: 600; font-size: 0.9rem; transition: .2s; }
        .nav-btn:hover { background: var(--brand); transform: translateY(-1px); }

        /* Hero */
        header { padding: 180px 24px 100px; text-align: center; max-width: 1000px; margin: 0 auto; background: radial-gradient(circle at 50% 0%, rgba(99,102,241,0.05) 0%, transparent 50%); }
        .badge { background: #eff6ff; color: var(--brand); padding: 8px 16px; border-radius: 99px; font-size: 0.85rem; font-weight: 600; border: 1px solid #dbeafe; margin-bottom: 32px; display: inline-flex; align-items: center; gap: 6px; }
        .badge::before { content: ''; display: block; width: 6px; height: 6px; background: var(--brand); border-radius: 50%; }
        
        h1 { font-size: 4.5rem; line-height: 1.05; letter-spacing: -0.04em; margin: 0 0 24px; font-weight: 800; color: var(--dark); }
        h1 span { background: linear-gradient(135deg, var(--brand), #ec4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
        .sub { font-size: 1.35rem; color: var(--text-muted); max-width: 640px; margin: 0 auto 48px; line-height: 1.6; font-weight: 400; }
        
        .cta-row { display: flex; gap: 16px; justify-content: center; margin-bottom: 80px; }
        .primary-btn { background: var(--brand); color: white; padding: 16px 36px; border-radius: 12px; font-weight: 600; box-shadow: 0 20px 40px -10px rgba(99, 102, 241, 0.3); transition: .2s; font-size: 1.1rem; }
        .primary-btn:hover { transform: translateY(-2px); box-shadow: 0 25px 50px -10px rgba(99, 102, 241, 0.4); }
        .secondary-btn { background: white; border: 1px solid var(--border); padding: 16px 36px; border-radius: 12px; font-weight: 600; transition: .2s; font-size: 1.1rem; color: var(--text-main); }
        .secondary-btn:hover { background: #f8fafc; border-color: #cbd5e1; }

        /* UI Preview Mockup - CSS Art Dashboard */
        .mockup-container { padding: 0 24px 80px; perspective: 1200px; }
        .mockup { 
            max-width: 1000px; 
            margin: 0 auto; 
            background: #ffffff; 
            border-radius: 20px; 
            border: 4px solid var(--dark); 
            box-shadow: 0 60px 120px -20px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05);
            transform: rotateX(8deg) translateY(20px); 
            opacity: 0; 
            animation: fadeUp 1s 0.2s forwards ease-out;
            overflow: hidden;
            position: relative;
        }
        @keyframes fadeUp { to { opacity: 1; transform: rotateX(0deg) translateY(0); } }

        .app-header { background: #f8fafc; border-bottom: 1px solid var(--border); padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; }
        .dot-group { display: flex; gap: 8px; }
        .dot { width: 12px; height: 12px; border-radius: 50%; background: #e2e8f0; }
        .dot.red { background: #ef4444; } .dot.yellow { background: #eab308; } .dot.green { background: #22c55e; }
        
        .app-body { display: grid; grid-template-columns: 240px 1fr; height: 500px; }
        .app-sidebar { background: #f8fafc; border-right: 1px solid var(--border); padding: 24px; }
        .app-nav-item { height: 32px; background: transparent; border-radius: 6px; margin-bottom: 8px; display: flex; align-items: center; gap: 12px; opacity: 0.6; }
        .app-nav-item.active { background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.05); opacity: 1; font-weight: 600; color: var(--brand); }
        .bar { height: 8px; background: #e2e8f0; border-radius: 4px; width: 60%; }
        
        .app-main { padding: 32px; background: white; }
        .dash-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-bottom: 32px; }
        .dash-card { border: 1px solid var(--border); border-radius: 12px; padding: 20px; }
        .dash-val { font-size: 1.8rem; font-weight: 700; margin: 12px 0 4px; }
        .dash-label { font-size: 0.85rem; color: var(--text-muted); }
        
        .chart-area { height: 200px; border: 1px solid var(--border); border-radius: 12px; background: linear-gradient(180deg, rgba(99,102,241,0.02) 0%, transparent 100%); display: flex; align-items: flex-end; padding: 20px; gap: 20px; justify-content: space-around; }
        .chart-bar { width: 40px; background: var(--brand); border-radius: 8px 8px 0 0; opacity: 0.8; }

        /* Features */
        .features { padding: 120px 24px; background: #ffffff; }
        .container { max-width: 1100px; margin: 0 auto; }
        
        .f-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; margin-bottom: 120px; }
        .f-text h2 { font-size: 2.5rem; letter-spacing: -0.03em; margin-bottom: 20px; font-weight: 700; }
        .f-text p { font-size: 1.125rem; color: var(--text-muted); margin-bottom: 32px; line-height: 1.7; }
        .f-link { display: inline-flex; align-items: center; gap: 8px; color: var(--brand); font-weight: 700; font-size: 1.05rem; }
        .f-link:hover { gap: 12px; }
        
        .f-viz { 
            background: #f8fafc; 
            border-radius: 24px; 
            border: 1px solid var(--border);
            aspect-ratio: 4/3; 
            position: relative; 
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        /* Pricing */
        .pricing { padding: 100px 24px 140px; background: #f8fafc; text-align: center; border-radius: 40px 40px 0 0; }
        .pricing h2 { font-size: 2.5rem; margin-bottom: 60px; font-weight: 800; }
        .p-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 32px; max-width: 900px; margin: 0 auto; }
        
        .p-card { background: white; border: 1px solid var(--border); border-radius: 24px; padding: 48px 40px; text-align: left; transition: .2s; position: relative; box-shadow: 0 10px 30px -10px rgba(0,0,0,0.05); display: flex; flex-direction: column; }
        .p-card:hover { transform: translateY(-8px); box-shadow: 0 40px 80px -20px rgba(0,0,0,0.12); }
        .p-card.featured { border: 2px solid var(--brand); position: relative; }
        .p-card.featured::after { content: 'MOST POPULAR'; position: absolute; top: -14px; left: 50%; transform: translateX(-50%); background: var(--brand); color: white; padding: 6px 16px; border-radius: 99px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.05em; }
        
        .plan-name { font-size: 1.25rem; font-weight: 700; margin-bottom: 8px; }
        .price { font-size: 3.5rem; font-weight: 800; margin: 24px 0; color: var(--dark); letter-spacing: -0.03em; }
        .price span { font-size: 1.1rem; font-weight: 500; color: var(--text-muted); }
        
        .check-list { list-style: none; padding: 0; margin-bottom: 40px; flex: 1; }
        .check-list li { margin-bottom: 16px; display: flex; gap: 12px; align-items: flex-start; font-size: 1rem; color: var(--text-main); }
        .check-list li svg { width: 20px; height: 20px; color: var(--brand); flex-shrink: 0; stroke-width: 3px; }
        
        footer { background: var(--dark); padding: 80px 24px; color: #94a3b8; font-size: 0.95rem; }
        .foot-content { max-width: 1100px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; }

        @media(max-width: 768px) {
            h1 { font-size: 3rem; }
            .f-grid { grid-template-columns: 1fr; }
            .f-grid:nth-child(2) { direction: ltr !important; } /* Fix mobile switching */
            .nav-items { display: none; }
            .app-body { grid-template-columns: 1fr; height: auto; }
            .app-sidebar { display: none; }
            .dash-grid { grid-template-columns: 1fr; }
            .foot-content { flex-direction: column; gap: 24px; }
        }
    </style>
</head>
<body>

    <nav>
        <div class="logo">
            <div class="logo-icon"></div>
            {{product_name}}
        </div>
        <div class="nav-items">
            <a href="#">Product</a>
            <a href="#">Solutions</a>
            <a href="#">Customers</a>
            <a href="#">Pricing</a>
        </div>
        <a href="#" class="nav-btn">Get Started</a>
    </nav>

    <header>
        <div class="badge">New Release 2.0</div>
        <h1>{{headline}}</h1>
        <p class="sub">{{subheadline}}</p>
        <div class="cta-row">
            <a href="{{cta_url}}" class="primary-btn">{{cta_text}}</a>
            <a href="#" class="secondary-btn">Request Demo</a>
        </div>
    </header>

    <div class="mockup-container">
        <div class="mockup">
            <div class="app-header">
                <div class="dot-group">
                    <div class="dot red"></div>
                    <div class="dot yellow"></div>
                    <div class="dot green"></div>
                </div>
                <!-- Fake Search -->
                <div style="width: 200px; height: 32px; background: #f1f5f9; border-radius: 6px;"></div>
            </div>
            <div class="app-body">
                <div class="app-sidebar">
                    <div class="app-nav-item active"><span class="dot" style="background:var(--brand)"></span> Dashboard</div>
                    <div class="app-nav-item"><span class="bar" style="width: 14px"></span> Projects</div>
                    <div class="app-nav-item"><span class="bar" style="width: 14px"></span> Analytics</div>
                    <div class="app-nav-item"><span class="bar" style="width: 14px"></span> Settings</div>
                </div>
                <div class="app-main">
                    <div class="dash-grid">
                        <div class="dash-card">
                            <div class="dash-label">Total Revenue</div>
                            <div class="dash-val">$124,500</div>
                            <div style="color: #22c55e; font-size: 0.8rem; font-weight: 700;">+12.5%</div>
                        </div>
                        <div class="dash-card">
                            <div class="dash-label">Active Users</div>
                            <div class="dash-val">8,540</div>
                            <div style="color: #22c55e; font-size: 0.8rem; font-weight: 700;">+5.2%</div>
                        </div>
                        <div class="dash-card">
                            <div class="dash-label">Bounce Rate</div>
                            <div class="dash-val">2.4%</div>
                            <div style="color: #22c55e; font-size: 0.8rem; font-weight: 700;">-0.8%</div>
                        </div>
                    </div>
                    <div class="chart-area">
                         <div class="chart-bar" style="height: 40%"></div>
                         <div class="chart-bar" style="height: 70%"></div>
                         <div class="chart-bar" style="height: 50%"></div>
                         <div class="chart-bar" style="height: 90%"></div>
                         <div class="chart-bar" style="height: 60%"></div>
                         <div class="chart-bar" style="height: 80%"></div>
                         <div class="chart-bar" style="height: 45%"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <section class="features">
        <div class="container">
            <div class="f-grid">
                <div class="f-text">
                    <h2>{{feature_1}}</h2>
                    <p>{{feature_1_desc}}</p>
                    <a href="#" class="f-link">Read documentation <span style="font-size:1.2rem">&rarr;</span></a>
                </div>
                <div class="f-viz">
                   <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                </div>
            </div>
            
            <div class="f-grid" style="direction: rtl;">
                <div class="f-text" style="direction: ltr;">
                    <h2>{{feature_2}}</h2>
                    <p>{{feature_2_desc}}</p>
                    <a href="#" class="f-link">Explore integration <span style="font-size:1.2rem">&rarr;</span></a>
                </div>
                <div class="f-viz" style="direction: ltr;">
                    <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                </div>
            </div>
        </div>
    </section>

    <section class="pricing">
        <div class="container">
            <h2>Plans for every stage</h2>
            <div class="p-grid">
                <div class="p-card">
                    <div class="plan-name">Starter</div>
                    <div class="price">\${{price_basic}}<span>/mo</span></div>
                    <ul class="check-list">
                        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg> 5 Team Members</li>
                        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg> Basic Analytics</li>
                        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg> 24/7 Support</li>
                    </ul>
                    <a href="#" class="secondary-btn" style="width: 100%; display: block; box-sizing: border-box; text-align: center;">Get Started</a>
                </div>
                <div class="p-card featured">
                    <div class="plan-name">Pro</div>
                    <div class="price">\${{price_pro}}<span>/mo</span></div>
                    <ul class="check-list">
                        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg> Unlimited Members</li>
                        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg> Advanced Reporting</li>
                        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg> Priority Support</li>
                        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg> API Access</li>
                    </ul>
                    <a href="#" class="primary-btn" style="width: 100%; display: block; box-sizing: border-box; text-align: center;">Start Pro Trial</a>
                </div>
            </div>
        </div>
    </section>

    <footer>
        <div class="foot-content">
            <div class="logo">
                <div class="logo-icon" style="width: 24px; height: 24px;"></div>
                {{product_name}}
            </div>
            <div>&copy; 2024 {{product_name}} Inc. All rights reserved.</div>
        </div>
    </footer>

</body>
</html>`
});
