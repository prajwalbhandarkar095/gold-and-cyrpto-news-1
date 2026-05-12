import { useEffect, useState } from 'react';

declare global {
  interface Window {
    TradingView?: any;
  }
}

const GOLDAPI_KEY = 'goldapi-0d70641eaf4a0eaf55d7a6ce0ce6721e-io';
const GOLDAPI_URL = 'https://www.goldapi.io/api/XAU/USD';
const ECONOMIC_NEWS_FEED = 'https://nfs.faireconomy.media/ff_calendar_thisweek.csv';

type EconomicNewsItem = {
  title: string;
  country: string;
  date: string;
  time: string;
  impact: string;
  forecast: string;
  previous: string;
  url: string;
};

const loadTradingViewScript = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (window.TradingView) {
      resolve();
      return;
    }

    const existingScript = document.getElementById('tradingview-tv-script');
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve());
      existingScript.addEventListener('error', () => reject(new Error('TradingView script failed to load')));
      return;
    }

    const script = document.createElement('script');
    script.id = 'tradingview-tv-script';
    script.type = 'text/javascript';
    script.src = 'https://s3.tradingview.com/tv.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('TradingView script failed to load'));
    document.body.appendChild(script);
  });
};

const createTradingViewWidget = (containerId: string, symbol: string) => {
  if (!window.TradingView || !window.TradingView.widget) return;

  new window.TradingView.widget({
    width: '100%',
    height: '100%',
    symbol,
    interval: 'D',
    timezone: 'Etc/UTC',
    theme: 'dark',
    style: '1',
    locale: 'en',
    toolbar_bg: '#0d1724',
    enable_publishing: false,
    allow_symbol_change: false,
    hide_side_toolbar: false,
    container_id: containerId
  });
};

