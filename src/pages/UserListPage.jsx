import Container from "@/components/layout/Container";
import Pagination from "@/components/catalog/Pagination";
import UserGrid from "@/components/users/UserGrid";
import { useAuth } from "@/context/useAuth";
import useUserList from "@/hooks/useUserList";

function UserListPage() {
  const { token } = useAuth();
  const {
    users,
    paginatedUsers,
    loading,
    error,
    currentPage,
    totalPages,
    setCurrentPage
  } = useUserList(token);

  let content;
  if (loading) {
    content = <p role="status">Loading user...</p>;
  } else if (error) {
    content = <p role="alert">{error}</p>;
  } else if (users.length === 0) {
    content = <p role="status">No users found.</p>;
  } else {
    content = (
      <>
        <UserGrid users={paginatedUsers} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </>
    );
  }

  return (
    <Container className="space-y-6 py-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">User list</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Marketplace users fetched from the Fake Store API.
        </p>
      </div>
      {content}
    </Container>
  );
}

export default UserListPage;
