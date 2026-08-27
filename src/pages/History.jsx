import { useEffect, useState } from "react";
import { getHistory } from "../api";
import Navbar from "../components/Navbar";

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getHistory();

      console.log("History response:", data);

      setHistory(
        data.history ||
        data.data ||
        data ||
        []
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="page">

        <h1 className="page-title">
          Intake History
        </h1>

        {loading && (
          <div className="card">
            Loading history...
          </div>
        )}

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        {!loading && !error && history.length === 0 && (
          <div className="card">
            <p>No intake history available.</p>
          </div>
        )}

        {!loading && history.length > 0 && (
          <div className="card">

            <div className="history-list">

              {history.map((item, index) => (

                <div
                  className="history-item"
                  key={item._id || index}
                >

                  <div>
                    <strong>
                      {item.date ||
                       item._id ||
                       "Date"}
                    </strong>
                  </div>

                  <div className="history-total">
                    {item.total ||
                     item.totalIntake ||
                     item.amount ||
                     0} ml
                  </div>

                </div>

              ))}

            </div>

          </div>
        )}

      </main>
    </>
  );
}

export default History;