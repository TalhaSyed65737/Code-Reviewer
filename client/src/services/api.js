import axios from "axios";


const API = axios.create({
  baseURL: "http://localhost:3000/ai",
});


export const reviewCodeAPI = async (code) => {

  try {

    const response = await API.post("/get-response", {
      code,
    });

    return response.data;


  } catch (error) {

    throw error.response?.data || error;

  }

};