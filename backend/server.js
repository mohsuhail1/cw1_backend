const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(cors());
app.use(express.json());

// Logger middleware (required in CST3144)
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
});

// Replace with your MongoDB Atlas connection string (or use Render Environment Variable)
const uri = process.env.MONGODB_URI || 'YOUR_MONGODB_ATLAS_CONNECTION_STRING';
const client = new MongoClient(uri);
let db;

client.connect().then(() => {
    db = client.db('after_school_lessons');
    console.log('Connected to MongoDB');
});

// GET all lessons
app.get('/collection/lessons', async (req, res) => {
    const lessons = await db.collection('lessons').find({}).toArray();
    res.json(lessons);
});

// POST a new order
app.post('/collection/orders', async (req, res) => {
    const result = await db.collection('orders').insertOne(req.body);
    res.json(result);
});

// PUT update availableInventory for a lesson
app.put('/collection/lessons/:id', async (req, res) => {
    const result = await db.collection('lessons').updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: req.body }
    );
    res.json(result);
});

// Render sets process.env.PORT automatically
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));