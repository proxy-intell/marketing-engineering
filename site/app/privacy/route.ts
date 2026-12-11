import { notFound } from "@/lib/handlers";
import { renderPrivacyPage } from "@/lib/privacy";

export const dynamic = "force-dynamic";
export const GET = () => new Response(renderPrivacyPage(), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" } });
export { notFound as HEAD, notFound as POST, notFound as PUT, notFound as PATCH, notFound as DELETE, notFound as OPTIONS };
