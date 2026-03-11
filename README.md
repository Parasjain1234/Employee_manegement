# Hospital Patient Management System

A comprehensive backend API for managing hospital patient records using Node.js, Express, and MongoDB.

## Features

- ✅ Register new patients
- ✅ View all patient records
- ✅ Update patient details
- ✅ Delete patient records
- ✅ Search patients by name or disease
- ✅ Auto-generated patient IDs
- ✅ Data validation
- ✅ Error handling
- ✅ Proper HTTP status codes

## Patient Fields

Each patient record contains:
- Patient ID (Auto-generated)
- Full Name (Required)
- Email (Required & Unique)
- Phone Number (Required)
- Age (Required, Positive number)
- Gender (Required: Male/Female/Other)
- Disease/Diagnosis (Required)
- Doctor Assigned (Required)
- Admission Date (Auto-generated)
- Room Number (Optional)
- Patient Type (Required: Inpatient/Outpatient)
- Status (Required: Admitted/Discharged, Default: Admitted)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/patients` | Register a new patient |
| GET | `/api/patients` | Get all patient records |
| GET | `/api/patients/:id` | Get patient by ID |
| PUT | `/api/patients/:id` | Update patient details |
| DELETE | `/api/patients/:id` | Delete patient record |
| GET | `/api/patients/search?name=xyz&disease=abc` | Search patients by name or disease |
| GET | `/api/health` | Health check endpoint |

## HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Server Error

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your MongoDB URI and other configurations.

4. Start the server:
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital_patient_management
NODE_ENV=development
```

## Sample API Usage

### Register a new patient
```bash
POST /api/patients
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john.doe@example.com",
  "phoneNumber": "1234567890",
  "age": 35,
  "gender": "Male",
  "disease": "Flu",
  "doctorAssigned": "Dr. Smith",
  "roomNumber": "101",
  "patientType": "Inpatient"
}
```

### Get all patients
```bash
GET /api/patients
```

### Search patients
```bash
GET /api/patients/search?name=John
GET /api/patients/search?disease=Flu
```

### Update patient
```bash
PUT /api/patients/:id
Content-Type: application/json

{
  "status": "Discharged",
  "roomNumber": ""
}
```

### Delete patient
```bash
DELETE /api/patients/:id
```

## Project Structure

```
project_1/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   └── patientController.js # Patient CRUD operations
├── middleware/
│   └── errorHandler.js      # Error handling middleware
├── models/
│   └── Patient.js           # Patient schema and model
├── routes/
│   └── patientRoutes.js     # Patient routes
├── .env                     # Environment variables
├── .gitignore              # Git ignore file
├── package.json            # Dependencies and scripts
├── README.md               # Documentation
└── server.js               # Main server file
```

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **dotenv** - Environment variable management
- **CORS** - Cross-origin resource sharing

## Deployment

### Render Deployment

1. Push your code to GitHub
2. Connect your GitHub repository to Render
3. Set environment variables in Render dashboard
4. Deploy the application

### Environment Variables for Render

- `PORT` (Render sets this automatically)
- `MONGODB_URI` (Use MongoDB Atlas or Render's MongoDB)
- `NODE_ENV` (Set to `production`)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the ISC License.
