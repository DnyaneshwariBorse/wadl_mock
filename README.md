# Department Task Management REST API

A REST API for managing weekly lab task assignments assigned by a department to students.

## Features
- Create a new task assignment
- View all task assignments
- Update an existing assignment
- Delete an assignment

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose

## API Endpoints

### Create Assignment
POST /api/assignments

### Get All Assignments
GET /api/assignments

### Update Assignment
PUT /api/assignments/:id

### Delete Assignment
DELETE /api/assignments/:id

## Sample Request Body

```json
{
  "studentName": "Rahul Patil",
  "studentId": "IT2023001",
  "department": "IT",
  "labSubject": "DBMS Lab",
  "taskTitle": "Create ER Diagram",
  "week": 2,
  "deadline": "2026-03-25",
  "status": "Pending"
}