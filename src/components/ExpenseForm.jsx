import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";

export default function ExpenseForm({
    editingExpense,
    refreshExpenses,
    clearEdit
}) {

    const [amount, setAmount] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [expenseDate, setExpenseDate] = useState("");
    const [note, setNote] = useState("");
    const [categories, setCategories] = useState([]);


    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        if (editingExpense) {

            setAmount(editingExpense.amount);

            setCategoryId(editingExpense.category_id);

            setExpenseDate(
                editingExpense.expense_date?.split("T")[0]
            );

            setNote(editingExpense.note || "");
        }

    }, [editingExpense]);

    const fetchCategories = async () => {

        try {

            const res = await api.get("/categories");

            setCategories(res.data);

        } catch (err) {
            console.log(err);
        }
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editingExpense) {

                await api.put(
                    `/expenses/${editingExpense.id}`,
                    {
                        amount,
                        category_id: categoryId,
                        expense_date: expenseDate,
                        note
                    }
                );

                toast.success("Expense Updated");

                clearEdit();

            } else {

                await api.post("/expenses", {
                    amount,
                    category_id: categoryId,
                    expense_date: expenseDate,
                    note
                });

                toast.success("Expense Added");
            }

            refreshExpenses();

            setAmount("");
            setCategoryId("");
            setExpenseDate("");
            setNote("");

        } catch (err) {

            console.log(err);

            toast.error("Error");
        }
    };

    return (

        <div>

            <h2 className="text-2xl font-bold mb-4">
                Add Expense
            </h2>

            <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >

                {/* Amount */}
                <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="border p-3 rounded-lg"
                />

                {/* Category */}
                <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="border p-3 rounded-lg"
                >
                    <option value="">
                        Select Category
                    </option>

                    {categories.map((category) => (
                        <option
                            key={category.id}
                            value={category.id}
                        >
                            {category.name}
                        </option>
                    ))}
                </select>

                {/* Date */}
                <input
                    type="date"
                    value={expenseDate}
                    onChange={(e) => setExpenseDate(e.target.value)}
                    className="border p-3 rounded-lg"
                />

                {/* Note */}
                <input
                    type="text"
                    placeholder="Note"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="border p-3 rounded-lg"
                />

                {/* Button */}
                <div className="md:col-span-2 flex justify-center">

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 shadow"
                    >
                        {editingExpense ? "Update Expense" : "Add Expense"}
                    </button>

                </div>

            </form>

        </div>
    );
}