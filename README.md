# Kampus Pati

Kampus Pati is a web application that helps university communities share and track reports about lost, seen, or found animals on campus. Users can publish a report with a photo, description, status, and map location, then view the latest reports in a shared feed.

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

## Project Structure

```text
Kampus_pati/
|-- kampus-pati/       # Laravel API
|-- kampus-pati-web/   # React frontend
`-- README.md
```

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
