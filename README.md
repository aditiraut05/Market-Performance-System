# Market Performance System

A Django-based web application to track and manage shipping/vessel market rates, hire rates, and performance across different regions. The system supports role-based user accounts and generates daily, monthly, and region-wise performance reports.

## Features

- **Region Management** – Add and manage operating regions.
- **Vessel Management** – Track vessels, their hire rates, and assigned regions.
- **Market Rate Tracking** – Record market rates with entry dates per region.
- **Performance Dashboard** – View consolidated performance data at a glance.
- **Reports**
  - Daily Report
  - Monthly Report
  - Region-wise Report
- **User Accounts** – Custom user model with role-based access (Admin / User).
- **Admin Panel** – Manage Regions, Vessels, Market Rates, and Performance records via Django Admin.

## Tech Stack

- **Backend:** Django (Python)
- **Database:** MySQL
- **Frontend:** HTML, CSS, JavaScript (Chart.js for charts)

## Project Structure

```
MarketPerformanceSystem/
├── accounts/              # User authentication & role-based access
│   ├── models.py          # CustomUser model
│   ├── forms.py           # Market rate, vessel, region forms
│   └── urls.py
├── dashboard/              # Core app: regions, vessels, market rates
│   ├── models.py          # Region, Vessel, MarketRate, Performance models
│   ├── views.py
│   ├── admin.py
│   ├── reports/           # Reporting module
│   └── templates/         # Dashboard & report HTML templates
├── market_performance/    # Project settings & root URL config
│   ├── settings.py
│   └── urls.py
└── static/                 # CSS & JS assets
```

## Setup Instructions

1. **Clone the project** and navigate into the project folder.

2. **Create a virtual environment**
   ```bash
   python -m venv venv
   venv\Scripts\activate      # Windows
   source venv/bin/activate   # macOS/Linux
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure the database**

   Create a MySQL database matching the settings in `market_performance/settings.py`:
   ```sql
   CREATE DATABASE market_performance_db;
   ```

   Update the `DATABASES` section in `settings.py` with your own MySQL `USER` and `PASSWORD` if different from the defaults.

5. **Run migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create a superuser** (for admin panel access)
   ```bash
   python manage.py createsuperuser
   ```

7. **Run the development server**
   ```bash
   python manage.py runserver
   ```

8. Visit `http://127.0.0.1:8000/dashboard/` in your browser.

## Notes

- This project does not currently include a `manage.py` file — generate one with `django-admin startproject` if missing, or restore it before running migrations.
- Make sure MySQL server is running locally before starting the app.
- `AUTH_USER_MODEL` should be set to `accounts.CustomUser` in `settings.py` since the project uses a custom user model.

## License

This project is for internal/educational use. Add a license of your choice if distributing publicly.
