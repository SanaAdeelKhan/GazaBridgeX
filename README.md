# GazaBridge — Free Skills and Education Platform

GazaBridge connects volunteers who can teach or mentor with learners in Gaza who want to build digital skills. Volunteers publish **offers** (a skill, a course, a live session), learners publish **requests**, and the platform matches them, lets them chat in real time, and keeps everything free: no hidden costs, no premium tier.

**Stack:** Django 5.2 · Django REST Framework · PostgreSQL · Redis · Django Channels (Daphne) · JWT + Google OAuth · Brevo email · React 19 (Vite) · Tailwind CSS 4 · i18next

---

## Features

| Area | What it does |
|---|---|
| **Offers and requests** | Users post offers or requests in a category (languages, tech/AI, career and CV help, mental-health support, tuition, creative skills), with weekly availability |
| **Smart matching** | Offers and requests in the same category are scored 50–100 from keyword overlap of their descriptions (Jaccard similarity). Matches are stored, users are notified by email, and a recheck endpoint recomputes them |
| **Real-time chat** | One-to-one and group chat over WebSockets, with read receipts, group admin roles (add, remove, make admin, leave) and user blocking |
| **Courses and live sessions** | Courses and live sections with content, skill levels, languages and offer links |
| **Resources** | A library of learning resources by category |
| **Notifications** | In-app notifications plus email through Brevo (API) or SMTP |
| **Feedback and ratings** | Platform, course and live-session feedback with admin replies and rating summaries |
| **Accounts** | Email verification, password reset, Google sign-in, volunteer profile fields (teaching format, platform, commitment) |
| **Admin panel** | Role-gated dashboard for users, posts, courses, live sections and resources |
| **Multilingual UI** | Frontend translations with i18next and automatic language detection |

User roles are `volunteer`, `seeker` and `manager`, plus Django's staff (admin) and superuser tiers.

## Architecture

```
React (Vite) ──REST + JWT──▶ Django REST API ──▶ PostgreSQL
      │                          │
      └──WebSocket──▶ Daphne / Channels ──▶ Redis (channel layer)
                                 │
                                 ├──▶ Redis DB 1  Django cache + auth token store
                                 ├──▶ Brevo API / SMTP  (emails: verification, reset, match notices)
                                 └──▶ Redis DB 0  Celery broker + results (configured, see notes)
```

Backend apps: `users`, `auth_app`, `forget_password`, `posts`, `matches`, `chat`, `courses`, `live_sections`, `resources`, `notifications`, `feedback`, `admin_app`.

Design points:

- **Redis-backed auth.** Refresh tokens are one-time use and tracked in Redis. On refresh the old token is rotated out, and on logout the access token's `jti` is blacklisted. Every request checks that blacklist, and if Redis is unreachable the check fails closed (the request is rejected, not allowed).
- **Throttling.** Anonymous users get 20 requests per minute and authenticated users get 180.
- **Celery is wired up but not active yet.** `celery.py` and the Redis broker and result settings are in place, and the task modules (`users`, `notifications`, `forget_password`) contain the commented-out `@shared_task` versions. Today, emails are sent directly through the Brevo client. Moving them onto the worker is a small change.
- **Real-time layer.** `ChatConsumer` (direct messages) and `GroupChatConsumer` (groups) run on Channels with a Redis channel layer. WebSockets are authenticated with the same JWT (`ws_auth.py`).
- **Separation of concerns.** Apps use selectors for reads and services for writes, with views kept thin. A page-cache helper and trigram search migrations keep list and search endpoints fast.
- **Production JSON only.** The browsable API is enabled only when `DEBUG=True`.

## API

Interactive Swagger docs are served at `/api/docs/` (schema at `/api/schema/`).

| Prefix | Purpose |
|---|---|
| `auth/` | `login/`, `refresh/`, `logout/`, `google/`, `google/register/` |
| `users/`, `forget-password/` | Registration, email verification, profile, password reset |
| `posts/` | Offers and requests |
| `matches/` | List matches, `recheck/` |
| `chat/` | `conversations/`, `groups/`, `block/`, `unblock/`, message read receipts |
| `courses/`, `live-sections/`, `resources/` | Learning content |
| `notifications/`, `feedback/` | Notifications and feedback |
| `admin/` | Admin APIs (the Django admin itself is at `thisis/admin/`) |

WebSocket endpoints: `ws/chat/<user_id>/` and `ws/chat/group/<group_id>/`.

## Getting started

**Prerequisites:** Python 3.10+, PostgreSQL, Redis, Node.js 18+.

### 1. Backend

```bash
git clone https://github.com/SanaAdeelKhan/GazaBridgeX.git
cd GazaBridgeX/backend

python -m venv .venv
# Windows:  .venv\Scripts\activate      macOS/Linux:  source .venv/bin/activate
pip install -r requirements.txt
```

Create `backend/.env`:

```env
SECRET_KEY=change-me
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
REDIS_URL=redis://localhost:6379

# Database
ENGINE=django.db.backends.postgresql
DB_NAME=gazabridge
DB_USER=postgres
PASSWORD=your-password
HOST=localhost
DB_PORT=5432

# URLs
BACKEND_BASE_URL=http://localhost:8000
FRONTEND_BASE_URL=http://localhost:5173
FRONTEND_URL=http://localhost:5173
CSRF_TRUSTED_ORIGINS=http://localhost:5173

# Google sign-in
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=http://localhost:5173/auth/google/callback

# Email (Brevo API and/or Gmail SMTP)
BREVO_API_KEY=
BREVO_SENDER_EMAIL=
BREVO_SENDER_NAME=GazaBridge
EMAIL_HOST_USER=
EMAIL_HOST_PASSWORD=
```

Start the services (Redis and PostgreSQL must be running):

```bash
python manage.py migrate
python manage.py createsuperuser
daphne backend.asgi:application          # HTTP + WebSocket on http://localhost:8000
```

No Celery worker is required right now, because no tasks are registered. If you enable the `@shared_task` functions, start one with `celery -A backend worker -l info`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                               # http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000
VITE_WS_URL=ws://localhost:8000
VITE_GOOGLE_CLIENT_ID=
```

## Tests

The backend has 140+ test cases covering authentication and token rotation, chat, password reset and users.

```bash
cd backend
python manage.py test
```

## Project structure

```
GazaBridgeX/
├── backend/
│   ├── backend/        # settings, asgi, celery, ws_auth, pagination, search, cache helpers
│   ├── auth_app/       # login, refresh rotation, logout blacklist, Google OAuth
│   ├── users/          # users, roles, email verification
│   ├── posts/          # offers and requests
│   ├── matches/        # scoring and match notifications
│   ├── chat/           # consumers, routing, conversations, groups, blocks
│   ├── courses/  live_sections/  resources/
│   ├── notifications/  feedback/  forget_password/  admin_app/
│   ├── manage.py
│   └── requirements.txt
├── frontend/           # React + Vite app
└── instructions/       # architecture, performance and verification notes
```

## Notes

- `.env` files, local Redis dumps (`dump.rdb`) and local databases are git-ignored.
- The access-token lifetime is 3 days and the refresh-token lifetime is 7 days (see `SIMPLE_JWT` in `settings.py`).
