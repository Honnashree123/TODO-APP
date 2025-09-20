# MERN TODO Application

A full-stack TODO application built with the MERN stack (MongoDB, Express.js, React, Node.js). This application allows users to create, read, update, and delete todos with additional features like priority levels, due dates, and filtering.

## Features

### Backend Features
- RESTful API with Express.js
- MongoDB database with Mongoose ODM
- CRUD operations for todos
- Data validation and error handling
- CORS support for frontend integration
- Environment variable configuration

### Frontend Features
- Modern React UI with responsive design
- Real-time todo management
- Priority levels (High, Medium, Low)
- Due date support with overdue indicators
- Advanced filtering (All, Pending, Completed, Priority-based)
- Inline editing capabilities
- Beautiful gradient design with glassmorphism effects

### Todo Features
- ✅ Create new todos with title, description, priority, and due date
- ✅ Mark todos as complete/incomplete
- ✅ Edit existing todos
- ✅ Delete todos with confirmation
- ✅ Filter todos by status and priority
- ✅ Visual priority indicators
- ✅ Overdue date highlighting
- ✅ Responsive design for mobile and desktop

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React 18** - UI library
- **Axios** - HTTP client
- **CSS3** - Styling with modern features
- **Responsive Design** - Mobile-first approach

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn** package manager

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd todo
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd Backend
npm install
```

Create a `.env` file in the Backend directory:

```bash
# Backend/.env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todoapp
```

Start the MongoDB service (if not already running):

```bash
# On Windows
net start MongoDB

# On macOS (if installed via Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

Start the backend server:

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal, navigate to the frontend directory, and install dependencies:

```bash
cd Frontend
npm install
```

Start the React development server:

```bash
npm start
```

The frontend will start on `http://localhost:3000`

## API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | Get all todos |
| GET | `/todos/:id` | Get a specific todo |
| POST | `/todos` | Create a new todo |
| PUT | `/todos/:id` | Update a todo |
| DELETE | `/todos/:id` | Delete a todo |
| PATCH | `/todos/:id/toggle` | Toggle todo completion status |

### Request/Response Examples

#### Create a Todo
```bash
POST /api/todos
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive README and API docs",
  "priority": "high",
  "dueDate": "2024-01-15"
}
```

#### Update a Todo
```bash
PUT /api/todos/:id
Content-Type: application/json

{
  "title": "Updated title",
  "completed": true,
  "priority": "medium"
}
```

## Project Structure

```
todo/
├── Backend/
│   ├── models/
│   │   └── Todo.js          # Mongoose schema
│   ├── routes/
│   │   └── todos.js         # API routes
│   ├── config.env           # Environment variables
│   ├── server.js            # Express server setup
│   ├── package.json         # Backend dependencies
│   └── .gitignore           # Backend gitignore
├── Frontend/
│   ├── public/
│   │   ├── index.html       # HTML template
│   │   └── manifest.json    # PWA manifest
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoForm.js      # Todo creation/editing form
│   │   │   ├── TodoItem.js      # Individual todo component
│   │   │   ├── TodoList.js      # Todo list container
│   │   │   ├── FilterBar.js     # Filtering component
│   │   │   └── *.css            # Component styles
│   │   ├── services/
│   │   │   └── api.js           # API service layer
│   │   ├── App.js               # Main React component
│   │   ├── App.css              # Main app styles
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   ├── package.json             # Frontend dependencies
│   └── .gitignore               # Frontend gitignore
└── README.md                    # This file
```

## Usage

1. **Start both servers** (backend and frontend)
2. **Open your browser** and navigate to `http://localhost:3000`
3. **Create a new todo** by filling out the form
4. **Filter todos** using the filter bar (All, Pending, Completed, Priority levels)
5. **Edit todos** by clicking the edit button
6. **Toggle completion** by clicking the circle/checkmark button
7. **Delete todos** by clicking the delete button (with confirmation)

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string

### Frontend
- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:5000/api)

## Development

### Backend Development
```bash
cd Backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd Frontend
npm start    # Hot reload enabled
```

### Building for Production

#### Backend
```bash
cd Backend
npm start
```

#### Frontend
```bash
cd Frontend
npm run build
```

The production build will be created in the `Frontend/build` directory.

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the connection string in `config.env`
   - Verify MongoDB is accessible on the specified port

2. **CORS Issues**
   - The backend is configured with CORS for `localhost:3000`
   - If using a different port, update the CORS configuration

3. **Port Already in Use**
   - Change the PORT in `config.env` (backend)
   - Or use a different port for React: `PORT=3001 npm start`

4. **API Connection Issues**
   - Ensure backend is running on port 5000
   - Check browser console for error messages
   - Verify the API URL in the frontend service

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Acknowledgments

- Built with modern web technologies
- Inspired by popular todo applications
- Designed with user experience in mind
