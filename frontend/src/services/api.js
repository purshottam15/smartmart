import axios from "axios";


const API = axios.create({
  baseURL: "http://localhost:3000/api",
});



API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.token = token; 
    }
    return config;
  },
  (error) => Promise.reject(error)
);




export const registerUser = (data) => API.post("/user/register", data);


export const loginUser = (data) => API.post("/user/login", data);


export const checkUser = () => API.post("/user/check");


export const getUser = () => API.get("/user/getUser");


export const getAllUsers = () => API.get("/user/all");


export const updateUser = (data) => API.put("/user/updateUser", data);



export const getAllProducts = () => API.get("product/getProduct/all");
export const updateProduct = (id ,data) => API.put(`product/update/${id}`,data);
export const getProductById = (id) => API.get(`product/get/${id}`);

export const getProduct = (category) => API.get(`/product/getProduct/${category}`);
export const addProduct = (data) => API.post(`/product/add`,data);

// ----------- Cart API -----------

export const getCart = () => API.get("/cart");

export const addCart = (data) => API.post("/cart/add", data);

export const deleteCart = (productId) => API.delete(`/cart/${productId}`);

export const updateCart = (data) => API.put("/cart/update", data);

// ----------- Order API -----------

export const createOrder = (data) => API.post("/order/create", data);

export const getOrder = (id) => API.get(`/order/getorder/${id}`);

export const getAllOrders = () => API.get("/order/all");

export const getUserOrder = () => API.get("/order/myorders");
export const updateOrder = (data) => API.put("/order/update",data);



export default API;
