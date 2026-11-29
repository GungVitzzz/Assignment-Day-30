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
        <p role="status">Loading user...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="space-y-4 py-8">
        <p role="alert">{error}</p>
        <Link to="/users" className={buttonVariants()}>
          Back to user list
        </Link>
      </Container>
    );
  }

  const { name, username, email, phone, address } = user;

  return (
    <Container className="space-y-6 py-8">
      <Link to="/users" className={buttonVariants({ variant: "outline" })}>
        Back to user list
      </Link>
      <section className="max-w-2xl space-y-5 rounded-xl border border-border bg-card p-6">
        <div>
          <h1 className="text-2xl font-semibold capitalize tracking-tight">
            {name.firstname} {name.lastname}
          </h1>
          <p className="mt-1 text-muted-foreground">@{username}</p>
        </div>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground">Email</dt>
            <dd>{email}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Phone</dt>
            <dd>{phone}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-sm text-muted-foreground">Address</dt>
            <dd className="capitalize">
              {`${address.street} ${address.number}, ${address.city}, ${address.zipcode}`}
            </dd>
          </div>
        </dl>
      </section>
    </Container>
  );
}

export default UserDetailPage;
