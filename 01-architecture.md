# Architectural layer and step
## 1. Determine the Architectural Layer and Step
When I look at building a bicycle transportation system for our school, I find it easiest to explain it by first looking at the architectural layers from top to bottom, and then looking at the step-by-step order of how the project comes together.

Determining the Architectural Layer
Imagine a student staying in one of the halls of residence who wants to get to a morning class across campus quickly without walking long distances or getting stuck in slow movement. To make a system that supports that smoothly, I divide the work into clear layers so every part has its own job and does not get tangled up with another part.

Right at the top is the presentation layer. This is what the student, staff member, or school coordinator actually sees on their screen, whether on a phone, a laptop browser, or a simple test screen. It shows things like which campus spots have bicycles ready to use, lets someone tap to start or end a ride, and shows a quick summary of trips. This layer should not hold the core rules or talk straight to the stored records; its main job is to show clear information and pass what the user clicks down to the next layer.

Below the presentation layer is the business logic layer. This is where the actual rules of our campus bicycle system live. When a student tries to take a bicycle, this layer checks if the bicycle is free and in good shape rather than already in use or marked for repair. Once the ride starts, it marks that bicycle as taken so two students cannot claim the same bike at the exact same time, and it records when the trip began. When the student parks the bike at another point on campus and ends the ride, this layer calculates how long the trip took, checks that it was returned in a proper spot, and marks the bicycle free again for the next person. Keeping all these rules in one place means the system behaves the same way no matter what screen someone uses.

Beneath the business logic sits the data layer. Everything that needs to stay saved permanently lives here—records of registered students and staff, the list of bicycles on campus, campus pickup and drop-off points, past trip records, and notes about any bicycle that needs repair. Even if the page is refreshed or the program restarts, this layer keeps the true record of where things stand so nothing gets lost.

Beside those main layers is the integration layer. This handles anything outside our main system that helps it run better on campus, such as campus map details showing paths between hostels, faculties, and common areas, school login checks, or simple reminders when a bicycle has been out for a long time. Keeping outside connections separated means if a map layout or extra tool changes, our main bike trip rules do not break.

At the base of everything is the infrastructure layer. This is simply where the project files live, run, and get shared—our GitHub repository, the local setup on our computer or server, configuration settings, and the basic checks that make sure the project runs when someone else opens it.

### Determining the Step
While the layers show how the system is built inside, the step shows where we are in the process and what comes first, second, and third.

- The first step is understanding the problem and what the system needs to do. Here, I focus on why bicycles make sense around school—saving time between hostels, classrooms, and campus hubs, cutting down on tiring long walks, and offering a practical way to move around—and I list who uses it and what basic actions matter most.

- The second step is planning the layers and structure. Before writing serious code, I decide what each layer owns so the interface, the trip rules, and the stored data each have clean boundaries.

- The third step is shaping the data and user actions. I decide what details a bicycle, a campus spot, a user, and a trip need to hold, and what actions a user can take, like checking available bikes, starting a trip, ending a trip, or reporting a fault.

- The fourth step is building the project piece by piece. Usually, it makes sense to set up the data structure first, build the backend rules and routes next, and connect the screen interface after that so each part rests on something that already works.

- The fifth step is testing how it holds up. I try normal actions as well as tricky ones—like trying to borrow a bike when none are free, entering incomplete details, or ending a ride at another spot—to see if the rules handle real situations properly.

- The sixth step is organizing the repository and submitting on GitHub. I clean up the files, write a clear README explaining the layers, backend parts, and setup steps, and push the commits so everything is easy to read and run.

## 2. Define the Components of the Backend
Once someone clicks something on the screen, the backend is what does the heavy lifting behind the scenes. Instead of putting everything into one messy block of code, I break the backend into clear parts that work together.

- The first part is the request routing layer. Whenever the frontend asks for something—like listing available bicycles near a hostel, starting a ride, ending a ride, or checking past trips—this part receives the request first. It checks that the basic information sent over is valid and sends the request to the right place without exposing internal code directly.

- The second part is user verification and access control. Because bicycles around a school are shared, we need to know who is making a request and what they are allowed to do. A student or staff user should be able to see available bikes, start and finish their own ride, and report a problem if a brake feels weak or a tire is flat. An admin or coordinator, on the other hand, should be able to add new bicycles, mark damaged bikes out for repair, or update campus drop-off points.

- The third part is the core trip and bike service, which holds the main logic of the backend. When a ride starts, it checks availability, updates the bicycle status from available to in use, and creates a trip record with the start time. When a ride ends, it sets the end time, calculates the duration, updates the bicycle status back to available, and records where the trip finished. Putting this logic in its own dedicated service keeps the rules tidy and easy to update if school guidelines change.

- The fourth part is the data access layer. Rather than writing raw database commands all over the trip logic, this part gives clean helper functions—like fetching available bicycles, saving a new trip, or updating a bicycle's status. If the way data is queried changes later, the main trip rules do not have to be rewritten from scratch.

- The fifth part is the database itself. This is where bicycles, campus zones, users, trip logs, and maintenance reports are stored in an organized way so the system always has accurate records even after a restart.

- The sixth part is background tasks and outside connections, which is useful when the system grows. For example, it can check for rides that have gone on past the usual time, gather simple daily trip counts to see which campus routes are busiest at different hours, or connect with campus map and notification tools without slowing down normal ride requests.

## 3. Explain Why You Chose the Technology
When picking tools for this project, I wanted choices that fit a school bicycle system well, are straightforward to build and test on a normal laptop, and make sense if the project grows later.

For the backend framework, using a clean, widely used web setup—such as Python with FastAPI or Flask, or Node.js with Express—works well because it lets me build clear routes and handle requests without a lot of heavy setup. It has strong documentation, makes input checking manageable, and is easy for a lecturer or teammate to clone from GitHub and run locally. If the project includes more data summaries or trip stats around campus, Python fits nicely; if everything stays tightly aligned with JavaScript on the front end, Express is very natural.

For the database, a relational option—such as SQLite for keeping local setup simple or PostgreSQL for stronger multi-user handling—matches how this data behaves. Bicycles, campus points, users, and trips are closely connected, and a relational structure helps keep those links consistent so two people do not end up claiming the same bike at the exact same moment or leaving broken records behind. SQLite is great when I want zero complicated database installation during school testing and grading, while PostgreSQL is a strong step up when handling more simultaneous users and heavier data.

For login security and access checks, using standard practices like hashed passwords and token or session checks keeps accounts safe and stops random requests from changing ride states or admin records. Even on a school project, basic protection shows care for how real users interact with the system.

Finally, using Git and GitHub together with environment variables keeps the work organized and safe. Git and GitHub track every change step by step so it is easy to see how the project progressed and easy to submit cleanly. Putting settings like database paths or secret keys inside an environment file rather than hardcoding them into the source code keeps sensitive details out of the repository while letting anyone following the README run the project smoothly.
