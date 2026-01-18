# Cash Flow - Payment Management System

A professional payment management web application built with React and Node.js.

## Features

- ✅ User Authentication (Sign up / Sign in)
- ✅ Account Management
- ✅ Money Transfer
- ✅ Balance Tracking
- ✅ Modern & Responsive UI
- ✅ Secure API Integration

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Frontend Setup

1. Navigate to the Frontend directory:
```bash
cd Frontend
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

### Backend Setup

1. Navigate to the Backend directory:
```bash
cd Backend
npm install
```

2. Run the backend server:
```bash
node index.js
```

The API will be available at `http://localhost:3000`

## Project Structure

```
Frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── LoginPage.js
│   │   ├── LoginPage.css
│   │   ├── SignupPage.js
│   │   ├── SignupPage.css
│   │   ├── Dashboard.js
│   │   └── Dashboard.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Key Features

### Authentication
- User registration with email and password
- Secure login with JWT tokens
- Token-based API authentication

### Dashboard
- View all connected accounts
- Check account balances
- Send money to other users
- Real-time account updates

### Design
- Modern gradient UI with purple theme
- Responsive design for mobile and desktop
- Smooth animations and transitions
- Professional card-based layout

## Technologies Used

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express, JWT
- **Styling**: CSS3 with modern features

## API Endpoints Used

- `POST /api/v1/user/signup` - Create new account
- `POST /api/v1/user/signin` - Login to account
- `GET /api/v1/account/balance` - Get account balance
- `POST /api/v1/account/transfer` - Transfer money

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License
