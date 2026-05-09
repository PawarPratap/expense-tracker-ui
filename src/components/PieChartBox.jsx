import { PieChart, Pie, Tooltip, Legend, Cell } from "recharts";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function PieChartBox({
  month,
  year
}) {

  const [data, setData] = useState([]);
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  useEffect(() => {
    fetchData();
  }, [month, year]);

  const fetchData = async () => {

    try {

      const res = await api.get(
        `/reports/pie-chart?month=${month}&year=${year}`
      );

      const formatted = res.data.labels.map((label, index) => ({
        name: label,
        value: Number(res.data.values[index]),
      }));

      setData(formatted);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>

      <h3>Expense by Category</h3>

      <PieChart width={400} height={300}>

        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          outerRadius={100}
          label
        >

          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}

        </Pie>

        <Tooltip />
        <Legend />

      </PieChart>

    </div>
  );
}