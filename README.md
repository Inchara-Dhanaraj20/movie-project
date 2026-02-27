# Movie Search Application
## Description
This is a Movie Search web application that allows users to search for movies and display their details such as title and poster.
The application fetches movie data from the OMDb API and displays the results dynamically on the webpage.
This project is developed as part of learning API integration and frontend development, with a Node.js environment setup for development.
## Features
* Search movies by name
* Displays movie titles and posters
* Default movie search when input is empty
* Responsive movie card layout
* Simple and user-friendly interface
## Technologies Used
* HTML
* CSS
* JavaScript
* OMDb API
* Node.js
* Nodemon (for development)
## Project Structure
session3/
│
├── index.html
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
└── node_modules/   (not uploaded to GitHub)
## Installation
1. Clone the repository
git clone https://github.com/your-username/session3.git
2. Navigate to the project folder
cd session3
3. Install dependencies
npm install
## Running the Project
For normal run:
npm start
For development (auto restart using nodemon):
npm run dev
After starting, open index.html in your browser.
## OMDb API Setup
1. Visit: https://www.omdbapi.com/apikey.aspx
2. Generate a free API key
3. Open app.js and replace:
YOUR_API_KEY_HERE
with:
https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=
Example:
https://www.omdbapi.com/?apikey=abcd123&s=
## Do NOT upload your real API key to GitHub.
Keep the placeholder in the repository.
## Usage
1. Enter a movie name (e.g., Avengers)
2. Click Search
3. Movie results will be displayed as cards
## Author
Inchara Dhanaraj
## License
This project is licensed under the MIT License.
## Purpose
This project was created for educational purposes to practice:
* API integration
* JavaScript DOM manipulation
* Project structure using Node.js
* Git and GitHub workflow