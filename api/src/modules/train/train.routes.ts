import { Router } from "express";
import trainController from "./train.controller.ts";


export const trainRouter = Router();

// trainRouter.get('/', (req, res) => {
//     res.send({data: [1, 2, 3]})
// })

trainRouter.get('/', trainController.getAllTrains);