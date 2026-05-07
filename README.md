# AI-Powered Media SaaS

An intelligent, full-stack media management platform designed to automate and streamline image and video processing for content creators. Built with Next.js 14, this application leverages Cloudinary's AI-driven transformations for on-the-fly media compression and format conversion, powered by a Neon Serverless Postgres database.

## 🚀 About the Project

### Why This Project Was Made
Content creators, marketers, and developers often struggle with the tedious tasks of compressing large video files and manually cropping images to fit the specific aspect ratios of various social media platforms (Instagram, Twitter, Facebook). This project was created to provide a unified SaaS solution that eliminates manual media formatting and streamlines asset management.

### What Problem It Solves
- **Media Bloat:** Automatically compresses large video files without perceptible quality loss using AI algorithms via Cloudinary, saving storage and bandwidth.
- **Social Media Fragmentation:** Provides a one-click tool to auto-crop and reformat a single image into optimal dimensions for different social media platforms using content-aware cropping.
- **Access Control:** Ensures user media operations are securely tied to authenticated accounts.

## 🛠 Tech Stack

| Technology | Purpose | Why & How It's Used |
| --- | --- | --- |
| **Next.js 14 (App Router)** | Full-Stack Framework | **Why:** Provides excellent SEO, Server Components for reduced client payload, and built-in API routes avoiding the need for a separate backend server.<br>**How:** Manages routing (app directory), server-side rendering, and API endpoints (app/api). |
| **TypeScript** | Language | **Why:** Adds static typing to JavaScript, catching errors at compile time and improving developer experience and code maintainability.<br>**How:** Used across all files for strict type definitions and robust interfaces. |
| **Clerk** | Authentication | **Why:** Offers a secure, drop-in authentication solution with pre-built UI components and middleware integration, saving weeks of custom auth development.<br>**How:** Secures protected routes via `middleware.ts` and manages user sessions (`auth()` in API routes). |
| **Prisma ORM** | Database Access | **Why:** Provides a type-safe database client. Its schema definition language makes database modeling intuitive and migrations predictable.<br>**How:** Interacts with NeonDB to perform CRUD operations on video metadata (e.g., `db.video.create`, `db.video.findMany`). |
| **NeonDB (PostgreSQL)** | Serverless Relational Database | **Why:** A highly scalable, serverless Postgres database that separates compute and storage. It scales to zero when inactive, saving costs, and provides instant branching.<br>**How:** Acts as the primary data store for the application, maintaining the `Video` model (IDs, titles, sizes, publicIds, durations). |
| **Cloudinary** | Media Storage & Processing | **Why:** Acts as the backbone for media storage with powerful on-the-fly AI API transformations.<br>**How:** Used via `cloudinary.uploader.upload_stream` for video compression (`quality: "auto"`) and `<CldImage>` for responsive, AI-cropped image rendering. |
| **Tailwind CSS & DaisyUI** | Styling | **Why:** Tailwind enables rapid UI iteration via utility classes. DaisyUI provides beautiful, accessible, and theme-able pre-built components.<br>**How:** Applied via `className` for modern, responsive layouts and elegant component styling. |

### Packages Used & Why
- **`@clerk/nextjs`**: Clerk's official Next.js SDK for authentication and user management components.
- **`@prisma/client` & `@prisma/adapter-pg`**: The Prisma Client for database queries and the PostgreSQL adapter.
- **`cloudinary` & `next-cloudinary`**: The Cloudinary Node.js SDK for backend uploads and Next.js components (`CldImage`, `CldVideoPlayer`) for optimized frontend rendering.
- **`pg`**: The PostgreSQL client for Node.js, required by Prisma.
- **`lucide-react`**: For beautiful, consistent, and customizable SVG icons used throughout the UI.
- **`axios`**: Simplified client-side HTTP requests to our Next.js API routes.
- **`dayjs`**: Lightweight utility for parsing, validating, manipulating, and formatting timestamps.
- **`filesize`**: Used to convert raw bytes (e.g., from Cloudinary or file uploads) into human-readable strings (KB, MB) for the dashboard.
- **`daisyui`**: A plugin for Tailwind CSS that provides pre-built, semantic UI components (buttons, inputs, cards) to speed up development.

## 🗺 Application Routes & Implementation

