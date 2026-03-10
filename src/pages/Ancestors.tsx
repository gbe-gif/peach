import { motion } from 'motion/react';
import { Flame, Droplets, Wind, Mountain, ExternalLink } from 'lucide-react';

export default function Ancestors() {
  return (
    <div className="min-h-screen bg-ink text-gray-200 pb-24">
      {/* Header */}
      <section className="relative py-32 px-4 bg-abyss/20 border-b border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif text-gold mb-6 tracking-widest"
          >
            신화의 시대
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-400 font-light tracking-wide"
          >
            The Ancestors (3~5세기)
          </motion.p>
          <div className="mt-8 w-16 h-1 bg-blood mx-auto"></div>
        </div>
      </section>

      {/* Prologue */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-paper border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent"></div>
          <h2 className="text-2xl md:text-3xl font-serif text-gold mb-6">프롤로그: 육아가 쉽지 않음</h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            신화가 살아 숨 쉬던 시대.<br />
            태초신의 명으로 한 명의 도화(당신)를 거두어 키우게 된 네 사신.
          </p>
          <p className="text-gray-400 italic mb-8">
            "20살이 되기 전까지, 넷의 사신이 경쟁적으로 도화를 키우는 육아 힐링 코미디.<br />
            절대적인 신들이 옹알이와 걸음마에 쩔쩔매는 20년의 기록."
          </p>
          <div className="mb-8 max-w-md mx-auto aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-lg">
            <img src="https://i.postimg.cc/fRXcs7qK/1v.jpg" alt="육아가 쉽지 않음" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <a
            href="https://share.crack.wrtn.ai/ec8c33"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-ink font-bold rounded-full hover:bg-gold-muted transition-colors"
          >
            스토리챗 시작하기 <ExternalLink size={18} />
          </a>
        </motion.div>
      </section>

      {/* Four Paths */}
      <section className="px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-gold mb-4">신의 장난일지라도</h2>
          <p className="text-gray-400 mb-8">도화가 성인이 된 후, 선택에 따라 이어지는 고밀도 감정선의 로맨스</p>
          <div className="mb-8 max-w-md mx-auto aspect-[4/3] rounded-2xl overflow-hidden border border-gold/20 shadow-lg shadow-gold/5">
            <img src="https://i.postimg.cc/Y2yTWCFb/solo,1male-3108604984-13_12_56.jpg" alt="신의 장난일지라도" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <a
            href="https://share.crack.wrtn.ai/e05wm6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-ink font-bold rounded-full hover:bg-gold-muted transition-colors"
          >
            스토리챗 시작하기 <ExternalLink size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 봉우 */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="group relative bg-paper border border-blood-dark/30 rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="aspect-square overflow-hidden">
              <img src="https://i.postimg.cc/ZqGR5Tg8/봉우.jpg" alt="봉우" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="p-8 relative flex-grow">
              <div className="absolute inset-0 bg-gradient-to-br from-blood-dark/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="p-3 bg-blood-dark/20 rounded-full text-blood">
                  <Flame size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-blood">봉우</h3>
                  <p className="text-sm text-gray-500 uppercase tracking-widest">남쪽 / 봉황</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed relative z-10">
                끓어오르는 열정과 헌신.<br />
                도화를 살리기 위해 벼락이 치는 복사나무 군락으로 향하는 뜨거운 사랑.
              </p>
            </div>
          </motion.div>

          {/* 설류 */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="group relative bg-paper border border-blue-900/30 rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="aspect-square overflow-hidden">
              <img src="https://i.postimg.cc/43DdxJMb/설류.jpg" alt="설류" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="p-8 relative flex-grow">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="p-3 bg-blue-900/20 rounded-full text-blue-400">
                  <Droplets size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-blue-400">설류</h3>
                  <p className="text-sm text-gray-500 uppercase tracking-widest">동쪽 / 청룡</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed relative z-10">
                차가운 이성을 무너뜨리는 절제와 집착.<br />
                연인을 살리기 위해 자신의 비늘을 뽑아 검을 벼려내는 시린 순정.
              </p>
            </div>
          </motion.div>

          {/* 연랑 */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="group relative bg-paper border border-gray-100/10 rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="aspect-square overflow-hidden">
              <img src="https://i.postimg.cc/s2kXgV87/연랑.jpg" alt="연랑" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="p-8 relative flex-grow">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="p-3 bg-gray-100/10 rounded-full text-gray-200">
                  <Wind size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-gray-200">연랑</h3>
                  <p className="text-sm text-gray-500 uppercase tracking-widest">서쪽 / 백호</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed relative z-10">
                능글맞은 장난기 뒤에 숨겨진 맹목.<br />
                넘치는 양기로부터 도화를 지키기 위해 온 세상의 신수를 찾아 나서는 사냥꾼.
              </p>
            </div>
          </motion.div>

          {/* 현결 */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="group relative bg-paper border border-emerald-900/30 rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="aspect-square overflow-hidden">
              <img src="https://i.postimg.cc/k504gnZN/현결.jpg" alt="현결" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="p-8 relative flex-grow">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="p-3 bg-emerald-900/20 rounded-full text-emerald-500">
                  <Mountain size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-emerald-500">현결</h3>
                  <p className="text-sm text-gray-500 uppercase tracking-widest">북쪽 / 현무</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed relative z-10">
                과묵함 속의 거대한 보호.<br />
                심연의 바다 아래, 200년에 한 번 피는 얼음 연꽃 속에 연인을 숨기는 묵직한 헌신.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
