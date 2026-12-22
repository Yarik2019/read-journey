import { Logo as ProductLogo } from "kodajetic";

// Full class names, so the KodaJetic plugin finds them in the source.
// The lockup file is 40 tall with 17 of artwork: the negative margin trims the empty space.
const classes = {
  tablet: { mark: "flex tablet:hidden", lockup: "hidden tablet:flex -my-10" },
  desktop: {
    mark: "inline-flex desktop:hidden",
    lockup: "hidden desktop:inline-flex",
  },
};

type LogoProps = { lockupFrom: keyof typeof classes };

/** Mark only on small screens, mark and name from the given breakpoint up. */
export default function Logo({ lockupFrom }: LogoProps) {
  const { mark, lockup } = classes[lockupFrom];
  return (
    <>
      <ProductLogo type="mark" height={20} className={mark} />
      <ProductLogo height={40} className={lockup} />
    </>
  );
}
