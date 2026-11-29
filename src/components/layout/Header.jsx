import { headerIcons } from "@/data/headerAssets";
import { brandLogo } from "@/data/brands";
import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import Container from "./Container";

function Header() {
  const { token, logout } = useAuth();
  const icons = headerIcons.map((icon) => (
    <span key={icon.id}>
      <img src={icon.src} alt={icon.alt} />
    </span>
  ));

  return (
    <header>
      <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={brandLogo.src}
            alt={brandLogo.alt}
            className="h-10 w-auto"
          />
          <p className="text-2xl font-bold">{brandLogo.name}</p>
        </Link>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-6">{icons}</div>
          {token ? (
            <>
              <Link to="/users" className="font-semibold hover:underline">
                Pengguna
              </Link>
              <Button type="button" variant="outline" onClick={logout}>
                Keluar
              </Button>
            </>
          ) : (
            <Link to="/login" className={buttonVariants()}>
              Masuk
            </Link>
          )}
        </div>
      </Container>
    </header>
  );
}

export default Header;
