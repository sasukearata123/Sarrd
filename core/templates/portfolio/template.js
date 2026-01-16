window.registerTemplate('portfolio', {
    schema: {
        "name": "Creative Studio",
        "version": "2.1",
        "fields": [
            { "id": "name", "label": "Full Name", "type": "text", "required": true, "default": "Alex Morgan" },
            { "id": "role", "label": "Role / Title", "type": "text", "default": "Multidisciplinary Designer" },
            { "id": "about", "label": "About Text", "type": "textarea", "default": "I create meaningful digital experiences that blend structure with chaos. Currently leading design at Studio Void." },
            { "id": "email", "label": "Contact Email", "type": "text", "default": "hello@alexmorgan.design" },
            { "id": "accent_color", "label": "Accent Color", "type": "color", "default": "#ccf381" },
            { "id": "project_1", "label": "Project 1 Name", "type": "text", "default": "Neon E-Commerce" },
            { "id": "project_2", "label": "Project 2 Name", "type": "text", "default": "Brutalist Architecture" },
            { "id": "project_3", "label": "Project 3 Name", "type": "text", "default": "Vogue Typography" }
        ]
    },
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{name}} - Portfolio</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400&family=Syne:wght@400;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --accent: {{accent_color}};
            --bg: #050505;
            --surface: #111111;
            --text-main: #f3f3f3;
            --text-muted: #888888;
        }

        /* Smooth Scroll */
        html { scroll-behavior: smooth; }

        body { 
            background-color: var(--bg); 
            color: var(--text-main); 
            font-family: 'Inter', sans-serif; 
            margin: 0; 
            overflow-x: hidden; 
        }

        h1, h2, h3 { font-family: 'Syne', sans-serif; }

        /* Custom Cursor (CSS only) */
        @media (min-width: 900px) {
            * { cursor: none; }
            .cursor-dot { width: 6px; height: 6px; background: white; border-radius: 50%; position: fixed; pointer-events: none; z-index: 999; mix-blend-mode: difference; }
            .cursor-outline { width: 40px; height: 40px; border: 1px solid rgba(255,255,255,0.3); border-radius: 50%; position: fixed; pointer-events: none; z-index: 999; transition: transform 0.1s ease-out; transform: translate(-50%, -50%); top:0; left:0; }
        }

        /* Loader */
        .loader { position: fixed; inset: 0; background: var(--bg); z-index: 1000; display: flex; justify-content: center; align-items: center; animation: slideUp 1s 0.2s cubic-bezier(0.7, 0, 0.3, 1) forwards; }
        .loader-text { font-family: 'Syne'; font-size: 1.5rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; }
        @keyframes slideUp { to { transform: translateY(-100%); } }

        /* Nav */
        nav { position: fixed; top: 0; left: 0; width: 100%; padding: 40px; display: flex; justify-content: space-between; mix-blend-mode: difference; z-index: 100; box-sizing: border-box; }
        .logo { font-weight: 700; font-size: 1rem; text-transform: uppercase; letter-spacing: 0.1em; }
        .menu-btn { font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.1em; cursor: pointer; }

        /* Hero */
        header { height: 100vh; display: flex; flex-direction: column; justify-content: center; padding: 0 40px; position: relative; }
        h1 { font-size: 9.5vw; line-height: 0.85; text-transform: uppercase; margin: 0; margin-left: -0.05em; }
        h1 span { display: block; color: var(--text-muted); -webkit-text-stroke: 1px rgba(255,255,255,0.15); color: transparent; transition: .5s; }
        h1:hover span { -webkit-text-stroke: 1px var(--accent); color: transparent; }
        
        .role-tag { margin-top: 60px; font-size: 1.25rem; color: var(--accent); font-family: 'Inter', monospace; margin-left: 10px; }
        
        .scroll-indicator { position: absolute; bottom: 40px; right: 40px; writing-mode: vertical-rl; text-transform: uppercase; letter-spacing: 0.2em; font-size: 0.75rem; color: var(--text-muted); }

        /* Projects */
        .projects { padding: 120px 40px; }
        .section-title { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.2em; color: var(--text-muted); margin-bottom: 80px; border-bottom: 1px solid #222; padding-bottom: 20px; display: inline-block; }
        
        .project-item { border-top: 1px solid #222; padding: 60px 0; display: flex; justify-content: space-between; align-items: flex-start; transition: .3s; cursor: pointer; position: relative; }
        .project-item:hover { border-color: var(--accent); }
        .project-item:hover h2 { color: var(--accent); transform: translateX(20px); }
        .project-item h2 { font-size: 5vw; margin: 0; transition: .3s cubic-bezier(0.165, 0.84, 0.44, 1); }
        .project-meta { text-align: right; color: var(--text-muted); font-family: monospace; font-size: 0.9rem; }
        .project-num { font-size: 1.5rem; color: #333; margin-right: 40px; font-family: 'Syne'; }

        /* About */
        .about { padding: 120px 40px; background: var(--surface); display: grid; grid-template-columns: 1fr 2fr; gap: 60px; }
        .bio-text { font-size: 2.5rem; line-height: 1.3; color: var(--text-main); font-weight: 300; }
        .bio-text strong { color: var(--accent); font-weight: 400; }

        /* Contact */
        .contact { padding: 160px 40px; text-align: center; }
        .big-link { font-size: 6vw; -webkit-text-stroke: 1px var(--text-main); color: transparent; font-family: 'Syne'; font-weight: 800; text-transform: uppercase; text-decoration: none; transition: .3s; display: block; line-height: 1; margin-top: 20px;}
        .big-link:hover { color: var(--accent); -webkit-text-stroke: 0; }

        @media(max-width: 768px) {
            h1 { font-size: 15vw; }
            .project-item { flex-direction: column; gap: 20px; }
            .project-item h2 { font-size: 3rem; }
            .about { grid-template-columns: 1fr; }
            .bio-text { font-size: 1.75rem; }
        }
    </style>
</head>
<body>

    <div class="loader"><div class="loader-text">{{name}}</div></div>
    
    <!-- Cursor mocks -->
    <div class="cursor-dot" id="cursor-dot"></div>
    <div class="cursor-outline" id="cursor-outline"></div>

    <nav>
        <div class="logo">{{name}}</div>
        <div class="menu-btn">Menu</div>
    </nav>

    <header>
        <h1>{{name}} <br> <span>{{role}}</span></h1>
        <div class="role-tag">Design & Art Direction</div>
        <div class="scroll-indicator">Scroll</div>
    </header>

    <section class="projects">
        <div class="section-title">Selected Works (2024-25)</div>
        
        <div class="project-item">
            <div style="display: flex; align-items: baseline;">
                <span class="project-num">01</span>
                <h2>{{project_1}}</h2>
            </div>
            <div class="project-meta">UI/UX • Strategy</div>
        </div>
        <div class="project-item">
             <div style="display: flex; align-items: baseline;">
                <span class="project-num">02</span>
                <h2>{{project_2}}</h2>
            </div>
            <div class="project-meta">Art Direction • 3D</div>
        </div>
        <div class="project-item">
             <div style="display: flex; align-items: baseline;">
                <span class="project-num">03</span>
                <h2>{{project_3}}</h2>
            </div>
            <div class="project-meta">Brand Identity</div>
        </div>
    </section>

    <section class="about">
        <div>
            <div class="section-title">About</div>
        </div>
        <div class="bio-text">
            {{about}}
        </div>
    </section>

    <section class="contact">
        <p style="margin-bottom: 20px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.2em; font-size: 0.8rem;">Have an idea?</p>
        <a href="mailto:{{email}}" class="big-link">Let's Create</a>
    </section>

    <script>
        // Simple Cursor Logic
        const dot = document.getElementById('cursor-dot');
        const outline = document.getElementById('cursor-outline');
        
        if (window.matchMedia("(min-width: 900px)").matches) {
            window.addEventListener('mousemove', (e) => {
                const posX = e.clientX;
                const posY = e.clientY;
                
                dot.style.left = \`\${posX}px\`;
                dot.style.top = \`\${posY}px\`;
                
                outline.style.left = \`\${posX}px\`;
                outline.style.top = \`\${posY}px\`;
            });
        }
    </script>
</body>
</html>`
});
