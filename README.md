# El-Doctor - Chemistry Learning Platform

## Overview
El-Doctor is a modern chemistry learning platform that connects teachers and students through video lessons and study materials.

## Features

### For Admin
- Create, edit, and delete teacher accounts
- Manage teacher information
- Full system access
- Access to about page

### For Teachers
- Create, edit, and delete student groups
- Upload chemistry video lessons (direct upload or URL)
- Upload PDF study materials (direct upload or URL)
- Upload to specific groups or all groups at once
- Create, edit, and delete student accounts
- Create, edit, and delete teacher accounts
- Manage student and teacher information
- View all groups, students, and teachers
- Manage uploaded content (view, edit, delete videos and files)
- Edit passwords for students and teachers
- Add thumbnails to videos and files
- Access to about page

### For Students
- Access assigned group content
- Watch chemistry video lessons
- Download PDF study materials
- View group information
- Access to about page

## User Roles

### Admin
- Can create and manage teacher accounts
- Full system access
- Cannot be created by teachers

### Teacher
- Can create and manage student groups
- Can upload videos and files (direct or URL)
- Can create and manage student accounts
- Can upload content to all groups
- Cannot create other teacher accounts

### Student
- Can only be created by teachers
- Access to their assigned group
- View videos and download files
- Cannot create accounts

## Technical Stack
- React 18 for UI components
- TailwindCSS for modern styling
- Trickle Database for data storage
- Lucide icons for UI elements
- Embedded video player supporting YouTube, Google Drive, Vimeo

## Video Hosting
Teachers can use free services to host videos:
- YouTube (unlisted or public)
- Google Drive (shared link)
- Vimeo
- Direct MP4 URLs

Videos play directly in the platform with an embedded player. For YouTube videos:
- Videos are automatically embedded using iframe
- Students cannot access or copy the original video URL
- Ideal for unlisted educational content
- Supports YouTube, Google Drive, and Vimeo automatic embedding

## Database Structure

### ObjectTypes
- `user`: User accounts (teachers and students)
- `group`: Student groups/classes
- `video:{groupId}`: Videos assigned to specific groups
- `file:{groupId}`: PDF files assigned to specific groups

## Design
- Modern gradient-based color scheme
- Inter font family for clean typography
- Responsive card-based layouts
- Smooth transitions and hover effects