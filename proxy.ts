import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Callback musi pozostać dostępny bez sesji
  if (pathname === "/auth/callback") {
    return NextResponse.next();
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });

          Object.entries(headers ?? {}).forEach(([key, value]) => {
            supabaseResponse.headers.set(key, value);
          });
        },
      },
    }
  );

  // Weryfikacja JWT zamiast pobierania użytkownika
  const { data, error } = await supabase.auth.getClaims();

  const isAuthenticated = !error && !!data?.claims?.sub;

  const isLoginPage =
    pathname === "/login" || pathname.startsWith("/login/");

  const isRegisterPage =
    pathname === "/register" || pathname.startsWith("/register/");

  const isHomePage = pathname === "/";

  // Przekierowanie z zachowaniem odświeżonych cookies
  function redirectTo(path: string) {
    const response = NextResponse.redirect(
      new URL(path, request.url)
    );

    supabaseResponse.cookies.getAll().forEach((cookie) => {
      response.cookies.set(cookie);
    });

    response.headers.set("Cache-Control", "private, no-store");

    return response;
  }

  // Niezalogowany użytkownik
  if (!isAuthenticated && !isLoginPage && !isRegisterPage) {
    return redirectTo("/login");
  }

  // Zalogowany użytkownik
  if (isAuthenticated && (isLoginPage || isHomePage)) {
    return redirectTo("/dashboard");
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};