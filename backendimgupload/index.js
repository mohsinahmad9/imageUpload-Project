const express = require('express');

const multer = require('multer');

const path = require('path')
const cors = require('cors');

const fs = require('fs');

const {MongoClient} = require('mongodb');

const mongodb = require('mongodb');

const app = express();

app.use(express.json());
app.use(cors());

// MongoDB connection setup
const url = "mongodb://0.0.0.0:27017";
const client = new MongoClient(url);


// Ensure the 'uploads' directory exists
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

app.use('/uploads', express.static('uploads'));



// Multer configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    },
});

const upload = multer({
    storage,
    limits: {
        fieldSize: 5 * 1024 * 1024, // 5MB field size limit
    },
});

//get connection 
async function getConnection() {
    const conn = await client.connect();
    const db = conn.db('imageupload');
    return db.collection('product');
}


// Get all products
app.get('/', async (req, res) => {
    try {
        const connection = await getConnection();
        const result = await connection.find({}).toArray();
        res.status(200).send(result);
    } catch (error) {
        res.status(500).send({ error: 'Failed to fetch products' });
    }
});

// Get Single product
app.get('/:id', async (req, res) => {
    try {
        const connection = await getConnection();
        const result = await connection.findOne({_id: new mongodb.ObjectId(req.params.id) });
        res.status(200).send(result);
    } catch (error) {
        res.status(500).send({ error: 'Failed to fetch products' });
    }
});

// Upload a file and save product details
app.post('/', upload.single('file'), async (req, res) => {
    try {
        const connection = await getConnection();
        const { title, price, category } = req.body;
        
        if (!req.file) {
            return res.status(400).send({ error: 'File not provided' });
        }
        const fileData = {
            filename: req.file.filename,
            path: req.file.path,
            mimetype: req.file.mimetype,
            size: req.file.size,
        };
        const product = {
            title,
            price: parseFloat(price),
            category,
            file: fileData,
        };
        const result = await connection.insertOne(product);
        res.status(201).send({ message: 'Product uploaded successfully', result });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Failed to upload product' });
    }
});


app.put('/:id', upload.single('file'), async (req, res) => {
    try {
        const connection = await getConnection();
        const { title, price, category, oldfile } = req.body;
        const updateFields = { title, price: parseFloat(price), category };

        if (req.file) { // If new file is uploaded
            updateFields.file = {
                filename: req.file.filename,
                path: req.file.path,
                mimetype: req.file.mimetype,
                size: req.file.size,
            };

            if (oldfile) {
                const filePath = path.join(__dirname, 'uploads', oldfile);
                fs.unlinkSync(filePath, (err) => {
                    if (err) console.log("Error deleting old file:", err);
                });
            }
        }

        const result = await connection.updateOne(
            { _id: new mongodb.ObjectId(req.params.id) },
            { $set: updateFields }
        );

        res.status(200).send({ message: 'Product updated successfully', result });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Failed to update product' });
    }
});

app.delete('/:id', async (req, res) => {
    try {
        const connection = await getConnection();
        const { id } = req.params;
        const { filename } = req.body;

        // First, find and delete the file from the server
        if (filename) {
            const filePath = path.join(__dirname, 'uploads', filename);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath); // Delete the file from the server
            }
        }

        // Then, remove the product from the database
        const result = await connection.deleteOne({ _id: new mongodb.ObjectId(id) });

        if (result.deletedCount === 1) {
            res.status(200).send({ message: "Product deleted successfully" });
        } else {
            res.status(404).send({ error: "Product not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: "Failed to delete product" });
    }
});

// Start server
app.listen(6500, () => {
    console.log('Server running on http://localhost:6500');
});
