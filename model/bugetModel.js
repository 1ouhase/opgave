const mongoose = require('mongoose');
const schema = mongoose.Schema

const bugetSchema = new schema({
    moneyGoal: { type: Number, required: true },
    duration: { type: String, required: true }
});

module.exports = mongoose.model('Buget', bugetSchema);