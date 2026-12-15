
import axios from "axios";

const API_URL = "http://localhost:5000/";

export const fetchProducts = async () => {
    return await axios.get(API_URL + "products");
};

export const addProduct = async (product) => {
    return await axios.post(API_URL + "products", product);
};

export const updateProduct = async (id, product) => {
    return await axios.put(API_URL + "products/" + id, product);
};

export const deleteProduct = async (id) => {
    return await axios.delete(API_URL + "products/" + id);
};

export const fetchItems = () => {
    return axios.get(API_URL + "items");
};

export const addItem = (item) => {
    return axios.post(API_URL + "items", item);
};

export const fetchOrders = () => {
    return axios.get(API_URL + "orders");
};

export const addOrder = (order) => {
    return axios.post(API_URL + "orders", order);
};