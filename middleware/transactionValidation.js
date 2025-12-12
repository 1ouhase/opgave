const joi = require('joi')

const schema = joi.object({
    amount: joi.number().required().positive(),
    category: joi.string().required().min(3),
    date: joi.date().required()
})

exports.validateTransaction = (req, res, next) => {
    const {error} = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }
    next();
}