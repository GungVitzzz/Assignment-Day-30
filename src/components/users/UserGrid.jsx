import { Link } from "react-router-dom";

function UserGrid({ users }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {users.map((user) => (
        <Link
          key={user.id}
          to={`/users/${user.id}`}
          className="space-y-2 rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted"
        >
          <h2 className="font-semibold capitalize">
            {user.name.firstname} {user.name.lastname}
          </h2>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <p className="text-sm">@{user.username}</p>
        </Link>
      ))}
    </div>
  );
}

export default UserGrid;
