import {getNegotiationHeaders, headersForAPIRoute} from './negotiationHeaders';
import {type NextRequest} from 'next/server';

const mockHeaders = new Headers();
mockHeaders.set('x-forwarded-host', 'localhost');
mockHeaders.set('accept-language', 'en');

const request = {
  headers: mockHeaders,
} as unknown as NextRequest;

describe('getNegotiationHeaders', () => {
  test('should return headers as a object', () => {
    const negotiatorHeaders = getNegotiationHeaders(request);

    expect(negotiatorHeaders).toEqual({
      'accept-language': 'en',
      'x-forwarded-host': 'localhost',
    });
  });

  test('should return headers for api route', () => {
    const headers = headersForAPIRoute(request);

    expect(headers).toHaveProperty('Access-Control-Allow-Methods');
    expect(headers).toHaveProperty('Access-Control-Allow-Headers');
    expect(headers).toHaveProperty('Access-Control-Allow-Origin');
  });
});
