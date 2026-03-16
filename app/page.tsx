"use client";
import { useState } from "react";

const menuItems = [
  {
    category: "ESPRESSO",
    items: [
      { name: "Espresso", description: "シングルオリジン豆を使用した濃厚なエスプレッソ", price: "¥550" },
      { name: "Americano", description: "エスプレッソをお湯で割った、すっきりとした一杯", price: "¥600" },
      { name: "Cappuccino", description: "エスプレッソとスチームミルクの絶妙なバランス", price: "¥700" },
      { name: "Flat White", description: "濃いめのエスプレッソとシルキーなミルクが調和", price: "¥750" },
    ],
  },
  {
    category: "FILTER",
    items: [
      { name: "Pour Over", description: "一杯一杯丁寧にハンドドリップした本日のコーヒー", price: "¥650" },
      { name: "Cold Brew", description: "12時間かけて低温抽出した濃厚なアイスコーヒー", price: "¥700" },
      { name: "Batch Brew", description: "厳選豆を大切に抽出したシンプルなブラック", price: "¥550" },
    ],
  },
  {
    category: "FOOD",
    items: [
      { name: "Croissant", description: "バターの香り豊かなサクサクのクロワッサン", price: "¥450" },
      { name: "Banana Cake", description: "熟したバナナをたっぷり使ったしっとりケーキ", price: "¥500" },
      { name: "Granola Bowl", description: "自家製グラノーラとフレッシュフルーツのボウル", price: "¥800" },
    ],
  },
];

const origins = [
  { country: "エチオピア", region: "イルガチェフェ", notes: "ブルーベリー・ジャスミン・シトラス", roast: "ライト" },
  { country: "コロンビア", region: "ウイラ", notes: "キャラメル・ナッツ・ミルクチョコレート", roast: "ミディアム" },
  { country: "グアテマラ", region: "アンティグア", notes: "ダークチョコ・スモーク・ブラウンシュガー", roast: "ダーク" },
];

