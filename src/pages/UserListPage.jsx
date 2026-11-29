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

  return (
    <Container className="space-y-6 py-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Daftar pengguna</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Pengguna marketplace yang diambil dari Fake Store API.
        </p>
      </div>
      {loading ? (
        <p role="status">Memuat pengguna...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : users.length === 0 ? (
        <p role="status">Belum ada data pengguna.</p>
      ) : (
        <>
          <UserGrid users={paginatedUsers} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </Container>
  );
}

export default UserListPage;
