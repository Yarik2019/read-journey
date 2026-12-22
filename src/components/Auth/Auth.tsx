import { Heading } from "kodajetic";
import { Outlet } from "react-router-dom";
import phonePreview from "../../assets/images/iPhone_15_Black.png";
import Logo from "../Logo/Logo";

export default function Auth() {
  return (
    <main className="page flex flex-col gap-10 min-h-screen py-20 tablet:py-30 desktop:grid desktop:cols-2 desktop:gap-15">
      <section className="min-w-0 px-20 pt-20 pb-40 corner-2xl layer-base tablet:flex-1 tablet:px-60 tablet:pt-40">
        <Logo lockupFrom="tablet" />
        <Heading
          level="h1"
          className="max-w-470 mt-40 mb-20 type-h3 tablet:mt-150 tablet:mb-40 tablet:type-display desktop:mt-100 desktop:type-h1"
        >
          Expand your mind, reading <span className="opacity-50">a book</span>
        </Heading>
        <Outlet />
      </section>
      <div className="flex justify-center h-350 px-20 pt-20 overflow-hidden corner-2xl layer-base tablet:hidden desktop:flex desktop:h-full desktop:pt-80">
        <img
          className="self-start w-255 desktop:self-end desktop:w-410"
          src={phonePreview}
          width={411}
          height={656}
          alt="Read Journey app on a phone"
        />
      </div>
    </main>
  );
}
