
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Các request đăng nhập đi qua /api trên cùng domain frontend. Vì vậy cookie
// HttpOnly do backend trả về sẽ được trình duyệt lưu cho domain frontend và
// proxy của Next.js có thể đọc cookie ở đây.
export function proxy(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  if (token) {
    return NextResponse.next();
  } else {
    return NextResponse.redirect(new URL('/', request.url));
  }
}

export const config = {
  matcher: [
    '/company-manage/:path*',
    '/user-manage/:path*'
  ],
}
