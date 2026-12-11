# AI-Powered Job Portal
## Product Requirements Document (PRD)

**Version:** 1.0  
**Project Type:** Full Stack Web Application with AI Integration  
**Architecture:** Modular Monolith + Separate AI Microservice  
**Status:** Development Planning

---

# 1. Project Overview

The AI-Powered Job Portal is a web-based recruitment platform that connects job seekers with recruiters and organizations.

The platform allows job seekers to discover relevant opportunities, manage their profiles, upload resumes, apply for jobs, and track their applications.

Recruiters can create company profiles, publish job openings, manage applications, shortlist candidates, and use AI-powered tools to identify suitable candidates.

Administrators manage users, recruiters, job listings, subscriptions, payments, and platform activities.

The platform also integrates Artificial Intelligence and Natural Language Processing to analyze resumes, extract skills, calculate resume-job similarity, and recommend relevant jobs.

# 2. Project Objectives

1. Build a centralized job recruitment platform.
2. Provide an intuitive job search and application experience.
3. Enable recruiters to manage job postings and candidates.
4. Implement secure authentication and role-based authorization.
5. Develop scalable REST APIs using Node.js and Express.
6. Design an efficient MongoDB database.
7. Integrate an AI-powered resume matching system.
8. Implement paid recruiter subscriptions and featured job listings.
9. Build dashboards for job seekers, recruiters, and administrators.
10. Deploy the application using production-ready practices.

# 3. Target Users

## 3.1 Job Seeker

A person searching for employment opportunities.

Responsibilities:
- Register and authenticate.
- Create and update a professional profile.
- Upload and manage resumes.
- Search and filter job listings.
- Apply for jobs.
- Track application status.
- Receive relevant job recommendations.
- View AI-based resume matching results.

## 3.2 Recruiter

An individual or organization looking to hire candidates.

Responsibilities:
- Register as a recruiter.
- Create a company profile.
- Create and manage job postings.
- View applicants.
- Filter and shortlist candidates.
- Update application statuses.
- View AI-based candidate matching results.
- Purchase subscription plans.
- Promote job listings.

## 3.3 Administrator

The person responsible for managing the platform.

Responsibilities:
- Manage job seekers and recruiters.
- Approve, reject, or suspend job postings.
- Manage reported listings.
- Manage subscription plans.
- Monitor payments.
- View platform analytics.
- Manage user accounts and platform settings.

# 4. Functional Requirements

## 4.1 Authentication Module

- User registration.
- Login and logout.
- Password hashing using bcrypt.
- JWT access token.
- Refresh token management.
- Forgot password.
- Reset password.
- Email verification.
- Role-based access control.
- Protected routes.
- Account status management.

## 4.2 Job Seeker Module

- Create and update profile.
- Add education details.
- Add work experience.
- Add technical and professional skills.
- Upload resume in PDF format.
- Manage multiple resumes.
- View saved jobs.
- Apply for jobs.
- Withdraw applications.
- View application history.
- Track application status.
- View AI job recommendations.

## 4.3 Recruiter Module

- Create and manage company profile.
- Create job postings.
- Edit and delete job postings.
- Publish and close job openings.
- View applicants.
- Search and filter candidates.
- Shortlist candidates.
- Reject applications.
- Update application status.
- View job performance analytics.

## 4.4 Job Management Module

Each job posting should contain:

- Job title.
- Job description.
- Company.
- Job category.
- Required skills.
- Experience level.
- Employment type.
- Work location.
- Salary range.
- Application deadline.
- Number of vacancies.
- Job status.

Supported employment types:
- Full-time.
- Part-time.
- Internship.
- Contract.
- Remote.

## 4.5 Job Search Module

- Search by job title.
- Search by company.
- Filter by location.
- Filter by salary.
- Filter by experience.
- Filter by employment type.
- Filter by required skills.
- Sort by newest jobs.
- Pagination.
- Save jobs.
- Recently viewed jobs.

## 4.6 Application Management Module

Application workflow:

1. Job seeker selects a job.
2. Job seeker submits an application.
3. Backend validates application eligibility.
4. Application is saved in MongoDB.
5. Recruiter receives notification.
6. Recruiter reviews the application.
7. Recruiter updates application status.
8. Job seeker receives an update.

Application statuses:

- Applied.
- Under Review.
- Shortlisted.
- Interview Scheduled.
- Selected.
- Rejected.
- Withdrawn.

Prevent duplicate active applications for the same user and job.

## 4.7 AI/ML Module

AI functionality will be implemented using a separate Python FastAPI service.

Features:

### Resume Parsing
- Extract text from PDF resumes.
- Identify candidate information.
- Extract education.
- Extract experience.
- Extract technical skills.
- Extract certifications and projects.

