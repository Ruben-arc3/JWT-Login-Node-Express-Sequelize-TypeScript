import express from 'express';
import getProducts from '../routes/productsRoutes';
import routesUser from '../routes/userRoutes';
import {Product} from './product';
import sequelize from '../db/conexion';
import { User } from './users';
import cors from "cors";


class Server {
  private app: express.Application;  
  private port: number;

  constructor() {
    this.app = express();
    this.port = Number(process.env.PORT) || 3000;

    this.midlewares();
    this.routes();
    this.dbConnect();
    this.listen();
  }

  listen() {
    this.app.listen(this.port, () => {
      console.log(`Server running on http://localhost:${this.port}`);
    });
  }

  routes() {
    this.app.use('/products', getProducts);
    this.app.use('/users', routesUser);

  }

  midlewares() {
    this.app.use(express.json());
    this.app.use(cors());

  }

  async dbConnect() {
    try {
      await sequelize.authenticate();
      console.log("Conectado a la base de datos");
      await Product.sync();
      await User.sync();

    } catch (error) {
      console.log("Error en la BD:", error);
    }
  }
}

export default Server;
