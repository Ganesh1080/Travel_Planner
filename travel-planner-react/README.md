# Travel Planner Web Application

A comprehensive travel planning application built with React, Bootstrap, and json-server for local data storage.

## Features

- **User Authentication**: Local authentication with signup and login
- **Trip Management**: Create, edit, and delete trips with details like destination, dates, activities, and accommodation
- **Smart Checklists**: Create and manage checklists for each trip with progress tracking
- **Collaboration**: Invite collaborators to share trip planning
- **Itinerary View**: Visual timeline and day-by-day itinerary for trips
- **Dashboard**: Overview of all trips with upcoming and past trip sections
- **Search & Filter**: Search trips by destination
- **Responsive Design**: Mobile-friendly interface

## Tech Stack

- **Frontend**: React 18, Bootstrap 5, Bootstrap Icons
- **Backend**: json-server (mock REST API)
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: Bootstrap 5, Custom CSS

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup Instructions

1. **Extract the zip file** and navigate to the project directory:
   ```bash
   cd travel-planner-react
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the json-server** (in one terminal):
   ```bash
   npm run server
   ```
   This will start the mock API server on http://localhost:5000

4. **Start the React application** (in another terminal):
   ```bash
   npm start
   ```
   This will start the development server on http://localhost:3000

5. **Open your browser** and navigate to http://localhost:3000

## Default Login Credentials

- **Email**: john@example.com
- **Password**: password123

## Project Structure

```
travel-planner-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── LoginPage.js
│   │   │   └── SignupPage.js
│   │   ├── Dashboard/
│   │   │   └── Dashboard.js
│   │   ├── Trip/
│   │   │   └── TripPage.js
│   │   ├── Checklist/
│   │   │   └── ChecklistPage.js
│   │   ├── Itinerary/
│   │   │   └── ItineraryPage.js
│   │   ├── Collaboration/
│   │   │   └── CollaborationPage.js
│   │   ├── Landing/
│   │   │   └── LandingPage.js
│   │   └── Shared/
│   │       └── Navbar.js
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   └── helpers.js
│   ├── styles/
│   │   ├── App.css
│   │   └── Landing.css
│   ├── App.js
│   └── index.js
├── db.json
├── package.json
└── README.md
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run server` - Starts the json-server on port 5000
- `npm run build` - Builds the app for production
- `npm test` - Runs tests

## Features in Detail

### 1. User Authentication
- Local authentication system using json-server
- Signup with validation
- Login with email and password
- Session management using localStorage

### 2. Trip Management
- Create new trips with destination, dates, and details
- Edit existing trips
- Delete trips
- Add cover images (via URL)
- Specify accommodation and activities

### 3. Checklist Management
- Create custom checklists for each trip
- Add, edit, and delete checklist items
- Mark items as completed/pending
- Visual progress tracking

### 4. Collaboration
- Invite collaborators by email
- Share trip details with team members
- Remove collaborators

### 5. Itinerary View
- Visual timeline of activities
- Day-by-day breakdown
- Display trip details and notes
- Quick access to checklists and collaboration

### 6. Dashboard
- Overview of all trips
- Statistics (upcoming trips, total trips, past trips)
- Search functionality
- Quick actions for each trip

## API Endpoints (json-server)

The application uses the following endpoints:

- `GET /users` - Get all users
- `POST /users` - Create new user
- `GET /trips` - Get all trips
- `GET /trips/:id` - Get trip by ID
- `POST /trips` - Create new trip
- `PUT /trips/:id` - Update trip
- `DELETE /trips/:id` - Delete trip
- `GET /checklists` - Get all checklists
- `POST /checklists` - Create new checklist
- `PUT /checklists/:id` - Update checklist
- `DELETE /checklists/:id` - Delete checklist

## Customization

### Change Colors
Edit the CSS files in `src/styles/` to customize colors and styling.

### Add More Features
- Extend the `db.json` schema
- Add new API calls in `src/services/api.js`
- Create new components

### Deployment
For production deployment:
1. Build the React app: `npm run build`
2. Deploy the `build` folder to Netlify, Vercel, or any static hosting
3. Replace json-server with a real backend API

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use, you can:
- Kill the process using that port
- Or modify the port in package.json scripts

### JSON Server Not Starting
Make sure json-server is installed:
```bash
npm install json-server --save-dev
```

### React App Not Starting
Clear npm cache and reinstall:
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

## Future Enhancements

- Integration with real backend API
- Image upload functionality
- Weather integration
- Budget tracking
- Export trip details to PDF
- Mobile app version
- Email notifications
- Social sharing

## License

MIT License

## Author

Created as a Travel Planner Web Application

## Support

For issues and questions, please refer to the documentation or create an issue in the project repository.
