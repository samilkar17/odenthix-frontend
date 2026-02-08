import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// /login y callback OAuth son públicas; el resto requiere autenticación
const isPublicRoute = createRouteMatcher(['/login', '/login/sso-callback']);

export default clerkMiddleware(
  async (auth, req) => {
    if (!isPublicRoute(req)) {
      await auth.protect();
    }
  },
  {
    signInUrl: '/login',
  }
);

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
