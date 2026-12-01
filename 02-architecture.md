# Shape of system decision
Shape-of-System Decision
Decision: Mobile application with a client-server architecture.

Reason:
The system will be developed primarily as a mobile app because students should be able to book bicycles directly from their smartphones.

The mobile application will communicate with a central server, which will process bookings, manage users, check bicycle availability and store information.

The system will have three main parts:
- Frontend: The mobile application students interact with.
- Backend: Handles bookings, user accounts and bicycle availability.
- Database: Stores all application information.
- A. Frontend (Mobile Application)

The frontend is the part of the application that students and administrators will interact with. It will provide a simple and user-friendly interface.

Students will be able to:
- Create an account and log in.
- View available bicycles.
- Check bicycle availability.
- Select a bicycle and make a booking.
- Choose their preferred booking time.
- View their booking history.
- Cancel a booking when necessary.
- Receive booking confirmations and notifications.
B. Backend (Server-Side System)

The backend will handle the main operations of the application. It will receive requests from the mobile application, process them and send appropriate responses.

Its responsibilities will include:
- Managing student accounts and authentication.
- Processing bicycle booking requests.
- Checking whether a bicycle is available before confirming a booking.
- Preventing two students from booking the same bicycle for overlapping periods.
- Managing booking cancellations.
- Updating bicycle availability.
- Managing administrator activities.
C. Database

The database will store all important information required for the system to function properly.

This information will include:
- Student registration details.
- Bicycle identification numbers.
- Bicycle availability and status.
- Booking records.
- Booking dates and times.
- Payment records, if payment is included.
- Administrator information.
Why we chose this system architecture

We chose the client-server architecture because it allows multiple students to access the application at the same time while sharing information from a central database.

For example, when one student successfully books a bicycle, the system updates its availability. Other students accessing the application will then see that the bicycle is no longer available for that booking period.

This architecture will also make it easier to maintain, update and expand the application in the future without requiring every student to install a completely different system.
# Database Decision and How We Plan to Host It
Decision: We will use PostgreSQL as our database management system and Supabase as our cloud database hosting platform.

A database is an important part of the Campus Bicycle Booking System because it stores and organizes all the information needed by the application.

We have selected PostgreSQL because it is a relational database management system that can handle structured information and relationships between different types of records.

For example, the system needs to connect students with their bookings and connect each booking with a particular bicycle. PostgreSQL allows us to organize these relationships properly.

Why we chose PostgreSQL

There are several reasons for choosing PostgreSQL:

1. Data organization: It allows us to organize information into tables, making it easier to manage student records, bicycle information and booking details.

2. Data security: It supports permissions and access controls that help protect information from unauthorized access.

3. Reliability: PostgreSQL supports transactions, helping ensure that important operations, such as confirming a booking, are completed consistently.

4. Scalability: It can support an increasing number of students, bicycles and booking records as the application grows.

5. Cost-effectiveness: PostgreSQL is open-source, meaning we do not have to pay a software licence fee to use it.

How we plan to host the database

We plan to host our PostgreSQL database using Supabase, a cloud-based backend platform.

Instead of purchasing a physical server and keeping it on campus, we will use Supabase to host and manage our database online.

Our hosting process will work as follows:
- First, we will create a Supabase project.
- Next, we will create the PostgreSQL database.
- We will create tables for students, bicycles, bookings and administrators.
- We will connect the backend of our application to the database.
- When students register, their information will be stored in the database.
- When students make bookings, the booking details will be saved and bicycle availability will be updated.
- The system will retrieve information from the database whenever students or administrators request it.
Security and backup considerations

We will implement appropriate security measures to protect the information stored in the database. These will include authentication, access permissions, secure connections and appropriate database policies.

We will also use the backup facilities available under our selected hosting plan to reduce the risk of losing important information.

Using cloud hosting will allow students to access the application from different locations on campus as long as they have an internet connection.
# Decide What to Buy and What to Build
Decision: We will adopt a combination of purchasing existing technology services and developing the main application ourselves.

For this project, we do not need to build every component from the beginning. Some technologies and services are already available and can be integrated into our system.

We will purchase or subscribe to existing services where necessary, while developing the main features that make our Campus Bicycle Booking System functional.

This approach will reduce development time, lower initial costs and allow us to concentrate on the actual purpose of the application.
#Decide What to Buy and What to Build
Decision: We will adopt a combination of purchasing existing technology services and developing the main application ourselves.

For this project, we do not need to build every component from the beginning. Some technologies and services are already available and can be integrated into our system.

We will purchase or subscribe to existing services where necessary, while developing the main features that make our Campus Bicycle Booking System functional.

This approach will reduce development time, lower initial costs and allow us to concentrate on the actual purpose of the application.
