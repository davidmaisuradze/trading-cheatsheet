export default function Patterns() {
  return (
    <main className="max-w-[1100px] mx-auto px-4 pb-12 flex flex-col gap-5">
      {/* LEGEND */}
      <div className="legend">
        <div className="legend-item">
          <div className="legend-color" style={{ background: '#3b82f6' }}></div>
          <span>Price</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ background: '#31d158' }}></div>
          <span>CVD (bullish context)</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ background: '#ff453a' }}></div>
          <span>CVD (bearish context)</span>
        </div>
      </div>

      {/* PATTERN 1: BULL TREND CONFIRMATION */}
      <article className="pattern-card">
        <div className="pattern-header">
          <h2 className="m-0 text-lg">1. Bull Trend Confirmation</h2>
          <span className="tag tag-bull">Bullish</span>
          <span className="k">Price HH</span>
          <span className="k">CVD HH</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[420px_1fr]">
          <div className="diagram-wrap">
            <svg viewBox="0 0 400 240" role="img" aria-label="Bull trend confirmation diagram">
              <polyline points="40,120 100,80 160,100 220,50 280,70 340,25"
                        fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="100" cy="80" r="5" fill="#3b82f6"/>
              <text x="100" y="68" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">H1</text>
              <circle cx="220" cy="50" r="5" fill="#3b82f6"/>
              <text x="220" y="38" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">HH</text>
              <circle cx="340" cy="25" r="5" fill="#3b82f6"/>
              <text x="355" y="30" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">HH</text>
              <text x="30" y="125" fontFamily="system-ui" fontSize="10" fill="#6b7280">PRICE</text>
              <line x1="105" y1="78" x2="215" y2="52" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="215,52 205,48 207,58" fill="#3b82f6"/>

              <polyline points="40,220 100,190 160,205 220,165 280,180 340,140"
                        fill="none" stroke="#31d158" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="100" cy="190" r="4" fill="#31d158"/>
              <text x="85" y="183" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#31d158" fontWeight="600">H1</text>
              <circle cx="220" cy="165" r="4" fill="#31d158"/>
              <text x="205" y="158" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#31d158" fontWeight="600">HH</text>
              <circle cx="340" cy="140" r="4" fill="#31d158"/>
              <text x="355" y="145" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#31d158" fontWeight="600">HH</text>
              <text x="30" y="225" fontFamily="system-ui" fontSize="10" fill="#6b7280">CVD</text>
              <line x1="105" y1="188" x2="215" y2="167" stroke="#31d158" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="215,167 205,162 205,172" fill="#31d158"/>
            </svg>
          </div>
          <div className="explanation">
            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What's happening</h3>
            <p className="m-0 text-sm">Price makes a higher high, and CVD also makes a higher high. Both are moving in the same direction — up.</p>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">Why it happens</h3>
            <p className="m-0 text-sm">Buyers are <b>aggressive and effective</b>. They're lifting offers (market buying), and those offers are getting filled without massive passive supply refilling above.</p>

            <div className="highlight">
              <b>Order book story:</b> Aggressive buyers hit the ask → price ticks up → more buyers see momentum and join → offers above get absorbed or pulled → price continues higher.
            </div>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What typically follows</h3>
            <div className="takeaway">
              <b>Continuation bias.</b> The trend is healthy. Pullbacks are buying opportunities until structure breaks.
            </div>
          </div>
        </div>
      </article>

      {/* PATTERN 2: BEAR TREND CONFIRMATION */}
      <article className="pattern-card">
        <div className="pattern-header">
          <h2 className="m-0 text-lg">2. Bear Trend Confirmation</h2>
          <span className="tag tag-bear">Bearish</span>
          <span className="k">Price LL</span>
          <span className="k">CVD LL</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[420px_1fr]">
          <div className="diagram-wrap">
            <svg viewBox="0 0 400 240" role="img" aria-label="Bear trend confirmation diagram">
              <polyline points="40,25 100,55 160,40 220,80 280,65 340,110"
                        fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="100" cy="55" r="5" fill="#3b82f6"/>
              <text x="100" y="70" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">L1</text>
              <circle cx="220" cy="80" r="5" fill="#3b82f6"/>
              <text x="220" y="95" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">LL</text>
              <circle cx="340" cy="110" r="5" fill="#3b82f6"/>
              <text x="355" y="115" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">LL</text>
              <text x="30" y="20" fontFamily="system-ui" fontSize="10" fill="#6b7280">PRICE</text>
              <line x1="105" y1="57" x2="215" y2="78" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="215,78 205,73 207,83" fill="#3b82f6"/>

              <polyline points="40,140 100,170 160,155 220,200 280,185 340,230"
                        fill="none" stroke="#ff453a" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="100" cy="170" r="4" fill="#ff453a"/>
              <text x="115" y="177" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#ff453a" fontWeight="600">L1</text>
              <circle cx="220" cy="200" r="4" fill="#ff453a"/>
              <text x="235" y="207" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#ff453a" fontWeight="600">LL</text>
              <circle cx="340" cy="230" r="4" fill="#ff453a"/>
              <text x="355" y="235" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#ff453a" fontWeight="600">LL</text>
              <text x="30" y="135" fontFamily="system-ui" fontSize="10" fill="#6b7280">CVD</text>
              <line x1="105" y1="172" x2="215" y2="198" stroke="#ff453a" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="215,198 205,193 207,203" fill="#ff453a"/>
            </svg>
          </div>
          <div className="explanation">
            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What's happening</h3>
            <p className="m-0 text-sm">Price makes a lower low, and CVD also makes a lower low. Both are moving in the same direction — down.</p>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">Why it happens</h3>
            <p className="m-0 text-sm">Sellers are <b>aggressive and effective</b>. They're hitting bids (market selling), and those bids are getting filled without significant passive demand stepping in below.</p>

            <div className="highlight">
              <b>Order book story:</b> Aggressive sellers hit the bid → price ticks down → more sellers see weakness and join → bids below get absorbed or pulled → price continues lower.
            </div>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What typically follows</h3>
            <div className="takeaway bearish">
              <b>Continuation bias.</b> The downtrend is healthy. Bounces are selling opportunities until structure breaks.
            </div>
          </div>
        </div>
      </article>

      {/* PATTERN 3: BEARISH DIVERGENCE */}
      <article className="pattern-card">
        <div className="pattern-header">
          <h2 className="m-0 text-lg">3. Bearish Divergence</h2>
          <span className="tag tag-bear">Warning</span>
          <span className="k">Price HH</span>
          <span className="k">CVD LH</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[420px_1fr]">
          <div className="diagram-wrap">
            <svg viewBox="0 0 400 260" role="img" aria-label="Bearish divergence diagram">
              <text x="30" y="25" fontFamily="system-ui" fontSize="10" fill="#6b7280">PRICE</text>
              <polyline points="40,100 90,50 140,80 200,30 260,60 320,20"
                        fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="90" cy="50" r="5" fill="#3b82f6"/>
              <text x="90" y="38" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">High 1</text>
              <circle cx="200" cy="30" r="5" fill="#3b82f6"/>
              <text x="200" y="18" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">High 2</text>
              <circle cx="320" cy="20" r="5" fill="#3b82f6"/>
              <text x="340" y="25" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">HH</text>
              <line x1="95" y1="48" x2="195" y2="32" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="195,32 185,28 187,38" fill="#3b82f6"/>

              <text x="30" y="160" fontFamily="system-ui" fontSize="10" fill="#6b7280">CVD</text>
              <polyline points="40,210 90,170 140,195 200,185 260,205 320,195"
                        fill="none" stroke="#ff453a" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="90" cy="170" r="4" fill="#ff453a"/>
              <text x="90" y="160" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#ff453a" fontWeight="600">High 1</text>
              <circle cx="200" cy="185" r="4" fill="#ff453a"/>
              <text x="200" y="175" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#ff453a" fontWeight="600">High 2</text>
              <circle cx="320" cy="195" r="4" fill="#ff453a"/>
              <text x="340" y="200" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#ff453a" fontWeight="600">LH</text>
              <line x1="95" y1="172" x2="195" y2="183" stroke="#ff453a" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="195,183 185,178 185,188" fill="#ff453a"/>

              <text x="370" y="110" fontFamily="system-ui" fontSize="24" fill="#f97316">!</text>
            </svg>
          </div>
          <div className="explanation">
            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What's happening</h3>
            <p className="m-0 text-sm">Price pushes to a new high (HH), but CVD makes a <em>lower</em> high (LH). The highs are diverging — price up, but buying aggression is weakening.</p>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">Why it happens</h3>
            <p className="m-0 text-sm">Buyers are <b>losing conviction</b>. Each push higher attracts fewer aggressive market buyers. Meanwhile, passive sellers may be reloading above (distribution).</p>

            <div className="highlight">
              <b>Order book story:</b> First high had strong buying → everyone who wanted in already got in. Second push higher → fewer new buyers step up, or sellers start absorbing more aggressively.
            </div>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What typically follows</h3>
            <div className="takeaway bearish">
              <b>Pullback or reversal risk.</b> Not a guaranteed top, but the uptrend is showing weakness. Watch for: break of a higher low, rejection candles, or sudden CVD flush down.
            </div>
          </div>
        </div>
      </article>

      {/* PATTERN 4: BULLISH DIVERGENCE */}
      <article className="pattern-card">
        <div className="pattern-header">
          <h2 className="m-0 text-lg">4. Bullish Divergence</h2>
          <span className="tag tag-bull">Warning</span>
          <span className="k">Price LL</span>
          <span className="k">CVD HL</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[420px_1fr]">
          <div className="diagram-wrap">
            <svg viewBox="0 0 400 260" role="img" aria-label="Bullish divergence diagram">
              <text x="30" y="25" fontFamily="system-ui" fontSize="10" fill="#6b7280">PRICE</text>
              <polyline points="40,30 90,70 140,45 200,95 260,65 320,120"
                        fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="90" cy="70" r="5" fill="#3b82f6"/>
              <text x="90" y="88" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">Low 1</text>
              <circle cx="200" cy="95" r="5" fill="#3b82f6"/>
              <text x="200" y="113" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">Low 2</text>
              <circle cx="320" cy="120" r="5" fill="#3b82f6"/>
              <text x="340" y="125" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">LL</text>
              <line x1="95" y1="72" x2="195" y2="93" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="195,93 185,88 187,98" fill="#3b82f6"/>

              <text x="30" y="175" fontFamily="system-ui" fontSize="10" fill="#6b7280">CVD</text>
              <polyline points="40,200 90,235 140,215 200,225 260,205 320,215"
                        fill="none" stroke="#31d158" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="90" cy="235" r="4" fill="#31d158"/>
              <text x="90" y="252" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#31d158" fontWeight="600">Low 1</text>
              <circle cx="200" cy="225" r="4" fill="#31d158"/>
              <text x="200" y="242" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#31d158" fontWeight="600">Low 2</text>
              <circle cx="320" cy="215" r="4" fill="#31d158"/>
              <text x="340" y="220" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#31d158" fontWeight="600">HL</text>
              <line x1="95" y1="233" x2="195" y2="227" stroke="#31d158" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="195,227 185,222 185,232" fill="#31d158"/>

              <text x="370" y="110" fontFamily="system-ui" fontSize="24" fill="#31d158">!</text>
            </svg>
          </div>
          <div className="explanation">
            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What's happening</h3>
            <p className="m-0 text-sm">Price pushes to a new low (LL), but CVD makes a <em>higher</em> low (HL). The lows are diverging — price down, but selling aggression is weakening.</p>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">Why it happens</h3>
            <p className="m-0 text-sm">Sellers are <b>losing conviction</b>. Each push lower attracts fewer aggressive market sellers. Meanwhile, passive buyers may be absorbing below (accumulation).</p>

            <div className="highlight">
              <b>Order book story:</b> First low had heavy selling → panic, stops triggered, weak hands flushed. Second push lower → fewer new sellers step up, OR passive buyers are absorbing with iceberg bids.
            </div>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What typically follows</h3>
            <div className="takeaway">
              <b>Bounce or reversal risk.</b> Not a guaranteed bottom, but the downtrend is showing exhaustion. Watch for: break of a lower high, reclaim of prior low, or sudden CVD spike up.
            </div>
          </div>
        </div>
      </article>

      {/* PATTERN 5: HIDDEN BULLISH */}
      <article className="pattern-card">
        <div className="pattern-header">
          <h2 className="m-0 text-lg">5. Hidden Bullish Divergence</h2>
          <span className="tag tag-bull">Continuation</span>
          <span className="k">Price HL</span>
          <span className="k">CVD LL</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[420px_1fr]">
          <div className="diagram-wrap">
            <svg viewBox="0 0 400 280" role="img" aria-label="Hidden bullish divergence diagram">
              <text x="350" y="25" fontFamily="system-ui" fontSize="10" fill="#22c55e" fontWeight="700">UPTREND</text>
              <line x1="360" y1="30" x2="360" y2="55" stroke="#22c55e" strokeWidth="2"/>
              <polygon points="360,30 355,40 365,40" fill="#22c55e"/>

              <text x="30" y="30" fontFamily="system-ui" fontSize="10" fill="#6b7280">PRICE</text>
              <polyline points="40,100 80,55 120,80 180,35 230,65 290,20 340,45"
                        fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="120" cy="80" r="5" fill="#3b82f6"/>
              <text x="120" y="98" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">Low 1</text>
              <circle cx="230" cy="65" r="5" fill="#3b82f6"/>
              <text x="230" y="83" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">HL</text>
              <line x1="125" y1="78" x2="225" y2="67" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="225,67 215,62 217,72" fill="#3b82f6"/>

              <text x="30" y="165" fontFamily="system-ui" fontSize="10" fill="#6b7280">CVD</text>
              <polyline points="40,190 80,170 120,205 180,180 230,230 290,195 340,210"
                        fill="none" stroke="#ff453a" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="120" cy="205" r="4" fill="#ff453a"/>
              <text x="120" y="222" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#ff453a" fontWeight="600">Low 1</text>
              <circle cx="230" cy="230" r="4" fill="#ff453a"/>
              <text x="230" y="247" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#ff453a" fontWeight="600">LL</text>
              <line x1="125" y1="207" x2="225" y2="228" stroke="#ff453a" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="225,228 215,223 215,233" fill="#ff453a"/>

              <rect x="200" y="55" width="60" height="30" rx="6" fill="#22c55e" opacity="0.15" stroke="#22c55e" strokeWidth="1" strokeDasharray="3"/>
              <text x="230" y="48" textAnchor="middle" fontFamily="system-ui" fontSize="9" fill="#22c55e" fontWeight="600">ABSORBED</text>
            </svg>
          </div>
          <div className="explanation">
            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What's happening</h3>
            <p className="m-0 text-sm">During an <b>uptrend pullback</b>, price makes a higher low (HL) — holding above the prior low. But CVD makes a <em>lower</em> low (LL) — sellers were actually MORE aggressive on this pullback.</p>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">Why it happens</h3>
            <p className="m-0 text-sm">This is <b>bullish absorption</b>. Sellers threw everything they had at the pullback — more aggressive selling than before — but price <em>still</em> couldn't break down.</p>

            <div className="highlight">
              <b>Order book story:</b> Sellers hit bids hard (CVD drops) → but bids keep getting refilled below (iceberg orders, patient institutions) → price holds above prior low despite the selling pressure → sellers give up.
            </div>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What typically follows</h3>
            <div className="takeaway">
              <b>Uptrend continuation.</b> The pullback was "stress-tested" with aggressive selling, and it held. This is often a strong buy signal.
            </div>
          </div>
        </div>
      </article>

      {/* PATTERN 6: HIDDEN BEARISH */}
      <article className="pattern-card">
        <div className="pattern-header">
          <h2 className="m-0 text-lg">6. Hidden Bearish Divergence</h2>
          <span className="tag tag-bear">Continuation</span>
          <span className="k">Price LH</span>
          <span className="k">CVD HH</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[420px_1fr]">
          <div className="diagram-wrap">
            <svg viewBox="0 0 400 280" role="img" aria-label="Hidden bearish divergence diagram">
              <text x="320" y="260" fontFamily="system-ui" fontSize="10" fill="#ef4444" fontWeight="700">DOWNTREND</text>
              <line x1="360" y1="230" x2="360" y2="255" stroke="#ef4444" strokeWidth="2"/>
              <polygon points="360,255 355,245 365,245" fill="#ef4444"/>

              <text x="30" y="30" fontFamily="system-ui" fontSize="10" fill="#6b7280">PRICE</text>
              <polyline points="40,45 80,95 120,65 180,115 230,80 290,130 340,105"
                        fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="120" cy="65" r="5" fill="#3b82f6"/>
              <text x="120" y="53" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">High 1</text>
              <circle cx="230" cy="80" r="5" fill="#3b82f6"/>
              <text x="230" y="68" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">LH</text>
              <line x1="125" y1="67" x2="225" y2="78" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="225,78 215,73 217,83" fill="#3b82f6"/>

              <text x="30" y="170" fontFamily="system-ui" fontSize="10" fill="#6b7280">CVD</text>
              <polyline points="40,230 80,210 120,185 180,200 230,165 290,190 340,175"
                        fill="none" stroke="#31d158" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="120" cy="185" r="4" fill="#31d158"/>
              <text x="120" y="175" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#31d158" fontWeight="600">High 1</text>
              <circle cx="230" cy="165" r="4" fill="#31d158"/>
              <text x="230" y="155" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#31d158" fontWeight="600">HH</text>
              <line x1="125" y1="183" x2="225" y2="167" stroke="#31d158" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="225,167 215,162 215,172" fill="#31d158"/>

              <rect x="200" y="70" width="60" height="30" rx="6" fill="#ef4444" opacity="0.15" stroke="#ef4444" strokeWidth="1" strokeDasharray="3"/>
              <text x="230" y="113" textAnchor="middle" fontFamily="system-ui" fontSize="9" fill="#ef4444" fontWeight="600">REJECTED</text>
            </svg>
          </div>
          <div className="explanation">
            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What's happening</h3>
            <p className="m-0 text-sm">During a <b>downtrend bounce</b>, price makes a lower high (LH) — failing to reach the prior high. But CVD makes a <em>higher</em> high (HH) — buyers were actually MORE aggressive on this bounce.</p>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">Why it happens</h3>
            <p className="m-0 text-sm">This is <b>bearish absorption</b>. Buyers threw everything they had at the bounce — more aggressive buying than before — but price <em>still</em> couldn't break out.</p>

            <div className="highlight">
              <b>Order book story:</b> Buyers lift offers hard (CVD rises) → but offers keep getting refilled above (iceberg orders, institutions selling into strength) → price fails below prior high despite the buying pressure.
            </div>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What typically follows</h3>
            <div className="takeaway bearish">
              <b>Downtrend continuation.</b> The bounce was "stress-tested" with aggressive buying, and it still failed. This is often a strong sell signal.
            </div>
          </div>
        </div>
      </article>

      {/* PATTERN 7: BULLISH ABSORPTION */}
      <article className="pattern-card">
        <div className="pattern-header">
          <h2 className="m-0 text-lg">7. Bullish Absorption</h2>
          <span className="tag tag-bull">Reversal</span>
          <span className="k">Price HL</span>
          <span className="k">CVD LL</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[420px_1fr]">
          <div className="diagram-wrap">
            <svg viewBox="0 0 400 280" role="img" aria-label="Bullish absorption diagram">
              <text x="30" y="25" fontFamily="system-ui" fontSize="10" fill="#6b7280">PRICE</text>
              <polyline points="40,40 90,85 140,55 200,100 260,70 320,60"
                        fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="90" cy="85" r="5" fill="#3b82f6"/>
              <text x="90" y="100" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">Low 1</text>
              <circle cx="200" cy="100" r="5" fill="#3b82f6"/>
              <text x="200" y="115" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">HL</text>
              <line x1="95" y1="87" x2="195" y2="98" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="195,98 185,93 187,103" fill="#3b82f6"/>

              <text x="30" y="165" fontFamily="system-ui" fontSize="10" fill="#6b7280">CVD</text>
              <polyline points="40,180 90,210 140,190 200,240 260,215 320,200"
                        fill="none" stroke="#ff453a" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="90" cy="210" r="4" fill="#ff453a"/>
              <text x="90" y="225" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#ff453a" fontWeight="600">Low 1</text>
              <circle cx="200" cy="240" r="4" fill="#ff453a"/>
              <text x="200" y="255" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#ff453a" fontWeight="600">LL</text>
              <line x1="95" y1="212" x2="195" y2="238" stroke="#ff453a" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="195,238 185,233 185,243" fill="#ff453a"/>

              <rect x="170" y="85" width="60" height="35" rx="6" fill="#22c55e" opacity="0.15" stroke="#22c55e" strokeWidth="2"/>
              <text x="200" y="78" textAnchor="middle" fontFamily="system-ui" fontSize="9" fill="#22c55e" fontWeight="600">ABSORBED</text>
            </svg>
          </div>
          <div className="explanation">
            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What's happening</h3>
            <p className="m-0 text-sm">CVD makes a <b>lower low</b> (aggressive selling), but price makes a <b>higher low</b> — refusing to break support. The selling pressure is being absorbed.</p>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">Why it happens</h3>
            <p className="m-0 text-sm">Passive buyers (limit bids) are <b>absorbing</b> the aggressive selling. Despite more market sell orders than before, price holds because large players are quietly accumulating.</p>

            <div className="highlight">
              <b>Order book story:</b> Sellers hit bids hard (CVD drops to new low) → but bids keep getting refilled (passive buyers absorbing) → price holds above prior low → sellers realize they can't break it → they cover.
            </div>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What typically follows</h3>
            <div className="takeaway">
              <b>Reversal or strong bounce.</b> Absorption at support often marks a turning point. The more aggressive the selling that gets absorbed, the stronger the signal.
            </div>
          </div>
        </div>
      </article>

      {/* PATTERN 8: BEARISH ABSORPTION */}
      <article className="pattern-card">
        <div className="pattern-header">
          <h2 className="m-0 text-lg">8. Bearish Absorption</h2>
          <span className="tag tag-bear">Reversal</span>
          <span className="k">Price LH</span>
          <span className="k">CVD HH</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[420px_1fr]">
          <div className="diagram-wrap">
            <svg viewBox="0 0 400 280" role="img" aria-label="Bearish absorption diagram">
              <text x="30" y="25" fontFamily="system-ui" fontSize="10" fill="#6b7280">PRICE</text>
              <polyline points="40,130 90,80 140,110 200,60 260,90 320,100"
                        fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="90" cy="80" r="5" fill="#3b82f6"/>
              <text x="90" y="68" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">High 1</text>
              <circle cx="200" cy="60" r="5" fill="#3b82f6"/>
              <text x="200" y="48" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#3b82f6" fontWeight="700">LH</text>
              <line x1="95" y1="78" x2="195" y2="62" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="195,62 185,57 187,67" fill="#3b82f6"/>

              <text x="30" y="175" fontFamily="system-ui" fontSize="10" fill="#6b7280">CVD</text>
              <polyline points="40,250 90,210 140,230 200,175 260,200 320,195"
                        fill="none" stroke="#31d158" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="90" cy="210" r="4" fill="#31d158"/>
              <text x="90" y="200" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#31d158" fontWeight="600">High 1</text>
              <circle cx="200" cy="175" r="4" fill="#31d158"/>
              <text x="200" y="165" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#31d158" fontWeight="600">HH</text>
              <line x1="95" y1="208" x2="195" y2="177" stroke="#31d158" strokeWidth="2" strokeDasharray="6,3"/>
              <polygon points="195,177 185,172 185,182" fill="#31d158"/>

              <rect x="170" y="45" width="60" height="35" rx="6" fill="#ef4444" opacity="0.15" stroke="#ef4444" strokeWidth="2"/>
              <text x="200" y="92" textAnchor="middle" fontFamily="system-ui" fontSize="9" fill="#ef4444" fontWeight="600">ABSORBED</text>
            </svg>
          </div>
          <div className="explanation">
            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What's happening</h3>
            <p className="m-0 text-sm">CVD makes a <b>higher high</b> (aggressive buying), but price makes a <b>lower high</b> — failing to break resistance. The buying pressure is being absorbed.</p>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">Why it happens</h3>
            <p className="m-0 text-sm">Passive sellers (limit offers) are <b>absorbing</b> the aggressive buying. Despite more market buy orders than before, price fails because large players are quietly distributing.</p>

            <div className="highlight">
              <b>Order book story:</b> Buyers lift offers hard (CVD rises to new high) → but offers keep getting refilled (passive sellers absorbing) → price fails below prior high → buyers realize they can't break it → they sell.
            </div>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What typically follows</h3>
            <div className="takeaway bearish">
              <b>Reversal or strong rejection.</b> Absorption at resistance often marks a turning point. The more aggressive the buying that gets absorbed, the stronger the signal.
            </div>
          </div>
        </div>
      </article>

      {/* PATTERN 9: CLIMAX / EXHAUSTION */}
      <article className="pattern-card">
        <div className="pattern-header">
          <h2 className="m-0 text-lg">9. Climax / Exhaustion</h2>
          <span className="tag" style={{ background: 'rgba(249,115,22,.15)', border: '1px solid rgba(249,115,22,.3)', color: '#f97316', fontWeight: 600 }}>Reversal Warning</span>
          <span className="k">Extreme Δ</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[420px_1fr]">
          <div className="diagram-wrap">
            <svg viewBox="0 0 400 280" role="img" aria-label="Climax exhaustion diagram">
              <text x="30" y="25" fontFamily="system-ui" fontSize="10" fill="#6b7280">PRICE</text>
              <polyline points="40,140 80,110 120,120 160,80 200,90 240,40 280,30 320,70 360,90"
                        fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
              <circle cx="280" cy="30" r="6" fill="#f97316" stroke="#3b82f6" strokeWidth="2"/>
              <text x="280" y="18" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#f97316" fontWeight="700">TOP</text>

              <text x="30" y="175" fontFamily="system-ui" fontSize="10" fill="#6b7280">CVD</text>
              <polyline points="40,250 80,230 120,238 160,210 200,218 240,175 280,145 320,185 360,205"
                        fill="none" stroke="#31d158" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>

              <rect x="255" y="130" width="50" height="55" rx="6" fill="#f97316" opacity="0.2" stroke="#f97316" strokeWidth="2"/>
              <text x="280" y="200" textAnchor="middle" fontFamily="system-ui" fontSize="9" fill="#f97316" fontWeight="700">CLIMAX</text>
              <text x="280" y="212" textAnchor="middle" fontFamily="system-ui" fontSize="8" fill="#f97316">SPIKE</text>

              <path d="M310,50 Q340,30 350,70" fill="none" stroke="#ff453a" strokeWidth="2" strokeDasharray="4"/>
              <polygon points="350,70 345,60 355,62" fill="#ff453a"/>
            </svg>
          </div>
          <div className="explanation">
            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What's happening</h3>
            <p className="m-0 text-sm">An <b>extreme spike</b> in CVD (massive buying or selling) occurs at a price extreme. This "climax" often marks the END of the move, not the beginning of more.</p>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">Why it happens</h3>
            <p className="m-0 text-sm">Everyone rushes in at once — FOMO buyers at the top, panic sellers at the bottom. This creates a <b>"blow-off top"</b> or <b>"capitulation bottom"</b>. When everyone who wants in is already in, there's no one left to push price further.</p>

            <div className="highlight">
              <b>Order book story:</b> Price rallies → late buyers panic-buy → massive CVD spike → all buyers now long → no more buyers left → price reverses as longs become sellers.
            </div>

            <h3 className="m-0 text-sm text-info uppercase tracking-wide">What typically follows</h3>
            <div className="takeaway bearish">
              <b>Reversal or consolidation.</b> Climax spikes often mark turning points. Use extreme CVD readings as a warning to <em>take profits</em>, not add to positions.
            </div>
          </div>
        </div>
      </article>

      <div className="text-center text-muted text-xs mt-5">
        These patterns are context clues, not guarantees. Always confirm with price structure (break/reclaim/hold) and location (key levels, VWAP, prior highs/lows).
      </div>
    </main>
  );
}
