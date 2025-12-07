import { DataTypes } from "sequelize";
import sequelize from "../db/conexion";

export const Product = sequelize.define('product', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true, 
        autoIncrement: true
    }, 
    productName: {
        type: DataTypes.STRING
    },
    descripcion: {
        type: DataTypes.STRING
    }

})

