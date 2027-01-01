import { ImmersivePortfolio } from "./immersive-portfolio";

export default function Home() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "KASUZAZ TECHNOLOGY",
    url: "https://kasuzaz.my/",
    logo: "https://kasuzaz.my/kasuzaz-logo.png",
    email: "aizul@kasuzaz.my",
    telephone: "+601124819812",
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <ImmersivePortfolio />
    </>
  );
}
