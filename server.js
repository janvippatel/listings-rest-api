const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const HTTP_PORT = process.env.PORT || 8080;



app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'API Listening' });
});

// app.listen(HTTP_PORT, () => {
//     console.log(`Server is running on port ${HTTP_PORT}`);
// });



const ListingsDB = require('./modules/listingsDB.js');
const db = new ListingsDB();

db.initialize(process.env.MONGODB_CONN_STRING).then(() => {
    app.listen(HTTP_PORT, () => {
        console.log(`Server is running on port ${HTTP_PORT}`);
    });
}).catch((err) => {
    console.error(err);
});


app.post('/api/listings', async (req, res) => {
    try {
        const result = await db.addNewListing(req.body);
        res.status(201).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get('/api/listings', async (req, res) => {
    const { page, perPage, name } = req.query;
    try {
        const listings = await db.getAllListings(page, perPage, name);
        res.json(listings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get('/api/listings/:id', async (req, res) => {
    try {
        const listing = await db.getListingById(req.params.id);
        // if (listing) res.json(listing);
        // else res.status(404).json({ error: 'Listing not found' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.put('/api/listings/:id', async (req, res) => {
    try {
        const result = await db.updateListingById(req.body, req.params.id);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.delete('/api/listings/:id', async (req, res) => {
    try {
        await db.deleteListingById(req.params.id);
        res.status(204).end();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



