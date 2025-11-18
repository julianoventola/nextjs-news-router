import { NextResponse, type NextRequest } from 'next/server.js';

export function middleware(request: NextRequest) {
  return NextResponse.next()
}