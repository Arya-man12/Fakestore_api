import axios from 'axios';
const API_URL ='http://localhost:3002';
export const getProducts = async() => {
    try{
        const response=await axios.get(`${API_URL}/products`);
return response.data;
    }
    catch(error){
        throw error;
    }};
    export const addProducts = async(product) => {
    try{
        const response=await axios.post(`${API_URL}/products`,product);
return response.data;
    }
    catch(error){
        throw error;
    } };