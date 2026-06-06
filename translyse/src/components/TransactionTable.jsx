import React from "react";
import InfiniteScroll from "react-infinite-scroll-component";

export default function TransactionTable({ rows, selected, setSelected }) {
  const toggleSelect = (idx) => {
    if (selected.includes(idx)) {
      setSelected(selected.filter((i) => i !== idx));
    } else {
      setSelected([...selected, idx]);
    }
  };

  // SELECT ALL
  const selectAll = () => {
    const allIndexes = rows.map((_, idx) => idx);
    setSelected(allIndexes);
  };

  // UNSELECT ALL
  const unselectAll = () => {
    setSelected([]);
  };

  return (
    <div>
      {/* Buttons */}
      <div style={{ marginBottom: "10px" }}>
        <button onClick={selectAll} style={{ marginRight: "10px" }}>
          Select All
        </button>

        <button onClick={unselectAll}>Unselect All</button>
      </div>

      <div id="scrollDiv" style={{ height: "400px", overflow: "auto" }}>
        <InfiniteScroll
          dataLength={rows.length}
          next={() => {}}
          hasMore={false}
          scrollableTarget="scrollDiv"
        >
          <table border="1" width="100%">
            <thead>
              <tr>
                <th>Select</th>
                {Object.keys(rows[0] || {}).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  style={{
                    background: selected.includes(idx) ? "#d2f8d2" : "",
                  }}
                >
                  <td>
                    <input
                      type="checkbox"
                      checked={selected.includes(idx)}
                      onChange={() => toggleSelect(idx)}
                    />
                  </td>

                  {Object.values(row).map((val, i) => (
                    <td key={i}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </InfiniteScroll>
      </div>
    </div>
  );
}
