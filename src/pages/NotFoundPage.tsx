import { Heading, Link } from "kodajetic";
import RouterLink from "../components/RouterLink/RouterLink";

export default function NotFoundPage() {
  return (
    <section className="grid place-content-center place-items-center gap-20 min-h-500 p-20 corner-2xl layer-base text-center">
      <Heading level="h1" className="type-h5 tablet:type-h3">
        404 — Page not found
      </Heading>
      <Link as={RouterLink} href="/" className="ink-soft hover:ink-strong">
        Home
      </Link>
    </section>
  );
}
