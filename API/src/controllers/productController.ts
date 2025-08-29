import { Request, Response } from "express";
import prisma from "../lib/prisma";
import { Product } from "../models/ProductModel";

export const getAllProducts = async (req:Request, res:Response): Promise<void> => {
    try {
        const products = await prisma.shoppingcart.findMany();
        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
}

export const createProduct = async (req:Request, res:Response): Promise<void> => {
    try {
        const { product_name, quantity, price } = req.body as Product;

        if (!product_name || !quantity || !price) {
            res.status(400).send('Missing required fields');
            return;
        }

        const newProduct = await prisma.shoppingcart.create({
            data: {
                product_name,
                quantity,
                price,
            },
        });

        res.status(201).json(newProduct);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
}