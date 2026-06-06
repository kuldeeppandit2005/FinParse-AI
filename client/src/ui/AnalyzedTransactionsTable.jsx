import React from "react";
import Table from "../components/Table";

export default function AnalyzedTransactionsTable({ details }) {
  if (!details || details.length === 0) return null;

  return (
    <div className="w-full bg-white border rounded-xl shadow-sm overflow-hidden mt-6">
      <Table className="table-auto text-sm">
        <Table.Head>
          <Table.Row>
            <Table.Th>Category</Table.Th>
            <Table.Th>Payee Name</Table.Th>
            <Table.Th>Is Merchant</Table.Th>
            <Table.Th>Transaction</Table.Th>
            <Table.Th>Transaction Text</Table.Th>
          </Table.Row>
        </Table.Head>

        <Table.Body>
          {details.map((item, idx) => (
            <Table.Row key={idx}>
              <Table.Td className="whitespace-nowrap">
                {item.pipeline_output.merchant_category}
              </Table.Td>

              <Table.Td className="whitespace-nowrap">
                {item.pipeline_output.payee_name}
              </Table.Td>

              <Table.Td className="whitespace-nowrap">
                {item.pipeline_output.is_merchant ? "YES" : "NO"}
              </Table.Td>

              <Table.Td className="max-w-xs break-words">
                {item.transaction}
              </Table.Td>

              <Table.Td className="max-w-xs break-words">
                {item.pipeline_output.transaction_text}
              </Table.Td>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </div>
  );
}
