import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

import { useEffect, useState } from "react";
import api from "../services/api";

export default function LineChartBox({
  month,
  year
}) {

  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, [month, year]);

  const fetchData = async () => {

    try {

      const res = await api.get(
        `/reports/daily-trend?month=${month}&year=${year}`
      );

      setData(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>

      <h3>Daily Expense Trend</h3>

      <LineChart
        width={500}
        height={300}
        data={data}
      >

        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="date" />

        <YAxis />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="total"
        />

      </LineChart>

    </div>
  );
}