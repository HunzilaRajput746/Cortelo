import { NextResponse, type NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";

/** Keeps the admin's Supabase session fresh on admin pages and handles 301 privacy redirects. */
export async function middleware(request: NextRequest) {
  const p = request.nextUrl.pathname;
  if (p === "/privacy" || p === "/privacy/" || p === "/privacy-policy" || p === "/privacy-policy/") {
    return NextResponse.redirect(new URL("/legal/privacy", request.url), 301);
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  let response = NextResponse.next({ request });
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list: { name: string; value: string; options: CookieOptions }[]) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  await supabase.auth.getUser();
  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/auth/:path*", "/privacy", "/privacy/", "/privacy-policy", "/privacy-policy/"],
};
