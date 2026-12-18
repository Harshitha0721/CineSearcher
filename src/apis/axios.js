import axios from "axios";
import { keysToCamelCase } from "neetocist";

const responseInterceptors = () => {
  axios.interceptors.response.use(response => {
    if (response.data) response.data = keysToCamelCase(response.data);

    return response.data;
  });
};

export default responseInterceptors;
