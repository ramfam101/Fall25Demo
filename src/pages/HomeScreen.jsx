import React, { useState, useEffect } from "react";
import logo from "../logo.svg";
import { useNavigate } from "react-router-dom";

export default function HomeScreen() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [showUsers, setShowUsers] = useState(false); // To toggle user visibility

  // Fetch users when the button is clicked
  const fetchUsers = async () => {
    try {
      const response = await fetch("/users"); // This will be proxied to your Express server
      const data = await response.json();
      setUsers(data); // Update state with the user data
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  // Toggle user visibility
  const handleShowUsers = () => {
    if (!showUsers) {
      fetchUsers(); // Fetch users only if not already showing
    }
    setShowUsers(!showUsers); // Toggle the state
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload. This is newbranch branch
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <button onClick={() => navigate("/second")}>Go to Second</button>
        <button onClick={() => navigate("/Fourth")}>Go to Fourth</button>
      </header>

      {/* Button to display users */}
      <div>
        <button onClick={handleShowUsers}>
          {showUsers ? "Hide Users" : "Show All Users"}
        </button>
      </div>

      {/* Display users when the button is pressed */}
      {showUsers && (
        <div>
          <h2>User List:</h2>
          <ul>
            {users.length > 0 ? (
              users.map((user) => (
                <li key={user._id}>
                  {user.name} - {user.email}
                </li>
              ))
            ) : (
              <p>No users available</p>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
