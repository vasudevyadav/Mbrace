import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { getPageSeo } from "@/lib/queries";

// Public content can be served from the route cache. Admin mutations already
// revalidate affected routes, while this short interval covers shared content.
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("home");
  return { title: { absolute: seo.metaTitle }, description: seo.metaDescription, alternates: { canonical: "/" } };
}

export default function Home() {
  return <HomePage />;
}
