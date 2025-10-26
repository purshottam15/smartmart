import Product from "../models/Product.js";


export const addProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json({ message: "Product added successfully", product });
  } catch (error) {
    res.status(500).json({ message: "Error adding product", error });
  }
};


export const getAllProducts = async (req, res) => {
  try {
    const searchKey = req.params.id; // example: "lays", "snacks", "milk"
    const newKey=searchKey.toLowerCase();

    let products;

  
    if (newKey === "all") {
      products = await Product.find();
    } else {
     
      products = await Product.find({
        $or: [
          { category: { $regex: newKey, $options: "i" } },
          { name: { $regex: newKey, $options: "i" } },
          { description: { $regex: newKey, $options: "i" } },
        ],
      });
    }

    if (!products || products.length === 0) {
      return res.status(404).json({ message: "No products found for given keyword" });
    }

    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Error fetching products", error: error.message });
  }
};



export const getProductByCode = async (req, res) => {
  try {
    const product = await Product.findOne({ uniqueCode: req.params.code });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product", error });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Find product by ID and update fields from request body
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true } // returns updated doc & validates
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Error updating product", error });
  }
};


export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);
    

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ message: "Error fetching product", error });
  }
};