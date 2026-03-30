export function sessionsView(sessionsData) {
    let sessionsHTML = "";
    for (const session of sessionsData) {
        sessionsHTML += `<li><strong>${session.module_code}</strong> - ${session.date} at ${session.time} (${session.location})</li>`;
    }

    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Study Sessions</title>
    </head>
    <body>
        <main>
            <h1>Available Study Sessions</h1>
            
            <ul>
                ${sessionsHTML}
            </ul>

            <br>
            <a href="/">Back to Home</a>
        </main>
    </body>
    </html>
    `;
}