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

