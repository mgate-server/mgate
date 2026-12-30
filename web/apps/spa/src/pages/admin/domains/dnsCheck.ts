export interface DnsRecordDto {
  record_type: string;
  host: string;
  value: string;
  status: string;
}

export interface DnsCheckResponse {
  domain: string;
  records: DnsRecordDto[];
  all_ok: boolean;
}

export interface DnsCheckFeedback {
  type: 'success' | 'warning' | 'info';
  message: string;
}

/** Banner for the result of a DNS check: success, failed records, or an incomplete check. */
export function dnsCheckFeedback({ records, all_ok }: DnsCheckResponse): DnsCheckFeedback {
  if (all_ok && records.length > 0 && records.every((r) => r.status === 'ok')) {
    return { type: 'success', message: 'Все DNS-записи домена успешно подтверждены и активны!' };
  }
  if (records.some((r) => r.status === 'missing' || r.status === 'mismatch')) {
    const failed = records.filter((r) => r.status !== 'ok').length;
    return {
      type: 'warning',
      message: `Проверка выполнена: ${failed} из ${records.length} записей еще не подтверждены или отличаются от рекомендуемых в DNS.`,
    };
  }
  return {
    type: 'info',
    message:
      'Проверка DNS не завершена: часть записей проверить не удалось. Это не означает, что они отсутствуют — повторите проверку позже.',
  };
}
