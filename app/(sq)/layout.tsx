import SiteLayout, { metadataFor } from "../SiteLayout";

export const metadata = metadataFor("sq");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="sq">{children}</SiteLayout>;
}
