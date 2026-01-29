Startup Benefits & Partnerships Platform

A specialized platform designed for startup founders and indie hackers to access exclusive SaaS deals and perks. This project demonstrates a full-stack implementation using Next.js, Node.js, and MongoDB.

1. End-to-End Application Flow

The application follows a classic request-response cycle between a decoupled frontend and backend:

User Interaction: Users land on a high-fidelity animated landing page built with Next.js and Three.js.

Access Control: Users must register and log in to view specific deal details or claim benefits.

Data Retrieval: The frontend fetches deal data from the Express.js REST API.

Claim Process: When a user claims a deal, the backend validates eligibility, creates a record in MongoDB, and the UI updates the claim status on the User Dashboard.

2. Authentication and Authorization Strategy

JWT-Based Auth: Secure authentication is handled via JSON Web Tokens (JWT).

Statelessness: The backend does not store sessions; it validates the token sent in the Authorization header for every protected request.

Password Security: All user passwords are encrypted using Bcrypt with a salt round of 10 before being stored in the database.

Verification Gate: The system uses a specific isVerified boolean on the User model to differentiate between basic users and verified founders.

3. Internal Flow of Claiming a Deal

Validation: The backend first checks if the deal exists and if the user has already claimed it.

Verification Check: If the deal is marked as isLocked, the backend verifies if user.isVerified is true.

Rejection: If an unverified user attempts to claim a locked deal, the server returns a 403 Forbidden status.

Persistence: Upon successful validation, a new document is created in the claims collection, referencing both the User and Deal ObjectIDs.

4. Interaction between Frontend and Backend

REST API: Communication occurs via standard RESTful endpoints using JSON payloads.

CORS Management: The Express backend is configured with CORS middleware to specifically allow requests from the Next.js origin (http://localhost:3000).

State Syncing: The frontend uses localStorage to persist the JWT and user metadata, ensuring the user remains logged in during page refreshes.

5. Known Limitations

Manual Verification: Currently, the isVerified status of a user must be updated manually in the database to unlock premium deals.

Single-State Status: The claim status is currently a static enum (pending/approved) without a full administrative workflow for rejection or feedback.

6. Improvements for Production Readiness

API Rate Limiting: Implement express-rate-limit to prevent brute-force attacks on authentication routes.

Data Validation: Integrate a library like Zod or Joi for stricter schema validation on the backend.

Secure Cookies: Transition from localStorage to HttpOnly cookies for storing JWTs to mitigate XSS risks.

Cloud Storage: Use AWS S3 or Cloudinary for hosting partner logos rather than local assets.

7. UI and Performance Considerations

Motion Design: High-quality animations are implemented using Framer Motion, including page transitions and micro-interactions for buttons.

3D Visuals: A Three.js (React Three Fiber) component is used in the hero section to provide a premium SaaS aesthetic.

Skeleton Screens: To prevent layout shift, skeleton loaders are displayed while the Dashboard and Deals data are being fetched.

Next.js App Router: Utilized for optimized routing and faster initial page loads.