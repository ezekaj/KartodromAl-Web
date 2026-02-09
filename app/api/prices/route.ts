import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

// Redirect to the pricing route for backward compatibility
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const pricingUrl = new URL('/api/pricing', request.url);
  
  // Forward all search parameters
  searchParams.forEach((value, key) => {
    pricingUrl.searchParams.set(key, value);
  });

  return NextResponse.redirect(pricingUrl);
}

export async function POST(request: NextRequest) {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}