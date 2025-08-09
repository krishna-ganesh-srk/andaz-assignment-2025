# 🏥 Doctor Booking App

A full-stack web application built with **Next.js** frontend and **Node.js/Express** backend, replicating the **Practo-style** doctor booking flow.

![Doctor Booking App](https://img.shields.io/badge/Next.js-15.4.6-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.0.0-blue?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.11-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- **🏠 Home Page**: Search for doctors by location and specialization
- **👨‍⚕️ Doctor Listing**: View doctors with details, ratings, and booking options
- **📱 Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **🔍 Advanced Filtering**: Sort by relevance, fees, experience, and rating
- **🚀 REST API**: Backend API with CORS support and filtering
- **🎨 Practo-Style UI**: Modern, clean design matching the original platform

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** (v8 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/doctor-booking-app.git
   cd doctor-booking-app
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Start the development servers**
   ```bash
   # Start both backend and frontend
   npm run dev:full
   
   # Or start them separately:
   # Terminal 1 (Backend)
   npm run dev
   
   # Terminal 2 (Frontend)
   npm run frontend
   ```

4. **Open your browser**
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API: [http://localhost:4000](http://localhost:4000)

## 📁 Project Structure

```
doctor-booking-app/
├── 📁 backend/
│   ├── backend.js          # Express server with API endpoints
│   └── package.json        # Backend dependencies
├── 📁 frontend/            # Next.js frontend application
│   ├── 📁 app/
│   │   ├── page.tsx        # Home page with search
│   │   ├── doctors/
│   │   │   └── page.tsx    # Doctor listing page
│   │   ├── layout.tsx      # Root layout
│   │   └── globals.css     # Global styles
│   ├── tailwind.config.js  # Tailwind CSS configuration
│   └── package.json        # Frontend dependencies
├── package.json            # Root package.json with scripts
├── .gitignore             # Git ignore file
└── README.md              # Project documentation
```

## 🔧 API Documentation

### Endpoints

#### `GET /api/doctors`
Returns all doctors or filtered results based on query parameters.

**Query Parameters:**
- `location` (optional): Filter by location
- `specialization` (optional): Filter by specialization, doctor name, or clinic name
- `rating` (optional): Filter by minimum rating

**Example:**
```bash
GET /api/doctors?location=Bangalore&specialization=Dermatologist
```

#### `GET /api/doctors/:id`
Returns details for a specific doctor.

**Example:**
```bash
GET /api/doctors/1
```

### Sample Response
```json
{
  "id": "1",
  "name": "Dr. Sheelavathi Natraj",
  "specialization": "Dermatologist",
  "experience": 21,
  "location": "JP Nagar, Bangalore",
  "fee": 800,
  "rating": 94,
  "patientStories": 1506,
  "image": "https://randomuser.me/api/portraits/women/65.jpg",
  "clinic": "Sapphire Skin And Aesthetics Clinic"
}
```

## 🖼️ Screenshots

### Home Page
![Home Page](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=Home+Page)

### Doctor Listing Page
![Doctor Listing](https://via.placeholder.com/800x400/10B981/FFFFFF?text=Doctor+Listing+Page)

## 🛠️ Technologies Used

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **npm** (v8 or higher)

## 🚀 Installation & Setup

### 1. Backend Setup

1. Navigate to the project root:
   ```bash
   cd project
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   node backend.js
   ```

   The backend will run on `http://localhost:4000`

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:3000`

## API Endpoints

### GET /api/doctors
Returns all doctors or filtered results based on query parameters.

**Query Parameters:**
- `location` (optional): Filter by location
- `specialization` (optional): Filter by specialization, doctor name, or clinic name
- `rating` (optional): Filter by minimum rating

**Example:**
```
GET /api/doctors?location=Bangalore&specialization=Cardiologist
```

**Response:**
```json
[
  {
    "id": "1",
    "name": "Dr. Ayesha Sharma",
    "specialization": "Cardiologist",
    "experience": 12,
    "location": "Bangalore",
    "fee": 700,
    "rating": 96,
    "patientStories": 120,
    "image": "https://randomuser.me/api/portraits/women/44.jpg",
    "clinic": "Heart Care Clinic"
  }
]
```

### GET /api/doctors/:id
Returns details for a specific doctor.

**Example:**
```
GET /api/doctors/1
```

**Response:**
```json
{
  "id": "1",
  "name": "Dr. Ayesha Sharma",
  "specialization": "Cardiologist",
  "experience": 12,
  "location": "Bangalore",
  "fee": 700,
  "rating": 96,
  "patientStories": 120,
  "image": "https://randomuser.me/api/portraits/women/44.jpg",
  "clinic": "Heart Care Clinic"
}
```

## Sample Data

The backend includes sample doctor data with the following fields:
- **id**: Unique identifier
- **name**: Doctor's name
- **specialization**: Medical specialization
- **experience**: Years of experience
- **location**: City/location
- **fee**: Consultation fee in INR
- **rating**: Patient rating percentage
- **patientStories**: Number of patient reviews
- **image**: Doctor's profile image URL
- **clinic**: Clinic or hospital name

## Usage

1. Open `http://localhost:3000` in your browser
2. Enter a location and/or specialization in the search form
3. Click "Find Doctors" to see the results
4. Use the sorting dropdown to sort by different criteria
5. Click "Book Clinic Visit" to book an appointment (demo only)

## Technologies Used

### Frontend
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS framework
- **React Hooks**: State management

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **CORS**: Cross-origin resource sharing

## Development

### Running Both Servers

You can run both servers simultaneously by opening two terminal windows:

**Terminal 1 (Backend):**
```bash
cd project
node backend.js
```

**Terminal 2 (Frontend):**
```bash
cd project/frontend
npm run dev
```

### Making Changes

- Frontend changes will hot-reload automatically
- Backend changes require restarting the server
- The frontend will fetch data from the backend API

## Troubleshooting

### Common Issues

1. **Port already in use**: Change the port in `backend.js` or kill the process using the port
2. **CORS errors**: Ensure the backend is running and CORS is properly configured
3. **API not responding**: Check that the backend server is running on port 4000

### Windows PowerShell Issues

If you encounter issues with PowerShell commands:
- Use `;` instead of `&&` for command chaining
- Use `Remove-Item` instead of `rm` for file deletion
- Run PowerShell as Administrator if you encounter permission issues

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by [Practo](https://www.practo.com/) - India's leading healthcare platform
- Built with modern web technologies for educational purposes

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

⭐ **Star this repository if you found it helpful!**

