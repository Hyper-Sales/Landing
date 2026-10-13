import { useTranslations } from "next-intl";
import Image from "next/image";

import { jsxText } from "@/i18n/jsx-text";

import type { CustomerStory } from "@/lib/customers";

type Person = CustomerStory["person"];

/** The person's small round photo, name and role under a quote. */
export function Attribution({ person }: { person: Person }) {
  return (
    <figcaption className="mt-6 flex items-center gap-3">
      <Image
        src={person.photo}
        alt=""
        width={96}
        height={128}
        className="size-11 rounded-full object-cover"
        style={{ objectPosition: person.focus }}
      />
      <span className="text-sm leading-tight">
        <span className="block font-medium text-black">{person.name}</span>
        <span className="text-stone-500">{person.role}</span>
      </span>
    </figcaption>
  );
}

/** A quote set into a chapter, with a blue rule on its left. */
export function PullQuote({
  person,
  children,
}: {
  person: Person;
  children: string;
}) {
  const t = useTranslations("Stories");
  return (
    <figure className="my-10 border-s-2 border-blue-700 ps-6 md:ps-8">
      <blockquote className="text-2xl leading-snug font-medium tracking-tight text-black md:text-[1.75rem]">
        {jsxText((v) => t.rich("quoted", v), { text: children })}
      </blockquote>
      <Attribution person={person} />
    </figure>
  );
}

/** One numbered part of a story. */
export function Chapter({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-3xl">
      <p className="font-mono text-sm text-blue-700">{number}</p>
      <h2 className="mt-2 text-3xl leading-tight font-medium tracking-tight text-black md:text-4xl">
        {title}
      </h2>
      <div className="mt-6 space-y-5 text-lg leading-relaxed text-stone-600">
        {children}
      </div>
    </section>
  );
}

/** The closing quote, centered under the person's photo. */
export function ClosingQuote({
  person,
  children,
}: {
  person: Person;
  children: string;
}) {
  const t = useTranslations("Stories");
  return (
    <section className="page-width py-24 md:py-32">
      <figure className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <Image
          src={person.photo}
          alt=""
          width={240}
          height={320}
          className="size-24 rounded-full object-cover ring-8 ring-blue-50"
          style={{ objectPosition: person.focus }}
        />
        <blockquote className="mt-8 text-3xl leading-tight font-medium tracking-tight text-black md:text-5xl">
          {jsxText((v) => t.rich("quoted", v), { text: children })}
        </blockquote>
        <figcaption className="mt-6 text-lg">
          <span className="font-medium text-black">{person.name}</span>
          <span className="text-stone-500">, {person.role}</span>
        </figcaption>
      </figure>
    </section>
  );
}
