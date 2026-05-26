import Product from "../models/product.model.js";
import User from "../models/user.model.js";

const serializeCart = (cart = []) =>
    cart.map((item) => ({
        productId: item.product,
        quantity: item.quantity,
        name: item.name,
        price: item.price,
        image: item.image,
    }));

export const getCart = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("cart");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        res.status(200).json({ success: true, data: { cart: serializeCart(user.cart) } });
    } catch (error) {
        console.error("Error fetching cart:", error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const addToCart = async (req, res) => {
    const { productId, quantity = 1 } = req.body;

    if (!productId || quantity <= 0) {
        return res.status(400).json({ success: false, message: "Product and positive quantity are required" });
    }

    try {
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }

        const user = await User.findById(req.userId).select("cart");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        const existingIndex = user.cart.findIndex((item) => item.product.toString() === productId);
        if (existingIndex >= 0) {
            user.cart[existingIndex].quantity += quantity;
            user.cart[existingIndex].name = product.name;
            user.cart[existingIndex].price = product.price;
            user.cart[existingIndex].image = product.image;
        } else {
            user.cart.push({
                product: product._id,
                quantity,
                name: product.name,
                price: product.price,
                image: product.image,
            });
        }

        await user.save();
        res.status(200).json({ success: true, data: { cart: serializeCart(user.cart) } });
    } catch (error) {
        console.error("Error adding to cart:", error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const updateCartItem = async (req, res) => {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (!productId || !quantity || quantity <= 0) {
        return res.status(400).json({ success: false, message: "Product and a positive quantity are required" });
    }

    try {
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }

        const user = await User.findById(req.userId).select("cart");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        const existingIndex = user.cart.findIndex((item) => item.product.toString() === productId);
        if (existingIndex === -1) {
            return res.status(404).json({ success: false, message: "Item not in cart" });
        }

        user.cart[existingIndex].quantity = quantity;
        user.cart[existingIndex].name = product.name;
        user.cart[existingIndex].price = product.price;
        user.cart[existingIndex].image = product.image;

        await user.save();
        res.status(200).json({ success: true, data: { cart: serializeCart(user.cart) } });
    } catch (error) {
        console.error("Error updating cart item:", error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const removeCartItem = async (req, res) => {
    const { productId } = req.params;

    try {
        const user = await User.findById(req.userId).select("cart");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        user.cart = user.cart.filter((item) => item.product.toString() !== productId);
        await user.save();

        res.status(200).json({ success: true, data: { cart: serializeCart(user.cart) } });
    } catch (error) {
        console.error("Error removing cart item:", error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