export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [activeMenu, setActiveMenu] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/80 backdrop-blur-md border-b border-stone-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold tracking-widest text-amber-400">ORIGIN COFFEE</div>
          <div className="hidden md:flex gap-8 text-sm tracking-widest text-stone-400">
            <a href="#concept" className="hover:text-amber-400 transition-colors">CONCEPT</a>
            <a href="#menu" className="hover:text-amber-400 transition-colors">MENU</a>
            <a href="#story" className="hover:text-amber-400 transition-colors">STORY</a>
            <a href="#access" className="hover:text-amber-400 transition-colors">ACCESS</a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">CONTACT</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-stone-950 via-amber-950/30 to-stone-950" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(ellipse at 60% 40%, #d97706 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, #92400e 0%, transparent 50%)`,
          }}
        />
        {/* Coffee ring decorations */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full border border-amber-800/20" />
        <div className="absolute top-1/3 right-1/3 w-96 h-96 rounded-full border border-amber-700/10" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-amber-400 tracking-[0.4em] text-sm mb-6 uppercase">Specialty Coffee</p>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6">
            <span className="block text-stone-100">From</span>
            <span className="block text-amber-400">Origin</span>
            <span className="block text-stone-100">to Cup.</span>
          </h1>
          <p className="text-stone-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-12">
            産地にこだわり、焙煎にこだわり、一杯に込めた想いを届ける。<br />
            コーヒーの本質と向き合い続けるスペシャルティコーヒーショップ。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#menu"
              className="px-8 py-4 bg-amber-500 text-stone-950 font-bold tracking-widest text-sm rounded hover:bg-amber-400 transition-colors"
            >
              MENU を見る
            </a>
            <a
              href="#concept"
              className="px-8 py-4 border border-stone-600 text-stone-300 font-bold tracking-widest text-sm rounded hover:border-amber-500 hover:text-amber-400 transition-colors"
            >
              CONCEPT
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-600">
          <span className="text-xs tracking-widest">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-stone-600 to-transparent" />
        </div>
      </section>

      {/* Concept */}
      <section id="concept" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-400 tracking-widest text-sm mb-4">— CONCEPT</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                コーヒーの旅を、<br />
                <span className="text-amber-400">あなたと共に。</span>
              </h2>
              <p className="text-stone-400 leading-relaxed mb-6">
                ORIGIN COFFEEは、コーヒーの産地（オリジン）にこだわった
                スペシャルティコーヒーショップです。
                エチオピアの農園からグアテマラの高地まで、
                世界中の優れたコーヒー豆を直接仕入れています。
              </p>
              <p className="text-stone-400 leading-relaxed mb-8">
                豆の個性を最大限に引き出す焙煎と、
                丁寧なハンドドリップで一杯一杯を丁寧に仕上げます。
                コーヒーを通じて、産地の文化と人々の想いをお届けします。
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { number: "12+", label: "取り扱い産地" },
                  { number: "500+", label: "常連のお客様" },
                  { number: "3", label: "バリスタ資格保持者" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-bold text-amber-400 mb-1">{stat.number}</div>
                    <div className="text-xs text-stone-500 tracking-wide">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-amber-900/40 to-stone-800 rounded-lg p-6 aspect-square flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl mb-3">☕</div>
                    <div className="text-stone-400 text-sm">Espresso Bar</div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-stone-800 to-stone-900 rounded-lg p-6 h-32 flex items-center justify-center">
                  <div className="text-stone-500 text-xs tracking-widest text-center">OPEN<br />8:00 — 20:00</div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-gradient-to-br from-stone-800 to-stone-900 rounded-lg p-6 h-32 flex items-center justify-center">
                  <div className="text-stone-500 text-xs tracking-widest text-center">SPECIALTY<br />COFFEE</div>
                </div>
                <div className="bg-gradient-to-br from-amber-800/30 to-stone-800 rounded-lg p-6 aspect-square flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl mb-3">🌱</div>
                    <div className="text-stone-400 text-sm">Direct Trade</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Origins */}
      <section className="py-20 px-6 bg-stone-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 tracking-widest text-sm mb-4">— SINGLE ORIGIN</p>
            <h2 className="text-4xl font-bold">今月の豆</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {origins.map((origin) => (
              <div
                key={origin.country}
                className="bg-stone-950 rounded-lg p-8 border border-stone-800 hover:border-amber-700/50 transition-colors"
              >
                <div className="text-amber-400 text-xs tracking-widest mb-4">{origin.roast} ROAST</div>
                <h3 className="text-xl font-bold mb-1">{origin.country}</h3>
                <p className="text-stone-500 text-sm mb-4">{origin.region}</p>
                <div className="border-t border-stone-800 pt-4">
                  <p className="text-xs text-stone-500 mb-2 tracking-wide">TASTING NOTES</p>
                  <p className="text-stone-300 text-sm">{origin.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 tracking-widest text-sm mb-4">— MENU</p>
            <h2 className="text-4xl font-bold">メニュー</h2>
          </div>

          {/* Tab */}
          <div className="flex justify-center gap-2 mb-12">
            {menuItems.map((section, i) => (
              <button
                key={section.category}
                onClick={() => setActiveMenu(i)}
                className={`px-6 py-2 text-sm tracking-widest rounded transition-colors ${
                  activeMenu === i
                    ? "bg-amber-500 text-stone-950 font-bold"
                    : "border border-stone-700 text-stone-400 hover:border-amber-600 hover:text-amber-400"
                }`}
              >
                {section.category}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {menuItems[activeMenu].items.map((item) => (
              <div
                key={item.name}
                className="flex justify-between items-start p-6 bg-stone-900 rounded-lg border border-stone-800 hover:border-amber-800/50 transition-colors"
              >
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                  <p className="text-stone-400 text-sm">{item.description}</p>
                </div>
                <div className="text-amber-400 font-bold text-lg ml-6 shrink-0">{item.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="py-32 px-6 bg-stone-900">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-400 tracking-widest text-sm mb-4">— OUR STORY</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            一杯のコーヒーが<br />
            <span className="text-amber-400">世界をつなぐ</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              {
                year: "2018",
                title: "創業",
                text: "コーヒーへの情熱から、東京・代々木にORIGIN COFFEEを開業。産地直送のスペシャルティコーヒーを提供し始める。",
              },
              {
                year: "2020",
                title: "直接貿易開始",
                text: "エチオピアのイルガチェフェ農園と直接取引を開始。農家と消費者をダイレクトにつなぐコーヒーの提供へ。",
              },
              {
                year: "2023",
                title: "焙煎所オープン",
                text: "自社焙煎所を開設。豆の個性を最大限に引き出すロースタリーとして、フレッシュロースト豆の提供を実現。",
              },
            ].map((story) => (
              <div key={story.year} className="bg-stone-950 rounded-lg p-6 border border-stone-800">
                <div className="text-amber-400 text-3xl font-bold mb-3">{story.year}</div>
                <h3 className="font-bold text-lg mb-3">{story.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">{story.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Access */}
      <section id="access" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 tracking-widest text-sm mb-4">— ACCESS</p>
            <h2 className="text-4xl font-bold">アクセス</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="bg-stone-900 rounded-lg p-8 border border-stone-800">
              <div className="space-y-6">
                <div>
                  <p className="text-amber-400 text-xs tracking-widest mb-2">ADDRESS</p>
                  <p className="text-stone-300">東京都渋谷区代々木1-1-1<br />代々木ビル 1F</p>
                </div>
                <div>
                  <p className="text-amber-400 text-xs tracking-widest mb-2">HOURS</p>
                  <p className="text-stone-300">平日 8:00 – 20:00<br />土日祝 9:00 – 19:00</p>
                </div>
                <div>
                  <p className="text-amber-400 text-xs tracking-widest mb-2">CLOSED</p>
                  <p className="text-stone-300">年末年始（12/31 – 1/3）</p>
                </div>
                <div>
                  <p className="text-amber-400 text-xs tracking-widest mb-2">ACCESS</p>
                  <p className="text-stone-300">JR代々木駅 東口より徒歩2分<br />都営大江戸線 代々木駅より徒歩1分</p>
                </div>
              </div>
            </div>
            <div className="bg-stone-900 rounded-lg overflow-hidden border border-stone-800 aspect-square flex items-center justify-center">
              <div className="text-center text-stone-600">
                <div className="text-6xl mb-4">📍</div>
                <p className="text-sm tracking-widest">MAP</p>
                <p className="text-xs mt-2">代々木駅 徒歩2分</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6 bg-stone-900">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 tracking-widest text-sm mb-4">— CONTACT</p>
            <h2 className="text-4xl font-bold">お問い合わせ</h2>
            <p className="text-stone-400 mt-4">ご質問・ご予約・コーヒー豆のご注文はこちらから</p>
          </div>

          {submitted ? (
            <div className="text-center py-16 bg-stone-950 rounded-lg border border-stone-800">
              <div className="text-5xl mb-6">☕</div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">ありがとうございます</h3>
              <p className="text-stone-400">お問い合わせを受け付けました。<br />2営業日以内にご返信いたします。</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm tracking-widest text-stone-400 mb-2">お名前 *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-stone-950 border border-stone-700 rounded px-4 py-3 text-stone-100 focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="山田 太郎"
                />
              </div>
              <div>
                <label className="block text-sm tracking-widest text-stone-400 mb-2">メールアドレス *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-stone-950 border border-stone-700 rounded px-4 py-3 text-stone-100 focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="example@email.com"
                />
              </div>
              <div>
                <label className="block text-sm tracking-widest text-stone-400 mb-2">お問い合わせ内容 *</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-stone-950 border border-stone-700 rounded px-4 py-3 text-stone-100 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                  placeholder="ご質問・ご予約内容をご記入ください"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-amber-500 text-stone-950 font-bold tracking-widest rounded hover:bg-amber-400 transition-colors"
              >
                送信する
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-stone-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-amber-400 font-bold tracking-widest">ORIGIN COFFEE</div>
          <div className="text-stone-600 text-sm">© 2024 ORIGIN COFFEE. All rights reserved.</div>
          <div className="flex gap-6 text-stone-500 text-sm">
            <a href="#" className="hover:text-amber-400 transition-colors">Instagram</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
