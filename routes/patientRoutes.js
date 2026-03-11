const express = require('express');
const router = express.Router();
const {
    registerPatient,
    getAllPatients,
    getPatientById,
    updatePatient,
    deletePatient,
    searchPatients
} = require('../controllers/patientController');

// Register a new patient
router.post('/', registerPatient);

// Get all patient records
router.get('/', getAllPatients);

// Search patients by name or disease
router.get('/search', searchPatients);

// Get patient by ID
router.get('/:id', getPatientById);

// Update patient details
router.put('/:id', updatePatient);

// Delete patient record
router.delete('/:id', deletePatient);

module.exports = router;