### Resume-Job Matching
- Compare resume skills with job requirements.
- Calculate semantic similarity.
- Identify matching skills.
- Identify missing skills.
- Generate a match score.

### Job Recommendations
- Analyze candidate skills and preferences.
- Find relevant job opportunities.
- Rank jobs based on relevance.

### Recruiter Candidate Matching
- Compare applicant resumes with job requirements.
- Rank candidates based on job relevance.
- Provide explainable matching information.

AI results should be treated as decision-support information, not automatic hiring decisions.

## 4.8 Payment Module

Payment gateway: Razorpay.

Features:
- Recruiter subscription plans.
- Free and paid plans.
- Featured job posting purchases.
- Create payment orders.
- Verify payment signatures.
- Handle payment webhooks.
- Maintain transaction history.
- Manage subscription status.
- Handle failed and refunded payments.

Payment verification must happen on the backend.

## 4.9 Notification Module

- Application confirmation.
- Application status updates.
- New job recommendations.
- Recruiter application notifications.
- Subscription notifications.
- Payment confirmation.

## 4.10 Admin Module

- User management.
- Recruiter management.
- Job listing management.
- Job moderation.
- Report management.
- Payment monitoring.
- Subscription management.
- Dashboard analytics.

# 5. Non-Functional Requirements

## Performance
- Efficient database queries.
- Pagination for large datasets.
- Proper indexing.
- Optimized frontend loading.
- AI processing should not block normal API requests.

## Security
- Password hashing.
- Secure token handling.
- Role-based authorization.
- Input validation.
- Rate limiting.
- CORS configuration.
- Protection against NoSQL injection.
- Secure file upload validation.
- Payment signature verification.

## Scalability
- Modular backend architecture.
- Separate AI service.
- Background processing for lengthy tasks.
- Database query optimization.
- Stateless API design where practical.

## Reliability
- Centralized error handling.
- Structured logging.
- Database backups.
- Retry handling for external services.
- Payment webhook idempotency.

## Maintainability
- Modular folder structure.
- Reusable components.
- Consistent API response format.
- Environment-based configuration.
- Automated testing.
- Technical documentation.

# 6. Technology Stack

## Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Context API

## Backend
- Node.js
- Express.js
- Mongoose
- JWT
- Bcrypt
- Zod or express-validator

## Database
- MongoDB
- MongoDB Atlas

## AI/ML
- Python
- FastAPI
- PyMuPDF
- spaCy
- Scikit-learn
- Sentence Transformers
- LLM API

## Payments
- Razorpay

## Development Tools
- Git
- GitHub
- Postman
- VS Code
- Docker

# 7. Core Database Collections

1. users
2. jobseekerprofiles
3. recruiterprofiles
4. companies
5. jobs
6. applications
7. resumes
8. savedjobs
9. subscriptions
10. payments
11. notifications
12. reports

AI analysis records can initially be stored as part of resume or application-related records, with a separate collection introduced if the data volume and querying needs justify it.

# 8. Main Application Workflows

## Job Seeker Workflow

Registration → Email Verification → Login → Profile Setup → Resume Upload → Job Search → Job Details → Apply → Track Application → Receive Notifications.

## Recruiter Workflow

Registration → Email Verification → Company Setup → Login → Subscription Selection → Payment → Create Job → Manage Applicants → Shortlist Candidates → Update Status.

## Admin Workflow

Admin Login → Dashboard → Manage Users → Moderate Jobs → Manage Reports → Monitor Payments → View Analytics.

# 9. MVP Scope

The first working release will include:

- Authentication and authorization.
- Job seeker profiles.
- Recruiter and company profiles.
- Job creation and management.
- Job search and filtering.
- Job applications.
- Resume uploads.
- Basic recruiter dashboard.
- Basic admin management.

# 10. Advanced Features

These features will be implemented after the MVP:

- AI resume parsing.
- AI resume-job matching.
- AI job recommendations.
- AI candidate ranking.
- Recruiter subscriptions.
- Featured job payments.
- Advanced analytics.
- Email notifications.
- Real-time notifications.
- Advanced reporting.

# 11. Project Success Criteria

The project will be considered successful when:

1. All three user roles can use their authorized functionality.
2. Users can register, authenticate, and manage profiles.
3. Recruiters can create and manage jobs.
4. Job seekers can search and apply for jobs.
5. Application status tracking works correctly.
6. Resume uploads and parsing work reliably.
7. AI matching produces meaningful and explainable results.
8. Payment verification and webhook processing work securely.
9. Core APIs have automated tests.
10. The application is deployed and documented.

---

**End of PRD – Version 1.0**