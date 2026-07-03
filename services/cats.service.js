import axios from "axios";
import cats from "../dal/cats.dal.js";

export const getAllCats = async () => {
    return cats;
};

export const getCatById = async (id) => {
    return cats.find(cat => cat.id == id);
};

export const getCatFactService = async () => {
    try {
        const response = await axios.get("https://catfact.ninja/fact");
        return response.data;
    } catch (error) {
        return {
            fact: "Cats sleep about 16 hours a day."
        };
    }
};