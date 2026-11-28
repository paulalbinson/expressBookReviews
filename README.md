# Express Book Reviews API Example
This is a REST API example for a book catalogue and user reviews built with Node.js and Express. A web front end can use the API to browse the book catalogue, look up books by ISBN, author or title, and retrieve book reviews by ISBN. The API can also register and sign in users so they can create, update or delete their own reviews. Together, these endpoints demonstrate Create, Read, Update and Delete (CRUD) operations. 

The project began as an assessment for the Developing Back-End Apps with Node.js and Express course
within the IBM Full Stack Software Developer Professional Certificate on Coursera. Building on incomplete supplied skeleton code, I developed and tested the full API to support the desired features as outlined below. The task involved:
 1. Creating APIs and performing CRUD operations on an Express server using Session & JWT authentication.
 2. Using Async/Await or Promises with Axios in Node.js.
 3. Creating and testing REST API endpoints

The completed code includes examples of calling the API from Node.js using Axios and async/await.

## Features
The API provides the following features and capabilities to allow users to:
 - Retrieve a list of all books available in the bookshop 
 - Search for specific books and retrieve their details based on the book’s ISBN, author 
names, and titles 
 - Retrieve reviews/comments for specified books 
 - Register a new bookshop customer account
 - Sign in with an existing account. 
 - Add a new review for a book (logged-in users only) 
 - Modify a book review (logged-in users can modify only their own reviews) 
 - Delete a book review (logged-in users can delete only their own reviews) 
 - Browse books and manage their own reviews concurrently with other users. 

## REST Endpoints
The API is configured to run locally at `http://localhost:3001`. You may change this by modifying the PORT const variable.

### Main Public Facing Endpoints - general.js (No Authentication Needed)
These are defined in a genl_routes router (general.js - routes a general user can access) which is connected to the app 
router with a / prefix so they are contained at the root of the site.

| Method | Endpoint          | Description                                                    | Login required |
|--------|-------------------|----------------------------------------------------------------|----------------|
| GET    | `/`               | Retrieve all books, including their reviews (if present).      | No             |
| GET    | `/isbn/:isbn`     | Retrieve a book using its ISBN identifier.                     | No             |
| GET    | `/author/:author` | Retrieve books whose author exactly matches the supplied name. | No             |
| GET    | `/title/:title`   | Retrieve books whose title exactly matches the supplied title. | No             |
| GET    | `/review/:isbn`   | Retrieve all reviews for the specified book.                   | No             |
| POST   | `/register`       | Register a user with a username and password.                  | No             |

### Customer Endpoints - auth_users.js  
These are defined in a customer_routes router (auth_users.js - routes which an authorised user can access) which is 
connected to the app router with a /customer prefix, thus routes within this file/router begin /customer. Any route 
beginning /customer/auth/ is a protected endpoint requiring the user to be authenticated which is handled by middleware 
defined in index.js

| Method | Endpoint                      | Description                                                                           | Login required |
|--------|-------------------------------|---------------------------------------------------------------------------------------|----------------|
| POST   | `/customer/login`             | Log in a registered user and establish an authenticated session.                      | No             |
| PUT    | `/customer/auth/review/:isbn` | Add a review or replace existing review of the logged-in user for the specified book. | Yes            |
| DELETE | `/customer/auth/review/:isbn` | Delete the logged-in user's existing review for the specified book.                   | Yes            |

Replace parameters such as `:isbn` with actual values. Author and title searches are case-sensitive; URL-encode 
spaces and special characters.

### Request Bodies
Registration and login accept JSON:

    {
      "username": "reader1",
      "password": "example-password"
    }

Adding or updating a review accepts JSON content of the review with the following format:

    {
      "content": "An engaging and enjoyable book."
    }

Send these as request bodies with the `Content-Type: application/json` header.

### JSON Outputs
The API’s route handlers return JSON with a message field and, where applicable, a data field. Malformed JSON request bodies may receive Express’s default error response.

### Authentication
Login stores a JWT in the server-side session. The client must retain the session cookie returned by the server and 
include it in subsequent requests to protected endpoints. Unauthenticated requests to protected endpoints receive HTTP `401`.

For a browser front end, make requests from the same origin or route them through a same-origin proxy. The API has no CORS configuration.

Each user can have one review per book. A PUT request adds their review if none exists, or replaces their existing review.

### Data Storage
With this application being a demo of REST operations changes to data are not saved. Users and reviews are stored in 
memory, and, therefore, registrations and review changes are lost when the server restarts. An initial sample catalogue in a JSON object is included which can be adapted using the API calls.

The sample dataset uses numeric book identifiers such as 1 and 2 in place of real ISBNs.

## Running the API Locally
From the `final_project` directory, run:

```sh
npm install
npm start
```
`npm start` runs the API with Nodemon, which restarts the server when it detects changes to watched files. Each restart clears in-memory data, including registered accounts, active sessions, and review changes. To run the server without automatic restarts, use `node index.js` from the `final_project` directory.

## Live Example
You may test out this API via a live server at https://apis.paulalbinson.com/demos/node/express-book-reviews/ 
appending the routes as needed. Thus, a direct GET call to this path gets the root endpoint that retrieves all books, 
with https://apis.paulalbinson.com/demos/node/express-book-reviews/isbn/1 used to retrieve the book with the ISBN of 1, 
and so on. Naturally adjust the HTTP method as necessary for the desired endpoint action as outlined in the tables above.