window.registerTemplate('architecture', {
    schema: {
        "name": "Luxury Living",
        "version": "1.0",
        "fields": [
            { "id": "firm_name", "label": "Firm Name", "type": "text", "required": true, "default": "Avant Garde" },
            { "id": "headline", "label": "Hero Headline", "type": "text", "default": "Redefining limits of modern living." },
            { "id": "tagline", "label": "Sub Headline", "type": "text", "default": "We design spaces that inspire, connect, and endure." },
            { "id": "primary_color", "label": "Accent Color", "type": "color", "default": "#d4af37" },
            { "id": "project_1", "label": "Project 1 Title", "type": "text", "default": "The Obsidian Villa" },
            { "id": "project_2", "label": "Project 2 Title", "type": "text", "default": "Azure Sky Tower" },
            { "id": "project_3", "label": "Project 3 Title", "type": "text", "default": "Kyoto Zen Garden" },
            { "id": "contact_email", "label": "Contact Email", "type": "text", "default": "inquire@avantgarde.arch" }
        ]
    },
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{firm_name}}</title>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Montserrat:wght@300;400;500&display=swap" rel="stylesheet">
    <style>
        :root {
            --gold: {{primary_color}};
            --black: #0a0a0a;
            --dark-grey: #1a1a1a;
            --text-grey: #888888;
            --white: #ffffff;
        }

        body { 
            background-color: var(--black); 
            color: var(--white); 
            font-family: 'Montserrat', sans-serif; 
            margin: 0; 
            overflow-x: hidden; 
        }

        h1, h2, h3, .serif { font-family: 'Cormorant Garamond', serif; }

        /* Loader Animation */
        .intro {
            position: fixed; top: 0; left: 0; width: 100%; height: 100vh;
            background: var(--black); z-index: 1000;
            display: flex; justify-content: center; align-items: center;
            animation: fadeOut 1.5s 0.5s forwards ease-in-out;
            pointer-events: none;
        }
        .intro-line {
            width: 0; height: 1px; background: var(--gold);
            animation: expand 0.5s forwards ease-out;
        }
        @keyframes expand { to { width: 100px; } }
        @keyframes fadeOut { to { opacity: 0; } }

        /* Navigation */
        nav {
            padding: 40px 60px;
            display: flex; justify-content: space-between; align-items: center;
            position: absolute; width: 100%; z-index: 10; box-sizing: border-box;
        }
        .logo { font-size: 1.5rem; letter-spacing: 0.2em; text-transform: uppercase; border: 1px solid rgba(255,255,255,0.2); padding: 12px 24px; transition: .3s; }
        .logo:hover { border-color: var(--gold); color: var(--gold); }
        .menu-btn { cursor: pointer; display: flex; flex-direction: column; gap: 6px; }
        .bar { width: 30px; height: 1px; background: white; transition: .3s; }
        .menu-btn:hover .bar { background: var(--gold); width: 40px; }

        /* Hero */
        header {
            height: 100vh;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            overflow: hidden;
        }
        .hero-bg {
            position: absolute; inset: 0;
            background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1600596542815-27b88e57e62f?auto=format&fit=crop&w=2000&q=80');
            background-size: cover; background-position: center;
            transition: transform 10s ease-out;
            animation: zoom 20s infinite alternate;
            z-index: 1;
        }
        @keyframes zoom { from { transform: scale(1); } to { transform: scale(1.1); } }
        
        .hero-text { z-index: 2; position: relative; max-width: 900px; padding: 0 20px; }
        h1 { 
            font-size: 6vw; 
            font-weight: 300; 
            line-height: 1.1; 
            margin: 0 0 40px; 
            mix-blend-mode: overlay;
            opacity: 0.9;
        }
        h1 i { font-style: italic; color: var(--gold); opacity: 1; mix-blend-mode: normal; }
        
        .scroll-line {
            position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
            width: 1px; height: 100px; background: rgba(255,255,255,0.2);
            z-index: 2;
        }
        .scroll-line::after {
            content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 0%;
            background: var(--gold);
            animation: drop 2s infinite;
        }
        @keyframes drop { to { height: 100%; top: 100%; opacity: 0; } }

        /* Stats */
        .manifesto {
            padding: 120px 60px;
            display: grid; grid-template-columns: 1fr 1fr; gap: 80px;
            border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .section-label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.3em; color: var(--gold); margin-bottom: 24px; display: block; }
        .manifesto p { font-size: 1.5rem; line-height: 1.8; color: #ccc; font-weight: 300; }
        
        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; align-content: center; }
        .stat h3 { font-size: 3rem; margin: 0; color: var(--white); font-weight: 300; }
        .stat span { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.2em; color: var(--text-grey); }

        /* Projects */
        .projects { padding: 120px 0; }
        .project-card {
            display: grid; grid-template-columns: 1.5fr 1fr;
            margin-bottom: 120px;
        }
        .project-card:nth-child(even) { direction: rtl; }
        .project-card:nth-child(even) .p-info { direction: ltr; }
        
        .p-img {
            height: 600px;
            background-size: cover; background-position: center;
            filter: grayscale(20%) contrast(110%);
            transition: .5s;
        }
        .project-card:hover .p-img { filter: grayscale(0%); }
        
        .p-info {
            padding: 60px;
            display: flex; flex-direction: column; justify-content: center;
            border-top: 1px solid rgba(255,255,255,0.1);
            border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .p-info h2 { font-size: 3.5rem; margin: 0 0 24px; font-weight: 300; }
        .p-info p { color: var(--text-grey); max-width: 400px; line-height: 1.6; margin-bottom: 40px; }
        .btn-link { 
            color: var(--gold); text-transform: uppercase; letter-spacing: 0.2em; font-size: 0.8rem; 
            text-decoration: none; border-bottom: 1px solid transparent; width: fit-content; padding-bottom: 4px; 
            transition: .3s;
        }
        .btn-link:hover { border-color: var(--gold); }

        /* Contact */
        .inquire { padding: 160px 60px; text-align: center; background: #0f0f0f; }
        .inquire h2 { font-size: 4rem; margin-bottom: 40px; font-weight: 300; }
        .inquire a { font-size: 1.2rem; color: var(--white); border: 1px solid rgba(255,255,255,0.3); padding: 20px 60px; text-decoration: none; transition: .3s; text-transform: uppercase; letter-spacing: 0.1em; }
        .inquire a:hover { background: var(--white); color: var(--black); }

        footer { padding: 40px 60px; border-top: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; color: var(--text-grey); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; }

        @media(max-width: 768px) {
            h1 { font-size: 3.5rem; }
            .project-card { grid-template-columns: 1fr; }
            .p-img { height: 400px; }
            .manifesto { grid-template-columns: 1fr; }
            nav { padding: 20px; }
            .inquire h2 { font-size: 2.5rem; }
        }
    </style>
</head>
<body>

    <div class="intro">
        <div class="intro-line"></div>
    </div>

    <nav>
        <div class="logo">{{firm_name}}</div>
        <div class="menu-btn">
            <div class="bar"></div>
            <div class="bar" style="width: 20px; align-self: flex-end;"></div>
        </div>
    </nav>

    <header>
        <div class="hero-bg"></div>
        <div class="hero-text">
            <h1>{{headline}}</h1>
            <p class="section-label" style="color: white; opacity: 0.8;">{{tagline}}</p>
        </div>
        <div class="scroll-line"></div>
    </header>

    <section class="manifesto">
        <div>
            <span class="section-label">Our Philosophy</span>
            <p>Architecture is not just about shelter. It is the physical manifestation of ambition. We sculpt empty space into living, breathing art that stands the test of time.</p>
        </div>
        <div class="stats-grid">
             <div class="stat">
                 <h3>140</h3>
                 <span>Awards</span>
             </div>
             <div class="stat">
                 <h3>85</h3>
                 <span>Cities</span>
             </div>
             <div class="stat">
                 <h3>20+</h3>
                 <span>Years</span>
             </div>
        </div>
    </section>

    <section class="projects">
        <div class="project-card">
            <div class="p-img" style="background-image: url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80')"></div>
            <div class="p-info">
                <span class="section-label">Residential</span>
                <h2>{{project_1}}</h2>
                <p>A monolithic structure carved into the cliffside, blending brutalism with organic warmth.</p>
                <a href="#" class="btn-link">View Project</a>
            </div>
        </div>

        <div class="project-card">
            <div class="p-img" style="background-image: url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80')"></div>
             <div class="p-info">
                <span class="section-label">Commercial</span>
                <h2>{{project_2}}</h2>
                <p>A skyscraper that defies gravity, designed to be the new centerpiece of the skyline.</p>
                <a href="#" class="btn-link">View Project</a>
            </div>
        </div>
        
        <div class="project-card">
            <div class="p-img" style="background-image: url('https://images.unsplash.com/photo-1598433435868-b8ce7b700201?auto=format&fit=crop&w=1600&q=80')"></div>
             <div class="p-info">
                <span class="section-label">Landscape</span>
                 <h2>{{project_3}}</h2>
                <p>Finding tranquility in chaos. A sanctuary designed for meditation and reflection.</p>
                <a href="#" class="btn-link">View Project</a>
            </div>
        </div>
    </section>

    <section class="inquire">
        <h2>Start your legacy.</h2>
        <a href="mailto:{{contact_email}}">Inquire Now</a>
    </section>

    <footer>
        <div>&copy; 2024 {{firm_name}}</div>
        <div>
            <a href="#" style="color: inherit; text-decoration: none; margin-left: 20px;">Insta</a>
            <a href="#" style="color: inherit; text-decoration: none; margin-left: 20px;">Twitter</a>
        </div>
    </footer>

</body>
</html>`
});
