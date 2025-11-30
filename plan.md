# 26Minutes Ministry Project Plan

## Context
- **Organization**: The 26Minutes Ministry (Liberia).
- **Mission**: Empower individuals to know, live, and share the Word of God.
- **Goal**: Full stack web application (Public Website + Admin CMS).
- **Status**: Backend API completed. Frontend development starting.

## Technical Stack

### Backend (Completed)
- Node.js, Express.js
- MongoDB (Mongoose), GridFS/Multer (Base64 images)
- express-session, connect-mongo
- Authentication: Crypto (pbkdf2), Role-based (SuperAdmin, Admin)

### Frontend (In Progress)
- **Framework**: React (CRA)
- **Routing**: react-router-dom
- **Styling**: styled-components (Global Styles, Theme, per-page style files)
- **State/Cache**: localforage (Offline-first/Stale-while-revalidate pattern)
- **HTTP**: Native Fetch API (Custom wrapper with credentials)
- **Utilities**: 
  - react-icons
  - react-lazy-load-image-component (Optimized image loading)
  - react-loader-spinner
  - @emailjs/browser
- **Design**:
  - Primary: White
  - Secondary: Light Blue
  - Tertiary: Purple
  - Detailed styling: Background images, overlays, icons, diverse layouts.

## Architecture & Conventions
- **Folder Structure**:
  - `src/components`: Reusable UI (Header, Footer, inputs, etc.)
  - `src/pages`: Public and Admin page components.
  - `src/contexts`: Global state (Auth, Theme, etc.).
  - `src/services`: API wrappers and caching logic.
  - `src/styles`: Global styles and shared mixins.
  - `src/utils`: Helpers (formatting, validation).
- **Data Strategy**: 
  - On page load: `localforage.getItem(key)` -> Set State (render cached) -> `fetch(api)` -> Set State (update UI) -> `localforage.setItem(key)`.
  - Images: Lazy loaded separately where possible to prioritize text render.
- **CMS**:
  - Protected routes `/admin/*`.
  - Editable sections for all content.
  - Image uploads: Convert to Base64/FormData -> Send to backend -> DB.

## Frontend Tasks List

- [x] **1. Project Initialization & Structure**
    - [x] Clean up default CRA files.
    - [x] Create directory structure: `components`, `contexts`, `pages`, `pages/admin`, `services`, `styles`, `utils`.
    - [x] Setup `GlobalStyles` and `Theme` (Colors: White, Lt Blue, Purple).
    - [x] Configure `react-router-dom` with `MainLayout` and `AdminLayout`.

- [x] **2. Core Services & Utilities**
    - [x] Create `services/api.js`: Fetch wrapper with `credentials: 'include'`, base URL handling.
    - [x] Create `services/cache.js` or helper: Generic `fetchWithCache(url, cacheKey, setter)` implementation using `localforage`.
    - [x] Create `utils/imageHelpers.js`: Base64 conversion for uploads.

- [x] **3. Auth Implementation**
    - [x] Create `AuthContext`: `login`, `logout`, `user` state (persisted/checked via `/api/users/me`).
    - [x] Create `ProtectedRoute` component (Role-based access).
    - [x] Implement `Login` page (`/admin/login`).

- [x] **4. Shared Components**
    - [x] **Layouts**: `Header` (Public Nav), `Footer` (Public), `AdminSidebar/Nav`.
    - [x] **UI**: `Button`, `Card`, `Input`, `TextArea`, `Spinner` (using `react-loader-spinner`), `Modal` (for confirmations/edits).
    - [x] **Images**: `LazyImage` wrapper using `react-lazy-load-image-component`.

- [x] **5. Home Page**
    - [x] **Public (`/`)**:
        - [x] Hero Slideshow (4 images + text).
        - [x] Snippets: About, News, Workshops, Outreach, Donate, Gallery, Contact.
        - [x] Fetch data with caching strategy.
    - [x] **CMS (`/admin/home`)**:
        - [x] Forms to edit text/titles.
        - [x] Image uploaders for Hero (add/remove) and Snippets.

- [x] **6. About Us Page**
    - [x] **Public (`/about`)**: Sections for Bio, Mission, Vision, Goals.
    - [x] **CMS (`/admin/about`)**: Edit sections, upload images per section.

- [x] **7. News & Media Page**
    - [x] **Public (`/news`)**: Header, List of posts (pagination if needed), Post Detail view (`/news/:id`).
    - [x] **CMS (`/admin/news`)**:
        - [x] Edit Page Header.
        - [x] CRUD Posts (Title, Desc, Images).

- [x] **8. Workshops Page**
    - [x] **Public (`/workshops`)**: Header, Info Section, Posts list.
    - [x] **CMS (`/admin/workshops`)**: Edit Header, Info, CRUD Posts.

- [x] **9. Outreach Page**
    - [x] **Public (`/outreach`)**: Header, Info Section, Posts list.
    - [x] **CMS (`/admin/outreach`)**: Edit Header, Info, CRUD Posts.

- [x] **10. Team Page**
    - [x] **Public (`/team`)**: Header, Team Grid (Cards).
    - [x] **CMS (`/admin/team`)**: Edit Header, CRUD Members (Name, Pic, Role, Desc).

- [x] **11. Gallery Page**
    - [x] **Public (`/gallery`)**: Grid layout, lightbox for viewing.
    - [x] **CMS (`/admin/gallery`)**: Upload/Delete images, Add captions.

- [x] **12. Donate Page**
    - [x] **Public (`/donate`)**: Info text, Payment Buttons (PayPal/Stripe links).
    - [x] **CMS (`/admin/donate`)**: Edit text, Manage links.

- [x] **13. Contact Us Page**
    - [x] **Public (`/contact`)**: Header, Info (Address/Phone), Contact Form (EmailJS).
    - [x] **CMS (`/admin/contact`)**: Edit Header, Edit Contact Info.

- [x] **14. Users Management (SuperAdmin)**
    - [x] **CMS (`/admin/users`)**: List users, Create Admin (SuperAdmin only).

- [ ] **15. Polish & Review**
    - [ ] Styling checks (Responsiveness, Design details).
    - [ ] Verify Caching behavior (Offline checks).
    - [ ] Image loading performance.
    - [ ] Security check (Protected routes).

## Backend Tasks (Completed)
- [x] Setup & Config (Server, DB, Middleware)
- [x] Auth & Users API
- [x] Home Page API
- [x] About Page API
- [x] News API
- [x] Workshops API
- [x] Outreach API
- [x] Team API
- [x] Gallery API
- [x] Donate API
- [x] Contact API
- [x] Seeding
