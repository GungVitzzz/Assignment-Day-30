import Container from "./Container";
import { paymentLogo, brandLogo } from "@/data/brands";
import { footerLinks } from "@/data/footerLinks";
import { Link } from "react-router-dom";

function FooterColumn({ title, links }) {
  return (
    <div className="flex flex-col">
      <h3 className="text-base font-semibold mb-5">{title}</h3>

      <ul className="flex flex-col gap-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <span className="text-base font-normal">{link.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-12 border-t border-border">
      <Container className="py-6 space-y-12">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-8">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img
                src={brandLogo.src}
                alt={brandLogo.alt}
                className="size-11.25 shrink-0 object-contain"
                width={45}
                height={45}
              />
            </Link>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] gap-x-8 gap-y-8">
            {footerLinks.map((section) => (
              <FooterColumn
                key={section.id}
                title={section.title}
                links={section.links}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col flex-wrap items-center justify-center gap-8 mt-20">
          <h2 className="text-2xl font-semibold tracking-tight text-center">
            Payment Partners
          </h2>

          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
            {paymentLogo.map((partner) => (
              <img
                key={partner.id}
                src={partner.source}
                alt={partner.alt}
                className="h-11 w-auto object-contain"
              />
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
