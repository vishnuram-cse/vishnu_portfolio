# Full-Stack Personal Portfolio Website

A clean, modern, and professional personal portfolio website built for a Computer Science & Engineering student (**V.S Vishnu Ram**). This is a real internship assignment that features full-stack integration with a Node.js/Express.js backend and a dynamic MySQL database structure.

## Features

- **Dynamic Database Integration:** Projects are stored in a MySQL database and fetched dynamically via a REST API endpoint (`GET /api/projects`), fulfilling viva/interview requirements.
- **Interactive Contact Form:** A client-side validated contact form submits submissions via a REST API endpoint (`POST /api/contact`) and writes messages directly into a database table.
- **Premium Design Aesthetics:** Sleek dark-mode theme, smooth scroll navigation, responsive layout for mobile/tablet/desktop, soft glowing badges, cards with soft drop shadows, and subtle scroll reveal animations.
- **Static Assets:** Includes an auto-generated high-quality tech-themed profile avatar image and a valid placeholder PDF resume for immediate download functionality.
- **Clean Structure:** Modular directory layout separating backend logic, REST routers, database configuration, database schema files, and static frontend code.

---

## Folder Structure

```
portfolio-website/
├── public/                     # Static Frontend files served by Express
│   ├── index.html              # Main HTML structure
│   ├── css/
│   │   └── style.css           # Custom styles, design tokens, and media queries
│   ├── js/
│   │   └── main.js            # Interactive behaviors, API fetch, form handling
│   └── assets/
│       ├── VishnuRam_Rsume.pdf # Resume PDF document download file
│       ├── avatar-placeholder.png # Generated avatar picture
│       └── icons/              # Vector SVG skills icons
├── server/                     # Backend Logic
│   ├── server.js               # Main Express.js application file
│   ├── db.js                   # MySQL database connection pool pool-wrapper
│   └── routes/
│       ├── projects.js         # GET /api/projects REST router
│       └── contact.js          # POST /api/contact REST router
├── sql/
│   └── schema.sql              # Database setup and seed SQL query file
├── .env.example                # Sample environment configuration
├── .gitignore                  # Prevents node_modules/ and credentials from leaking
├── package.json                # Project dependencies and startup scripts
└── README.md                   # This instruction manual
```

---

## Local Setup Instructions

Follow these steps to run the application on your computer:

### Prerequisite
Ensure that you have [Node.js](https://nodejs.org/) (v18+) and [MySQL Server](https://www.mysql.com/) installed.

### Steps
1. **Clone the repository** (or copy this directory to your desired workspace folder).
2. **Install Node.js dependencies:**
   Open your terminal in the `portfolio-website` folder and run:
   ```bash
   npm install
   ```
3. **Configure the Database:**
   - Log into your local MySQL console (or open a tool like phpMyAdmin/MySQL Workbench).
   - Create a database (e.g., `portfolio_db`).
   - Run the SQL queries in `sql/schema.sql` against your database to create the `projects` and `messages` tables and seed initial project data.
4. **Setup Environment Variables:**
   - Copy the `.env.example` file in the root folder and rename the copy to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Open `.env` and fill in your database credentials:
     ```env
     PORT=3000
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_NAME=portfolio_db
     DB_PORT=3306
     ```
5. **Run the Server:**
   Start the Node server by running:
   ```bash
   npm start
   ```
   Open your browser and navigate to **`http://localhost:3000`** to view the live portfolio.

---

## API Documentation

All REST routes are prefixed with `/api`.

### 1. Get Projects
*   **Endpoint:** `GET /api/projects`
*   **Description:** Fetches all project items stored in the MySQL `projects` table.
*   **Request Headers:** `None`
*   **Response (200 OK):**
    ```json
    [
      {
        "id": 1,
        "title": "Calculator",
        "description": "A functional calculator web app covering basic arithmetic operations with a clean UI.",
        "tech_stack": "HTML, CSS, JavaScript",
        "live_link": "https://vishnuram-cse.github.io/CodeAlpha_Calculator/",
        "display_order": 1
      },
      ...
    ]
    ```

### 2. Submit Contact Message
*   **Endpoint:** `POST /api/contact`
*   **Description:** Validates name, email, and message inputs, inserts them into the `messages` table, and returns confirmation.
*   **Request Headers:** `Content-Type: application/json`
*   **Request Body:**
    ```json
    {
      "name": "Jane Doe",
      "email": "janedoe@example.com",
      "message": "Hi Vishnu, I would love to talk about an internship opportunity."
    }
    ```
*   **Response (201 Created):**
    ```json
    {
      "success": true,
      "message": "Message sent successfully!",
      "messageId": 4
    }
    ```
*   **Error Response (400 Bad Request):**
    ```json
    {
      "error": "Invalid email address format"
    }
    ```

---

## Render Deployment Instructions

To deploy this project to [Render](https://render.com) for free:

### 1. Host the Database
Since Render's free tier hosting does not bundle a persistent MySQL database, setup an external database:
- Create a free MySQL database on a hosted service like [Aiven](https://aiven.io/), [Railway](https://railway.app/), or [PlanetScale](https://planetscale.com/).
- Once created, run the queries in `sql/schema.sql` on the hosted database to initialize the structure and seed project data.
- Collect the connection details: host, port, database name, username, and password.

### 2. Deploy the Express App
1. Push your portfolio repository to your personal **GitHub** account.
2. Sign in to your Render Dashboard and click **New > Web Service**.
3. Link your GitHub account and select your portfolio repository.
4. Set the following fields on the creation screen:
   - **Name:** `vishnu-ram-portfolio` (or preferred name)
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Scroll down and click **Advanced** to add **Environment Variables**:
   - `PORT` = `10000` (Render handles this automatically, but good to add if needed)
   - `DB_HOST` = `<your_hosted_db_host>`
   - `DB_USER` = `<your_hosted_db_user>`
   - `DB_PASSWORD` = `<your_hosted_db_password>`
   - `DB_NAME` = `<your_hosted_db_name>`
   - `DB_PORT` = `<your_hosted_db_port>`
6. Click **Deploy Web Service**. Once the build finishes, Render will provide a public URL (e.g. `https://vishnu-ram-portfolio.onrender.com`) where the site is live.
