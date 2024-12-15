
# **EquiSports Server-Side**

EquiSports is an online store providing top-quality sports accessories. The server-side of this application manages all back-end operations including user authentication, product management, and database handling. The server is built using Node.js, Express, and MongoDB, with Firebase Authentication for secure user management.

## **Features**

- **User Authentication**: Handles email/password-based login, as well as social login (Google, Facebook, GitHub).
- **Product Management**: Allows users to add, update, delete, and view product information stored in MongoDB.
- **Private Routes**: Restricts access to certain routes (Add Equipment, My Equipment List, Update Equipment) to logged-in users only.
- **Database Integration**: Uses MongoDB to store user and product data securely.
- **Environment Variables**: Sensitive data such as Firebase credentials and MongoDB connection strings are stored in environment variables for security.

## **Technologies Used**

- **Node.js** for server-side JavaScript runtime
- **Express** for handling server-side routing and requests
- **MongoDB** for database management (using Mongoose for object data modeling)
- **Firebase Authentication** for managing user authentication
- **dotenv** for handling environment variables securely
- **Cors** for handling cross-origin requests

## **GitHub Repositories

- **Client-Side Repository**
https://github.com/programming-hero-web-course2/b10-a10-client-side-SultanaYeasmin

- **Server-Side Repository** 
https://github.com/programming-hero-web-course2/b10-a10-server-side-SultanaYeasmin

- **server link:**
 https://sports-store-server.vercel.app/

