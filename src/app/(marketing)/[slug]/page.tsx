import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/marketing/page-intro";
import { ButtonLink } from "@/components/ui/button";

/** Lightweight demo pages for footer links (brief: "links may point to demo pages"). */
const PAGES: Record<string, { title: string; text: string }> = {
  about: { title: "About Avorun", text: "Avorun is built by CLP Network Bilişim & Yazılım to make blockchain infrastructure simple and reliable for developers." },
  careers: { title: "Careers", text: "We're a small team building Web3 infrastructure. Open roles will be listed here." },
  contact: { title: "Contact", text: "Questions about the beta, Growth or Enterprise plans? Reach out and we'll get back to you." },
  status: { title: "System status", text: "A public status page will be available at launch. During beta, incidents are announced in the dashboard." },
  privacy: { title: "Privacy", text: "Demo page. The privacy policy will be published before launch." },
  terms: { title: "Terms", text: "Demo page. Terms of service will be published before launch." },
};

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: PAGES[slug]?.title ?? "Not found" };
}

export default async function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) notFound();
  return (
    <>
      <PageIntro eyebrow="Avorun" title={page.title}>
        {page.text}
      </PageIntro>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
        <ButtonLink href="/" variant="secondary">
          Back to home
        </ButtonLink>
      </div>
    </>
  );
}
