# Moi: Monitor Yourself

A gamified task manager. You take a short personality quiz, add tasks, and earn points for finishing them. Points go into a wallet and are spent in a shop, and unplanned free time costs you points at the end of the day.

## Features

- **Accounts:** register and log in. Passwords are hashed with bcrypt and sessions are handled with `express-session`.
- **Personality quiz:** picture-based questions build your profile (strength, endurance, persistence, problem solving, resilience, teamwork, leadership, independence, risk tolerance and decision speed) and rank your subjects from least to most liked.
- **Tasks:** add a task with a category (chores, work or personal), difficulty, deadline, reminder time, estimated duration and optional steps. Complete it to earn points and XP.
- **Point formula:** the points for a task are scaled by a multiplier from your subject ranking (0.8x to 1.5x) and one from your profile traits for that category.
- **Wallet:** every new account starts with 500 points. The balance is shown on every page.
- **Shop:** spend points on entertainment time (movies, anime and up to 3 games) and on daily time slots.
- **Slack penalty:** every hour of the day that has no planned task costs 10 points. The penalty is applied automatically the next time you use the site after midnight.
- **Profile page:** your trait scores in one place.

## Tech

- Node.js and Express 5
- [Turso](https://turso.tech/) (libSQL) database through `@libsql/client`
- `bcrypt` and `express-session` for authentication
- Plain HTML, CSS and JavaScript on the front end

## Run it locally

1. Create a free Turso database and an auth token.
2. Clone the repo and install the dependencies:

```
npm install
```

3. Create a `.env` file in the project root:

```
TURSO_DATABASE_URL=libsql://your-database.turso.io
TURSO_AUTH_TOKEN=your-token
SESSION_SECRET=any-long-random-string
```

4. Start the server:

```
npm start
```

5. Open `http://localhost:5000`. The database tables are created automatically on first start.

## Project structure

| Path | What it does |
|------|--------------|
| `server.js` | Express app, sessions and the daily slack check |
| `db.js` | Turso connection and table creation |
| `routes/` | API routes: auth, quiz, tasks, wallet, shop and profile |
| `pointFormulas.js` | Quiz scoring and the point multipliers |
| `slack.js` | Free-time calculation and the daily penalty |
| `*.html`, `nav.js` | Pages and the shared navigation bar |
| `image/` | Pictures used in the quiz and the shop |

## Notes

- Never commit your `.env` file. It is already listed in `.gitignore`.
