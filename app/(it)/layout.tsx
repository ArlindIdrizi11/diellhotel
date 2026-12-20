import SiteLayout, { metadataFor } from "../SiteLayout";

export const metadata = metadataFor("it");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="it">{children}</SiteLayout>;
}
