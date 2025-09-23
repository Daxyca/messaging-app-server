# Project Brief

## 1. Project Overview

**Goal**: Build a messaging app where users can send messages to other users.

## 2. Core Features (MVP)

**Must-have:**

- User registration and login
- Send messages to other users
- Customize profile

**Nice-to-have:**

- Profile pictures
- Friends list
- Pagination

## 3. Data Model

```
User { id, username, email, passwordHash, createdAt }
Message { id, senderId, receiverId, content, createdAt }
Profile { id, userId, displayName?, firstName?, lastName?, birthDate?, bio?, sexAtBirth?, location? }
```

## 4. API Endpoints

|              | Method | Route              | Description                 | Auth Required |
| ------------ | ------ | ------------------ | --------------------------- | ------------- |
| **Auth**     |        |
|              | POST   | /api/auth/register | Create a new user           | X             |
|              | POST   | /api/auth/login    | Log in                      | X             |
| **Messages** |        |
|              | GET    | /api/messages      | See current user's messages | Yes           |
|              | POST   | /api/messages      | Create a new message        | Yes           |
| **Profile**  |
|              | GET    | /api/profile       | See current user profile    | Yes           |
|              | PATCH  | /api/profile       | Update profile              | Yes           |
|              | GET    | /api/profile?id=id | See specific user profile   | Yes           |

## 5. Architecture & Tech Stack

- **Backend Framework**: Express
- **Database**: PostgreSQL + Prisma
- **Frontend**: React

## 6. Success Criteria

- Users can register and log in.
- Authenticated users can send messages.
- Users can customize profile which can be seen by others.

## 7. Stretch Goals

- Live message updates
- Deploy online
- Add automated tests
