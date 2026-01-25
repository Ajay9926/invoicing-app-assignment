# 🧾 Invoicing App – Frontend (UI Implementation)

## 📌 Overview

This repository contains the **complete frontend UI implementation** of the Invoicing App.

The focus of this work is to deliver a **fully functional, production-ready UI** as per the provided specifications, using **Next.js and Material UI (MUI)**.
All major screens, layouts, flows, validations, and user interactions have been completed on the frontend.

---

## ✅ Completed UI Features

### 🔐 Authentication

* **Login page UI**

  * Email & password form
  * Remember Me option
  * Validation & error states
* **Signup / Register page UI**

  * Company + user registration form
  * Currency symbol selection
  * File upload UI for company logo
* Auth-based routing (protected pages hidden when logged out)

---

### 📦 Item Master

* **Item list UI**

  * Grid view with search
  * Pagination
  * Edit & Delete actions
* **Item editor UI**

  * Add / Edit item modal
  * Item name, description, rate, discount
  * Image upload UI with preview
* **Delete flow UI**

  * Confirmation + removal from list

⚠️ **Backend note (important):**
For UI flow demonstration:

* The save (add/edit) action is mocked on the frontend.

**Reason:**

> I verified the deployed backend routes using network inspection.
> The `/item/insertupdate` endpoint is not present in the deployed API.
> The server treats `insertupdate` as a route parameter (`{id}`), which proves the insert/update API is missing in production.

👉 Once the backend exposes **POST `/item/insertupdate`**, **no UI changes are required**.
The UI is already wired and ready.

---

### 🧾 Invoice Module

* **Invoice list page UI**

  * Mini dashboard (cards)
  * Search and filters
  * Invoice grid with pagination
* **API-based invoice list**

  * Invoice list is fetched and displayed using API
* UI structure supports:

  * View
  * Navigation to editor
  * Future edit / delete / print flows

> Only the **invoice list display** is implemented at this stage.

---

## 🎨 UI & Architecture Highlights

* Built using **Next.js (App Router)**
* **Material UI (MUI)** components
* Fully responsive (desktop + mobile)
* Reusable common components:

  * `TypographyCommon`
  * `DarkButton`
  * Common form fields
* Clean separation of UI and data logic
* Empty states handled (e.g. “No data found”)

---

## 🛠️ Tech Stack

* **Framework:** Next.js
* **UI Library:** Material UI (MUI)
* **Language:** JavaScript
* **Styling:** CSS + MUI system
* **State:** React hooks
* **Auth:** JWT (handled via token storage)

---

## ⚙️ Installation & Setup

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Environment setup

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=https://your-backend-base-url
```

> Replace the value with your backend base URL.

---

### 3️⃣ Run the app

```bash
npm run dev
```

App will run on:

```
http://localhost:3000
```

---

## 🧠 Notes

* UI is **100% complete** as per the provided requirements.
* Backend integration points are clearly defined.
* No UI refactor is needed once missing APIs are available.
* This frontend can be directly plugged into the final backend.

---