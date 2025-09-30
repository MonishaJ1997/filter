export default function UserList({ users }) {
  return (
    <ul>
      {users.length > 0 ? (
        users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))
      ) : (
        <li>No users found</li>
      )}
    </ul>
  );
}
