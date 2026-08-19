import Expense from "../models/expense.js";

const getExpenses = async (req, res) =>{
    try {
        const expenses = await Expense.findAll();
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json(error);
    }
}

const addExpense = async (req, res)=>{
    const {amount, description, category} = req.body;
    try{
        const expenses = await Expense.create({amount, description, category});
        res.status(201).json(expenses);
    }catch (error) {
        res.status(500).json(error);
    }
}

const updateExpense = async (req, res) =>{
    const {id} = req.params;
    const {amount, description, category} = req.body;
    try {
        const expense = await Expense.findByPk(id);
        if(!expense){
            res.status(404).json({error: "Expense not found"});
            return;
        }
        expense.amount = amount;
        expense.description = description;
        expense.category = category;
        await expense.save();
        res.status(200).json(expense);
    } catch (error) {
        res.status(500).json(error);
    }
}

const deleteExpense = async (req, res) =>{
    const {id} =  req.params;
    try {
        const expenses = await Expense.findByPk(id);
        if(!expenses){
            res.status(404).json({error: "Expense not found"});
            return;
        }
        await expenses.destroy();
        res.status(200).json({message: "Expense deleted"});
    } catch (error) {
        res.status(500).json(error);
    }
}   

export default {getExpenses, addExpense, updateExpense, deleteExpense};