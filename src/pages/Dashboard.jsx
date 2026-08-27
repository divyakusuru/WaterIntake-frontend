import { useEffect, useState } from "react";
import { addIntake, getTodayIntake, deleteIntake } from "../api";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [total, setTotal] = useState(0);
  const [goal, setGoal] = useState(2000);
  const [entries, setEntries] = useState([]);
  const [customAmount, setCustomAmount] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const loadTodayData = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTodayIntake();

      console.log("Today's intake:", data);

      /*
       * This handles common response formats.
       * We will adjust it if your backend uses
       * a different structure.
       */

      setTotal(
        data.total ||
        data.totalIntake ||
        data.intake ||
        0
      );

      setGoal(
        data.goal ||
        data.dailyGoal ||
        2000
      );

      setEntries(
        data.entries ||
        data.logs ||
        data.intakes ||
        []
      );

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodayData();
  }, []);

  const handleAddWater = async (amount) => {
    try {
      setError("");

      await addIntake(amount);

      await loadTodayData();

    } catch (error) {
      setError(error.message);
    }
  };

  const handleCustomAdd = async () => {

  const amount = Number(customAmount);

  if (!amount || amount <= 0) {
    setError(
      "Water amount must be greater than 0 ml"
    );
    return;
  }

  try {

    setError("");

    await addIntake(amount);

    setCustomAmount("");

    await loadTodayData();

  } catch (error) {

    setError(error.message);

  }
};

  const handleDelete = async (id) => {
    try {
      setError("");

      await deleteIntake(id);

      await loadTodayData();

    } catch (error) {
      setError(error.message);
    }
  };

  const percentage = Math.min(
    Math.round((total / goal) * 100),
    100
  );

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="page">
          <p>Loading dashboard...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="page">

        <h1 className="page-title">
          Water Intake Dashboard
        </h1>

        <p style={{ marginBottom: "20px" }}>
          Welcome, {user?.name || "User"}!
        </p>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        {/* Today's Progress */}

        <div className="card dashboard-card">

          <h2>Today's Intake</h2>

          <div className="water-total">
            {total} ml
          </div>

          <p>
            Daily goal: {goal} ml
          </p>

          <div className="progress-container">

            <div
              className="progress-bar"
              style={{
                width: `${percentage}%`,
              }}
            />

          </div>

          <p className="progress-text">
            {percentage}% of your daily goal
          </p>

        </div>


        {/* Add Water */}

        <div className="card dashboard-card">

  <h2>Add Water</h2>

  <div className="custom-water">

    <input
      type="number"
      min="1"
      placeholder="Enter amount in ml"
      value={customAmount}
      onChange={(e) =>
        setCustomAmount(e.target.value)
      }
    />

    <button
      className="primary-btn"
      onClick={handleCustomAdd}
    >
      Add Water
    </button>

  </div>


  <h3 className="quick-add-title">
    Quick Add
  </h3>


  <div className="water-buttons">

    <button
      onClick={() => handleAddWater(250)}
    >
      +250 ml
    </button>

    <button
      onClick={() => handleAddWater(500)}
    >
      +500 ml
    </button>

    <button
      onClick={() => handleAddWater(750)}
    >
      +750 ml
    </button>

  </div>

</div>


        {/* Today's Entries */}

        <div className="card dashboard-card">

          <h2>Today's Entries</h2>

          {entries.length === 0 ? (

            <p className="empty">
              No water entries yet.
            </p>

          ) : (

           <div className="entries">

  {entries.map((entry) => (

    <div
      className="entry"
      key={entry._id}
    >

      <div>

        <strong>
          {entry.amount} ml
        </strong>

        <span className="entry-time">
          {entry.createdAt
            ? new Date(
                entry.createdAt
              ).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            : ""}
        </span>

      </div>


      <button
        className="delete-btn"
        onClick={() =>
          handleDelete(entry._id)
        }
      >
        Delete
      </button>

                </div>

              ))}

            </div>

          )}

        </div>

      </main>
    </>
  );
}

export default Dashboard;