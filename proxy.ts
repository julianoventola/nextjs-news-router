import { NextResponse, type NextRequest } from 'next/server.js';

export default function middleware(request: NextRequest) {
  return NextResponse.next()
}