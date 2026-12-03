import { useState } from "react";
import { departments } from "../../data/playground";

export default function DatabaseDemo() {
  const [search, setSearch] = useState("");
  const [minimum, setMinimum] = useState(0);

  const visible = departments.filter((item) =>
    (item.name + " " + item.location)
      .toLowerCase()
      .includes(search.toLowerCase()) &&
    item.employees >= minimum
  );

  return (
    <div className="playground-panel">
      <h3>Database Query Concepts</h3>

      <p className="career-description">
        Explore filtering and aggregation using a sample department dataset.
      </p>

      <label className="module-field">
        Search department or location

        <input
          className="module-input"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search departments..."
        />
      </label>

      <label className="module-field">
        Minimum employees: {minimum}

        <input
          type="range"
          min="0"
          max="15"
          value={minimum}
          onChange={(event) => setMinimum(Number(event.target.value))}
        />
      </label>

      <pre className="module-code">
        {"SELECT * FROM departments\n" +
          "WHERE employees >= " + minimum + ";\n" +
          "-- Text search applied in the browser"}
      </pre>

      <div className="module-table-wrap">
        <table className="module-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Department</th>
              <th>Location</th>
              <th>Employees</th>
            </tr>
          </thead>

          <tbody>
            {visible.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.location}</td>
                <td>{item.employees}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="module-count">
        {visible.length} rows · Total employees:{" "}
        {visible.reduce((sum, item) => sum + item.employees, 0)}
      </p>

      <p className="module-count">
        Simulated query concepts using JavaScript.
        No live database connection.
      </p>
    </div>
  );
}
