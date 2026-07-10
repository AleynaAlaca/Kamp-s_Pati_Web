# Kampus Pati

Kampus Pati is a web application that helps university communities share and track reports about lost, seen, or found animals on campus. Users can publish a report with a photo, description, status, and map location, then view the latest reports in a shared feed.


Project Note: This is a simple project I created as part of my journey to learn React and Laravel. I plan to start working on a mobile version in the near future. The project was developed entirely to improve my skills and strengthen my portfolio.


## Features

- User registration and login
- Token-based authentication with Laravel Sanctum
- Create lost, seen, and found animal reports
- Upload an animal photo
- Select a location on an interactive map
- View reports in a chronological feed
- Open report locations in Google Maps
- REST API for creating, viewing, updating, and deleting reports

## Tech Stack

### Backend

- PHP 8.3+
- Laravel 13
- Laravel Sanctum
- MySQL

### Frontend

- React 19
- Vite
- Leaflet and React Leaflet
- CSS

Kampus_pati/
|-- kampus-pati/                        # Laravel backend and REST API
|   |-- app/
|   |   |-- Http/Controllers/Api/       # Authentication and animal report controllers
|   |   `-- Models/                     # Eloquent models such as User and AnimalReport
|   |-- config/                         # Laravel and package configuration
|   |-- database/
|   |   |-- factories/                  # Test data factories
|   |   |-- migrations/                 # Database table definitions and updates
|   |   `-- seeders/                    # Optional initial database data
|   |-- public/                         # Public entry point and linked uploaded files
|   |-- routes/
|   |   `-- api.php                     # Authentication and report API routes
|   |-- storage/                        # Logs, cache, and uploaded animal images
|   |-- tests/                          # Backend automated tests
|   |-- .env.example                    # Example backend environment configuration
|   |-- artisan                         # Laravel command-line tool
|   `-- composer.json                   # PHP dependencies and backend scripts
|
|-- kampus-pati-web/                    # React frontend application
|   |-- public/                         # Static public assets
|   |-- src/
|   |   |-- components/                 # Report feed, form, and location picker components
|   |   |-- App.jsx                     # Main application, authentication, and API flow
|   |   |-- App.css                     # Main application styles
|   |   `-- main.jsx                    # React application entry point
|   |-- eslint.config.js                # Frontend linting configuration
|   |-- index.html                      # Vite HTML entry point
|   |-- package.json                    # JavaScript dependencies and scripts
|   `-- vite.config.js                  # Vite server and Laravel API proxy settings
|
`-- README.md   # Project documentation



## Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/kampus-pati.git
cd kampus-pati
```

### 2. Set up the Laravel backend

```bash
cd kampus-pati
composer install
cp .env.example .env
php artisan key:generate
```

Create a MySQL database named `kampus_pati`, then update the database settings in `kampus-pati/.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=kampus_pati
DB_USERNAME=root
DB_PASSWORD=
```

Run the migrations and create the public storage link:

```bash
php artisan migrate
php artisan storage:link
```

Start the backend:

```bash
php artisan serve
```

The API will be available at `http://127.0.0.1:8000/api`.

You can also serve the `kampus-pati` backend directory with Laravel Herd. If you use a Herd `.test` domain, update the proxy target in `kampus-pati-web/vite.config.js`.

### 3. Set up the React frontend

Open another terminal:

```bash
cd kampus-pati-web
npm install
npm run dev
```

Open the URL shown by Vite, usually `http://localhost:5173`.

## Main API Endpoints

| Method | Endpoint | Description | Authentication |
| --- | --- | --- | --- |
| `POST` | `/api/register` | Create an account | No |
| `POST` | `/api/login` | Sign in | No |
| `POST` | `/api/logout` | Sign out | Yes |
| `GET` | `/api/reports` | List all reports | No |
| `POST` | `/api/reports` | Create a report | Yes |
| `GET` | `/api/reports/{id}` | View one report | No |
| `PUT` | `/api/reports/{id}` | Update a report | Yes |
| `DELETE` | `/api/reports/{id}` | Delete a report | Yes |

## Security

The `.env` file contains local credentials and must not be committed to GitHub. Dependencies and generated files such as `vendor`, `node_modules`, and uploaded files are also excluded through the project `.gitignore` files.

## Status

Kampus Pati is currently under active development. New features and improvements will be added as the project evolves.

## License

This project is intended for educational purposes.

<img width="527" height="971" alt="image" src="https://github.com/user-attachments/assets/85dc6947-e713-4f53-a385-50fd501c04bc" />

