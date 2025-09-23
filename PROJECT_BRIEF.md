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

|              | Method | Route                 | Description                                     | Auth Required |
| ------------ | ------ | --------------------- | ----------------------------------------------- | ------------- |
| **Auth**     |
|              | POST   | /api/auth/register    | Create a new user                               | X             |
|              | POST   | /api/auth/login       | Log in                                          | X             |
|              | GET    | /api/auth/login       | Re-fetch user info                              | X             |
| **Messages** |
|              | GET    | /api/messages         | Get current user's messages                     | Yes           |
|              | GET    | /api/messages/:userId | Get messages received from specific user        | Yes           |
|              | POST   | /api/messages/:userId | Send message from current user to specific user | Yes           |
| **Profile**  |
|              | GET    | /api/profile          | Get current user profile                        | Yes           |
|              | PATCH  | /api/profile          | Update current user profile                     | Yes           |
|              | GET    | /api/profile/:userId  | Get specific user profile                       | Yes           |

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
