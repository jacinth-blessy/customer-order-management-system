import express from 'express';
import dotenv from 'dotenv';

import customerRoutes from './routes/customerRoutes.js';
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use('/api/customers', customerRoutes);
app.use('/api/orders', orderRoutes);
app.get('/', (req, res) => {
    res.json({message:'Customer Order API Running'});
});

const PORT = process.env.PORT||5000;

app.listen(PORT,()=> {
    console.log(`Server running on port ${PORT}`);
});