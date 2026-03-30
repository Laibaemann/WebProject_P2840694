export function sessionsView(){
    return `
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Proposal: Study Group Planner</title>
    <link rel="stylesheet" href="../css/styles.css">
</head>
<body>
    <header>
        <h1>Project Proposal</h1>
        <nav>
            <a href="../index.html">Home</a>
        </nav>
    </header>

    <main>
        <section>
            <h2>Application Title</h2>
            <p><strong>DMU Study Group Planner</strong></p>
        </section>

        <section>
            <h2>Description</h2>
            <p>A web application designed for students to create and join study sessions for specific modules. This helps students find study partners and coordinate meeting times effectively.</p>
        </section>

        <section>
            <h2>User Requirements</h2>
            <ul>
                <li>Students can view all upcoming study sessions.</li>
                <li>Students can create a new session for a specific module.</li>
                <li>Students can "join" a session to see the location details.</li>
            </ul>
        </section>

        <section>
            <h2>Database Structure (Tables)</h2>
            <ul>
                <li><strong>Users:</strong> Student ID, Name, Email.</li>
                <li><strong>Modules:</strong> Module Code, Module Name.</li>
                <li><strong>Sessions:</strong> Session ID, Module Code, Date, Time, Location.</li>
            </ul>
        </section>
    </main>

    <footer>
        <p>P2840694 - CTEC2712 Web Project Proposal</p>
    </footer>
</body>
</html>
`;
}