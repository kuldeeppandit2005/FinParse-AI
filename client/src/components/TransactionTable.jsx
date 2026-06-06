import React, { useMemo } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import Button from "../components/Button";
import Table from "../components/Table";

export default function TransactionTable({
  rows = [],
  selected = [],
  setSelected,
  loadMore = () => {},
  hasMore = false,
}) {
  const columns = useMemo(() => Object.keys(rows[0] || {}), [rows]);

  const toggleSelect = (idx) => {
    if (selected.includes(idx)) {
      setSelected(selected.filter((i) => i !== idx));
    } else {
      setSelected([...selected, idx]);
    }
  };

  const selectAll = () => {
    const allIndexes = rows.map((_, idx) => idx);
    setSelected(allIndexes);
  };

  const unselectAll = () => {
    setSelected([]);
  };

  // defensive
  if (!Array.isArray(rows)) return null;

  return (
    <div className="mx-auto w-full mt-6">
      {/* Card */}
      <div className="w-full bg-white border rounded-xl shadow-sm overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b bg-gray-50 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              Transactions
            </h3>
            <p className="text-sm text-gray-500">
              Select rows to analyze or generate statistics
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="primary" onClick={selectAll}>
              Select All
            </Button>
            <Button variant="secondary" onClick={unselectAll}>
              Unselect All
            </Button>
            <span className="text-sm text-gray-600">
              {selected.length} selected
            </span>
          </div>
        </div>

        {/* Table container */}
        <div id="scrollDiv" className="px-4 py-4">
          <div
            className="border rounded-lg overflow-auto bg-white"
            style={{ height: 420 }}
          >
            <InfiniteScroll
              dataLength={rows.length}
              next={loadMore}
              hasMore={hasMore}
              scrollableTarget="scrollDiv"
              loader={
                <div className="p-4 text-center text-sm text-gray-600">
                  Loading...
                </div>
              }
            >
              <Table className="min-w-full table-auto text-sm">
                <Table.Head>
                  <Table.Row>
                    <Table.Th className="w-14">Select</Table.Th>
                    {columns.map((col) => (
                      <Table.Th key={col}>{col.replace(/_/g, " ")}</Table.Th>
                    ))}
                  </Table.Row>
                </Table.Head>

                <Table.Body>
                  {rows.length === 0 ? (
                    <Table.Row>
                      <Table.Td
                        colSpan={columns.length + 1}
                        className="p-6 text-center text-gray-500"
                      >
                        No transactions loaded
                      </Table.Td>
                    </Table.Row>
                  ) : (
                    rows.map((row, idx) => (
                      <Table.Row
                        key={idx}
                        className={selected.includes(idx) ? "bg-green-50" : ""}
                      >
                        <Table.Td className="p-3">
                          <input
                            type="checkbox"
                            checked={selected.includes(idx)}
                            onChange={() => toggleSelect(idx)}
                            className="cursor-pointer"
                          />
                        </Table.Td>

                        {columns.map((col, i) => (
                          <Table.Td
                            key={i}
                            className="p-3 align-top break-words text-xs text-gray-800"
                          >
                            {String(row[col] ?? "")}
                          </Table.Td>
                        ))}
                      </Table.Row>
                    ))
                  )}
                </Table.Body>
              </Table>
            </InfiniteScroll>
          </div>
        </div>
      </div>
    </div>
  );
}
