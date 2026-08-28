# Event Management System

![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)

## Overview

**Event Management System** is a full-featured event discovery and booking platform built with **Next.js and TypeScript**. Users can browse events, book tickets, receive QR-coded digital tickets, leave reviews, and manage their bookings, while admins get a dedicated dashboard to create events, manage users and roles, validate tickets at the door, and track sales. This repository contains the **frontend application**, which communicates with a separate backend API for authentication, events, bookings, and payments.

## 🎯 Key Features

### User-Facing
- **Authentication**: Register and log in with JWT-based authentication
- **Event Discovery**: Browse all upcoming events with details and images
- **Ticket Booking & Payment**: Book event tickets with an integrated payment flow (success confirmation page)
- **Digital QR Tickets**: Each booking generates a QR-coded ticket (`qrcode.react`) that can be downloaded/shared as an image (`html-to-image`)
- **My Bookings**: View all past and upcoming bookings in one place
- **Reviews**: Leave and view reviews on event detail pages
- **Profile Management**: Update personal profile information
- **Static Info Pages**: FAQ, Terms, and Privacy Policy pages

### Admin-Facing
- **Admin Dashboard**: Overview with a sales report and key platform metrics
- **Event Management**: Create and delete events
- **Booking Management**: View all bookings across the platform and validate tickets at check-in
- **User Management**: View all registered users and update user roles (e.g., promote to admin)

## 🛠️ Technology Stack

| Layer | Technologies |
|-------|---------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **UI** | React 19, Tailwind CSS 4, Framer Motion (animations) |
| **HTTP Client** | Axios |
| **Auth** | JWT (decoded client-side via `jwt-decode`) |
| **Tickets** | `qrcode.react` (QR generation), `html-to-image` (ticket export) |
| **Icons** | Lucide React |
| **Linting** | ESLint |

> **Note:** This repo is the frontend only. It expects a backend API exposing endpoints such as `/auth/login`, `/auth/register`, `/events`, `/events/:id`, `/events/:id/reviews`, `/events/my-bookings`, and admin routes under `/events/admin/*`.

## 📋 System Requirements

- **Node.js**: 18.x or higher
- **Package Manager**: npm, yarn, pnpm, or bun
- **Backend API**: A running instance of the corresponding Event Management backend service

## 🚀 Quick Start Guide

### Installation Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/Faisal-BD/Event-Management-System.git
   cd Event-Management-System
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure the API URL**
   - Create a `.env.local` file in the project root:
     ```
     NEXT_PUBLIC_API_URL=http://localhost:3000
     ```
   - Point this to your running backend instance

4. **Run the Development Server**
   ```bash
   npm run dev
   ```

5. **Access the Application**
   - Open [http://localhost:3000](http://localhost:3000) (or your configured port) in your browser

## 📁 Project Structure

```
Event-Management-System/
├── app/
│   ├── page.tsx                   # Landing page
│   ├── layout.tsx                 # Root layout
│   ├── globals.css                # Global styles
│   ├── components/
│   │   └── Navbar.tsx             # Shared navigation bar
│   │
│   ├── login/, register/          # Authentication pages
│   ├── profile/                   # User profile management
│   │
│   ├── events/
│   │   ├── page.tsx                # Event listing & creation (admin)
│   │   ├── [id]/                   # Event details, booking & reviews
│   │   ├── create/                 # Create event form (admin)
│   │   └── payment/success/        # Payment confirmation page
│   │
│   ├── my-bookings/                # User's booked tickets (with QR)
│   │
│   ├── admin/
│   │   ├── dashboard/              # Admin overview & sales report
│   │   ├── bookings/                # All bookings & ticket validation
│   │   └── users/                   # User list & role management
│   │
│   └── faq/, terms/, privacy/       # Static info pages
│
├── public/                          # Static assets & event images
├── next.config.ts
├── tsconfig.json
└── package.json
```

## 🔧 Usage Guide

### For Users
1. Register an account and log in
2. Browse upcoming events from the events page
3. Book a ticket for an event and complete payment
4. Receive a QR-coded digital ticket, viewable and downloadable from **My Bookings**
5. Leave a review on an event you've attended

### For Admins
1. Log in with an admin account
2. Create new events with details and images
3. View the sales report and platform metrics on the admin dashboard
4. Manage all bookings and scan/validate tickets at the event
5. Manage users and promote accounts to admin as needed

## 🔐 Security Notes

- Authentication uses a JWT decoded client-side via `jwt-decode` and sent as a bearer token with API requests.
- Some pages currently call hardcoded local URLs (e.g. `http://127.0.0.1:3000`, `http://localhost:3000`) instead of consistently using `API_BASE_URL` from environment config — worth standardizing before deploying to production so the app works correctly against a non-local backend.
- Admin-only routes rely on the backend enforcing role-based access control server-side; frontend route guards alone are not sufficient security.
- Never commit real API URLs, secrets, or `.env.local` — it's already git-ignored.

## 🤝 Contributing

Contributions are welcome:

1. **Fork the Repository**
2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make Your Changes** — write clear, typed code and follow existing style
4. **Commit Your Work**
   ```bash
   git commit -am "Add your descriptive commit message"
   ```
5. **Push and Open a Pull Request**

## 🐛 Issue Reporting

Found a bug? Please open an issue with:
1. A clear description and steps to reproduce
2. Relevant error messages or screenshots
3. Your environment (OS, browser, Node.js version)

## 📄 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

## 🗺️ Future Roadmap

- [ ] Standardize all API calls to use `NEXT_PUBLIC_API_URL` (remove hardcoded local URLs)
- [ ] Event search and category filtering
- [ ] Email ticket delivery
- [ ] Refunds/cancellation flow
- [ ] Analytics dashboard improvements for admins

---

## 👨‍💻 Developer

<p align="center">
  <b>Event Management System</b> was developed by <a href="https://github.com/Faisal-BD">Aminur Refat Faisal</a>
</p>

---

**Status**: Active Development
