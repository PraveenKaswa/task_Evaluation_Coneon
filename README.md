# Express.js Authentication App

This is a small Express.js application created as an assignment.

## Features
- Login API (`POST /login`)
- JWT token generation
- Hardcoded user authentication
- Proper error handling

## Tech Stack
- Node.js
- Express.js
- JWT

## API Details

### Login
**POST /login**

**Request Body**
```json
{
  "username": "admin",
  "password": "admin123"
}

**Success Response (200 OK)**
```json
{
  "message": "Login successful",
  "token": "<JWT_TOKEN>"
}

**Error Response (401 Unauthorized)**
```json
{
  "message": "Incorrect username or password"
}

## How to Run
1.git clone https://github.com/PraveenKaswa/task_Evaluation_Coneon
2.cd task-evaluation-app
3.npm install
4.node index.js
5.http://localhost:3000


