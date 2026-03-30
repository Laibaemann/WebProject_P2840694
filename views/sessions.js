export function sessionsView(sessionsData) {
    let sessionsHTML = "";
    for (const session of sessionsData) {
        sessionsHTML += `
            <li style="margin-bottom: 15px; padding: 15px; border: 1px solid #ddd; border-radius: 5px; background-color: #f9f9f9;">
                <h3 style="margin-top: 0; color: #003e52;">📚 ${session.module_code}</h3>
                <p style="margin: 5px 0;"><strong>Date:</strong> ${session.date}</p>
                <p style="margin: 5px 0;"><strong>Time:</strong> ${session.time}</p>
                <p style="margin: 5px 0;"><strong>Location:</strong> ${session.location}</p>
            </li>`;
    }

    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Study Sessions - DMU Study Group Planner</title>
        <style>
            body { font-family: sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; }
            header { background: #003e52; color: white; padding: 1rem; text-align: center; }
            nav { background: #333; padding: 0.5rem; text-align: center; }
            nav a { color: white; text-decoration: none; margin: 0 15px; }
            main { max-width: 800px; margin: 20px auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
            footer { text-align: center; padding: 20px; font-size: 0.8rem; color: #666; }
            ul { list-style-type: none; padding: 0; }
            
            /* CSS for the new form */
            .form-container { background: #eef7fa; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
            input { padding: 8px; margin: 5px 0; width: calc(100% - 16px); box-sizing: border-box; }
            button { background: #003e52; color: white; border: none; padding: 10px 15px; cursor: pointer; border-radius: 3px; }
            button:hover { background: #005a75; }
        </style>
    </head>
    <body>
        <header>
            <h1>DMU Study Group Planner</h1>
        </header>
        
        <nav>
            <a href="/">Home</a>
            <a href="/sessions">View Sessions</a>
        </nav>

        <main>
            <h2>Create a New Session</h2>
            <div class="form-container">
                <form action="/sessions" method="POST">
                    <input type="text" name="module_code" placeholder="Module Code (e.g. CTEC2712)" required>
                    <input type="date" name="date" required>
                    <input type="time" name="time" required>
                    <input type="text" name="location" placeholder="Location (e.g. Library)" required>
                    <button type="submit">Add Session</button>
                </form>
            </div>

            <h2>Available Study Sessions</h2>
            <ul>
                ${sessionsHTML}
            </ul>
        </main>

        <footer>
            <p>P2840694 - CTEC2712 Web Project</p>
        </footer>
    </body>
    </html>
    `;
}