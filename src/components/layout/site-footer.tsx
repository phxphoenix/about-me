import { siteConfig } from "@/lib/site-config";
import { ExternalLink } from "@/components/ui/external-link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle py-8 text-sm text-ink-muted md:py-10">
      <div className="mx-auto flex w-full max-w-[74rem] flex-wrap items-center justify-between gap-4 px-5 md:px-8">
        <p className="m-0">
          {siteConfig.handle} · Built with the Full-Team AI Software Builder workflow
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <ExternalLink
            href={siteConfig.githubUrl}
            className="min-h-11 font-medium text-ink-muted no-underline hover:text-primary hover:underline"
          >
            GitHub
          </ExternalLink>
          <ExternalLink
            href={siteConfig.agensiUrl}
            className="min-h-11 font-medium text-ink-muted no-underline hover:text-primary hover:underline"
          >
            Agensi
          </ExternalLink>
          <ExternalLink
            href={siteConfig.linkedinUrl}
            className="min-h-11 font-medium text-ink-muted no-underline hover:text-primary hover:underline"
          >
            LinkedIn
          </ExternalLink>
        </div>
      </div>
    </footer>
  );
}
