import type { Request, Response } from "express";

 const getAllTrains = (req: Request, res: Response) => {
    res.send({data: [11, 12, 13]});
}

export default {
    getAllTrains
}