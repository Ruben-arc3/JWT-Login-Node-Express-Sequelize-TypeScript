import { DataTypes } from "sequelize";
import sequelize from "../db/conexion";
import { IUser } from "../interfaces/IUser";


export const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true, 
        autoIncrement: true
    }, 
    userName: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    password: {
         type: DataTypes.STRING,
        allowNull: false

    }

    

})

