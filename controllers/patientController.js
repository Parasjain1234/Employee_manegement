const Patient = require('../models/Patient');

// @desc    Register a new patient
// @route   POST /patients
// @access  Public
const registerPatient = async (req, res, next) => {
    try {
        const patient = await Patient.create(req.body);
        res.status(201).json({
            success: true,
            data: patient
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all patient records
// @route   GET /patients
// @access  Public
const getAllPatients = async (req, res, next) => {
    try {
        const patients = await Patient.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get patient by ID
// @route   GET /patients/:id
// @access  Public
const getPatientById = async (req, res, next) => {
    try {
        const patient = await Patient.findById(req.params.id);
        
        if (!patient) {
            return res.status(404).json({
                success: false,
                error: 'Patient not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: patient
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update patient details
// @route   PUT /patients/:id
// @access  Public
const updatePatient = async (req, res, next) => {
    try {
        const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        
        if (!patient) {
            return res.status(404).json({
                success: false,
                error: 'Patient not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: patient
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete patient record
// @route   DELETE /patients/:id
// @access  Public
const deletePatient = async (req, res, next) => {
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);
        
        if (!patient) {
            return res.status(404).json({
                success: false,
                error: 'Patient not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Search patients by name or disease
// @route   GET /patients/search?name=xyz&disease=abc
// @access  Public
const searchPatients = async (req, res, next) => {
    try {
        const { name, disease } = req.query;
        let searchQuery = {};
        
        if (name) {
            searchQuery.fullName = { $regex: name, $options: 'i' };
        }
        
        if (disease) {
            searchQuery.disease = { $regex: disease, $options: 'i' };
        }
        
        const patients = await Patient.find(searchQuery).sort({ createdAt: -1 });
        
        res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    registerPatient,
    getAllPatients,
    getPatientById,
    updatePatient,
    deletePatient,
    searchPatients
};
