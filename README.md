Todo Application

Description
A React Todo application built to demonstrate API integration, routing, accessible UI, and resilient frontend patterns. It consumes the API at https://api.oluwasetemi.dev
 to list, search, filter, paginate, and view todo details. It also includes error boundaries, route-level loading states, and a custom 404 page.

Features
Core

Fetch and display todos from the API

Client-side pagination, 10 items per page

Search todos by title

Filter by status, all, complete, incomplete

Nested route for todo details

Loading states for list and details

Error Boundary with a dedicated test route

Custom 404 page for undefined routes

Responsive layout for mobile and desktop

Accessible form controls and keyboard friendly interactions

Bonus

Create todo

Edit todo

Delete todo with confirmation

Tech Stack

React 19

React Router

TanStack Query

Tailwind CSS

react-helmet-async for page titles and meta descriptions

API
Base URL
https://api.oluwasetemi.dev

Primary endpoints used

GET /todos or GET /tasks (project auto-detects which one is available)

GET /todos/{id} or GET /tasks/{id}

POST /todos or POST /tasks

PATCH /todos/{id} or PATCH /tasks/{id}

DELETE /todos/{id} or DELETE /tasks/{id}

Setup

Requirements

Node.js 18+ recommended

npm

Install
npm install

Run locally
npm run dev

Build for production
npm run build

Preview production build
npm run preview

Project Structure
src/

api, API client and todo requests

app, router and providers

components, reusable UI pieces

pages, route pages

Routes

/todos, todo list page

/todos/:id, todo details page (nested)

/boom, triggers the Error Boundary

*, 404 page

Accessibility

Semantic layout elements

Labels for inputs and selects

Keyboard operable dialogs and controls

Visible focus styles

Screen reader friendly status and error messaging

Deployment
Vercel

Import the GitHub repository into Vercel

Framework preset: Vite

Build command: npm run build

Output directory: dist

Netlify

New site from Git

Build command: npm run build

Publish directory: dist

Screenshots
Add screenshots here

docs/screenshots/list.png

docs/screenshots/details.png

docs/screenshots/create.png

Known Issues

Some API fields vary between /todos and /tasks. The app normalizes fields in the client.

Future Improvements

Auth flow with protected routes

WebSocket updates from /ws/tasks for real-time refresh

Offline caching strategy with a service worker

Better pagination using server-side meta when available

Challenges and Solutions

API schema differences between todos and tasks. Solved by normalizing the response in the API layer and auto-detecting the base resource.

License
MIT.
