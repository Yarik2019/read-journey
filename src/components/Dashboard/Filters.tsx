import type { SubmitEvent } from "react";
import { Button, Heading, Input, Link, Text } from "kodajetic";
import arrowIcon from "../../assets/icons/log-in.svg";
import RouterLink from "../RouterLink/RouterLink";

export type BookFilters = { title: string; author: string };

const steps = [
  {
    title: "Create a personal library:",
    text: "add the books you intend to read to it.",
  },
  {
    title: "Create your first workout:",
    text: "define a goal, choose a period, start training.",
  },
];

type FiltersProps = { onApply: (filters: BookFilters) => void };

export default function Filters({ onApply }: FiltersProps) {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onApply({
      title: String(data.get("title") ?? "").trim(),
      author: String(data.get("author") ?? "").trim(),
    });
  };

  return (
    <aside className="flex flex-col gap-20 min-w-0 p-20 corner-2xl layer-base tablet:flex-row tablet:gap-30 tablet:p-30 desktop:flex-col desktop:shrink-0 desktop:w-350 desktop:px-20 desktop:pt-40 desktop:pb-20 desktop:justify-between">
      <form
        className="flex flex-col gap-10 min-w-0 tablet:flex-1 desktop:flex-none"
        data-kj-field="filled"
        onSubmit={handleSubmit}
      >
        <p className="ms-15 ink-strong type-caption weight-medium tablet:type-label-md">
          Filters:
        </p>
        <Input
          className="min-h-45 tablet:min-h-50"
          name="title"
          prefix="Book title:"
          aria-label="Book title"
          placeholder="Enter text"
          autoComplete="off"
        />
        <Input
          className="min-h-45 tablet:min-h-50"
          name="author"
          prefix="The author:"
          aria-label="The author"
          placeholder="Enter text"
          autoComplete="off"
        />
        <Button
          type="submit"
          className="shape-pill self-start mt-10 weight-bold tablet:px-30"
          emphasis="outline"
          intent="neutral"
        >
          To apply
        </Button>
      </form>

      <section className="p-20 corner-md layer-lift type-label-md tablet:shrink-0 tablet:w-310 desktop:w-auto">
        <Heading level="h5" as="h2" className="mb-20 tablet:mb-30">
          Start your workout
        </Heading>
        <ol className="grid gap-20 p-0">
          {steps.map((step, index) => (
            <li key={step.title} className="flex items-start gap-15">
              <span
                className="grid flex-none place-items-center size-40 corner-round layer-invert ink-invert type-h5 tablet:size-45"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <p className="max-w-215 min-h-55 ink-soft">
                <span className="ink-strong">{step.title}</span> {step.text}
              </p>
            </li>
          ))}
        </ol>
        <div className="flex items-center justify-between mt-15 tablet:mt-20">
          <Link
            as={RouterLink}
            href="/library"
            className="ink-soft hover:ink-strong"
          >
            My library
          </Link>
          <RouterLink href="/library" aria-label="Go to my library">
            <img
              src={arrowIcon}
              width={24}
              height={24}
              alt=""
              className="block"
            />
          </RouterLink>
        </div>
      </section>

      <div className="hidden items-center gap-15 px-20 py-15 corner-md layer-lift desktop:flex">
        <span className="flex-none type-h2" aria-hidden="true">
          📚
        </span>
        <Text variant="label-md" ink="soft">
          "Books are <span className="ink-strong">windows</span> to the world,
          and reading is a journey into the unknown."
        </Text>
      </div>
    </aside>
  );
}
