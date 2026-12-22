import {
  Avatar,
  Button,
  IconButton,
  MobileMenu,
  MobileMenuItem,
  NavigationBar,
  NavigationBarLink,
} from "kodajetic";
import { MenuIcon } from "kodajetic/icons";
import type { MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { logOut } from "../../redux/auth/operations";
import { selectUser } from "../../redux/auth/selectors";
import Logo from "../Logo/Logo";
import RouterLink from "../RouterLink/RouterLink";

const links = [
  { href: "/", label: "Home" },
  { href: "/library", label: "My library" },
];

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const userName = user?.name ?? "";
  const initials = userName.trim().charAt(0).toUpperCase() || "?";

  // MobileMenuItem always renders a plain <a>, which would reload the page.
  const followLink = (event: MouseEvent, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    navigate(href);
  };

  const logOutButton = (
    <Button
      className="shape-pill weight-bold tablet:px-30"
      emphasis="outline"
      intent="neutral"
      onClick={() => {
        // The private route sends the user to /login once the session is gone.
        void dispatch(logOut());
      }}
    >
      Log out
    </Button>
  );

  return (
    <NavigationBar
      className="mb-10 px-20 py-10 corner-lg depth-none tablet:mb-15 tablet:py-15"
      classNames={{
        container: "gap-10 tablet:gap-30",
        menu: "order-last",
        navigation: "gap-20 desktop:gap-30",
        actions: "gap-15",
      }}
      brand={<Logo lockupFrom="desktop" />}
      linkType="line"
      layout="nav-center"
      menu={
        <MobileMenu
          type="drawer"
          className="w-200 layer-lift depth-none"
          classNames={{
            header: "justify-end",
            items: "grid place-content-center",
            footer: "items-center pb-40 depth-none",
          }}
          footer={logOutButton}
          trigger={
            <IconButton
              emphasis="ghost"
              intent="neutral"
              icon={<MenuIcon />}
              label="Menu"
            />
          }
        >
          {links.map(({ href, label }) => (
            <MobileMenuItem
              key={href}
              href={href}
              className="w-fit min-h-40 px-0 layer-lift ink-soft type-label-md aria-current:edge-b aria-current:edge-w-thick aria-current:edge-focus aria-current:ink-strong"
              selected={pathname === href}
              onClick={(event) => followLink(event, href)}
            >
              {label}
            </MobileMenuItem>
          ))}
        </MobileMenu>
      }
      mobileActions={
        <Avatar
          name={userName}
          initials={initials}
          className="edge layer-lift"
        />
      }
      actions={
        <>
          <div className="flex items-center gap-10">
            <Avatar
              name={userName}
              initials={initials}
              className="edge layer-lift"
              decorative
            />
            <span className="hidden nowrap ink-strong type-label-md weight-bold desktop:inline">
              {userName}
            </span>
          </div>
          {logOutButton}
        </>
      }
    >
      {links.map(({ href, label }) => (
        <NavigationBarLink
          key={href}
          as={RouterLink}
          href={href}
          className="px-5 ink-soft hover:ink-strong aria-current:ink-strong"
          current={pathname === href}
        >
          {label}
        </NavigationBarLink>
      ))}
    </NavigationBar>
  );
}
