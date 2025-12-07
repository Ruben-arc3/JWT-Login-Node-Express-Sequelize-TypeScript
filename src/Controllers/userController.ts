import { Request, Response } from "express";
import bcrypt from "bcrypt"
import { User } from "../models/users";
import jwt from "jsonwebtoken"

export const newUser = async (req:Request, res:Response) => {
    const {userName, password} = req.body;
    
    //validacion de usuario

   const user= await User.findOne({where: {userName:userName}})

   if (user) {
    return res.status(400).json({
        msg: 'El usuario ya existe, por favor cambie el nombre'
    })
   }

    const hashedPassword =await bcrypt.hash(password, 10)
    try {
    //guardar en base de datos
    await User.create({
        userName: userName,
        password:hashedPassword
    })
    res.json({
    msg: `Usuario ${userName} agregado`
})
    } catch (error) {
        res.status(400).json({
            msg:'Ha ocurrido un error', error
        })

    }
}

export const login = async (req:Request, res:Response) => {
    //validacion de usuario en la base de datos
   const {userName, password}= req.body;
   const user= await User.findOne({where: {userName:userName}});
 
   if(!user) {
    return res.status(400).json({
        msg: `No existe el usuario ${userName} en la base de datos` 
    })
   }
    const hashedPassword = user.getDataValue("password");
   //Validacion de contraseña
    const validPassword = await bcrypt.compare(password, hashedPassword);
     console.log(validPassword)
     if (!validPassword) {
        return res.status(400).json({
            msg:'passsword incorrecta'
        })
     }

   //Generar token
  if (!process.env.SECRET_KEY) {
  return res.status(500).json({
    msg: "Error del servidor: clave secreta no configurada"
  });
}

const token = jwt.sign(
  { userName: userName },
  process.env.SECRET_KEY,
  { expiresIn: "2h" }
);

res.json({
  msg: "Login exitoso",
  token
});

}










