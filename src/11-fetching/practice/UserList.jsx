import { useState, useEffect } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    
    async function loadUsers () {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
          throw new Error("Could not load users");
        }
        const data = await response.json();

        setUsers(data);
      } catch (err) {
        setError(err.message);
      }
      setIsLoading(false);
    }

    loadUsers();
  }, []);


  return (
    <div>
      <h2>Users</h2>
      {error && <p>{error}</p>}
      
      {isLoading ? <p>Loading...</p> 
        : <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}, {user.email}</li>
        ))}
        </ul>
      }
    </div>
  );
}

export default UserList;