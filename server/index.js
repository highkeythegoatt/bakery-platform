import express from "express";
import cors from "cors"
import morgan from "morgan"
import productRouter from "./src/routes/productRoute.js";
import connectDB from "./src/config/databse.js";

import errorHandler from "./src/middlewares/errorHandler.js";
const app = express();
import cookieParser from 'cookie-parser';


connectDB()
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());


app.use(cookieParser());
app.use("/", productRouter);

app.use('/uploads', express.static('uploads'))



app.use(errorHandler)

app.listen(5000, () => {

    console.log('server started on port 5000')
})

export default app;