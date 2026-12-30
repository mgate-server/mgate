import { describe, expect, it } from 'vitest';
import { dnsCheckFeedback, type DnsCheckResponse } from './dnsCheck';

function response(statuses: string[], all_ok = false): DnsCheckResponse {
  return {
    domain: 'example.test',
    records: statuses.map((status) => ({ record_type: 'TXT', host: '@', value: 'v', status })),
    all_ok,
  };
}

describe('dnsCheckFeedback', () => {
  it('reports success only when every record was verified', () => {
    expect(dnsCheckFeedback(response(['ok', 'ok'], true)).type).toBe('success');
    expect(dnsCheckFeedback(response(['recommended', 'recommended'], true)).type).toBe('info');
    expect(dnsCheckFeedback(response([], true)).type).toBe('info');
  });

  it('warns about missing or differing records', () => {
    expect(dnsCheckFeedback(response(['ok', 'missing'])).type).toBe('warning');
    expect(dnsCheckFeedback(response(['mismatch', 'pending'])).type).toBe('warning');
  });

  it('reports an incomplete check separately', () => {
    expect(dnsCheckFeedback(response(['ok', 'pending'])).type).toBe('info');
  });
});
