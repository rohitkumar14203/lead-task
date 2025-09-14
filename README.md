# 🧪 Lead Management Module (Frontend Only)

This project is a **Lead Management Module** built with **React and Tailwind CSS**.  
It allows users to **add, search, filter, and manage leads** efficiently through a clean and responsive UI.  

The focus of this implementation is on the **Frontend only**.  
It demonstrates component-driven architecture, form handling with validations, responsive design, and basic data management features such as sorting and filtering.

------------------------------------------------------------------------

## 🚀 Features Implemented

-   **Lead Capture Form**
    -   Fields: Name, Email, Phone, Status, Qualification, Interest
        Field, Source, Assigned To
    -   Validations (e.g., required fields, email format, phone number)
-   **Lead List Table**
    -   Displays all submitted leads with columns like Name, Contact,
        Status, Qualification, Interest, Source, Assigned To, and Last
        Updated
    -   Sorting support on all columns
-   **Search & Filter**
    -   Search leads by name or contact
    -   Advanced filters with AND/OR matching
-   **Add Lead Modal**
    -   Popup form to add new leads
-   **Responsive Design**
    -   Fully responsive using Tailwind CSS
-   **Component Structure**
    -   Clear separation of components (Form, Modal, Table, Filters)

------------------------------------------------------------------------

## 📂 Folder Structure

    src/
     ├── components/
     │    ├── AddLeadModal.jsx
     │    ├── LeadsFilter.jsx
     │    └── ...
     ├── pages/
     │    └── LeadsPage.jsx
     ├── App.jsx


------------------------------------------------------------------------

## 🛠 Tech Stack

-   React (with Hooks)
-   Tailwind CSS
-   Lucide React (icons)

------------------------------------------------------------------------

## ⚡ How to Run Locally

1.  Clone this repo

    ``` bash
    git clone <repo-url>
    cd lead-task
    ```

2.  Install dependencies

    ``` bash
    npm install
    ```

3.  Run the development server

    ``` bash
    npm run dev
    ```

