import { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function ExpenseList({
    expenses,
    refreshExpenses,
    onEdit
}) {

    const deleteExpense = async (id) => {

        try {

            await api.delete(`/expenses/${id}`);
            toast.success("Expense Deleted");
            // Refresh the list after deletion so that the deleted expense is removed from the UI
            refreshExpenses();
        } catch (err) {

            console.log(err);
            toast.error("Delete Failed");
        }
    };

    return (

        <div>

            <h2 className="text-2xl font-bold mb-4">
                Expense List
            </h2>

            <div className="overflow-x-auto">

                <table className="w-full border-collapse">

                    <thead>

                        <tr className="bg-gray-100 text-left">

                            <th className="p-3">ID</th>

                            <th className="p-3">Amount</th>

                            <th className="p-3">Category</th>

                            <th className="p-3">Date</th>

                            <th className="p-3">Note</th>

                            <th className="p-3">Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {expenses.map((expense) => (

                            <tr
                                key={expense.id}
                                className="border-b hover:bg-gray-50"
                            >

                                <td className="p-3">
                                    {expense.id}
                                </td>

                                <td className="p-3 font-semibold">
                                    ₹ {expense.amount}
                                </td>

                                <td className="p-3">
                                    {expense.category?.name}
                                </td>

                                <td className="p-3">
                                    {expense.expense_date}
                                </td>

                                <td className="p-3">
                                    {expense.note}
                                </td>

                                <td className="p-3">

                                    <button
                                        onClick={() => onEdit(expense)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 mr-2"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteExpense(expense.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}