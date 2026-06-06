import React from "react";
import Table from "../components/Table";

export default function StatisticsTable({ stats }) {
  const categories = Object.keys(stats || {});
  if (categories.length === 0) return null;

  return (
    <div className="w-full bg-white border rounded-xl shadow-sm overflow-hidden">
      <Table className="table-auto text-sm">
        <Table.Head>
          <Table.Row>
            <Table.Th>Category</Table.Th>
            <Table.Th>Total Transactions</Table.Th>
            <Table.Th>Merchant Transactions</Table.Th>
            <Table.Th>Non-merchant Transactions</Table.Th>
            <Table.Th>Total Spent</Table.Th>
            <Table.Th>Total Earned</Table.Th>
          </Table.Row>
        </Table.Head>

        <Table.Body>
          {categories.map((cat, idx) => {
            const row = stats[cat];
            return (
              <Table.Row key={idx}>
                <Table.Td>{cat}</Table.Td>
                <Table.Td>{row.total_transactions}</Table.Td>
                <Table.Td>{row.merchant_transactions}</Table.Td>
                <Table.Td>{row.non_merchant_transactions}</Table.Td>
                <Table.Td>₹{row.total_spent}</Table.Td>
                <Table.Td>₹{row.total_earned}</Table.Td>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table>
    </div>
  );
}
