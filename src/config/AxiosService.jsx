import axios from "axios";
import config from "../config/Configfile";

export const makeApiRequest = async (params) => { 
  console.log("params", params) 
  
  try {
    let headerContentType = "application/json";
    if (params.header && params.header == "image") {
      headerContentType = "multipart/form-data"
    }
    let getToken = localStorage.getItem('usertoken') 
    console.log("gettoken", getToken)
    const token = getToken != null ? getToken : "";


    const headers = {
      "Access-Control-Allow-Origin": "*",
      'Content-Type': headerContentType,
      "Access-Control-Allow-Headers": "*",
      "Authorization": `Bearer ${token}`,
    };

    let response;
    const payload = params.body || params.data;
    switch (params.method.toUpperCase()) {
      case "GET":
        response = await axios.get(`${config.backendurl}${params.url}`, { headers });
            console.log("response", response)

        break;
      case "POST":
        response = await axios.post(`${config.backendurl}${params.url}`, payload, { headers });
        break;
      case "PUT":
        response = await axios.put(`${config.backendurl}${params.url}`, payload, { headers });
        break;
      case "DELETE":
        response = await axios.delete(`${config.backendurl}${params.url}`, { headers });
        break;
      default:
        throw new Error(`Unsupported method: ${params.method}`);
    }
    return response.data;
  } catch (error) {
    console.log("axios error", error.message);
    throw error;
  }
};
