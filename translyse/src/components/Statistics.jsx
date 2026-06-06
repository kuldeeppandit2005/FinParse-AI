import { useEffect, useState } from "react";

export default function Statistics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/statistics")
      .then((res) => res.json())
      .then((data) => {
        setStats(data.statistics);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h3>Loading Statistics...</h3>;
  if (error) return <h3>Error: {error}</h3>;

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Statistics</h2>
      <pre>{JSON.stringify(stats, null, 2)}</pre>
    </div>
  );
}
