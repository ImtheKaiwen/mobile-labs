# Mobile Programming Laboratory Applications

Weekly React Native and Expo applications for the Mobile Programming course. Every project is standalone, written in JavaScript (Expo SDK 54), and has its own build workflow. The app interfaces are in Turkish, the language of the course.

## Projects

| Week | Project | Description | Build |
| --- | --- | --- | --- |
| 2 | [First App](./week-02/first-app) | First screen with a separate Header component and student details. | [![week-02-first-app](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-02-first-app.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-02-first-app.yml) |
| 2 | [Digital Profile Card](./week-02/profile-card) | Profile screen with photo, contact box, interest tags and two actions. | [![week-02-profile-card](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-02-profile-card.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-02-profile-card.yml) |
| 2 | [Calculator](./week-02/calculator) | Four operations and percentage, plus a weighted grade average as the real-life calculation. | [![week-02-calculator](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-02-calculator.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-02-calculator.yml) |
| 2 | [Budget Planner](./week-02/budget-planner) | Monthly budget calculator with status feedback and expense breakdown. | [![week-02-budget-planner](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-02-budget-planner.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-02-budget-planner.yml) |
| 3 | [Introduction Card](./week-03/intro-card) | Personal introduction card with icons and two buttons that log to the console. | [![week-03-intro-card](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-03-intro-card.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-03-intro-card.yml) |
| 4 | [Support Request Form](./week-04/support-request-form) | IT support request form with validation and a summary of the last request. | [![week-04-support-request-form](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-04-support-request-form.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-04-support-request-form.yml) |
| 4 | [Support Dashboard](./week-04/support-dashboard) | Help desk panel that lists, filters and updates support tickets. | [![week-04-support-dashboard](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-04-support-dashboard.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-04-support-dashboard.yml) |
| 5 | [Smart Ticket Manager](./week-05/ticket-manager) | Event-driven ticket management with local state. | [![week-05-ticket-manager](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-05-ticket-manager.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-05-ticket-manager.yml) |
| 6 | [Router Basics](./week-06/router-basics) | Home, About and Contact screens with Stack navigation. | [![week-06-router-basics](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-06-router-basics.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-06-router-basics.yml) |
| 6 | [Ticket Tracker](./week-06/ticket-tracker) | Ticket list, dynamic detail route and new ticket screen. | [![week-06-ticket-tracker](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-06-ticket-tracker.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-06-ticket-tracker.yml) |
| 6 | [Product Catalog](./week-06/product-catalog) | Small technology store catalog with product details. | [![week-06-product-catalog](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-06-product-catalog.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-06-product-catalog.yml) |
| 6 | [Course Schedule](./week-06/course-schedule) | Weekly course list with a day filter and course details. | [![week-06-course-schedule](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-06-course-schedule.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-06-course-schedule.yml) |
| 7 | [Themed Daily Planner](./week-07/daily-planner) | Daily plan screen that follows the device light or dark theme. | [![week-07-daily-planner](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-07-daily-planner.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-07-daily-planner.yml) |
| 10 | [E-Commerce App](./week-10) | API-based store with product list, product details and cart. | [![week-10-ecommerce](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-10-ecommerce.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-10-ecommerce.yml) |
| 11 | [Smart Campus](./week-11/smart-campus) | Report campus problems with a photo and location, stored on the device. | [![week-11-smart-campus](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-11-smart-campus.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-11-smart-campus.yml) |
| 12 | [FitTrack](./week-12/fittrack) | Activity tracking with Firebase, foreground GPS, sensor fallbacks, history, goals, badges, and reminders. | [![week-12-fittrack](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-12-fittrack.yml/badge.svg)](https://github.com/ImtheKaiwen/mobile-labs/actions/workflows/week-12-fittrack.yml) |

Week 1 was an introductory lecture and weeks 8 and 9 have no lab material in this repository. The week numbers of the older labs are inferred from the course documents.

## Repository Structure

```text
mobile-labs/
├── .github/workflows/   one workflow per project, sharing expo-build.yml
├── docs/
│   ├── img/             application screenshots
│   └── materials/       course documents by week
└── week-XX/             Expo projects
```

## Running a Project

Requirements: Node.js 20 or newer, npm and Expo Go (or an emulator).

```bash
cd week-02/calculator
npm install --legacy-peer-deps
npx expo start
```

Scan the QR code with Expo Go while the computer and the phone are on the same network, or press `w` to open the web version.

## Screenshots

Captured from the web builds.

### Week 2 · [First App](./week-02/first-app)

<img src="./docs/img/week-02-first-app.png" alt="week-02-first-app" width="240">

### Week 2 · [Digital Profile Card](./week-02/profile-card)

<img src="./docs/img/week-02-profile-card.png" alt="week-02-profile-card" width="240">

### Week 2 · [Calculator](./week-02/calculator)

<img src="./docs/img/week-02-calculator.png" alt="week-02-calculator" width="240">
<img src="./docs/img/week-02-calculator-validation.png" alt="week-02-calculator-validation" width="240">

### Week 2 · [Budget Planner](./week-02/budget-planner)

<img src="./docs/img/week-02-budget-planner-form.png" alt="week-02-budget-planner-form" width="240">
<img src="./docs/img/week-02-budget-planner-result.png" alt="week-02-budget-planner-result" width="240">

### Week 3 · [Introduction Card](./week-03/intro-card)

<img src="./docs/img/week-03-intro-card.png" alt="week-03-intro-card" width="240">

### Week 4 · [Support Request Form](./week-04/support-request-form)

<img src="./docs/img/week-04-support-request-form.png" alt="week-04-support-request-form" width="240">
<img src="./docs/img/week-04-support-request-created.png" alt="week-04-support-request-created" width="240">

### Week 4 · [Support Dashboard](./week-04/support-dashboard)

<img src="./docs/img/week-04-support-dashboard.png" alt="week-04-support-dashboard" width="240">
<img src="./docs/img/week-04-support-dashboard-detail.png" alt="week-04-support-dashboard-detail" width="240">

### Week 5 · [Smart Ticket Manager](./week-05/ticket-manager)

<img src="./docs/img/week-05-ticket-manager.png" alt="week-05-ticket-manager" width="240">
<img src="./docs/img/week-05-ticket-manager-detail.png" alt="week-05-ticket-manager-detail" width="240">

### Week 6 · [Router Basics](./week-06/router-basics)

<img src="./docs/img/week-06-router-basics-home.png" alt="week-06-router-basics-home" width="240">
<img src="./docs/img/week-06-router-basics-about.png" alt="week-06-router-basics-about" width="240">

### Week 6 · [Ticket Tracker](./week-06/ticket-tracker)

<img src="./docs/img/week-06-ticket-tracker-list.png" alt="week-06-ticket-tracker-list" width="240">
<img src="./docs/img/week-06-ticket-tracker-detail.png" alt="week-06-ticket-tracker-detail" width="240">

### Week 6 · [Product Catalog](./week-06/product-catalog)

<img src="./docs/img/week-06-product-catalog-list.png" alt="week-06-product-catalog-list" width="240">
<img src="./docs/img/week-06-product-catalog-detail.png" alt="week-06-product-catalog-detail" width="240">

### Week 6 · [Course Schedule](./week-06/course-schedule)

<img src="./docs/img/week-06-course-schedule-list.png" alt="week-06-course-schedule-list" width="240">
<img src="./docs/img/week-06-course-schedule-detail.png" alt="week-06-course-schedule-detail" width="240">

### Week 7 · [Themed Daily Planner](./week-07/daily-planner)

<img src="./docs/img/week-07-daily-planner-light.png" alt="week-07-daily-planner-light" width="240">
<img src="./docs/img/week-07-daily-planner-dark.png" alt="week-07-daily-planner-dark" width="240">

### Week 10 · [E-Commerce App](./week-10)

<img src="./docs/img/week-10-ecommerce-products.png" alt="week-10-ecommerce-products" width="240">
<img src="./docs/img/week-10-ecommerce-detail.png" alt="week-10-ecommerce-detail" width="240">

### Week 11 · [Smart Campus](./week-11/smart-campus)

<img src="./docs/img/week-11-smart-campus-home.png" alt="week-11-smart-campus-home" width="240">
<img src="./docs/img/week-11-smart-campus-list.png" alt="week-11-smart-campus-list" width="240">
<img src="./docs/img/week-11-smart-campus-detail.png" alt="week-11-smart-campus-detail" width="240">

### Week 12 · [FitTrack](./week-12/fittrack)

Captured from the web build with in-memory sample data in place of Firebase.

<img src="./docs/img/week-12-fittrack-sign-in.png" alt="week-12-fittrack-sign-in" width="240">
<img src="./docs/img/week-12-fittrack-dashboard.png" alt="week-12-fittrack-dashboard" width="240">
<img src="./docs/img/week-12-fittrack-history.png" alt="week-12-fittrack-history" width="240">
<img src="./docs/img/week-12-fittrack-dashboard-dark.png" alt="week-12-fittrack-dashboard-dark" width="240">
