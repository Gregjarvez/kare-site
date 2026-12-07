import type { Route } from "./+types/terms";
import { LegalPage, type Section } from "~/components/legal-page";
import { CONTACT_EMAIL, pageMeta } from "~/site";

export function meta({}: Route.MetaArgs) {
  return pageMeta("Terms · Kare", "The terms for using Kare.", "/terms/");
}

const sections: Section[] = [
  {
    id: "using",
    title: "Using Kare",
    body: (
      <>
        <p>
          Kare is a sand tray on your phone: you write a thought into the sand, let it go, and watch it raked away. You
          may use it for your own, personal use. Please don't copy, resell or take the app apart, or use it to break the
          law.
        </p>
        <p>
          Kare is sold through the App Store, so Apple's{" "}
          <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
            Licensed Application End User License Agreement
          </a>{" "}
          also applies. Where these terms and Apple's say different things, Apple's apply.
        </p>
      </>
    ),
  },
  {
    id: "therapy",
    title: "Kare isn't therapy",
    body: (
      <p>
        Kare is a calm place to set a thought down. It isn't medical or mental health care, and it can't help in an
        emergency. If something feels too heavy to carry, <a href="https://findahelpline.com">findahelpline.com</a> lists
        free, confidential helplines near you.
      </p>
    ),
  },
  {
    id: "words",
    title: "Your words",
    body: (
      <p>
        What you write stays on your phone and is yours. The <a href="/privacy/">privacy policy</a> says exactly what
        Kare keeps and what it sends. If you choose to share a picture or video of your sand, it goes only where you send
        it, and that service's own terms apply there.
      </p>
    ),
  },
  {
    id: "premium",
    title: "Kare Premium",
    body: (
      <p>
        Kare Premium is an optional one-time purchase that opens every sand, tray and rod. It is sold and paid for
        through Apple, belongs to your Apple Account, and can be restored from Kare's settings. Refunds are handled by
        Apple.
      </p>
    ),
  },
  {
    id: "as-is",
    title: "As it is",
    body: (
      <p>
        We work to keep Kare calm and reliable, but it is provided as it is, without warranties, and it may change over
        time. To the extent the law allows, we aren't liable for any loss that comes from using it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: <p>If these terms change, the new version will appear on this page with a new effective date.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <LegalPage
      eyebrow="Kare · Effective 7 December 2026"
      title="Terms"
      lede="A few plain rules for using Kare."
      sections={sections}
    />
  );
}