### Frontend (User Interface)
- **`/` (Public)**: The landing page introducing the SaaS, styled with a modern, dark-themed aesthetic.
- **`/sign-in` & `/sign-up` (Public)**: Authentication flows powered by Clerk's ready-to-use `<SignIn />` and `<SignUp />` components.
- **`/home` (Protected)**: The user dashboard. It fetches from the `/api/videos` endpoint to display a grid of compressed videos using `<VideoCard />`, showcasing original vs. compressed sizes.
- **`/video-upload` (Protected)**: A form capturing a video file, title, and description. Manages upload state, byte conversion, and POST requests to the backend.
- **`/social-share` (Protected)**: Allows users to upload an image and preview it in multiple social media formats (Instagram 1:1, Twitter 16:9, etc.). Utilizes `next-cloudinary`'s `<CldImage>` to dynamically request cropped versions from Cloudinary's CDN.

### Backend API Routes
- **`POST /api/video-upload`**: Protected route. Receives a `multipart/form-data` payload, validates the Clerk session, buffers the video, streams it to Cloudinary for AI compression, and saves the metadata to NeonDB via Prisma.
- **`POST /api/image-upload`**: Protected route. Handles raw image uploads to Cloudinary for the social share feature, returning the `publicId` to the frontend.
- **`GET /api/videos`**: Public API route (often used internally by authenticated views). Queries NeonDB via Prisma to return a list of all processed videos, ordered by creation date.
- **`/api/videos/[id]`**: Dynamic route for handling specific video operations (fetching details, updates, deletions).

## 🔄 Full Lifecycle: Task Operations

### 1. Video Upload & AI Compression Lifecycle
1. **Authentication Gate:** User navigates to `/video-upload`. Next.js Middleware verifies the Clerk session token. Redirects to `/sign-in` if invalid.
2. **Client Submission:** User selects an `.mp4` file and submits. The frontend calculates the original file size and sends a `multipart/form-data` POST request to `/api/video-upload`.
3. **Backend Validation:** The API route verifies the user's `userId` via Clerk's `auth()`. It checks for Cloudinary credentials and extracts the file from the request.
4. **Buffer Conversion & Streaming:** The file is converted into an ArrayBuffer and then a Node.js `Buffer`. It's passed to Cloudinary's `upload_stream`.
5. **AI Processing:** Cloudinary processes the stream with transformations (`quality: "auto", fetch_format: "mp4"`), analyzing the video and compressing it heavily while maintaining visual fidelity.
6. **Database Write:** Upon successful Cloudinary upload, the API receives a `public_id`, `bytes` (compressed size), and `duration`. It uses Prisma (`db.video.create`) to securely save this metadata into NeonDB.
7. **Client Response:** The API returns the database record. The frontend updates the UI and redirects the user back to `/home` to see their new compressed video.

### 2. Social Media Image Cropping Lifecycle
1. **Upload Initiation:** Authenticated user selects an image on `/social-share`.
2. **Raw Upload:** The frontend POSTs the image to `/api/image-upload`. The backend authenticates the request and uploads the raw image to Cloudinary, returning the `publicId`.
3. **Format Selection:** The user selects a target social media format (e.g., Instagram Square 1:1).
4. **Dynamic Request:** The frontend uses Next-Cloudinary's `<CldImage>` component with the returned `publicId`. It passes properties like `width`, `height`, `crop="fill"`, and `gravity="auto"`.
5. **AI Cropping:** Cloudinary's CDN intercepts the request, uses AI to detect the subject of the image (gravity="auto"), and dynamically crops it to the exact dimensions requested without losing the subject.
6. **Download:** The user can instantly download the perfectly cropped, platform-ready asset.

## ☁️ Deployment

This application is seamlessly deployed on **Vercel**. 

**Why Vercel?**
- **Zero-Config Next.js:** Vercel natively understands the App Router, Server Components, and API routes without manual configuration.
- **Serverless APIs:** The `/api/*` routes are automatically deployed as secure, scalable Serverless Functions that execute on-demand, keeping hosting costs strictly tied to usage.
- **Edge Network:** Assets and static pages are cached on Vercel's global Edge Network, ensuring ultra-fast load times for users worldwide.
- **CI/CD Integration:** Integrates flawlessly with GitHub. Every push to the main branch triggers an immutable build and deployment.
- **NeonDB & Clerk Synergies:** Vercel allows easy integration of environment variables from third-party providers like Clerk and NeonDB, ensuring a highly scalable, serverless architecture from end-to-end.

---
*This README is designed to be interview-ready, demonstrating deep architectural decisions, focusing on modern web performance, serverless database integration, secure user authentication, and efficient third-party AI API usage.*