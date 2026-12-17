import { headerIcons } from "@/data/headerAssets";
import { brandLogo } from "@/data/brands";
import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import Container from "./Container";

export default function Header() {
  const { token, username, isAdmin, logout } = useAuth();

  return (
    <header>
      <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={brandLogo.src}
            alt={brandLogo.alt}
            className="h-10 w-auto"
            width="40"
            height="40"
          />
          <p className="text-2xl font-bold">{brandLogo.name}</p>
        </Link>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-6">
            {headerIcons.map((icon) => (
              <span key={icon.id}>
                <img src={icon.src} alt={icon.alt} />
              </span>
            ))}
          </div>
          {token ? (
            <>
              <span className="font-semibold">
                Hi, {username} ({isAdmin ? "Admin" : "User"})
              </span>
              {isAdmin && (
                <Link to="/users" className="font-semibold hover:underline">
                  Users
                </Link>
              )}
              <Button type="button" variant="outline" onClick={logout}>
                Log out
              </Button>
            </>
          ) : (
            <Link to="/login" className={buttonVariants()}>
              Log in
            </Link>
          )}
        </div>
      </Container>
    </header>
  );
}
