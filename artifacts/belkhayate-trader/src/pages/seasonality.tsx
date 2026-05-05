import { useState } from "react";

const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];

type Bias = 'bull' | 'bear' | 'neutral' | 'mixed';

interface MonthData {
  bias: Bias;
  label: string;
  perf: string;
  stars: number;
  note: string;
}

interface Asset {
  name: string;
  ticker: string;
  icon: string;
  months: MonthData[];
}

const DATA: Asset[] = [
  {
    name: 'Gold', ticker: 'GC / GOLD', icon: '🥇',
    months: [
      { bias:'bull', label:'BULLISH', perf:'+1.8%', stars:3, note:'Asian jewelry demand, Lunar New Year, Valentine\'s Day. Strong start to the year.' },
      { bias:'bull', label:'BULLISH', perf:'+1.2%', stars:3, note:'Indian weddings, Valentine\'s Day. Sustained physical demand.' },
      { bias:'neutral', label:'NEUTRAL', perf:'+0.3%', stars:2, note:'Post-Q1 consolidation. Slightly positive bias but weak signal.' },
      { bias:'bear', label:'BEARISH', perf:'-0.6%', stars:2, note:'End of Q1 jewelry demand. Profit-taking before May.' },
      { bias:'bear', label:'BEARISH', perf:'-0.8%', stars:3, note:'Classic seasonal correction. End of Asian jewelry season.' },
      { bias:'bear', label:'BEARISH', perf:'-0.5%', stars:2, note:'Quiet period. Weak demand before Indian wedding season.' },
      { bias:'bull', label:'BULLISH', perf:'+1.1%', stars:3, note:'India physical demand resumes. Prep for fall wedding season.' },
      { bias:'bull', label:'BULLISH', perf:'+2.1%', stars:4, note:'Historically best seasonal month. India demand + safe haven.' },
      { bias:'bull', label:'BULLISH', perf:'+1.9%', stars:4, note:'Diwali, Indian autumn weddings. Very strong historically.' },
      { bias:'mixed', label:'MIXED', perf:'+0.4%', stars:2, note:'Transition. Geopolitical flows can amplify in either direction.' },
      { bias:'bear', label:'BEARISH', perf:'-0.7%', stars:2, note:'Dollar strength in November weighs on gold. Demand slowdown.' },
      { bias:'mixed', label:'MIXED', perf:'+0.2%', stars:2, note:'Speculative year-end buying vs profit-taking. Indecisive.' },
    ]
  },
  {
    name: 'Crude Oil', ticker: 'CL / WTI', icon: '🛢️',
    months: [
      { bias:'bear', label:'BEARISH', perf:'-2.3%', stars:3, note:'Refinery maintenance, post-holiday demand drop. High supply.' },
      { bias:'neutral', label:'NEUTRAL', perf:'+0.3%', stars:2, note:'Slight industrial demand recovery. Weak, indecisive signal.' },
      { bias:'bull', label:'BULLISH', perf:'+2.1%', stars:3, note:'Refineries restock ahead of driving season. Growing demand.' },
      { bias:'bull', label:'BULLISH', perf:'+2.8%', stars:3, note:'Approaching US driving season. Refineries ramp production.' },
      { bias:'bull', label:'BULLISH', perf:'+2.1%', stars:4, note:'Memorial Day, start of US driving season. Strong and reliable.' },
      { bias:'bull', label:'BULLISH', perf:'+1.9%', stars:4, note:'Peak US driving season. Gasoline demand at maximum.' },
      { bias:'mixed', label:'MIXED', perf:'+0.5%', stars:2, note:'Driving season decline begins. Hurricane season adds volatility.' },
      { bias:'bear', label:'BEARISH', perf:'-1.8%', stars:3, note:'End of driving season. Gulf hurricane season = volatility.' },
      { bias:'bear', label:'BEARISH', perf:'-2.0%', stars:3, note:'Autumn refinery maintenance. Post-summer demand destruction.' },
      { bias:'bear', label:'BEARISH', perf:'-1.5%', stars:3, note:'High post-maintenance stocks. Weak heating demand.' },
      { bias:'mixed', label:'MIXED', perf:'+0.8%', stars:2, note:'Winter heating demand offsets gasoline demand decline.' },
      { bias:'bear', label:'BEARISH', perf:'-1.2%', stars:2, note:'Weak holiday consumption. OPEC meetings can reverse.' },
    ]
  },
  {
    name: 'Mini S&P 500', ticker: 'ES / SPX', icon: '📈',
    months: [
      { bias:'bull', label:'BULLISH', perf:'+1.5%', stars:3, note:'January effect. New year, fresh objectives, new capital flows.' },
      { bias:'neutral', label:'NEUTRAL', perf:'+0.2%', stars:2, note:'Slight digestion after January. Q4 earnings season underway.' },
      { bias:'bull', label:'BULLISH', perf:'+1.3%', stars:3, note:'Quarter-end, institutional window dressing. Good month.' },
      { bias:'bull', label:'BULLISH', perf:'+2.1%', stars:4, note:'Q1 earnings season = catalysts. Historically excellent.' },
      { bias:'bear', label:'BEARISH', perf:'-0.3%', stars:3, note:'"Sell in May and Go Away". Weak May–October period begins.' },
      { bias:'neutral', label:'NEUTRAL', perf:'+0.1%', stars:2, note:'Low summer volumes, holidays. Weak contradictory signal.' },
      { bias:'bull', label:'BULLISH', perf:'+1.6%', stars:3, note:'Classic summer rally. Q2 earnings often positive, FOMO.' },
      { bias:'mixed', label:'MIXED', perf:'-0.2%', stars:2, note:'Very low volumes, possible volatility. Difficult month to trade.' },
      { bias:'bear', label:'BEARISH', perf:'-0.9%', stars:4, note:'Historically worst S&P month. Institutional repositioning.' },
      { bias:'mixed', label:'MIXED', perf:'+0.6%', stars:2, note:'Volatile but often a bullish turning point (bear trap).' },
      { bias:'bull', label:'BULLISH', perf:'+2.4%', stars:4, note:'Pre-Santa rally. Election years amplified. Strong historically.' },
      { bias:'bull', label:'BULLISH', perf:'+1.7%', stars:3, note:'Santa Claus rally. Year-end window dressing. Strong.' },
    ]
  },
  {
    name: 'Japanese Yen', ticker: '6J / JPY', icon: '💴',
    months: [
      { bias:'mixed', label:'MIXED', perf:'+0.2%', stars:2, note:'Indecisive bias. Carry trade flows dominate. Depends on risk appetite.' },
      { bias:'neutral', label:'NEUTRAL', perf:'+0.1%', stars:1, note:'Very weak signal. Yen moves with global risk-off sentiment.' },
      { bias:'bear', label:'BEARISH', perf:'-0.8%', stars:2, note:'Japanese fiscal year-end (Mar 31): capital outflows from Japan.' },
      { bias:'bull', label:'BULLISH', perf:'+0.9%', stars:3, note:'Golden Week prep: anticipated capital repatriation.' },
      { bias:'bull', label:'BULLISH', perf:'+1.1%', stars:3, note:'Golden Week (May 2–6): strong repatriation, structural JPY demand.' },
      { bias:'mixed', label:'MIXED', perf:'-0.3%', stars:2, note:'Carry trade resumes after Golden Week. Mixed bias.' },
      { bias:'bear', label:'BEARISH', perf:'-0.9%', stars:2, note:'Summer risk-on favors carry trade (sell JPY). Bearish trend.' },
      { bias:'bull', label:'BULLISH', perf:'+1.5%', stars:3, note:'Summer risk-off = carry trade unwind = strong JPY rally.' },
      { bias:'mixed', label:'MIXED', perf:'+0.2%', stars:2, note:'Transition. Depends on equity volatility.' },
      { bias:'mixed', label:'MIXED', perf:'-0.1%', stars:1, note:'Very weak signal. BoJ meetings can create gaps.' },
      { bias:'bear', label:'BEARISH', perf:'-1.0%', stars:2, note:'November risk-on (equity rally). Carry trade weighs on yen.' },
      { bias:'mixed', label:'MIXED', perf:'+0.3%', stars:2, note:'Partial year-end repatriation. Weak signal.' },
    ]
  },
  {
    name: 'Dollar Index', ticker: 'DX / DXY', icon: '💵',
    months: [
      { bias:'bear', label:'BEARISH', perf:'-0.8%', stars:2, note:'Year-start risk-on weighs on the dollar safe haven.' },
      { bias:'mixed', label:'MIXED', perf:'+0.2%', stars:2, note:'Weak signal. Slightly positive tied to Q1 end flows.' },
      { bias:'bull', label:'BULLISH', perf:'+0.9%', stars:3, note:'Quarter-end: institutional dollar demand. Often strong.' },
      { bias:'bear', label:'BEARISH', perf:'-0.7%', stars:2, note:'Slightly bearish. Correlated with equity strength in April.' },
      { bias:'mixed', label:'MIXED', perf:'-0.1%', stars:2, note:'Ambiguous signal. Risk-off = strong, risk-on = weak.' },
      { bias:'mixed', label:'MIXED', perf:'+0.3%', stars:2, note:'Slight positive tendency but highly variable. Little signal.' },
      { bias:'bear', label:'BEARISH', perf:'-1.1%', stars:3, note:'July historically bearish for the dollar. Summer risk-on.' },
      { bias:'mixed', label:'MIXED', perf:'+0.1%', stars:2, note:'Equity volatility can create refuge demand. Mixed signal.' },
      { bias:'bull', label:'BULLISH', perf:'+0.9%', stars:3, note:'Correlated with September equity weakness. Dollar safe haven.' },
      { bias:'mixed', label:'MIXED', perf:'+0.2%', stars:2, note:'Volatile. Depends on late Q3 market direction.' },
      { bias:'bull', label:'BULLISH', perf:'+1.4%', stars:3, note:'Historically the best dollar month. Classic dollar rally.' },
      { bias:'bear', label:'BEARISH', perf:'-0.9%', stars:3, note:'Santa rally in risk assets = weak dollar. Year-end selling.' },
    ]
  },
  {
    name: '10Y T-Note', ticker: 'ZN / 10Y', icon: '📋',
    months: [
      { bias:'bull', label:'BULLISH', perf:'+0.8%', stars:3, note:'Year-start institutional buying. Structural demand.' },
      { bias:'mixed', label:'MIXED', perf:'-0.1%', stars:2, note:'Post-NFP inflationary pressures. Weak signal.' },
      { bias:'bear', label:'BEARISH', perf:'-0.9%', stars:3, note:'Q1-end reflation. Quarter-end selling. Yields rise.' },
      { bias:'neutral', label:'NEUTRAL', perf:'+0.1%', stars:2, note:'Transition. Good Q1 earnings = slight sell pressure on bonds.' },
      { bias:'bull', label:'BULLISH', perf:'+0.7%', stars:3, note:'Flight to safety correlated with "Sell in May". Bond prices rise.' },
      { bias:'mixed', label:'MIXED', perf:'-0.2%', stars:2, note:'Low summer volumes. Slightly bearish bias.' },
      { bias:'bull', label:'BULLISH', perf:'+0.6%', stars:3, note:'Mid-summer safe haven flows. Correlated with July equity vol.' },
      { bias:'bull', label:'BULLISH', perf:'+0.9%', stars:3, note:'August risk-off = massive Treasury buying. Classic.' },
      { bias:'bear', label:'BEARISH', perf:'-0.8%', stars:2, note:'Heavy Treasury issuance. Downward pressure on prices.' },
      { bias:'mixed', label:'MIXED', perf:'+0.2%', stars:2, note:'Volatile. Reversal possible if equities sell off.' },
      { bias:'bear', label:'BEARISH', perf:'-1.1%', stars:3, note:'November equity rally = rotation out of bonds. Yields rise.' },
      { bias:'mixed', label:'MIXED', perf:'+0.1%', stars:2, note:'Contradictory year-end flows. Weak signal.' },
    ]
  },
  {
    name: 'Copper', ticker: 'HG / COPPER', icon: '🔶',
    months: [
      { bias:'bull', label:'BULLISH', perf:'+2.5%', stars:3, note:'Lunar New Year prep: preventive stockpiling in China.' },
      { bias:'mixed', label:'MIXED', perf:'-0.3%', stars:2, note:'Post-Chinese New Year pause. Factories close for weeks.' },
      { bias:'bull', label:'BULLISH', perf:'+1.9%', stars:3, note:'Chinese industry restarts. Global construction season begins.' },
      { bias:'bull', label:'BULLISH', perf:'+1.7%', stars:3, note:'Construction in full swing. Strong global industrial demand.' },
      { bias:'bear', label:'BEARISH', perf:'-1.5%', stars:4, note:'Chinese demand slowdown post-Q1. One of the worst months.' },
      { bias:'bear', label:'BEARISH', perf:'-1.2%', stars:3, note:'Continued decline. Weak summer industrial demand.' },
      { bias:'mixed', label:'MIXED', perf:'+0.4%', stars:2, note:'Slight stabilization. Early autumn restock anticipation.' },
      { bias:'neutral', label:'NEUTRAL', perf:'+0.1%', stars:2, note:'Weak signal. Transition between demand seasons.' },
      { bias:'bull', label:'BULLISH', perf:'+1.4%', stars:3, note:'Autumn industrial restock. Post-summer construction resumes.' },
      { bias:'bull', label:'BULLISH', perf:'+1.6%', stars:3, note:'Strong Q4 demand. Infrastructure projects accelerate.' },
      { bias:'mixed', label:'MIXED', perf:'+0.2%', stars:2, note:'Mixed signal. Depends on Chinese year-end stimulus.' },
      { bias:'bear', label:'BEARISH', perf:'-1.1%', stars:3, note:'Year-end industrial slowdown. Projects suspended.' },
    ]
  },
  {
    name: 'Bitcoin', ticker: 'BTC / CRYPTO', icon: '₿',
    months: [
      { bias:'bull', label:'BULLISH', perf:'+15%', stars:3, note:'Crypto January effect: capital redeployment post-holidays.' },
      { bias:'bull', label:'BULLISH', perf:'+12%', stars:3, note:'Q1 rally continuation. Retail inflows post-January.' },
      { bias:'bull', label:'BULLISH', perf:'+18%', stars:3, note:'Historically excellent. Halving anticipation (April). Bull run.' },
      { bias:'bull', label:'BULLISH', perf:'+22%', stars:4, note:'Bitcoin Halving month. Strong anticipation. Institutional buying.' },
      { bias:'mixed', label:'MIXED', perf:'-5%', stars:2, note:'"Sell in May" exists in crypto. Post-halving hype fades. Volatile.' },
      { bias:'bear', label:'BEARISH', perf:'-8%', stars:3, note:'Classic post-halving correction. Retail capitulation.' },
      { bias:'bull', label:'BULLISH', perf:'+10%', stars:3, note:'Summer crypto rally. Post-halving bull run anticipation.' },
      { bias:'mixed', label:'MIXED', perf:'+2%', stars:2, note:'Volatile. Correlated with global risk-off. Unreliable signal.' },
      { bias:'bear', label:'BEARISH', perf:'-10%', stars:4, note:'"Rektember" / Septembear. Historically worst BTC month. Reliable.' },
      { bias:'bull', label:'BULLISH', perf:'+20%', stars:4, note:'"Uptober" — historically best month. Very reliable post-halving.' },
      { bias:'bull', label:'BULLISH', perf:'+25%', stars:4, note:'Uptober continuation. Often post-halving cycle peak.' },
      { bias:'mixed', label:'MIXED', perf:'-3%', stars:2, note:'Tax loss selling, year-end profit-taking. Volatile.' },
    ]
  }
];