export default function App() {
  const [goldTicker, setGoldTicker] = useState({
    price: '$2,345.20',
    change: '+1.23%',
    loading: true,
    error: ''
  });

  const [economicNews, setEconomicNews] = useState<EconomicNewsItem[]>([]);
  const [economicNewsLoading, setEconomicNewsLoading] = useState(true);
  const [economicNewsError, setEconomicNewsError] = useState('');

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

  useEffect(() => {
    const fetchGoldPrice = async () => {
      try {
        const response = await fetch(GOLDAPI_URL, {
          headers: {
            'x-access-token': GOLDAPI_KEY,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          throw new Error(`Gold API error ${response.status}`);
        }

        const data = await response.json();
        const rawPrice = data.price ?? data.ask ?? data.bid;
        const formattedPrice = rawPrice
          ? `$${Number(rawPrice).toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}`
          : '$2,345.20';

        const percentageChange = data.changesPercentage ?? data.change;
        const formattedChange = typeof percentageChange === 'number'
          ? `${percentageChange >= 0 ? '+' : ''}${Number(percentageChange).toFixed(2)}%`
          : '+1.23%';

        setGoldTicker({
          price: formattedPrice,
          change: formattedChange,
          loading: false,
          error: ''
        });
      } catch (error) {
        setGoldTicker((current) => ({
          ...current,
          loading: false,
          error: 'Unable to load live gold price'
        }));
      }
    };

    fetchGoldPrice();
  }, []);

  useEffect(() => {
    const parseCsvRow = (row: string) => {
      const values: string[] = [];
      let current = '';
      let inQuotes = false;

      for (let i = 0; i < row.length; i += 1) {
        const char = row[i];

        if (char === '"') {
          inQuotes = !inQuotes;
          continue;
        }

        if (char === ',' && !inQuotes) {
          values.push(current.trim());
          current = '';
          continue;
        }

        current += char;
      }

      values.push(current.trim());
      return values;
    };

    const fetchEconomicNews = async () => {
      try {
        // Try public backend first, fallback to direct feed
        let newsData: EconomicNewsItem[] = [];
        
        try {
          const backendResponse = await fetch(
            'https://macropulse-backend-ucb7.onrender.com/news',
            { mode: 'cors' }
          );
          if (backendResponse.ok) {
            const backendData = await backendResponse.json();
            newsData = Array.isArray(backendData)
              ? backendData
              : backendData.news || [];
            setEconomicNews(newsData.slice(0, 6));
            setEconomicNewsLoading(false);
            return;
          }
        } catch (backendError) {
          // Backend not available, fall back to direct feed
          console.log('Backend unavailable, using direct feed');
        }

        const response = await fetch(ECONOMIC_NEWS_FEED);
        if (!response.ok) {
          throw new Error(`Economic news error ${response.status}`);
        }

        const csv = await response.text();
        const [header, ...rows] = csv.trim().split('\n');
        const parsed = rows.map((row) => {
          const [Title, Country, Date, Time, Impact, Forecast, Previous, URL] = parseCsvRow(row);
          return {
            title: Title,
            country: Country,
            date: Date,
            time: Time,
            impact: Impact,
            forecast: Forecast,
            previous: Previous,
            url: URL
          } as EconomicNewsItem;
        });

        setEconomicNews(parsed.slice(0, 6));
        setEconomicNewsLoading(false);
      } catch (error) {
        setEconomicNewsError('Unable to load Live Economic News');
        setEconomicNewsLoading(false);
      }
    };

    fetchEconomicNews();
  }, []);

  useEffect(() => {
    loadTradingViewScript()
      .then(() => {
        createTradingViewWidget('tradingview-gold', 'OANDA:XAUUSD');
        createTradingViewWidget('tradingview-btc', 'BINANCE:BTCUSDT');
      })
      .catch(() => {
        // TradingView widget failed to load; placeholder remains visible.
      });
  }, []);

  const markets = [
    {
      name: 'Gold',
      price: goldTicker.price,
      change: goldTicker.change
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

      {/* LIVE ECONOMIC NEWS */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="flex items-center justify-between mb-12 flex-wrap gap-5">

          <div>
            <h2 className="text-5xl font-black">
              Live Economic News
            </h2>

            <p className="text-zinc-500 mt-4 text-xl">
              Forex Factory calendar events sourced from a live economic feed
            </p>
          </div>

          <div className="flex items-center gap-3 bg-yellow-500/10 border border-yellow-500/20 px-5 py-3 rounded-full">
            <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
            <p className="text-yellow-400 font-semibold">Feed Updated Weekly</p>
          </div>

        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {economicNewsLoading ? (
            <div className="lg:col-span-3 bg-zinc-950 border border-zinc-800 rounded-[32px] p-10 text-center">
              <p className="text-2xl font-bold text-yellow-400">Loading live economic news...</p>
            </div>
          ) : economicNewsError ? (
            <div className="lg:col-span-3 bg-zinc-950 border border-zinc-800 rounded-[32px] p-10 text-center">
              <p className="text-2xl font-bold text-red-500">{economicNewsError}</p>
            </div>
          ) : economicNews.length === 0 ? (
            <div className="lg:col-span-3 bg-zinc-950 border border-zinc-800 rounded-[32px] p-10 text-center">
              <p className="text-2xl font-bold text-zinc-400">No live economic events available.</p>
            </div>
          ) : (
            economicNews.map((event, index) => (
              <a
                key={index}
                href={event.url}
                target="_blank"
                rel="noreferrer"
                className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-8 hover:border-yellow-400 transition-all hover:-translate-y-1"
              >
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <p className="text-zinc-400 text-sm uppercase tracking-[0.2em]">
                      {event.country}
                    </p>
                    <h3 className="text-2xl font-black mt-3">
                      {event.title}
                    </h3>
                  </div>

                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${event.impact === 'High' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : event.impact === 'Medium' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' : 'bg-zinc-800 text-zinc-300 border border-zinc-700'}`}>
                    {event.impact}
                  </span>
                </div>

                <div className="mt-6 text-zinc-500 text-sm space-y-3">
                  <p><span className="text-zinc-300">Date:</span> {event.date} {event.time}</p>
                  <p><span className="text-zinc-300">Forecast:</span> {event.forecast || 'N/A'}</p>
                  <p><span className="text-zinc-300">Previous:</span> {event.previous || 'N/A'}</p>
                </div>
              </a>
            ))
          )}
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

            <div id="tradingview-gold" className="h-[400px] rounded-3xl bg-black border border-zinc-800 overflow-hidden" />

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

            <div id="tradingview-btc" className="h-[400px] rounded-3xl bg-black border border-zinc-800 overflow-hidden" />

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
