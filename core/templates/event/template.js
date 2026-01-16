window.registerTemplate('event', {
    schema: {
        "name": "Global Summit",
        "version": "2.1",
        "fields": [
            { "id": "event_name", "label": "Event Name", "type": "text", "required": true, "default": "AI Futures Summit" },
            { "id": "date", "label": "Date", "type": "text", "default": "October 24-26, 2025" },
            { "id": "location", "label": "Location", "type": "text", "default": "Moscone Center, San Francisco" },
            { "id": "hero_headline", "label": "Headline", "type": "text", "default": "Exploring the boundaries of artificial intelligence and human potential." },
            { "id": "primary_color", "label": "Theme Color", "type": "color", "default": "#e11d48" },
            { "id": "ticket_link", "label": "Ticket Link", "type": "url", "default": "#" },
            { "id": "speaker_1", "label": "Speaker 1 Name", "type": "text", "default": "Dr. Sarah Chen" },
            { "id": "speaker_2", "label": "Speaker 2 Name", "type": "text", "default": "Marcus Thorne" },
            { "id": "speaker_3", "label": "Speaker 3 Name", "type": "text", "default": "Elena Rodriguez" }
        ]
    },
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{event_name}}</title>
    <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;700&family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: {{primary_color}};
            --dark: #121212;
            --light: #ffffff;
            --gray: #262626;
        }

        body { background: var(--dark); color: var(--light); font-family: 'Roboto', sans-serif; margin: 0; overflow-x: hidden; }
        h1, h2, h3 { font-family: 'Oswald', sans-serif; text-transform: uppercase; }

        .container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }

        /* Hero */
        header { 
            height: 90vh; 
            background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2000&q=80');
            background-size: cover;
            background-position: center;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            position: relative;
        }
        
        .hero-border { border: 1px solid rgba(255,255,255,0.2); padding: 40px; position: absolute; inset: 40px; pointer-events: none; }
        
        .hero-content { z-index: 10; }
        .date-loc { font-size: 1.2rem; letter-spacing: 0.2em; margin-bottom: 24px; color: var(--primary); font-weight: 700; }
        h1 { font-size: 6rem; line-height: 1; margin: 0 0 24px; }
        .btn-ticket { background: var(--primary); color: white; padding: 20px 40px; font-family: 'Oswald'; font-size: 1.2rem; border: none; text-decoration: none; display: inline-block; clip-path: polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%); transition: .2s; }
        .btn-ticket:hover { background: white; color: var(--dark); }

        /* Countdown */
        .countdown { background: var(--primary); padding: 40px 0; }
        .timer-grid { display: flex; justify-content: center; gap: 40px; text-align: center; }
        .time-box h3 { font-size: 3rem; margin: 0; }
        .time-box span { font-size: 0.9rem; letter-spacing: 0.1em; opacity: 0.8; }

        /* Speakers */
        .speakers { padding: 100px 0; }
        .sec-title { font-size: 3rem; margin-bottom: 60px; border-left: 5px solid var(--primary); padding-left: 20px; }
        .speaker-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
        
        .speaker-card { position: relative; overflow: hidden; height: 400px; }
        .speaker-card img { width: 100%; height: 100%; object-fit: cover; transition: .4s; filter: grayscale(100%); }
        .speaker-card:hover img { transform: scale(1.1); filter: grayscale(0%); }
        .speaker-info { position: absolute; bottom: 0; left: 0; width: 100%; background: linear-gradient(transparent, black); padding: 20px; box-sizing: border-box; }
        .speaker-info h3 { margin: 0; font-size: 1.5rem; }
        .speaker-info p { margin: 0; color: var(--primary); }

        /* Schedule */
        .schedule { background: var(--gray); padding: 100px 0; }
        .schedule-item { display: flex; padding: 30px; border-bottom: 1px solid rgba(255,255,255,0.1); transition: .2s; }
        .schedule-item:hover { background: rgba(255,255,255,0.05); border-left: 5px solid var(--primary); }
        .time { width: 150px; font-weight: 700; color: var(--primary); font-size: 1.2rem; }
        .session h4 { margin: 0 0 8px; font-size: 1.5rem; }
        .session p { margin: 0; color: #aaa; }

        footer { padding: 60px 0; text-align: center; font-size: 0.9rem; color: #666; }

        @media(max-width: 768px) {
            h1 { font-size: 3.5rem; }
            .header { inset: 10px; }
            .timer-grid { gap: 20px; }
            .time-box h3 { font-size: 2rem; }
            .schedule-item { flex-direction: column; gap: 10px; }
        }
    </style>
</head>
<body>

    <header>
        <div class="hero-border"></div>
        <div class="hero-content">
            <div class="date-loc">{{date}} / {{location}}</div>
            <h1>{{event_name}}</h1>
            <p style="font-size: 1.25rem; max-width: 600px; margin: 0 auto 40px; opacity: 0.8;">{{hero_headline}}</p>
            <a href="{{ticket_link}}" class="btn-ticket">Reserve Your Seat</a>
        </div>
    </header>

    <div class="countdown">
        <div class="container">
            <div class="timer-grid">
                <div class="time-box"><h3>03</h3><span>DAYS</span></div>
                <div class="time-box"><h3>12</h3><span>HOURS</span></div>
                <div class="time-box"><h3>45</h3><span>MINS</span></div>
                <div class="time-box"><h3>20</h3><span>SECS</span></div>
            </div>
        </div>
    </header>

    <section class="speakers">
        <div class="container">
            <h2 class="sec-title">Keynote Speakers</h2>
            <div class="speaker-grid">
                <div class="speaker-card">
                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80" alt="Speaker">
                    <div class="speaker-info">
                        <h3>{{speaker_1}}</h3>
                        <p>Tech Visionary</p>
                    </div>
                </div>
                <div class="speaker-card">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" alt="Speaker">
                    <div class="speaker-info">
                        <h3>{{speaker_2}}</h3>
                        <p>Product Leader</p>
                    </div>
                </div>
                <div class="speaker-card">
                    <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80" alt="Speaker">
                    <div class="speaker-info">
                        <h3>{{speaker_3}}</h3>
                        <p>Enterprise Architect</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="schedule">
        <div class="container">
            <h2 class="sec-title">Schedule Highlights</h2>
            <div class="schedule-item">
                <div class="time">09:00 AM</div>
                <div class="session">
                    <h4>Opening Keynote</h4>
                    <p>The Future of Technology in 2026</p>
                </div>
            </div>
            <div class="schedule-item">
                <div class="time">11:30 AM</div>
                <div class="session">
                    <h4>Panel Discussion</h4>
                    <p>Navigating the AI Revolution</p>
                </div>
            </div>
            <div class="schedule-item">
                <div class="time">02:00 PM</div>
                <div class="session">
                    <h4>Networking Break</h4>
                    <p>Meet and greet with industry leaders</p>
                </div>
            </div>
        </div>
    </section>

    <footer>
        <p>&copy; 2024 Global Events Inc.</p>
    </footer>

</body>
</html>`
});
