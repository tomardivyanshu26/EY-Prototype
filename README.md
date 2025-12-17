AI-Powered Omnichannel Retail Orchestration System
📌 Project Overview

This project demonstrates an AI-powered omnichannel retail orchestration system that enables a single continuous customer journey across multiple retail touchpoints:

WhatsApp (conversational commerce)

Web application

Mobile app

In-store kiosk

POS (Point of Sale)

Post-purchase mobile support

The system uses a central orchestration engine and shared context store to ensure that user intent, cart, inventory, reservation, and order state persist across all channels.

🎯 Solution Scenario (User Flow)

Customer starts a product inquiry on WhatsApp

Continues browsing on the Website

Checks real-time store inventory

Reserves a product at a nearby store

Completes payment via POS

Receives post-purchase support via the Mobile App

➡️ All within one continuous AI-driven conversation

🧠 Core Architecture Principles

Central Context Store
Maintains cart, intent, reservation, and order state

Orchestration Engine
Handles intent detection, decision routing, and service calls

Channel-Specific Renderers
Each channel renders responses suited to its UI

Frontend-Only Simulation
Ideal for demos, evaluations, and hackathons

🛠️ Technology Stack
Frontend

React.js (Vite)

React Router

Context API (Global State)

CSS (Modern UI styling)

AI & Logic

Intent detection

Recommendation engine

Inventory & reservation simulation

Orchestration engine


Folder Structure

src/
 ├── App.jsx
 ├── main.jsx
 ├── router/
 │    └── index.jsx
 ├── store/
 │    └── contextStore.jsx
 ├── utils/
 │    ├── orchestrationEngine.js
 │    └── recommendation.js
 ├── data/
 │    └── products.js
 ├── pages/
 │    ├── Landing.jsx
 │    ├── Chat.jsx
 │    ├── WhatsApp.jsx
 │    ├── Mobile.jsx
 │    ├── Kiosk.jsx
 │    ├── Products.jsx
 │    ├── ProductDetail.jsx
 │    ├── Cart.jsx
 │    ├── Checkout.jsx
 │    ├── Reservation.jsx
 │    ├── POS.jsx
 │    └── Orders.jsx
 └── components/
      ├── TopBar.jsx
      ├── ProductGrid.jsx
      ├── ProductCard.jsx
      ├── RightRail.jsx
      └── Footer.jsx
