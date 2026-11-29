import { categories } from "@/data/headerAssets";
import { Button } from "@/components/ui/button";
import Container from "./Container";

function Navbar() {
  return (
    <div>
      <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3">
        <ul className="flex flex-wrap min-w-0 gap-x-4 gap-y-2">
          {categories.map((category) => (
            <li key={category}>
              <span className="font-medium">{category}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Button type="button" disabled>
            Explore
          </Button>
          <Button type="button" variant="outline" disabled>
            Sale
          </Button>
        </div>
      </Container>
    </div>
  );
}

export default Navbar;
