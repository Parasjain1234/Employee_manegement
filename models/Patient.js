const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    patientId: {
        type: String,
        required: true,
        unique: true,
        default: function() {
            return 'PAT' + Date.now() + Math.floor(Math.random() * 1000);
        }
    },
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    phoneNumber: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true
    },
    age: {
        type: Number,
        required: [true, 'Age is required'],
        min: [0, 'Age must be a positive number'],
        max: [150, 'Age must be realistic']
    },
    gender: {
        type: String,
        required: [true, 'Gender is required'],
        enum: ['Male', 'Female', 'Other']
    },
    disease: {
        type: String,
        required: [true, 'Disease/Diagnosis is required'],
        trim: true
    },
    doctorAssigned: {
        type: String,
        required: [true, 'Doctor assigned is required'],
        trim: true
    },
    admissionDate: {
        type: Date,
        default: Date.now
    },
    roomNumber: {
        type: String,
        trim: true
    },
    patientType: {
        type: String,
        required: [true, 'Patient type is required'],
        enum: ['Inpatient', 'Outpatient']
    },
    status: {
        type: String,
        required: true,
        enum: ['Admitted', 'Discharged'],
        default: 'Admitted'
    }
}, {
    timestamps: true
});

// Index for search functionality
patientSchema.index({ fullName: 'text', disease: 'text' });

module.exports = mongoose.model('Patient', patientSchema);
