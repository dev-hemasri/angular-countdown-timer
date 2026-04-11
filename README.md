# Angular Countdown Timer

A simple Angular application that displays a live countdown timer based on a deadline fetched from an API.

The timer updates every second and gracefully handles edge cases such as API failures or expired deadlines.

---

## 🚀 Features

- Fetches deadline dynamically from `/api/deadline`
- Real-time countdown using RxJS `timer`
- Displays time in `HH:MM:SS` format
- Handles API errors with fallback UI
- Stops automatically when countdown reaches zero
- Lightweight and easy to integrate

---

## 🛠️ Tech Stack

- Angular (Standalone Components)
- RxJS
- TypeScript
- HTTP Interceptors (for mocking API)

---

## 📂 Project Structure

- `deadline.service.ts`  
  Handles API call and converts response into a usable deadline

- `deadline.component.ts`  
  Contains countdown logic and state management using RxJS

- `deadline.component.html`  
  Displays countdown and UI states (loading, error, expired)

- `deadline.component.css`  
  Basic styling for the component

- `mock-deadline.interceptor.ts`  
  Simulates backend API for local development

- `app.config.ts`  
  Registers HTTP interceptor

---

## ▶️ How to Run

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install