import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import productRoutes from './routes/productRoutes.js';
import { checkConnection } from './config/db.js';
import { createTable } from './models/productModels.js';



dotenv.config();



const app = express();

const PORT = process.env.PORT || 5003;

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));


app.use('/api/products', productRoutes);

(async() => {
    await checkConnection();
    await createTable();
})();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});