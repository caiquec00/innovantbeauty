import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// ATIVAR/DESATIVAR MANUTENÇÃO
// Mudar para false quando terminar as modificações
const MAINTENANCE_MODE = true;

export function middleware(request: NextRequest) {
  // Se manutenção estiver desativada, não fazer nada
  if (!MAINTENANCE_MODE) {
    return NextResponse.next();
  }

  // Permitir acesso à página de manutenção
  if (request.nextUrl.pathname === '/maintenance') {
    return NextResponse.next();
  }

  // Permitir acesso a arquivos estáticos e API routes
  if (
    request.nextUrl.pathname.startsWith('/_next') ||
    request.nextUrl.pathname.startsWith('/api') ||
    request.nextUrl.pathname.startsWith('/images') ||
    request.nextUrl.pathname.startsWith('/favicon.ico')
  ) {
    return NextResponse.next();
  }

  // Redirecionar tudo para manutenção
  return NextResponse.redirect(new URL('/maintenance', request.url));
}

export const config = {
  matcher: '/((?!_next/static|_next/image|favicon.ico).*)',
};

