# SeatIT

SeatIT is a full-stack web application developed as part of my Master's thesis in Software Development at the IT University of Copenhagen.

The project addresses a real organizational challenge at ITU: managing employee desk allocations across departments. Prior to the project, the process relied on fragmented spreadsheets and manual communication between Facilities Management, department heads, and the Management Secretariat. SeatIT centralizes this workflow into a single platform for managing employees, desks, and workplace allocations while supporting both current and future planning.

## Features

- 🪑 Manage desk allocations and employee placements
- 👥 Register and manage employees and guests
- 📅 Plan future relocations and workplace changes
- 🗺️ Interactive floor plan visualization
- 🔍 Search employees, desks, and offices
- 📊 Generate reports to support Facilities Management

## Architecture

SeatIT is implemented as a three-tier web application consisting of:

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Database:** PostgreSQL

The frontend communicates with the backend through a REST API, while business logic is centralized in the application layer. The project emphasizes maintainable software architecture, temporal data modeling for workplace allocations, and a clear separation between presentation, application, and persistence concerns.

## Development Process

The project was developed using an agile and iterative process over six development iterations. Requirements were elicited through stakeholder interviews conducted as part of a preceding research project, and the resulting system was continuously refined through user feedback from representatives of Facilities Management and the Management Secretariat.

## Future Work

The current implementation serves as a proof of concept. Future work includes:

- Microsoft Entra ID integration for Single Sign-On
- Role-Based Access Control (RBAC)
- Integration with ITU's HR system (MindKey)
- Complete mapping of campus floor plans and workspaces

## Tech Stack

- React
- Node.js
- Express
- PostgreSQL
- REST API
- JWT Authentication

## Live Demo

🔗 **Application:** [SeatIt](https://raspi.itu.dk/~mpthesis/) (need login to manage data in the application)

## About the Project

This repository contains the implementation developed as part of my Master's thesis, where the system was designed, implemented, and evaluated in collaboration with stakeholders at the IT University of Copenhagen.

## Note
The application was designed to be used on a computer screen, and therefor responsive design was not a priority in this iteration of the solution. This would be a point for further work. 
Also, this is not a production-ready product, but serves more as a proof-of-concept. The focus was not only to fulfill user requirements, but also challenge me and my partner technically, which is reflected in the features selected for implementation. 
