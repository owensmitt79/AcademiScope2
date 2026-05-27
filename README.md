# AcademiScope

> Ethical Research Consulting — Providing rigorous, ethical support at the intersection of methodology, statistics, and editing for students, faculty, and academic researchers.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, React Router v7, Vite 7 |
| **Backend API** | Node.js, Express 5, Cors |
| **Styling** | Custom Vanilla CSS (with responsive layouts) |
| **Build Tools** | Vite |

---

## Demo Accounts

You can test the client portal using any of the following pre-configured accounts. Just navigate to `/portal` to sign in.

| Role | Email | Password |
|---|---|---|

| **Jane Doe (Student)** | `student@example.com` | `password` |
| **System Admin** | `admin@academiscope.com` | `admin` |

---

## Project Structure

```
AcademiScope/
├── package.json          # Project scripts and dependencies
├── vite.config.js        # Vite build and proxy configuration
├── index.html            # Entry HTML page
├── scripts/
│   └── dev.js            # Node script to concurrently run client and API
├── server/
│   └── index.js          # Express backend API server
└── src/                  # React client frontend codebase
    ├── main.jsx          # App entry point
    ├── App.jsx           # App routing setup
    ├── components/       # Reusable components
    ├── hooks/            # Custom hooks
    ├── pages/            # Page layouts
    ├── styles/           # CSS stylesheets
    └── utils/            # Helper utilities and contexts
```

---

## Quick Start

### Prerequisites

- **Node.js** v18+
- **npm** v9+

### Install Dependencies

```bash
npm install
```

### Start Services (Dev Mode)

To start both the Vite development server and the Express API server concurrently:

```bash
npm run dev
```

This starts:
- **Vite Client**: [http://localhost:5173](http://localhost:5173) (proxies requests starting with `/api` to the backend)
- **Express API**: [http://localhost:3001](http://localhost:3001)

### Build for Production

To compile the React frontend assets into optimized static files:

```bash
npm run build
```

The production assets will be output to the `dist/` directory.

### Start Production Server

To start the Express server and serve the built client files statically:

```bash
npm run start
```

---

## Contact & Enquiries

For support or enquiries, please email [support@academiscope.com](mailto:support@academiscope.com).
# AcademiScope2