const BIAS_CONFIG = {
  bull:    { arrow: '↑', color: '#00d395', bg: 'rgba(0,211,149,0.12)',   border: 'rgba(0,211,149,0.2)' },
  bear:    { arrow: '↓', color: '#ff4d6d', bg: 'rgba(255,77,109,0.12)', border: 'rgba(255,77,109,0.2)' },
  neutral: { arrow: '→', color: '#f5a623', bg: 'rgba(245,166,35,0.12)', border: 'rgba(245,166,35,0.2)' },
  mixed:   { arrow: '~', color: '#a78bfa', bg: 'rgba(167,139,250,0.12)', border: 'rgba(167,139,250,0.2)' },
};

type FilterType = 'ALL' | 'BULLISH' | 'BEARISH' | 'MIXED' | 'NEUTRAL';

function Stars({ count, max = 4 }: { count: number; max?: number }) {
  return (
    <span className="text-[10px]">
      {Array.from({ length: max }, (_, i) => (
        <span key={i} style={{ color: i < count ? '#f5a623' : 'rgba(255,255,255,0.15)' }}>★</span>
      ))}
    </span>
  );
}

interface TooltipState {
  asset: string;
  month: string;
  data: MonthData;
  x: number;
  y: number;
}

export default function Seasonality() {
  const currentMonth = new Date().getMonth();
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const biasScore = (b: Bias) => b === 'bull' ? 1 : b === 'bear' ? -1 : 0;

  const monthScores = MONTHS.map((_, mi) =>
    DATA.reduce((sum, asset) => sum + biasScore(asset.months[mi].bias), 0)
  );

  const currentMonthData = DATA.map(asset => asset.months[currentMonth]);
  const bulls = currentMonthData.filter(m => m.bias === 'bull').length;
  const bears = currentMonthData.filter(m => m.bias === 'bear').length;
  const others = currentMonthData.length - bulls - bears;
  const globalScore = monthScores[currentMonth];

  const matchesFilter = (m: MonthData) => {
    if (filter === 'ALL') return true;
    if (filter === 'BULLISH') return m.bias === 'bull';
    if (filter === 'BEARISH') return m.bias === 'bear';
    if (filter === 'MIXED') return m.bias === 'mixed';
    if (filter === 'NEUTRAL') return m.bias === 'neutral';
    return true;
  };

  const filters: FilterType[] = ['ALL', 'BULLISH', 'BEARISH', 'MIXED', 'NEUTRAL'];

  return (
    <div className="p-6 space-y-6 min-h-full">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Market Seasonality</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Seasonal intelligence across 8 assets · 30–50 years of historical data
        </p>
      </div>

      {/* Current Month Spotlight */}
      <div
        className="rounded-xl border p-5"
        style={{
          background: 'rgba(0,211,149,0.05)',
          borderColor: 'rgba(0,211,149,0.25)',
          boxShadow: '0 0 24px rgba(0,211,149,0.08)',
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono font-bold tracking-widest" style={{ color: '#00d395' }}>
            ◆ SEASONALITY — {MONTHS[currentMonth]}
          </span>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded"
            style={{
              background: globalScore > 0 ? 'rgba(0,211,149,0.15)' : globalScore < 0 ? 'rgba(255,77,109,0.15)' : 'rgba(167,139,250,0.15)',
              color: globalScore > 0 ? '#00d395' : globalScore < 0 ? '#ff4d6d' : '#a78bfa',
              border: `1px solid ${globalScore > 0 ? 'rgba(0,211,149,0.3)' : globalScore < 0 ? 'rgba(255,77,109,0.3)' : 'rgba(167,139,250,0.3)'}`,
            }}
          >
            Global score: {globalScore > 0 ? '+' : ''}{globalScore}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {DATA.map((asset, ai) => {
            const m = asset.months[currentMonth];
            const cfg = BIAS_CONFIG[m.bias];
            return (
              <div
                key={ai}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium"
                style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.color }}
              >
                <span>{asset.icon}</span>
                <span className="text-white/80 font-mono">{asset.name}</span>
                <span>{cfg.arrow} {m.label}</span>
              </div>
            );
          })}
        </div>

        <p className="text-sm text-muted-foreground">
          This month:{' '}
          <span style={{ color: '#00d395' }}>{bulls} bullish market{bulls !== 1 ? 's' : ''}</span>
          {' · '}
          <span style={{ color: '#ff4d6d' }}>{bears} bearish</span>
          {' · '}
          <span style={{ color: '#a78bfa' }}>{others} neutral/mixed</span>
        </p>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all"
            style={{
              background: filter === f ? 'rgba(0,211,149,0.15)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${filter === f ? 'rgba(0,211,149,0.4)' : 'rgba(255,255,255,0.08)'}`,
              color: filter === f ? '#00d395' : 'rgba(255,255,255,0.5)',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse" style={{ minWidth: '900px' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <th className="text-left px-4 py-3 font-mono font-semibold text-muted-foreground w-40">Asset</th>
                {MONTHS.map((m, i) => (
                  <th
                    key={m}
                    className="text-center px-1 py-3 font-mono font-semibold"
                    style={{
                      color: i === currentMonth ? '#00d395' : 'rgba(255,255,255,0.4)',
                      background: i === currentMonth ? 'rgba(0,211,149,0.05)' : 'transparent',
                    }}
                  >
                    {m}
                  </th>
                ))}
              </tr>
              <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td className="px-4 py-1.5 text-[10px] font-mono text-muted-foreground/50">Score</td>
                {monthScores.map((score, i) => (
                  <td key={i} className="text-center px-1 py-1.5">
                    <span
                      className="text-[10px] font-mono font-bold"
                      style={{
                        color: score > 0 ? '#00d395' : score < 0 ? '#ff4d6d' : '#a78bfa',
                        opacity: i === currentMonth ? 1 : 0.5,
                      }}
                    >
                      {score > 0 ? '+' : ''}{score}
                    </span>
                  </td>
                ))}
              </tr>
            </thead>
            <tbody>
              {DATA.map((asset, ai) => (
                <tr
                  key={ai}
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                  className="hover:bg-white/[0.015] transition-colors"
                >
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-2">
                      <span>{asset.icon}</span>
                      <div>
                        <div className="font-semibold text-foreground text-[11px]">{asset.name}</div>
                        <div className="text-[9px] font-mono text-muted-foreground/50">{asset.ticker}</div>
                      </div>
                    </div>
                  </td>
                  {asset.months.map((m, mi) => {
                    const cfg = BIAS_CONFIG[m.bias];
                    const isCurrentMonth = mi === currentMonth;
                    const hidden = !matchesFilter(m);
                    return (
                      <td
                        key={mi}
                        className="text-center px-1 py-2 cursor-pointer transition-all"
                        style={{ background: isCurrentMonth ? 'rgba(0,211,149,0.04)' : 'transparent' }}
                        onMouseEnter={(e) => {
                          if (hidden) return;
                          const rect = (e.target as HTMLElement).getBoundingClientRect();
                          setTooltip({ asset: asset.name, month: MONTHS[mi] ?? '', data: m, x: rect.left, y: rect.top });
                        }}
                        onMouseLeave={() => setTooltip(null)}
                      >
                        <div
                          className="w-7 h-7 rounded-md mx-auto flex items-center justify-center text-sm font-bold transition-all"
                          style={{
                            background: hidden ? 'rgba(255,255,255,0.02)' : cfg.bg,
                            border: `1px solid ${hidden ? 'rgba(255,255,255,0.06)' : cfg.border}`,
                            color: hidden ? 'rgba(255,255,255,0.1)' : cfg.color,
                          }}
                        >
                          {hidden ? '·' : cfg.arrow}
                        </div>
                        {!hidden && (
                          <div className="mt-0.5">
                            <Stars count={m.stars} />
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs font-mono text-muted-foreground">
        {(Object.entries(BIAS_CONFIG) as [Bias, typeof BIAS_CONFIG[Bias]][]).map(([bias, cfg]) => (
          <div key={bias} className="flex items-center gap-1.5">
            <span style={{ color: cfg.color }}>{cfg.arrow}</span>
            <span style={{ color: cfg.color }}>{bias === 'bull' ? 'BULLISH' : bias === 'bear' ? 'BEARISH' : bias === 'neutral' ? 'NEUTRAL' : 'MIXED'}</span>
          </div>
        ))}
        <div className="flex items-center gap-1">
          <span style={{ color: '#f5a623' }}>★★★★</span>
          <span>= reliability (4 = most reliable)</span>
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{ left: tooltip.x + 16, top: tooltip.y - 8, maxWidth: '280px' }}
        >
          <div
            className="rounded-xl p-4 shadow-2xl"
            style={{
              background: 'rgba(15,18,26,0.97)',
              border: `1px solid ${BIAS_CONFIG[tooltip.data.bias].border}`,
              backdropFilter: 'blur(12px)',
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-sm text-foreground">{tooltip.asset}</span>
              <span className="font-mono text-xs text-muted-foreground">{tooltip.month}</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-lg font-bold"
                style={{ color: BIAS_CONFIG[tooltip.data.bias].color }}
              >
                {BIAS_CONFIG[tooltip.data.bias].arrow}
              </span>
              <span
                className="font-mono font-bold text-sm"
                style={{ color: BIAS_CONFIG[tooltip.data.bias].color }}
              >
                {tooltip.data.label}
              </span>
              <span className="font-mono text-sm text-muted-foreground ml-auto">
                {tooltip.data.perf}
              </span>
            </div>
            <div className="mb-2">
              <Stars count={tooltip.data.stars} />
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{tooltip.data.note}</p>
          </div>
        </div>
      )}
    </div>
  );
}
