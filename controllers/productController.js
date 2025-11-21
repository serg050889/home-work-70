import Product from "../models/Product.js";

export const listProducts = async (req, res) => {
    const products = await Product.find().lean();
    res.render("index", { products });
};

export const createProductPage = (req, res) => {
    res.render("create");
};

export const createProduct = async (req, res) => {
    const { title, price } = req.body;
    await Product.create({ title, price });
    res.redirect("/");
};

export const editProductPage = async (req, res) => {
    const product = await Product.findById(req.params.id).lean();
    res.render("edit", { product });
};

export const updateProduct = async (req, res) => {
    const { title, price } = req.body;
    await Product.findByIdAndUpdate(req.params.id, { title, price });
    res.redirect("/");
};

export const deleteProduct = async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/");
};