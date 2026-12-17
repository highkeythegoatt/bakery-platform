import express from "express";
import cors from "cors"
import morgan from "morgan"
import miscRouter from "./src/routes/productRoute.js";
import connectDB from "./src/config/databse.js";
const app = express();


connectDB()
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());


app.use("/",miscRouter);


app.listen(5000, () => {

    console.log('server started on port 5000')
})

export default app;