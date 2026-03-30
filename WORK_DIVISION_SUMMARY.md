# LMS Project - 4 Person Work Division Summary

## 👥 Team Work Assignment

### **Person 1: Authentication & User Management**

**What they work on:**

- User login and signup system
- Google Sign-In integration
- Password reset functionality
- User profile management
- Role-based access (student/educator)

**Key files to handle:**

- Backend: `authController.js`, `userController.js`, `userModel.js`, `authRoute.js`, `userRoute.js`
- Frontend: `Login.jsx`, `SignUp.jsx`, `Profile.jsx`, `EditProfile.jsx`, `ForgotPassword.jsx`

---

### **Person 2: Course & Content Management**

**What they work on:**

- Course creation and editing
- Lecture management (videos, documents)
- Admin dashboard for educators
- Course browsing and search
- Video streaming and content delivery

**Key files to handle:**

- Backend: `courseController.js`, `courseModel.js`, `lectureModel.js`, `courseRoute.js`
- Frontend: `AllCouses.jsx`, `ViewCourse.jsx`, `Dashboard.jsx`, `CreateCourse.jsx`, admin pages

---

### **Person 3: Payment & Enrollment System**

**What they work on:**

- Stripe payment integration
- Course enrollment logic
- Payment verification and processing
- Order management and tracking
- Revenue tracking for educators

**Key files to handle:**

- Backend: `paymentController.js`, `enrollController.js`, `orderModel.js`, `paymentRoute.js`, `enrollRoute.js`
- Frontend: `PaymentSuccess.jsx`, `EnrolledCourse.jsx`

---

### **Person 4: UI/UX & Review System**

**What they work on:**

- Review and rating system
- Navigation and layout components
- Home page and general UI
- Responsive design and styling
- Overall user experience

**Key files to handle:**

- Backend: `reviewController.js`, `reviewModel.js`, `reviewRoute.js`
- Frontend: `Home.jsx`, `Nav.jsx`, `Footer.jsx`, `ReviewCard.jsx`, styling and components

---

## 🔗 How They Work Together

**Person 1** provides the user authentication that **Person 2** needs for course access
**Person 2** provides the courses that **Person 3** handles payments for
**Person 4** creates the UI that everyone uses and implements the review system

## 📋 Quick Reference

| Person | Main Focus | Key Technologies                |
| ------ | ---------- | ------------------------------- |
| 1      | User Auth  | JWT, Google OAuth, bcrypt       |
| 2      | Courses    | MongoDB, Cloudinary, Multer     |
| 3      | Payments   | Stripe, Order Management        |
| 4      | UI/Reviews | React Components, Review System |

Each person works on both backend (Node.js/Express) and frontend (React) components related to their area.
