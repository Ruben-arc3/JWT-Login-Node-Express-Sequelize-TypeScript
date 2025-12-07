import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"

const validateToken= (req:Request, res:Response, next:NextFunction)=> {
    console.log("Validado");
    const headerToken = req.headers["authorization"];

    if (headerToken !=undefined){

    try {
          const bearerToken=headerToken.slice(7);
          jwt.verify(bearerToken, process.env.SECRET_KEY || "NoNe")
          next();

    } catch(error){
        res.status(401).json({
            msg:"Token No Valido"
        })

    }
  
    } else {
        res.status(400).json({
            msg:"Acceso denegado"
        })
    }

}
export default validateToken;