import { useEffect, useState } from "react";

import {
  getUsers,
  getUserIntake,
  updateUserGoal,
  deleteUser,
} from "../api";

import Navbar from "../components/Navbar";


function AdminDashboard() {

  const [users, setUsers] = useState([]);

  const [selectedUser, setSelectedUser] = useState(null);

  const [intakeHistory, setIntakeHistory] = useState([]);

  const [loading, setLoading] = useState(true);

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");


  // =========================
  // LOAD USERS
  // =========================

  const loadUsers = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getUsers();

      console.log("Users:", data);

      setUsers(
        data.users ||
        data.data ||
        data ||
        []
      );

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {

    loadUsers();

  }, []);


  // =========================
  // VIEW USER INTAKE
  // =========================

  const handleViewIntake = async (user) => {

    try {

      setError("");
      setMessage("");

      setSelectedUser(user);

      const data = await getUserIntake(user._id);

      console.log("User intake:", data);

      setIntakeHistory(
        data.history ||
        data.intakes ||
        data.logs ||
        data.data ||
        []
      );

    } catch (err) {

      setError(err.message);

    }
  };


  // =========================
  // UPDATE DAILY GOAL
  // =========================

  const handleUpdateGoal = async (userId, value) => {

    const newGoal = Number(value);

    // Reject 0 or negative values

    if (!newGoal || newGoal <= 0) {

      setError(
        "Daily goal must be greater than 0"
      );

      return;
    }


    try {

      setError("");
      setMessage("");

      await updateUserGoal(
        userId,
        newGoal
      );

      setMessage(
        "Daily goal updated successfully."
      );

      // Reload users so the updated
      // goal appears immediately

      await loadUsers();

    } catch (err) {

      setError(err.message);

    }
  };


  // =========================
  // DELETE USER
  // =========================

  const handleDeleteUser = async (user) => {

    const currentUser = JSON.parse(
      localStorage.getItem("user") || "null"
    );


    // IMPORTANT:
    // Admin cannot delete their own account

    if (currentUser?._id === user._id) {

      setError(
        "Admin cannot delete their own account."
      );

      return;
    }


    const confirmed = window.confirm(
      `Delete ${user.name || user.email}?`
    );


    if (!confirmed) {

      return;
    }


    try {

      setError("");
      setMessage("");

      await deleteUser(user._id);

      setMessage(
        "User deleted successfully."
      );


      // Clear selected user if deleted

      if (
        selectedUser?._id === user._id
      ) {

        setSelectedUser(null);

        setIntakeHistory([]);

      }


      await loadUsers();

    } catch (err) {

      setError(err.message);

    }
  };


  // =========================
  // UI
  // =========================

  return (

    <>

      <Navbar />


      <main className="page">

        <h1 className="page-title">
          Admin Dashboard
        </h1>


         


        {/* =========================
            SUCCESS MESSAGE
        ========================= */}

        {message && (

          <div className="success">

            {message}

          </div>

        )}


        {/* =========================
            ERROR MESSAGE
        ========================= */}

        {error && (

          <div className="error">

            {error}

          </div>

        )}


        {/* =========================
            REGISTERED USERS
        ========================= */}

        <div className="card">

          <h2>
            Registered Users
          </h2>


          {loading ? (

            <p>
              Loading users...
            </p>

          ) : users.length === 0 ? (

            <p>
              No users registered.
            </p>

          ) : (

            <div className="admin-users">

              {users.map((user) => (

                <div
                  className="admin-user"
                  key={user._id}
                >


                  {/* =========================
                      USER INFORMATION
                  ========================= */}

                  <div className="user-info">

                    <strong>
                      {user.name}
                    </strong>


                    <span>
                      {user.email}
                    </span>


                    <span>
                      Role: {user.role}
                    </span>


                    <span>
                      Daily Goal:{" "}
                      {user.dailyGoal || 2000} ml
                    </span>

                  </div>


                  {/* =========================
                      ACTIONS
                  ========================= */}

                  <div className="admin-actions">


                    {/* =========================
                        NORMAL USER ACTIONS
                    ========================= */}

                    {user.role !== "admin" && (

                      <>

                        {/* VIEW INTAKE */}

                        <button
                          onClick={() =>
                            handleViewIntake(user)
                          }
                        >
                          View Intake
                        </button>


                        {/* UPDATE GOAL */}

                        <div className="goal-update">

                          <input
                            type="number"
                            min="1"
                            placeholder="Goal ml"
                            defaultValue={
                              user.dailyGoal || 2000
                            }
                            id={`goal-${user._id}`}
                          />


                          <button
                            onClick={() => {

                              const input =
                                document.getElementById(
                                  `goal-${user._id}`
                                );

                              handleUpdateGoal(
                                user._id,
                                input.value
                              );

                            }}
                          >
                            Update Goal
                          </button>

                        </div>


                        {/* DELETE USER */}

                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDeleteUser(user)
                          }
                        >
                          Delete User
                        </button>

                      </>

                    )}


                    {/* =========================
                        ADMIN ACCOUNT
                    ========================= */}

                    {user.role === "admin" && (

                      <span
                        style={{
                          color: "#666",
                          fontSize: "14px",
                        }}
                      >
                        Admin account
                      </span>

                    )}

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>


        {/* =========================
            SELECTED USER INTAKE
        ========================= */}

        {selectedUser && (

          <div className="card">

            <h2>

              Intake History —{" "}

              {selectedUser.name}

            </h2>


            {intakeHistory.length === 0 ? (

              <p>
                No intake records found.
              </p>

            ) : (

              <div className="entries">

                {intakeHistory.map(
                  (entry, index) => (

                    <div
                      className="entry"
                      key={
                        entry._id || index
                      }
                    >

                      <span>

                        {entry.date
                          ? new Date(
                              entry.date
                            ).toLocaleString()
                          : "Entry"}

                      </span>


                      <strong>

                        {entry.amount || 0} ml

                      </strong>

                    </div>

                  )
                )}

              </div>

            )}

          </div>

        )}

      </main>

    </>

  );
}


export default AdminDashboard;