# 🛍️ Product Listing & Form System (Next.js App)

This is a modern web application built using **Next.js (App Router)** with a focus on **clean UI, performance, and user experience**.

The project includes a fully functional **product listing system** along with a **validated user form**, enhanced with modern UI/UX features.

---

## 🚀 Features

### 🛒 Product Listing System
- Fetch products dynamically from API
- Responsive product grid layout
- Advanced filtering:
  - 🔍 Search
  - 📂 Category
  - ⭐ Rating
  - 💰 Price
- Sorting options:
  - Price (Low → High)
  - Price (High → Low)
  - Name (A → Z)
  - Top Rated

---

### 🎨 Custom UI Components
- Custom Select Dropdown (no native `<select>`)
- Product Card Component
- Filter Sidebar & Mobile Drawer
- Reusable UI structure

---

### ⚡ Skeleton Loading (UX)
- Product card skeleton loader
- Dark theme shimmer effect
- Improves perceived performance

---

### 📱 Responsive Design
- Desktop sidebar filters
- Mobile filter drawer
- Fully responsive layout

---

## 🧾 Form System (Formik + Yup)

A complete user form built using:
- **Formik** (form management)
- **Yup** (validation)

### ✍️ Fields:
- Full Name
- Email
- Phone Number
- Password

### ✅ Validation:
- Required fields
- Email format validation
- Strong password rules
- Inline error messages

---

### 🔐 Password Features
- Show / Hide password toggle 👁️
- SVG-based icon
- Clean UX

---

### 🚀 Form UX Enhancements
- Submit button disabled until valid
- Loading spinner during submission
- Prevents multiple submissions

---

### 🔔 Toast Notifications
Integrated with **react-hot-toast**:
- Success message on submit
- Auto close after 2–3 seconds
- Styled for dark UI

---

### 🪟 Modal System
- "Contact Us" button in Hero section
- Opens modal
- Form rendered inside modal
- Auto closes after submission

---

## 🧠 Tech Stack

- **Next.js (App Router)**
- **TypeScript**
- **Tailwind CSS**
- **Formik**
- **Yup**
- **React Hot Toast**

---

## 📦 Installation

```bash
npm install

📁 Project Structure

app/
 ├── page.tsx
 ├── layout.tsx
components/
 ├── ProductListingPage.tsx
 ├── UserForm.tsx
 ├── ProductsSkeleton.tsx
api/
 ├── products.ts