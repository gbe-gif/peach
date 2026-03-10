import { motion } from 'motion/react';
import { Sparkles, Shield, Flame, ExternalLink } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-ink text-gray-200">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/mythical-clouds/1920/1080?blur=2"
            alt="구름에 쌓인 거대한 대륙"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/50 to-ink"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif text-gold mb-6 tracking-widest leading-tight"
          >
            천유경<br />
            <span className="text-3xl md:text-5xl block my-4 text-gold/80">그리고</span>
            화령대륙
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-xl md:text-2xl font-light tracking-widest text-gray-300 mb-12"
          >
            사신과 도화의 기록
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="inline-block border border-gold/30 px-8 py-4 bg-ink/50 backdrop-blur-sm"
          >
            <p className="text-lg md:text-xl font-serif italic text-gray-400">
              "사신의 피는 옅어졌으나, 운명의 끌림은 세기를 넘어 반복된다."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Concepts Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-gold mb-4">세계관의 핵심</h2>
          <div className="w-24 h-1 bg-blood mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-paper border border-white/5 p-8 rounded-2xl shadow-lg relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Sparkles size={100} className="text-blood" />
            </div>
            <h3 className="text-2xl font-serif text-blood mb-4 flex items-center gap-3">
              <span className="text-gold">01.</span> 도화(桃花)
            </h3>
            <p className="text-gray-400 leading-relaxed">
              한 세기마다 태어나는, 혈통과 무관한 육화운.<br />
              목 뒤의 복숭아 반점을 지녔으며, 사신의 피를 이은 자들을 본능적으로 매혹하는 치명적인 존재.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-paper border border-white/5 p-8 rounded-2xl shadow-lg relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Shield size={100} className="text-abyss" />
            </div>
            <h3 className="text-2xl font-serif text-blue-400 mb-4 flex items-center gap-3">
              <span className="text-gold">02.</span> 사신(四神)과 4대 가문
            </h3>
            <p className="text-gray-400 leading-relaxed">
              태초신의 명으로 대륙을 다스리던 네 명의 신수.<br />
              그리고 그들의 피를 이어받아 현재 화령대륙을 지배하는 4대 권력 가문(청류, 벽랑, 봉명, 백련).
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-paper border border-white/5 p-8 rounded-2xl shadow-lg relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Flame size={100} className="text-gold" />
            </div>
            <h3 className="text-2xl font-serif text-gold mb-4 flex items-center gap-3">
              <span className="text-gold">03.</span> 선조회귀자
            </h3>
            <p className="text-gray-400 leading-relaxed">
              사신의 후손 중, 신수의 원형과 가장 가깝게 태어나는 예외적 존재.<br />
              도화를 만나면 본능적으로 각성하며, 이들의 핏줄을 도화가 잉태할 경우 도화는 생명력을 잃고 사망에 이르게 된다.
            </p>
          </motion.div>
        </div>

        {/* Detailed World-building Link */}
        <div className="mt-20 text-center">
          <a
            href="https://posty.pe/rq1w6b"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-ink border border-gold/50 text-gold font-bold rounded-xl hover:bg-gold/10 transition-colors text-lg shadow-lg shadow-gold/5"
          >
            자세한 세계관 설명 보러가기 <ExternalLink size={20} />
          </a>
        </div>
      </section>
    </div>
  );
}
