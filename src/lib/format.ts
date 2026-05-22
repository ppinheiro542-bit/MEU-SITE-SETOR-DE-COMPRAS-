const BRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const INT = new Intl.NumberFormat('pt-BR');

export function formatBRL(value: number | string): string {
  return BRL.format(Number(value));
}

export function formatInt(value: number | string): string {
  return INT.format(Number(value));
}
