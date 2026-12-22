import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { Link } from "react-router-dom";

type RouterLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
};

const RouterLink = forwardRef<HTMLAnchorElement, RouterLinkProps>(
  ({ href, ...rest }, ref) => <Link ref={ref} to={href} {...rest} />,
);
RouterLink.displayName = "RouterLink";

export default RouterLink;
