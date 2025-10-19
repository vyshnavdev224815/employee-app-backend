// ====== Basic Setup & Imports ======
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');

// Task1: initiate app and run server at 3000
const app = express();
const PORT = 3000;

// Middleware setup
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist', 'FrontEnd')));

// Task2: create mongoDB connection
const MONGO_URI = "mongodb+srv://vyshnavdevcvn9b_db_user:FIRlQdzFfrJ5oapM@cluster0.otyqzyb.mongodb.net/employeeDB?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ Successfully connected to MongoDB!');
    })
    .catch(error => {
        console.error('❌ Error connecting to MongoDB:', error.message);
    });

// Mongoose Schema
const employeeSchema = new mongoose.Schema({
    name: String,
    location: String,
    position: String,
    salary: Number
});

// Mongoose Model
const Employee = mongoose.model('Employee', employeeSchema);

// ====== API Endpoints ======

// GET all employees
app.get('/api/employeelist', async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve employees', error: error.message });
    }
});

// GET a single employee by ID
app.get('/api/employeelist/:id', async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json(employee);
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve employee', error: error.message });
    }
});

// POST a new employee
app.post('/api/employeelist', async (req, res) => {
    try {
        const newEmployee = new Employee(req.body);
        const savedEmployee = await newEmployee.save();
        res.status(201).json({ message: 'Employee added successfully', data: savedEmployee });
    } catch (error) {
        res.status(400).json({ message: 'Failed to add employee', error: error.message });
    }
});

// DELETE an employee by ID
app.delete('/api/employeelist/:id', async (req, res) => {
    try {
        const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);
        if (!deletedEmployee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json({ message: 'Employee deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete employee', error: error.message });
    }
});

// UPDATE an employee by ID
app.put('/api/employeelist/:id', async (req, res) => {
    try {
        const updatedEmployee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedEmployee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json({ message: 'Employee updated successfully', data: updatedEmployee });
    } catch (error) {
        res.status(400).json({ message: 'Failed to update employee', error: error.message });
    }
});

//! dont delete this code. it connects the front end file.
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'FrontEnd', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});