import { Hero } from "@/components/marketing/hero";
import { SupportedNetworks } from "@/components/marketing/networks";
import { Services } from "@/components/marketing/services";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Avorun",
  description: "Web3 infrastructure: RPC nodes, archive & trace and Web3 data APIs.",
  parentOrganization: { "@type": "Organization", name: "CLP Network Bilişim & Yazılım" },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Services />
      <SupportedNetworks />
    </>
  );
}
