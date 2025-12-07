import { Request, Response } from "express";
import { Product } from "../models/product";


export const getProducts = async (req: Request, res: Response) => {
  try {
    const listProducts = await Product.findAll();
    res.json(listProducts);
  } catch (error) {
    res.status(500).json({
      msg: "Error al obtener productos",
      error
    });
  }
};


export const newProduct = async (req: Request, res: Response) => {
  const { productName, descripcion } = req.body;

  try {
    if (!productName || !descripcion) {
      return res.status(400).json({
        msg: "Todos los campos son obligatorios"
      });
    }

    const product = await Product.create({
      productName,
      descripcion
    });

    res.status(201).json({
      msg: "Producto creado correctamente",
      product
    });

  } catch (error) {
    res.status(500).json({
      msg: "Error al crear el producto",
      error
    });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const body = req.body;

  try {
    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({
        msg: "Producto no encontrado"
      });
    }

    await product.update(body);

    res.json({
      msg: "Producto actualizado correctamente",
      product
    });

  } catch (error) {
    res.status(500).json({
      msg: "Error al actualizar el producto",
      error
    });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({
        msg: "Producto no encontrado"
      });
    }

    await product.destroy();

    res.json({
      msg: "Producto eliminado correctamente"
    });

  } catch (error) {
    res.status(500).json({
      msg: "Error al eliminar el producto",
      error
    });
  }
};
