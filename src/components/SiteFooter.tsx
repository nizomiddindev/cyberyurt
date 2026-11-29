import { Footer } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getMessages } from "@/locales";

export function SiteFooter() {
  const { nav, footer } = getMessages();

  return (
    <Footer
      brandName={siteConfig.siteName}
      rule={footer.rule}
      groups={[
        {
          title: footer.learn,
          links: [
            { href: "/darslar", label: nav.lessons },
            { href: "/lugat", label: nav.glossary },
            { href: "/qopqon", label: nav.qopqon },
            { href: "/maxfiylik", label: footer.privacy },
          ],
        },
        {
          title: footer.practise,
          links: [
            { href: "/mashq", label: nav.practice },
            { href: "/terminal", label: nav.terminal },
            { href: "/buyruqlar", label: footer.commands },
            { href: "/asboblar", label: nav.tools },
            { href: "/reyting", label: nav.leaderboard },
          ],
        },
      ]}
    />
  );
}
