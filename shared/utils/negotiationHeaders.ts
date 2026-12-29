import {type NextRequest} from 'next/server';
import {corsHeaders} from '../constants/global';

export function getNegotiationHeaders(request: NextRequest) {
  const negotiatorHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

  return negotiatorHeaders;
}

export function headersForAPIRoute(request: NextRequest) {
  const negotiatorHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

  return {
    ...corsHeaders,
    'Access-Control-Allow-Origin': negotiatorHeaders['x-forwarded-host'],
  };
}
