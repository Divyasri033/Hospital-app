# 🏥 CityCare Hospital Appointment System

A full-stack hospital appointment management system that allows patients to book appointments online and doctors to manage consultations efficiently. The platform provides secure authentication, real-time appointment tracking, automated notifications, and administrative tools for doctors.

## 🚀 Project Overview

CityCare is designed to simplify the process of booking and managing medical appointments. Patients can easily schedule consultations online, while doctors can view requests, accept appointments, complete consultations, and export appointment records.

The system improves hospital workflow by organizing appointments, sending notifications, and allowing doctors to maintain both online and offline appointment records through Excel export functionality.

## 🧑‍⚕️ Key Features

### Patient Features

* User registration and login
* Secure authentication using JWT
* Book online doctor appointments
* View appointment status (requested, assigned, completed, cancelled)
* Cancel appointment requests
* Profile management

### Doctor Features

* Secure doctor login
* View incoming appointment requests
* Accept patient appointments
* Mark appointments as completed
* Access patient details and concerns
* Export appointment records to Excel
* Maintain both online and offline appointment data

### Appointment Management

* Appointment request system
* Doctor assignment workflow
* Appointment status tracking
* Automated reminder system
* Email notifications for appointment updates

### Profile System

* Patient profile information
* Doctor professional details
* Appointment history tracking
* Role-based dashboard

### Excel Export System

Doctors can export appointment data into an Excel sheet to maintain records and add offline appointments manually.

### Email Notification System

The system automatically sends emails when:

* Appointment is accepted
* Appointment is completed
* Appointment is cancelled

### Automated Reminder System (n8n)

An automated reminder workflow is implemented using **n8n** to notify patients and doctors about upcoming appointments.

**Workflow process**

1. n8n runs on a scheduled trigger.
2. It calls the backend API to fetch appointments that require reminders.
3. The system checks appointments where the reminder has not been sent.
4. Reminder emails are automatically sent to patients.
5. The appointment record is updated to mark the reminder as sent.

This automation reduces missed appointments and improves communication between patients and doctors.

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router
* Axios
* React Icons
* Responsive UI with modern design

### Backend

* Node.js
* Express.js
* JWT Authentication
* REST API architecture

### Database

* MongoDB
* Mongoose ODM

### Automation

* n8n workflow automation for appointment reminders

### Additional Libraries

* ExcelJS (Excel export functionality)
* Nodemailer (Email notifications)

## 🔐 Authentication & Security

* JWT based authentication
* Protected API routes
* Role based access (Doctor / Patient)
* Secure appointment operations

## 📊 Appointment Workflow

1. Patient books an appointment.
2. Appointment status becomes **requested**.
3. Doctor reviews and **accepts the appointment**.
4. Status changes to **assigned**.
5. Before the appointment date, **n8n sends an automated whatsapp message to both patients and dcotors**.
6. After consultation, doctor **marks appointment as completed**.

## 📁 Project Structure

```
frontend/
  src/
    components/
    pages/
    App.jsx

backend/
  models/
  routes/
  middleware/
  utils/
  server.js
```

## 💻 Installation

### Clone the repository

```
git clone https://github.com/yourusername/citycare-hospital-system.git
```

### Install backend dependencies

```
cd backend
npm install
```

### Install frontend dependencies

```
cd frontend
npm install
```

### Run backend

```
npm start
```

### Run frontend

```
npm run dev
```

## 📌 Future Improvements

* Razorpay payment integration for appointment booking
* Doctor availability scheduling
* Admin dashboard for hospital management
* Upload Excel sheet to automatically sync offline appointments
* SMS reminders for appointments

## 🎯 Purpose of the Project

This project demonstrates real-world full-stack development including authentication, database design, REST APIs, workflow automation, and modern frontend UI development applied to a healthcare appointment system.

## 👩‍💻 Author

Divya Sri

---

⭐ If you found this project helpful, consider giving it a star on GitHub.
