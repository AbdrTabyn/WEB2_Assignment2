# Assignment 2 — Contacts API

## Student Information

- Name: Abdurrakhim Yestaiuly
- Group: SE-2532
- Student ID last digit: 8
- Variant: Contacts

## Technologies

- Node.js
- Express 5
- JavaScript
- JSON
- Postman

## Installation and Running

Install dependencies: `npm install`

Start the server: `npm start`

Development mode: `npm run dev`

Server URL: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/contacts | Get all contacts |
| GET | /api/contacts?group=family | Filter contacts |
| GET | /api/contacts/:id | Get contact by ID |
| POST | /api/contacts | Create contact |
| PUT | /api/contacts/:id | Update contact |
| PATCH | /api/contacts/:id | Partially update contact |
| DELETE | /api/contacts/:id | Delete contact |

## MVC Architecture

Middleware processes incoming requests, generates request IDs and logs request information. The router connects requests to controller functions. Controllers call the model and return JSON responses. The model reads and writes JSON data and contains validation rules.

## What Express Replaced

- Manual URL parsing with Express routing.
- Manual JSON body parsing with express.json().
- Manual HTTP method checking with router methods.
- Manual response formatting with res.json() and res.status().
- Manual header setting with res.set().

## Middleware

- requestId — generates unique request IDs.
- logger — logs requests, status codes and response time.
- validate — validates incoming data.
- notFound — handles unknown routes.
- errorHandler — handles errors centrally.

## Testing

The Postman collection contains API requests, filtering and five required error cases.

## AI Usage Statement

ChatGPT was used to assist with project structure, debugging, documentation and explanations.