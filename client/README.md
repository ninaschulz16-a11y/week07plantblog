Week 07 Assignment - Plant as medicine blog - Antiqua Apothecary

Antiqua Apothecary is a plant-focused web application designed to provide users with information about various medicinal plants. Users can browse a collection of plants, view detailed information about each entry, filter plants by category (such as leaf, root, or flower), and leave comments on individual plant pages.

The aim of this project was to build a functioning full-stack application using React for the frontend, Express for the backend, and Supabase (PostgreSQL) for database storage.

For that purpose I used:
-Frontend: React

-Backend: Node.js with Express

-Database: PostgreSQL hosted on Supabase

-Styling: Inline CSS for simplicity

What I implemented:

--Dynamic Homepage:

Instead of a static landing page, I implemented a rotating image carousel that cycles through plant images every two seconds. This choice was made to make the homepage visually engaging and less “bland.”

--Manual Navigation System:

I chose not to use <BrowserRouter> due to rendering issues during development. Instead, I structured my navigation manually using react-router links and straightforward routes.

--Category Filtering:

A dropdown menu in the navigation bar allows users to filter posts by category. Categories (Leaf, Root, Flower) are stored in a separate categories table and linked to posts via a foreign key. Clicking a category navigates to a dedicated category page showing only relevant posts.

--Post Display and Commenting:

Users can browse a list of all posts, view individual posts with their associated category, and read or submit comments. Only commenting is allowed—blog posting is restricted to maintain a curated set of entries.
(Posts are seeded and only comments are user-generated.)

-- API Endpoints:

Implemented a full set of API routes for fetching posts, categories, posts by category, individual posts, and handling comments

---Implementation Choices

--Image rotation:
Implemented using React’s useState and useEffect hooks with setInterval to cycle through fetched images, providing a simple but effective dynamic effect without relying on external libraries.

--Dropdown Menu:
Built entirely with CSS and React state to handle hover events and display categories.

--Server Queries:
SQL joins were used to connect posts and categories tables, allowing category names to display alongside posts without making multiple database calls.

--- Challenges Faced

SQL Join Errors:
Initially, my SELECT queries caused syntax errors due to incorrect use of * alongside table prefixes. Debugging this helped me understand SQL joins more deeply.

Missing Routes:
I encountered repeated 404 and 500 errors, especially when fetching categories. The issue stemmed from not having a /categories route defined in the backend early on. Once added, category dropdown functionality started working as intended.

BrowserRouter Issues:
Using <BrowserRouter> caused my page to render blank. After troubleshooting, I decided to remove it entirely and structure my routes manually, which resolved the issue.

Category Linking:
Linking categories to posts required adding a category_id foreign key to the posts table in Supabase and manually seeding data to match existing categories. This step was crucial to make the category filtering page functional.

---What was done:

--Integrated a relational database and joined tables for dynamic content.

--Built a rotating homepage carousel using only React hooks.

--Created a working dropdown menu for category filtering.

--Implemented a comment system tied to individual posts.

--Overcame multiple server and routing errors through debugging and careful restructuring.

---Possible future implementations 

--Allow authenticated users to create new posts.

--Apply more advanced styling (e.g., CSS modules or Tailwind) to polish the UI.

--Add pagination or search functionality for easier plant browsing.

--Implement better error handling and possibly error boundaries on the frontend.

--Organise the plant names in the categories by alphabetical order.
 
 
 ---Reflection

This project has been a challenging but rewarding experience. Building both frontend and backend components from scratch and connecting them to a relational database gave me a much deeper understanding of full-stack development. I encountered multiple errors along the way, especially with SQL and routing, but debugging these issues helped me build more resilient code. I’m particularly proud of the homepage carousel and the category filtering feature, as these were not initially required but significantly enhanced the user experience.