# FixMyCampus – Campus Issue Reporter

FixMyCampus is a campus issue reporting platform developed using Next.js and React. It allows students to report campus problems, track complaint progress, and helps administrators manage and resolve reported issues.

## Features

### Student Features
- Student login and dashboard.
- Submit campus complaints.
- Select complaint categories.
- Add issue title, description, and location.
- Attach photos of reported issues.
- Generate a unique complaint ID.
- Track complaint status.
- View previous complaints.

### Admin Features
- Admin dashboard with complaint statistics.
- View all submitted complaints.
- Search and filter complaints.
- Update complaint status.
- Assign priorities to complaints.
- View individual complaint details.
- Monitor pending, ongoing, and resolved complaints.

### AI-Powered Features
- AI-based complaint categorization.
- Intelligent priority recommendations.
- Automatic complaint summarization.
- Duplicate complaint detection.
- AI-generated resolution suggestions.

### Additional Features
- Responsive design for mobile and desktop.
- Interactive dashboard with charts.
- Form validation.
- LocalStorage-based data persistence.
- Context API for shared complaint data.
- Multilingual support (planned).

## Technologies Used

- **Framework:** Next.js
- **Frontend:** React.js
- **Language:** JavaScript
- **Styling:** Tailwind CSS
- **State Management:** React Hooks and Context API
- **Storage:** Browser LocalStorage
- **Icons:** Lucide React
- **Charts:** Recharts
- **AI Integration:** Gemini AI (planned)
- **Deployment:** Vercel (planned)

## Project Folder Structure

```text
fixmycampus/
│
├── public/
│   └── Static assets such as images and icons
│
├── src/
│   │
│   ├── app/
│   │   ├── layout.js
│   │   ├── page.js
│   │   ├── globals.css
│   │   │
│   │   ├── login/
│   │   │   └── page.js
│   │   │
│   │   ├── student/
│   │   │   └── page.js
│   │   │
│   │   ├── report/
│   │   │   └── page.js
│   │   │
│   │   ├── track/
│   │   │   └── page.js
│   │   │
│   │   ├── admin/
│   │   │   └── page.js
│   │   │
│   │   ├── complaint/
│   │   │   └── [id]/
│   │   │       └── page.js
│   │   │
│   │   └── components/
│   │       ├── Navbar.js
│   │       ├── Sidebar.js
│   │       ├── ComplaintCard.js
│   │       ├── StatusBadge.js
│   │       └── ProtectedRoute.js
│   │
│   ├── context/
│   │   └── ComplaintContext.js
│   │
│   └── services/
│       └── aiService.js
│
├── package.json
└── README.md
```

## Folder and File Description

### 1. public/
Stores static assets used throughout the application, such as images, logos, and icons.

### 2. src/app/
Contains the main application pages and routing structure.

| File / Folder | Purpose |
|---|---|
| `layout.js` | Defines the common application layout and providers. |
| `page.js` | Displays the home page. |
| `globals.css` | Contains global styling and Tailwind CSS. |
| `login/page.js` | Handles the login interface. |
| `student/page.js` | Displays the student dashboard. |
| `report/page.js` | Provides the complaint submission form. |
| `track/page.js` | Allows students to track complaints. |
| `admin/page.js` | Displays the admin dashboard and management features. |
| `complaint/[id]/page.js` | Displays individual complaint details using its ID. |

### 3. src/app/components/
Contains reusable UI components used across different pages.

| Component | Purpose |
|---|---|
| `Navbar.js` | Navigation bar for the application. |
| `Sidebar.js` | Sidebar navigation for dashboards. |
| `ComplaintCard.js` | Displays complaint information in card format. |
| `StatusBadge.js` | Displays complaint status with visual indicators. |
| `ProtectedRoute.js` | Provides demo-level access control for protected pages. |

### 4. src/context/
Contains shared application state.

- `ComplaintContext.js` – Manages complaint data and provides shared functions using React Context API. It also handles LocalStorage persistence.

### 5. src/services/
Contains service-related logic.

- `aiService.js` – Handles AI-related operations such as complaint classification, priority suggestions, and summarization. 

## Installation and Setup

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the Project Folder

```bash
cd fixmycampus
```

### Step 3: Install Dependencies

```bash
npm install
npm install lucide-react recharts
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

Visit:

```text
http://localhost:3000
```

## Complaint Categories

- Infrastructure
- Electricity
- Water Supply
- Cleanliness
- Technology
- Other

## Complaint Status

- **Pending:** Complaint has been submitted and is awaiting action.
- **In Progress:** Complaint is currently being addressed.
- **Resolved:** Reported issue has been resolved.

## Future Enhancements

- Integration with a secure backend and database.
- Secure user authentication.
- Gemini AI integration.
- Email and notification system.
- Photo upload and storage.
- Multilingual interface.
- Live deployment.

## Project Objective

To provide a simple and efficient digital platform for reporting, tracking, and managing campus issues while improving communication between students and campus administrators.

---

**Project Name:** FixMyCampus  
**Tagline:** Report Issues. Track Progress. Improve Campus.