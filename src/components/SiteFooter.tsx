import { Footer } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getRequestMessages } from "@/locales/server";

export async function SiteFooter() {
  const { nav, footer, home } = await getRequestMessages();

  return (
    <Footer
      brandName={siteConfig.siteName}
      rule={footer.rule}
      groups={[
        {
          title: footer.learn,
          links: [
            { href: "/darslar", label: nav.lessons },
            { href: "/boshlash", label: home.heroUnsure },
            { href: "/lugat", label: nav.glossary },
            { href: "/qopqon", label: nav.qopqon },
          ],
        },
        {
          title: footer.practise,
          links: [
            { href: "/mashq", label: nav.practice },
            { href: "/tergov", label: nav.tergov },
            { href: "/terminal", label: nav.terminal },
            { href: "/buyruqlar", label: footer.commands },
            { href: "/asboblar", label: nav.tools },
          ],
        },
        {
          title: footer.platform,
          links: [
            { href: "/reyting", label: nav.compete },
            { href: "/maxfiylik", label: footer.privacy },
            { href: "/en", label: footer.english },
            { href: "/kirish", label: nav.login },
            { href: "/royxat", label: nav.joinFree },
          ],
        },
      ]}
    />
  );
}
