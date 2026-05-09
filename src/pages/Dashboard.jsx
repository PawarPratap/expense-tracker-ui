import { useEffect, useState } from "react";
import api from "../services/api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import PieChartBox from "../components/PieChartBox";
import LineChartBox from "../components/LineChartBox";

export default function Dashboard() {

    if (!localStorage.getItem("token")) {
        window.location.href = "/";
    }
    const [report, setReport] = useState(null);
    const [editingExpense, setEditingExpense] = useState(null);
    const [expenses, setExpenses] = useState([]);
    const [month, setMonth] = useState(5);
    const [year, setYear] = useState(2026);

    const clearEdit = () => {
        setEditingExpense(null);
    };

    useEffect(() => {
        fetchReport();
        fetchExpenses();
    }, [month, year]);

    const fetchReport = async () => {
        const res = await api.get(`/reports/monthly?month=${month}&year=${year}`);
        setReport(res.data);
    };

    const fetchExpenses = async () => {

        try {

            const res = await api.get("/expenses");

            setExpenses(res.data);

        } catch (err) {

            console.log(err);
        }
    };

    const handleLogout = () => {

        localStorage.removeItem("token");

        window.location.href = "/";
    };

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            {/* Header */}
            <div className="flex justify-between items-center mb-6">

                <h1 className="text-3xl font-bold">
                    Expense Dashboard
                </h1>

                

            <div className="flex gap-4 mb-6">

                <select
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="border p-2 rounded-lg"
                >

                    <option value="1">January</option>
                    <option value="2">February</option>
                    <option value="3">March</option>
                    <option value="4">April</option>
                    <option value="5">May</option>
                    <option value="6">June</option>
                    <option value="7">July</option>
                    <option value="8">August</option>
                    <option value="9">September</option>
                    <option value="10">October</option>
                    <option value="11">November</option>
                    <option value="12">December</option>

                </select>

                <select
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="border p-2 rounded-lg"
                >

                    <option value="2025">2025</option>
                    <option value="2026">2026</option>

                </select>

            </div>
            <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                    Logout
                </button>

            </div>

            {/* Summary Cards */}
            {report && (

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

                    <div className="bg-white p-5 rounded-2xl shadow">

                        <h3 className="text-gray-500">
                            Total Expense
                        </h3>

                        <p className="text-2xl font-bold">
                            ₹ {report.total_expense}
                        </p>

                    </div>

                    <div className="bg-white p-5 rounded-2xl shadow">

                        <h3 className="text-gray-500">
                            Budget
                        </h3>

                        <p className="text-2xl font-bold">
                            ₹ {report.budget}
                        </p>

                    </div>

                    <div className="bg-white p-5 rounded-2xl shadow">

                        <h3 className="text-gray-500">
                            Status
                        </h3>

                        <p className="text-2xl font-bold">
                            {report.status}
                        </p>

                    </div>

                </div>
            )}

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

                <div className="bg-white p-5 rounded-2xl shadow">

                    <PieChartBox
                        month={month}
                        year={year}
                    />

                </div>

                <div className="bg-white p-5 rounded-2xl shadow">

                    <LineChartBox
                        month={month}
                        year={year}
                    />

                </div>

            </div>

            {/* Expense Form */}
            <div className="bg-white p-5 rounded-2xl shadow mb-6">

                <ExpenseForm
                    editingExpense={editingExpense}
                    refreshExpenses={fetchExpenses}
                    clearEdit={clearEdit}
                />
            </div>

            {/* Expense List */}
            <div className="bg-white p-5 rounded-2xl shadow">

                <ExpenseList
                    expenses={expenses}
                    refreshExpenses={fetchExpenses}
                    onEdit={setEditingExpense}
                />

            </div>

        </div>
    );
}