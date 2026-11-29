import { Link, useParams } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import Container from "@/components/layout/Container";
import { useAuth } from "@/context/useAuth";
import useUserDetail from "@/hooks/useUserDetail";

function UserDetailPage() {
  const { id } = useParams();
  const { token } = useAuth();
  const { loading, error, user } = useUserDetail(id, token);

  if (loading) {
    return (
      <Container className="py-8">
        <p role="status">Memuat pengguna...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="space-y-4 py-8">
        <p role="alert">{error}</p>
        <Link to="/users" className={buttonVariants()}>
          Kembali ke daftar pengguna
        </Link>
      </Container>
    );
  }

  return (
    <Container className="space-y-6 py-8">
      <Link to="/users" className={buttonVariants({ variant: "outline" })}>
        Kembali ke daftar pengguna
      </Link>
      <section className="max-w-2xl space-y-5 rounded-xl border border-border bg-card p-6">
        <div>
          <h1 className="text-2xl font-semibold capitalize tracking-tight">
            {user.name.firstname} {user.name.lastname}
          </h1>
          <p className="mt-1 text-muted-foreground">@{user.username}</p>
        </div>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground">Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Telepon</dt>
            <dd>{user.phone}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-sm text-muted-foreground">Alamat</dt>
            <dd className="capitalize">
              {user.address.street} {user.address.number}, {user.address.city},{" "}
              {user.address.zipcode}
            </dd>
          </div>
        </dl>
      </section>
    </Container>
  );
}

export default UserDetailPage;
