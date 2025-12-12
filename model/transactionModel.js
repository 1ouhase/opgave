const mongoose = require('mongoose');
const schema = mongoose.Schema

const transactionSchema = new schema({
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    date: { type: Date, required: true }
});

module.exports = mongoose.model('Transaction', transactionSchema);