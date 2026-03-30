import { TrendingDown, TrendingUp, Minus, ArrowRight } from 'lucide-react';

export type RateTrend = 'up' | 'down' | 'flat';

export interface RateRow {
  product: string;
  rate: string;
  trend: string;
}

interface RateTableProps {
  rates: RateRow[];
}

function normalizeTrend(trend: string): RateTrend {
  if (trend === 'up') return 'up';
  if (trend === 'down') return 'down';
  return 'flat';
}

function TrendIcon({ trend }: { trend: string }) {
  const normalizedTrend = normalizeTrend(trend);

  if (normalizedTrend === 'up') {
    return <TrendingUp className="w-5 h-5 text-red-500" />;
  }

  if (normalizedTrend === 'down') {
    return <TrendingDown className="w-5 h-5 text-green-500" />;
  }

  return <Minus className="w-5 h-5 text-gray-400" />;
}

export default function RateTable({ rates }: RateTableProps) {
  const asOfLabel = new Date().toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="px-4 py-16 md:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white p-8 shadow-xl md:p-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              className="mb-2 text-sm font-semibold uppercase tracking-[0.2em]"
              style={{ color: 'hsl(173 80% 40%)' }}
            >
              Rates updated daily
            </p>
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Current Mortgage Rates
            </h2>
          </div>

          <a
            href="#calculator"
            className="inline-flex items-center gap-2 self-start rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.02]"
            style={{ backgroundColor: 'hsl(173 80% 40%)' }}
          >
            Get Your Personal Rate Quote
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 md:block">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Product
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Rate
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Trend
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {rates.map((rate) => (
                <tr key={rate.product} className="transition-colors hover:bg-slate-50">
                  <td className="px-6 py-5 text-base font-bold text-slate-900">
                    {rate.product}
                  </td>
                  <td
                    className="px-6 py-5 text-base font-bold"
                    style={{ color: 'hsl(173 80% 40%)' }}
                  >
                    {rate.rate}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <TrendIcon trend={rate.trend} />
                      <span className="capitalize">{normalizeTrend(rate.trend)}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-4 md:hidden">
          {rates.map((rate) => (
            <div
              key={rate.product}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold text-slate-900">{rate.product}</h3>
                <TrendIcon trend={rate.trend} />
              </div>
              <div
                className="mb-2 text-2xl font-bold"
                style={{ color: 'hsl(173 80% 40%)' }}
              >
                {rate.rate}
              </div>
              <p className="text-sm capitalize text-slate-500">
                Trend: {normalizeTrend(rate.trend)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
          As of {asOfLabel}
        </div>
      </div>
    </section>
  );
}
