import { useState, useEffect } from "react";
import SearchBox from "./components/SearchBox";
import UserList from "./components/UserList";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch users when component mounts
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  // Filter users by search input
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Mini Project 4: Search Filter</h1>

      <SearchBox search={search} setSearch={setSearch} />
      <UserList users={filteredUsers} />
    </div>
  );
}
