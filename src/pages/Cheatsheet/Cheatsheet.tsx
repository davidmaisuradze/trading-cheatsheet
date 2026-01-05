import { useState } from 'react';

const quizItems = [
  {
    q: "CVD candle up, price candle down — what's the quick read?",
    a: "Buy aggression is failing → buying absorbed / buyers trapped. Bearish until price reclaims a key level."
  },
  {
    q: "Price makes LL, CVD makes HL — what's the label?",
    a: "Bullish divergence (sell pressure weakening). Bounce/reversal risk; wait for reclaim / structure break."
  },
  {
    q: "Price makes HH, CVD makes LH — what's the label?",
    a: "Bearish divergence (buying weaker). Top/pullback risk; look for rejection / structure break down."
  },
  {
    q: "Price breaks an uptrend line and CVD also drops hard — what does that suggest?",
    a: "Breakdown is more trustworthy: sellers are aggressive and price is responding."
  },
  {
    q: "Price rising while CVD falling — what's the quick read?",
    a: "Selling is ineffective → sellers trapped / absorption on bids. Bullish bias if price holds/reclaims levels."
  },
  {
    q: "Downtrend pullback: price makes LH but CVD makes HH — what's the label?",
    a: "Hidden bearish / bearish absorption. Buyers tried harder but got capped → downtrend continuation bias."
  },
  {
    q: "Uptrend pullback: price makes HL but CVD makes LL — what's the label?",
    a: "Hidden bullish / bullish absorption. Sellers tried harder but price held → uptrend continuation bias."
  }
];

