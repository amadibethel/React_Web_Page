# React Landing Page Project (SwiftPay)

## Overview

This project is a simple and responsive landing page built using React.  
It demonstrates the use of **components and props** to build a modular UI without using state, hooks, or event handling.

The landing page is designed for a fictional digital payment product called **SwiftPay**.

---

## Features

- Reusable React components
- Props-based data flow
- Modular component architecture
- Clean landing page UI
- Fully structured sections

---

## Components Structure

The project is broken down into the following components:

### Core Components
- `Navbar` → Top navigation bar
- `Hero` → Main landing section (uses props)
- `FeaturesSection` → Displays feature cards
- `FeatureCard` → Reusable feature component (uses props)
- `TestimonialsSection` → User testimonials section
- `TestimonialCard` → Reusable testimonial component (uses props)
- `CTASection` → Call-to-action section (uses props)
- `Footer` → Bottom footer section

---

## Props Usage

This project heavily uses **props** for dynamic rendering:

### Hero Component Props:

- `title`
- `description`
- `buttonText`

### FeatureCard Props:

- `title`
- `description`

### TestimonialCard Props:

- `name`
- `role`
- `message`

### CTASection Props:

- `heading`
- `text`
- `buttonText`

---

## Project Structure

React_Web_Page/
│
├── index.html
├── package.json
├── src/
│ ├── main.jsx
│ ├── App.jsx
│ ├── index.css
│ └── components/
│ ├── Navbar.jsx
│ ├── Hero.jsx
│ ├── FeaturesSection.jsx
│ ├── FeatureCard.jsx
│ ├── TestimonialsSection.jsx
│ ├── TestimonialCard.jsx
│ ├── CTASection.jsx
│ └── Footer.jsx


---

## How to Run the Project

### 1. Install dependencies

```bash
npm install
2. Start development server
npm run dev
3. Open in browser
http://localhost:5173/
Tech Stack
React.js
Vite
JavaScript (ES6+)
CSS

## Learning Objectives

This project helps in understanding:

- Component-based architecture in React
- Passing and using props
- Reusable UI components
- Project structuring in React

## Output

The final UI includes:

## Navbar

- Hero section
- Features section
- Testimonials section
- Call-to-action section
- Footer

‍## Author

Created as a React assignment project to demonstrate component reusability and props usage.

## Note

This project does not use:

- State management
- React hooks
- Event handling

---