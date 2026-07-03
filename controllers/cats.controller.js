import {
    getAllCats,
    getCatById,
    getCatFactService
} from "../services/cats.service.js";

export const getCats = async (req, res) => {
    const cats = await getAllCats();
    res.json(cats);
};

export const getCat = async (req, res) => {
    const cat = await getCatById(req.params.id);

    if (!cat) {
        return res.status(404).json({
            message: "Cat not found"
        });
    }

    res.json(cat);
};

export const getCatFact = async (req, res) => {
    const fact = await getCatFactService();
    res.json(fact);
};