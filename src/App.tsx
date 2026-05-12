export default function App() {
  const news = [
    {
      title: 'US CPI Data Comes Higher Than Expected',
      market: 'Gold',
      impact: 'High Impact',
      prediction: 'Bearish Gold'
    },
    {
      title: 'Federal Reserve Signals Possible Rate Cut',
      market: 'Crypto',
      impact: 'High Impact',
      prediction: 'Bullish BTC'
    },
    {
      title: 'US Dollar Weakens Against Major Currencies',
      market: 'Gold',
      impact: 'Medium Impact',
      prediction: 'Bullish Gold'
    },
    {
      title: 'Bitcoin ETF Sees Massive Institutional Inflow',
      market: 'Crypto',
      impact: 'High Impact',
      prediction: 'Bullish BTC'
    }
  ];

  const markets = [
    {
      name: 'Gold',
      price: '$2345.20',
      change: '+1.23%'
    },
    {
      name: 'BTC',
      price: '$68,220',
      change: '+2.51%'
    },
    {
      name: 'ETH',
      price: '$3,520',
      change: '+1.18%'
    },
    {
      name: 'DXY',
      price: '104.20',
      change: '-0.42%'
    }
  ];

  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">

      {/* NAVBAR */}
      <nav className="border-b border-zinc-800 sticky top-0 z-50 backdrop-blur-xl bg-black/70">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">
              Macro<span className="text-yellow-400">Pulse</span> AI
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-8 text-zinc-300 text-lg">
            <a href="#" className="hover:text-yellow-400 transition-all">Home</a>
            <a href="#" className="hover:text-yellow-400 transition-all">Gold</a>
            <a href="#" className="hover:text-yellow-400 transition-all">Crypto</a>
            <a href="#" className="hover:text-yellow-400 transition-all">Calendar</a>
            <a href="#" className="hover:text-yellow-400 transition-all">Analysis</a>
          </div>

        </div>
      </nav>

      {/* HERO */}
      <section className="relative py-28 md:py-36">

        <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          <div className="max-w-5xl">

            <div className="inline-flex items-center gap-3 border border-yellow-500/20 bg-yellow-500/10 px-5 py-3 rounded-full mb-8">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              <p className="text-yellow-400 font-semibold">
                LIVE AI MARKET INTELLIGENCE
              </p>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[1.05] tracking-tight">
              Real-Time
              <span className="text-yellow-400"> Gold & Crypto </span>
              Macro Intelligence
            </h1>

            <p className="text-zinc-400 text-xl md:text-2xl mt-10 leading-relaxed max-w-4xl">
              AI-powered economic news platform for Gold traders,
              Crypto investors, and macro market participants.
              Real-time news extraction, sentiment analysis,
              and live financial intelligence.
            </p>

            <div className="flex flex-wrap gap-5 mt-12">

              <button className="bg-yellow-400 hover:bg-yellow-300 transition-all text-black font-bold px-10 py-5 rounded-2xl text-lg shadow-2xl shadow-yellow-500/20 hover:scale-105">
                Explore Live News
              </button>

              <button className="border border-zinc-700 hover:border-yellow-400 transition-all px-10 py-5 rounded-2xl text-lg hover:bg-yellow-500/10">
                Economic Calendar
              </button>

            </div>

          </div>

        </div>
      </section>

      {/* MARKET STRIP */}
      <section className="border-y border-zinc-800 bg-zinc-950">

        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-5">

          {markets.map((market, index) => (

            <div
              key={index}
              className="bg-black border border-zinc-800 rounded-3xl p-6 hover:border-yellow-400 transition-all hover:-translate-y-1"
            >

              <p className="text-zinc-400 text-lg">
                {market.name}
              </p>

              <h2 className="text-4xl font-black mt-3">
                {market.price}
              </h2>

              <p className="text-green-400 mt-3 text-lg font-semibold">
                {market.change}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* HIGH IMPACT EVENTS */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="flex items-center justify-between mb-12 flex-wrap gap-5">

          <div>
            <h2 className="text-5xl font-black">
              High Impact Events
            </h2>

            <p className="text-zinc-500 mt-4 text-xl">
              AI-filtered macroeconomic events impacting Gold & Crypto
            </p>
          </div>

          <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 px-5 py-3 rounded-full">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <p className="text-green-400 font-semibold">LIVE UPDATES</p>
          </div>

        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {news.map((item, index) => (

            <div
              key={index}
              className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-8 hover:border-yellow-400 transition-all duration-300 hover:-translate-y-2 group"
            >

              <div className="flex items-center justify-between flex-wrap gap-4">

                <div className="flex gap-3 flex-wrap">

                  <span className="bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-4 py-2 rounded-full text-sm font-semibold">
                    {item.market}
                  </span>

                  <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-4 py-2 rounded-full text-sm font-semibold">
                    {item.impact}
                  </span>

                </div>

                <span className="text-zinc-500">
                  2 min ago
                </span>

              </div>

              <h3 className="text-3xl font-black mt-8 leading-relaxed group-hover:text-yellow-400 transition-all">
                {item.title}
              </h3>

              <div className="mt-8 flex items-center justify-between flex-wrap gap-5">

                <span className="bg-green-500/10 text-green-400 border border-green-500/20 px-5 py-3 rounded-full font-bold">
                  {item.prediction}
                </span>

                <button className="text-yellow-400 font-semibold hover:translate-x-2 transition-all">
                  Read Analysis →
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* LIVE CHARTS */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="mb-14">
          <h2 className="text-5xl font-black">
            Live Market Charts
          </h2>

          <p className="text-zinc-500 mt-4 text-xl">
            Real-time Gold and Bitcoin price analysis
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-8">

            <div className="flex items-center justify-between mb-8">

              <div>
                <h3 className="text-3xl font-black text-yellow-400">
                  Gold Chart
                </h3>

                <p className="text-zinc-500 mt-2">
                  OANDA:XAUUSD
                </p>
              </div>

              <div className="bg-green-500/10 text-green-400 px-4 py-2 rounded-full font-semibold">
                LIVE
              </div>

            </div>

            <div className="h-[400px] rounded-3xl bg-black border border-zinc-800 flex items-center justify-center">
              <div className="text-center">
                <p className="text-3xl font-black text-yellow-400">
                  GOLD LIVE CHART
                </p>
                <p className="text-zinc-500 mt-4 text-lg">
                  TradingView Widget Integration Area
                </p>
              </div>
            </div>

          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-8">

            <div className="flex items-center justify-between mb-8">

              <div>
                <h3 className="text-3xl font-black text-yellow-400">
                  Bitcoin Chart
                </h3>

                <p className="text-zinc-500 mt-2">
                  BINANCE:BTCUSDT
                </p>
              </div>

              <div className="bg-green-500/10 text-green-400 px-4 py-2 rounded-full font-semibold">
                LIVE
              </div>

            </div>

            <div className="h-[400px] rounded-3xl bg-black border border-zinc-800 flex items-center justify-center">
              <div className="text-center">
                <p className="text-3xl font-black text-yellow-400">
                  BTC LIVE CHART
                </p>
                <p className="text-zinc-500 mt-4 text-lg">
                  TradingView Widget Integration Area
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* AI ANALYSIS SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="bg-gradient-to-br from-yellow-500/10 to-transparent border border-yellow-500/20 rounded-[40px] p-10 md:p-16 overflow-hidden relative">

          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px]" />

          <div className="relative z-10 max-w-4xl">

            <div className="inline-flex items-center gap-3 bg-yellow-500/10 border border-yellow-500/20 px-5 py-3 rounded-full mb-8">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
              <p className="text-yellow-400 font-semibold">
                AI MARKET ANALYSIS ENGINE
              </p>
            </div>

            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              AI-Powered
              <span className="text-yellow-400"> Market Sentiment </span>
              Analysis
            </h2>

            <p className="text-zinc-400 text-xl leading-relaxed mt-8 max-w-3xl">
              Our AI engine analyzes macroeconomic events,
              inflation data, Federal Reserve decisions,
              and institutional market activity to generate
              real-time Gold and Crypto sentiment predictions.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-14">

              <div className="bg-black/50 border border-zinc-800 rounded-3xl p-6">
                <p className="text-zinc-500 text-lg">
                  Gold Sentiment
                </p>
                <h3 className="text-4xl font-black text-green-400 mt-4">
                  Bullish
                </h3>
              </div>

              <div className="bg-black/50 border border-zinc-800 rounded-3xl p-6">
                <p className="text-zinc-500 text-lg">
                  Bitcoin Sentiment
                </p>
                <h3 className="text-4xl font-black text-yellow-400 mt-4">
                  Neutral
                </h3>
              </div>

              <div className="bg-black/50 border border-zinc-800 rounded-3xl p-6">
                <p className="text-zinc-500 text-lg">
                  Market Volatility
                </p>
                <h3 className="text-4xl font-black text-red-400 mt-4">
                  High
                </h3>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800 mt-24">

        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col lg:flex-row justify-between gap-10">

          <div className="max-w-xl">

            <h2 className="text-4xl font-black">
              Macro<span className="text-yellow-400">Pulse</span> AI
            </h2>

            <p className="text-zinc-500 text-lg mt-6 leading-relaxed">
              AI-powered macroeconomic intelligence platform
              delivering real-time Gold and Crypto market analysis,
              economic event tracking, and institutional-grade insights.
            </p>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 text-zinc-400">

            <div>
              <h3 className="text-white font-bold text-lg mb-5">
                Platform
              </h3>

              <div className="space-y-4">
                <p>Gold News</p>
                <p>Crypto News</p>
                <p>Economic Calendar</p>
                <p>AI Analysis</p>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-5">
                Markets
              </h3>

              <div className="space-y-4">
                <p>XAUUSD</p>
                <p>BTCUSD</p>
                <p>ETHUSD</p>
                <p>DXY</p>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-5">
                Company
              </h3>

              <div className="space-y-4">
                <p>About</p>
                <p>Contact</p>
                <p>Privacy</p>
                <p>Terms</p>
              </div>
            </div>

          </div>

        </div>

        <div className="border-t border-zinc-800 py-8 text-center text-zinc-500 text-lg">
          © 2026 MacroPulse AI — All Rights Reserved.
        </div>

      </footer>

    </main>
  );
}
