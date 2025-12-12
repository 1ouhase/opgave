const express = require('express');
const { validateTransaction } = require('../middleware/transactionValidation');
const transactionController = require('../controllers/transactionController');
const router = express.Router();

router.post('/', validateTransaction, transactionController.createTransaction);
router.get('/', transactionController.getAllTransactions);
router.put('/:id', validateTransaction, transactionController.updateTransaction);
router.delete('/:id', transactionController.deleteTransaction);

module.exports = router;