export default function Cheatsheet() {
  const [currentQuiz, setCurrentQuiz] = useState<{ q: string; a: string } | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleNewQuiz = () => {
    const randomItem = quizItems[Math.floor(Math.random() * quizItems.length)];
    setCurrentQuiz(randomItem);
    setShowAnswer(false);
  };

  return (
    <main className="max-w-[1280px] mx-auto px-4 pb-10 grid grid-cols-1 gap-3.5 md:grid-cols-[1.15fr_0.85fr] md:gap-4">
      {/* LEFT COLUMN */}
      <section className="card p-4">
        <h2 className="m-0 mb-2.5 text-lg flex items-center gap-2.5">Core rule (memorize this)</h2>
        <div className="note">
          <div><span className="k">CVD</span> = <b>aggression</b> (market buys − market sells)</div>
          <div><span className="k">Price</span> = <b>response</b> (did that aggression actually move/hold price?)</div>
          <div className="mt-2">
            When they <b>agree</b> → continuation more likely. When they <b>disagree</b> → absorption/trap risk.
          </div>
        </div>

        <h2 className="mt-3.5 mb-2.5 text-lg flex items-center gap-2.5">Candle matrix</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th style={{ width: '22%' }}>CVD candle</th>
                <th style={{ width: '22%' }}>Price candle</th>
                <th>Meaning (short)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-good"><b>Up</b></td>
                <td className="text-good"><b>Up</b></td>
                <td><b>Buyers effective</b> → continuation bias</td>
              </tr>
              <tr>
                <td className="text-bad"><b>Down</b></td>
                <td className="text-bad"><b>Down</b></td>
                <td><b>Sellers effective</b> → continuation bias</td>
              </tr>
              <tr>
                <td className="text-good"><b>Up</b></td>
                <td className="text-bad"><b>Down</b></td>
                <td><b>Buying absorbed / buyers trapped</b> → bearish until price reclaims a level</td>
              </tr>
              <tr>
                <td className="text-bad"><b>Down</b></td>
                <td className="text-good"><b>Up</b></td>
                <td><b>Selling absorbed / sellers trapped</b> → bullish until price rejects</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* CANDLE MATRIX VISUAL */}
        <div className="diagram mt-2.5" aria-label="Candle matrix visualization">
          <div className="cap">
            <div>Candle Matrix (visual)</div>
            <small>CVD bar + Price candle combinations</small>
          </div>

          <svg viewBox="0 0 980 200" role="img" aria-label="Four candle scenarios">
            <rect x="0" y="0" width="980" height="200" fill="#ffffff"/>
            <line x1="245" y1="15" x2="245" y2="185" stroke="#111827" strokeWidth="1" opacity="0.15"/>
            <line x1="490" y1="15" x2="490" y2="185" stroke="#111827" strokeWidth="1" opacity="0.15"/>
            <line x1="735" y1="15" x2="735" y2="185" stroke="#111827" strokeWidth="1" opacity="0.15"/>

            {/* 1. CVD UP + PRICE UP */}
            <text x="122" y="25" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#31d158" fontWeight="700">BUYERS EFFECTIVE</text>
            <text x="122" y="40" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">Continuation likely</text>
            <text x="75" y="70" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">CVD</text>
            <rect x="60" y="80" width="30" height="70" rx="4" fill="#31d158"/>
            <polygon points="75,65 60,85 90,85" fill="#31d158"/>
            <text x="155" y="70" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">PRICE</text>
            <line x1="155" y1="80" x2="155" y2="95" stroke="#31d158" strokeWidth="2"/>
            <rect x="140" y="95" width="30" height="50" rx="2" fill="#31d158"/>
            <line x1="155" y1="145" x2="155" y2="160" stroke="#31d158" strokeWidth="2"/>

            {/* 2. CVD DOWN + PRICE DOWN */}
            <text x="367" y="25" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#ff453a" fontWeight="700">SELLERS EFFECTIVE</text>
            <text x="367" y="40" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">Continuation likely</text>
            <text x="320" y="70" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">CVD</text>
            <rect x="305" y="80" width="30" height="70" rx="4" fill="#ff453a"/>
            <polygon points="320,165 305,145 335,145" fill="#ff453a"/>
            <text x="400" y="70" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">PRICE</text>
            <line x1="400" y1="80" x2="400" y2="95" stroke="#ff453a" strokeWidth="2"/>
            <rect x="385" y="95" width="30" height="50" rx="2" fill="#ff453a"/>
            <line x1="400" y1="145" x2="400" y2="160" stroke="#ff453a" strokeWidth="2"/>

            {/* 3. CVD UP + PRICE DOWN */}
            <text x="612" y="25" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#ffd60a" fontWeight="700">BUYERS TRAPPED</text>
            <text x="612" y="40" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">Bearish (buying absorbed)</text>
            <text x="565" y="70" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">CVD</text>
            <rect x="550" y="80" width="30" height="70" rx="4" fill="#31d158"/>
            <polygon points="565,65 550,85 580,85" fill="#31d158"/>
            <text x="645" y="70" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">PRICE</text>
            <line x1="645" y1="80" x2="645" y2="95" stroke="#ff453a" strokeWidth="2"/>
            <rect x="630" y="95" width="30" height="50" rx="2" fill="#ff453a"/>
            <line x1="645" y1="145" x2="645" y2="160" stroke="#ff453a" strokeWidth="2"/>
            <text x="612" y="185" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#ffd60a" fontWeight="600">TRAP</text>

            {/* 4. CVD DOWN + PRICE UP */}
            <text x="857" y="25" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#64d2ff" fontWeight="700">SELLERS TRAPPED</text>
            <text x="857" y="40" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">Bullish (selling absorbed)</text>
            <text x="810" y="70" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">CVD</text>
            <rect x="795" y="80" width="30" height="70" rx="4" fill="#ff453a"/>
            <polygon points="810,165 795,145 825,145" fill="#ff453a"/>
            <text x="890" y="70" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4b5563">PRICE</text>
            <line x1="890" y1="80" x2="890" y2="95" stroke="#31d158" strokeWidth="2"/>
            <rect x="875" y="95" width="30" height="50" rx="2" fill="#31d158"/>
            <line x1="890" y1="145" x2="890" y2="160" stroke="#31d158" strokeWidth="2"/>
            <text x="857" y="185" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#64d2ff" fontWeight="600">ABSORPTION</text>
          </svg>
        </div>

        <div className="note mt-2.5">
          <b>Absorption detector:</b><br/>
          <span className="k">Big CVD change + small price move</span> = likely absorption / hidden liquidity.<br/>
          <span className="k">Small CVD change + big price move</span> = thin liquidity / easy move.
        </div>

        <h2 className="mt-3.5 mb-2.5 text-lg flex items-center gap-2.5">Swing structure (HH/HL/LH/LL)</h2>
        <div className="table-wrap">
          <table className="min-w-[860px]">
            <thead>
              <tr>
                <th style={{ width: '48%' }}>Pattern</th>
                <th>Meaning (short)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="k">Price HH</span> + <span className="k">CVD HH</span></td>
                <td>Trend confirmation (bull)</td>
              </tr>
              <tr>
                <td><span className="k">Price LL</span> + <span className="k">CVD LL</span></td>
                <td>Trend confirmation (bear)</td>
              </tr>
              <tr>
                <td><span className="k">Price HH</span> + <span className="k">CVD LH</span></td>
                <td><b className="text-warn">Bearish divergence</b> (buying weaker) → top/pullback risk</td>
              </tr>
              <tr>
                <td><span className="k">Price LL</span> + <span className="k">CVD HL</span></td>
                <td><b className="text-info">Bullish divergence</b> (selling weaker) → bounce/reversal risk</td>
              </tr>
              <tr>
                <td><span className="k">Price HL</span> + <span className="k">CVD LL</span></td>
                <td><b>Hidden bullish</b> (sellers aggressive but price held) → uptrend continuation bias</td>
              </tr>
              <tr>
                <td><span className="k">Price LH</span> + <span className="k">CVD HH</span></td>
                <td><b>Hidden bearish</b> (buyers aggressive but price capped) → downtrend continuation bias</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* STRUCTURE DIAGRAM */}
        <div className="diagram" aria-label="Market structure diagram">
          <div className="cap">
            <div>Market structure (visual)</div>
            <small>HH = Higher High · HL = Higher Low · LH = Lower High · LL = Lower Low</small>
          </div>

          <svg viewBox="0 0 980 260" role="img" aria-label="Uptrend and Downtrend market structure diagram">
            <rect x="0" y="0" width="980" height="260" fill="#ffffff"/>
            <line x1="490" y1="20" x2="490" y2="240" stroke="#111827" strokeWidth="2" opacity="0.25"/>

            <text x="245" y="40" textAnchor="middle" fontFamily="system-ui" fontSize="22" fill="#111827" fontWeight="700">Uptrend</text>
            <text x="735" y="40" textAnchor="middle" fontFamily="system-ui" fontSize="22" fill="#111827" fontWeight="700">Downtrend</text>

            <polyline points="70,210 150,150 230,180 310,110 390,150 470,75"
              fill="none" stroke="#111827" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round"/>
            <text x="150" y="138" textAnchor="middle" fontFamily="system-ui" fontSize="18" fill="#111827" fontWeight="800">HH</text>
            <text x="230" y="205" textAnchor="middle" fontFamily="system-ui" fontSize="18" fill="#111827" fontWeight="800">HL</text>
            <text x="310" y="98" textAnchor="middle" fontFamily="system-ui" fontSize="18" fill="#111827" fontWeight="800">HH</text>
            <text x="390" y="175" textAnchor="middle" fontFamily="system-ui" fontSize="18" fill="#111827" fontWeight="800">HL</text>

            <polyline points="510,75 590,130 670,105 750,170 830,140 910,210"
              fill="none" stroke="#111827" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round"/>
            <text x="670" y="93" textAnchor="middle" fontFamily="system-ui" fontSize="18" fill="#111827" fontWeight="800">LH</text>
            <text x="750" y="195" textAnchor="middle" fontFamily="system-ui" fontSize="18" fill="#111827" fontWeight="800">LL</text>
            <text x="830" y="128" textAnchor="middle" fontFamily="system-ui" fontSize="18" fill="#111827" fontWeight="800">LH</text>
            <text x="910" y="235" textAnchor="middle" fontFamily="system-ui" fontSize="18" fill="#111827" fontWeight="800">LL</text>
          </svg>
        </div>

        {/* DIVERGENCE DIAGRAM */}
        <div className="diagram mt-3.5" aria-label="Divergence patterns diagram">
          <div className="cap">
            <div>Divergence Patterns (visual)</div>
            <small>When Price and CVD disagree = absorption / trap risk</small>
          </div>

          <svg viewBox="0 0 980 320" role="img" aria-label="Bullish and Bearish divergence patterns">
            <rect x="0" y="0" width="980" height="320" fill="#ffffff"/>
            <line x1="490" y1="30" x2="490" y2="300" stroke="#111827" strokeWidth="2" opacity="0.25"/>

            {/* BULLISH DIVERGENCE */}
            <text x="245" y="35" textAnchor="middle" fontFamily="system-ui" fontSize="20" fill="#31d158" fontWeight="700">BULLISH DIVERGENCE</text>
            <text x="245" y="55" textAnchor="middle" fontFamily="system-ui" fontSize="13" fill="#4b5563">Price LL + CVD HL = selling pressure weakening</text>

            <text x="50" y="95" fontFamily="system-ui" fontSize="14" fill="#3b82f6" fontWeight="700">PRICE</text>
            <polyline points="70,100 140,150 210,120 280,180 350,140 420,200"
                      fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
            <circle cx="140" cy="150" r="6" fill="#3b82f6"/>
            <text x="140" y="172" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#3b82f6" fontWeight="700">Low 1</text>
            <circle cx="280" cy="180" r="6" fill="#3b82f6"/>
            <text x="280" y="202" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#3b82f6" fontWeight="700">Low 2</text>
            <text x="280" y="218" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6">(Lower Low)</text>
            <circle cx="420" cy="200" r="6" fill="#3b82f6"/>
            <line x1="150" y1="155" x2="270" y2="175" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4"/>
            <polygon points="270,175 260,170 262,180" fill="#3b82f6"/>

            <text x="50" y="245" fontFamily="system-ui" fontSize="14" fill="#31d158" fontWeight="700">CVD</text>
            <polyline points="70,250 140,280 210,260 280,270 350,255 420,265"
                      fill="none" stroke="#31d158" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
            <circle cx="140" cy="280" r="6" fill="#31d158"/>
            <text x="140" y="300" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#31d158" fontWeight="700">Low 1</text>
            <circle cx="280" cy="270" r="6" fill="#31d158"/>
            <text x="280" y="292" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#31d158" fontWeight="700">Low 2</text>
            <text x="280" y="308" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#31d158">(Higher Low)</text>
            <line x1="150" y1="278" x2="270" y2="272" stroke="#31d158" strokeWidth="2" strokeDasharray="4"/>
            <polygon points="270,272 260,268 260,278" fill="#31d158"/>

            {/* BEARISH DIVERGENCE */}
            <text x="735" y="35" textAnchor="middle" fontFamily="system-ui" fontSize="20" fill="#ff453a" fontWeight="700">BEARISH DIVERGENCE</text>
            <text x="735" y="55" textAnchor="middle" fontFamily="system-ui" fontSize="13" fill="#4b5563">Price HH + CVD LH = buying pressure weakening</text>

            <text x="530" y="195" fontFamily="system-ui" fontSize="14" fill="#3b82f6" fontWeight="700">PRICE</text>
            <polyline points="550,200 620,150 690,170 760,120 830,145 900,100"
                      fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
            <circle cx="620" cy="150" r="6" fill="#3b82f6"/>
            <text x="620" y="138" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#3b82f6" fontWeight="700">High 1</text>
            <circle cx="760" cy="120" r="6" fill="#3b82f6"/>
            <text x="760" y="108" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#3b82f6" fontWeight="700">High 2</text>
            <text x="760" y="95" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6">(Higher High)</text>
            <circle cx="900" cy="100" r="6" fill="#3b82f6"/>
            <line x1="625" y1="145" x2="750" y2="125" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4"/>
            <polygon points="750,125 740,122 742,132" fill="#3b82f6"/>

            <text x="530" y="245" fontFamily="system-ui" fontSize="14" fill="#ff453a" fontWeight="700">CVD</text>
            <polyline points="550,280 620,240 690,260 760,250 830,265 900,255"
                      fill="none" stroke="#ff453a" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
            <circle cx="620" cy="240" r="6" fill="#ff453a"/>
            <text x="620" y="228" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#ff453a" fontWeight="700">High 1</text>
            <circle cx="760" cy="250" r="6" fill="#ff453a"/>
            <text x="760" y="238" textAnchor="middle" fontFamily="system-ui" fontSize="12" fill="#ff453a" fontWeight="700">High 2</text>
            <text x="760" y="225" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#ff453a">(Lower High)</text>
            <line x1="625" y1="242" x2="750" y2="248" stroke="#ff453a" strokeWidth="2" strokeDasharray="4"/>
            <polygon points="750,248 740,243 740,253" fill="#ff453a"/>
          </svg>
        </div>

        <details>
          <summary>What "trapped buyers / sellers" means (short)</summary>
          <p className="text-muted mt-2 mb-0">
            <b>Trapped buyers:</b> lots of buying occurred, but price failed and moved down → those longs often sell on bounces (overhead supply).<br/>
            <b>Trapped sellers:</b> lots of selling occurred, but price failed and moved up → those shorts often cover on dips (supporting price).
          </p>
        </details>

        <h2 className="mt-3.5 mb-2.5 text-lg flex items-center gap-2.5">Trendlines (combine with CVD)</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th style={{ width: '42%' }}>What happens at the trendline</th>
                <th>Meaning (short)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="k">Price breaks</span> + <span className="k">CVD agrees</span></td>
                <td>Break is more trustworthy (aggression effective)</td>
              </tr>
              <tr>
                <td><span className="k">Price breaks</span> + <span className="k">CVD diverges</span></td>
                <td>Fakeout risk (absorption/trap possibility)</td>
              </tr>
              <tr>
                <td><span className="k">Hold trendline</span> + <span className="k">CVD improves</span></td>
                <td>Defense / absorption at the line (wait for reclaim/break confirmation)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-3.5 text-xs text-muted">
          Reminder: these are interpretations, not guarantees. If price doesn't confirm (reclaim/break/hold),
          treat it as "interesting info," not a signal.
        </div>
      </section>

      {/* RIGHT COLUMN */}
      <aside className="card p-4">
        <h2 className="m-0 mb-2.5 text-lg flex items-center gap-2.5">Examples you can pattern-match</h2>

        <div className="grid gap-2.5">
          <div className="ex">
            <h3 className="m-0 mb-1.5 text-sm">1) "Healthy" bullish push</h3>
            <div className="text-muted">Price up with CVD up → buying is effective.</div>
            <div className="spark">
{`Price:  100 → 102 → 105  (higher highs)
CVD:     +5 → +18 → +32 (higher highs)

Read: buyers lift offers and price follows → continuation bias.`}
            </div>
          </div>

          <div className="ex">
            <h3 className="m-0 mb-1.5 text-sm">2) Buyers trapped / buying absorbed</h3>
            <div className="text-muted">CVD up but price down → buy aggression fails (often bearish until reclaim).</div>
            <div className="spark">
{`Price:  100 →  99 →  97 (lower lows)
CVD:    +10 → +22 → +35 (still rising)

Read: lots of buying prints, but price can't hold → supply absorbs / liquidity shifts down.
Common follow-up: bounce sells (trapped longs exit).`}
            </div>
          </div>

          <div className="ex">
            <h3 className="m-0 mb-1.5 text-sm">3) Bullish divergence at lows</h3>
            <div className="text-muted">Price makes LL while CVD makes HL → sell pressure weakening (bounce risk).</div>
            <div className="spark">
{`Swing 1 low: Price 100, CVD -40
Swing 2 low: Price  98, CVD -15  (higher low in CVD)

Read: lower low in price, but less net aggressive selling.
Needs confirmation: reclaim a level / break a lower high.`}
            </div>
          </div>

          <div className="ex">
            <h3 className="m-0 mb-1.5 text-sm">4) Bearish divergence near highs</h3>
            <div className="text-muted">Price makes HH while CVD makes LH → buying is weaker (pullback/top risk).</div>
            <div className="spark">
{`Swing 1 high: Price 110, CVD +60
Swing 2 high: Price 112, CVD +25 (lower high in CVD)

Read: price pushed higher, but buy aggression weaker → exhaustion/distribution risk.`}
            </div>
          </div>

          <div className="ex">
            <h3 className="m-0 mb-1.5 text-sm">5) Hidden bearish (downtrend continuation clue)</h3>
            <div className="text-muted">Price makes LH but CVD makes HH → buyers aggressive, yet price capped.</div>
            <div className="spark">
{`Downtrend pullback:
Price pullback high #1: 105
Price pullback high #2: 103 (lower high)
CVD on pullback #2: higher high vs #1

Read: buyers tried harder on the pullback, but still couldn't break structure → continuation bias down.`}
            </div>
          </div>
        </div>

        <h2 className="mt-3.5 mb-2.5 text-lg flex items-center gap-2.5">Quick self-check</h2>
        <div className="note">
          Run this every time you're confused:
          <div className="mt-2">
            <span className="tag">1) Location</span>
            <span className="tag">2) Aggression (CVD)</span>
            <span className="tag">3) Response (price)</span>
          </div>
        </div>

        <div className="flex gap-2.5 flex-wrap mt-2.5">
          <button onClick={handleNewQuiz}>Random quiz</button>
          <button onClick={() => setShowAnswer(true)} disabled={!currentQuiz || showAnswer}>
            Show answer
          </button>
        </div>

        {currentQuiz && (
          <div className="quiz">
            <p className="font-semibold m-0 mb-1.5">{currentQuiz.q}</p>
            {showAnswer && <p className="m-0 text-muted">{currentQuiz.a}</p>}
          </div>
        )}

        <div className="mt-3.5 text-xs text-muted">
          If you're on mobile and the "Swing structure" table still feels cramped, scroll it sideways.
        </div>
      </aside>
    </main>
  );
}
