# Safarivo – Travel Booking Website

Safarivo is a travel discovery and tour booking website planned as a university Web Technologies project. It focuses on destinations across Pakistan and aims to let visitors explore packages and registered users manage reservations.

## Technology stack

- HTML5: page structure
- CSS3: responsive design
- JavaScript: interactive filters and booking price calculation
- PHP: server-side logic and sessions
- MySQL: relational database
- XAMPP: local Apache and database environment

## Planned features

- Destination discovery and search
- Tour packages with prices, durations and itineraries
- User registration, login and booking history
- Booking forms with server-side validation
- Admin dashboard for tours, destinations and bookings
- Contact form and responsive layouts

## Project structure (planned)

```text
safarivo/
├── index.php
├── destinations.php
├── tours.php
├── tour-details.php
├── booking.php
├── dashboard.php
├── login.php
├── signup.php
├── about.php
├── contact.php
├── admin/
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
├── config/
│   └── database.php
├── includes/
└── database/
    └── database.sql
```

## Local setup

Once the project files and database schema are in place:

1. Install XAMPP and start Apache and MySQL.
2. Copy the project folder into XAMPP's `htdocs` directory.
3. Open `http://localhost/phpmyadmin` and import `database/database.sql`.
4. Update `config/database.php` with your local database credentials and database name (`safarivo_db`).
5. Open `http://localhost/safarivo/` in your browser.

## Security goals

Use prepared statements, password hashing, session-based access control, output escaping and CSRF protection for state-changing forms. This project is intended for local demonstration; real payments are outside its scope.

## Project status

Planning and development. Update this README as features are implemented and tested.
