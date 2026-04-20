export const BASE_URL = "https://money-manager-web-app-v1-0.onrender.com/api/v1.0";
const CLOUDINARY_CLOUD_NAME = "dcw2narzy";

export const API_ENDPOINTS = {
    LOGIN: "/login",
    REGISTER:"/register",
    GET_USER: "/getUser",
    UPLOAD_IMAGE:`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`

}
