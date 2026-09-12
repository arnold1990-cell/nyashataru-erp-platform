import axios, { AxiosError } from "axios";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
  timeout: 25000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const status = error.response?.status;
    const fallback =
      status === 400 ? "The request could not be processed. Please check the form." :
      status === 401 ? "Please sign in again to continue." :
      status === 403 ? "You do not have access to this action." :
      status === 404 ? "The requested record was not found." :
      status === 409 ? "This request conflicts with an existing record." :
      status === 422 ? "Some fields need correction before continuing." :
      status === 500 ? "The verification service had a problem." :
      status === 503 ? "The verification service is temporarily unavailable." :
      error.code === "ECONNABORTED" ? "The request timed out. Please try again." :
      !error.response ? "Network connection failed. Please check your connection." :
      "Something went wrong. Please try again.";

    return Promise.reject(new Error(error.response?.data?.message || fallback));
  },
);

export const useMockApi = () => import.meta.env.VITE_USE_MOCK_API !== "false";
