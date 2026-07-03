# Insta Clone — Job-ready Project README

Brief: Insta Clone is a lightweight Instagram-like full-stack application built for learning and portfolio use. It demonstrates authentication, file uploads, user relationships (follow), post creation, likes, and a feed ("wall") implemented with a Node/Express API and a React + Vite frontend.

**Repository Structure:**
- `Backend/` — Express API with Mongoose (MongoDB), ImageKit integration for uploads.
- `Frontend/` — React app (Vite) implementing auth, feed (wall), create post, and profile views.

**Tech stack:**
- Backend: Node.js, Express, Mongoose, JWT, ImageKit
- Frontend: React, Vite, React Router, Axios, Sass
- Database: MongoDB (Atlas recommended)

Key project highlights (good for interviews / portfolio):
- Authentication with JWT and httpOnly cookies (register, login, get current user).
- Image uploads integrated with ImageKit for CDNs and secure storage.
- Feed / Wall showing aggregated posts with like state per-user.
- Post details with ownership checks and CRUD-like flows (create, view, like/unlike).
- Follow system with follow requests (send, accept, reject) and unfollow.
- Clean separation of concerns: controllers, routes, middleware, and Mongoose models.

Features (user-facing)
- Auth: Register, Login, Get current user (`/api/auth/*`).
- Wall / Feed: Global feed with like state and pagination-ready endpoints (`/api/posts/feed`).
- Create Post: Upload image + caption (server uploads to ImageKit and stores URL).
- Post Details: View a single post, protected to owner when appropriate.
- Likes: Like / Unlike posts.
- Follow: Send follow request, accept/reject, unfollow.

