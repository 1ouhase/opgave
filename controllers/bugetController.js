const Buget = require('../model/bugetModel');

const createBuget = async (req, res) => {
    try {
        const newBuget = new Buget(req.body);
        await newBuget.save();
        res.status(201).json(newBuget);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

const getAllBugets = async (req, res) => {
    try {
        const bugets = await Buget.find();
        res.json(bugets);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = {
    createBuget,
    getAllBugets
}