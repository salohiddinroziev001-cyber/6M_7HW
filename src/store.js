import { create } from "zustand";
import axios from "axios";

export const useAuthStore = create((set) => ({
  message: "",

  login: async (email, password) => {
    try {
      const { data } = await axios.post(
        "https://reqres.in/api/login",
        { email, password },
        {
          headers: {
            "x-api-key": "reqres-free-v1",
          },
        }
      );

      localStorage.setItem("token", data.token);
      set({ message: "Вход успешен! Токен сохранён." });
    } catch (error) {
      set({
        message: error.response?.data?.error || "Ошибка",
      });
    }
  },
}));
