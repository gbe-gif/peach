import { motion } from 'motion/react';
import { ExternalLink, School, Sparkles, Swords } from 'lucide-react';

export default function Extras() {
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
            외전
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-400 font-light tracking-wide"
          >
            Extra & AU
          </motion.p>
          <div className="mt-8 w-16 h-1 bg-blood mx-auto"></div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 px-4 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-paper border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden"
        >
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            본편의 무거운 운명에서 잠시 벗어나,<br />
            전혀 다른 시공간에서 펼쳐지는 사신과 도화의 특별한 세계선(AU)입니다.
          </p>
          <p className="mt-4 text-gray-400 italic">
            "각 카드의 [입장하기] 버튼을 누르면 해당 챗으로 바로 이동합니다."
          </p>
        </motion.div>
      </section>

      {/* AU List */}
      <section className="px-4 max-w-5xl mx-auto space-y-8">
        {/* AU 1 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-paper border border-white/5 p-8 rounded-2xl relative overflow-hidden group"
        >
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0 w-full md:w-64">
              <div className="aspect-square overflow-hidden rounded-2xl border border-white/10 relative group">
                <img src="https://i.postimg.cc/yNyM2MzV/pyoji1111.jpg" alt="7살의 가주님들" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-2xl font-serif text-gold">1. [현대 AU] 7살의 가주님들</h3>
                <span className="px-2 py-1 text-xs font-bold bg-green-900/50 text-green-400 rounded border border-green-500/30">Safe</span>
              </div>
              <p className="text-sm text-gray-500 mb-4 font-mono">장르: 현대물 / 일상 힐링 / 학원물</p>
              <p className="text-gray-300 leading-relaxed mb-6">
                만약 무시무시한 4대 가문의 후계자들이 현대의 7살 어린아이라면?<br />
                뽀시래기 시절의 가주들과 함께하는 우당탕탕 현대 학원물!<br />
                <span className="text-gold font-bold">시작설정2에서 7살의 가주님들을 만나볼 수 있어요!</span><br />
                <span className="text-gray-500 text-sm">(본편의 매운맛을 중화시켜 줄 순한맛 일상 RP)</span>
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://share.crack.wrtn.ai/ifa15n5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-ink border border-white/10 text-gray-300 font-bold rounded-xl hover:bg-white/5 hover:text-white transition-colors"
                >
                  챗 입장하기 <ExternalLink size={18} />
                </a>
                <a
                  href="https://posty.pe/zuzkpc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-ink border border-yellow-500/30 text-yellow-500 font-bold rounded-xl hover:bg-yellow-500/10 transition-colors"
                >
                  B컷 보러가기 <ExternalLink size={18} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* AU 2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-paper border border-blood-dark/30 p-8 rounded-2xl relative overflow-hidden group"
        >
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0 w-full md:w-64">
              <div className="aspect-square overflow-hidden rounded-2xl border border-blood-dark/30 relative group">
                <img src="https://i.postimg.cc/mDN8CRG2/1.jpg" alt="가주들 IF:혜움학원" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-2xl font-serif text-blood">2. [현대 AU] 가주들 IF:혜움학원</h3>
                <span className="px-2 py-1 text-xs font-bold bg-red-900/50 text-red-400 rounded border border-red-500/30">Unsafe</span>
              </div>
              <p className="text-sm text-gray-500 mb-4 font-mono">장르: 현대물 / 다크 하이틴 / 역하렘(선택)</p>
              <p className="text-gray-300 leading-relaxed mb-6">
                대기업 재벌 후계자로 환생한 네 명의 가주들과 평범한(?) 전학생 도화의 아찔한 학원물.<br />
                풋풋함과 위험함이 공존하는 현대판 권력 다툼.
              </p>
              <a
                href="https://share.crack.wrtn.ai/xp70sj"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blood text-white font-bold rounded-xl hover:bg-blood-dark transition-colors"
              >
                챗 입장하기 <ExternalLink size={18} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* AU 3 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-paper border border-blue-900/30 p-8 rounded-2xl relative overflow-hidden group"
        >
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-blue-900/20 text-blue-400 rounded-2xl flex items-center justify-center">
                <Swords size={32} />
              </div>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-2xl font-serif text-blue-400">3. [시공간 교차] 선조 vs 후손</h3>
                <span className="px-2 py-1 text-xs font-bold bg-purple-900/50 text-purple-400 rounded border border-purple-500/30">Safe / Unsafe</span>
              </div>
              <p className="text-sm text-gray-500 mb-4 font-mono">장르: 판타지 / 타임크로스 / 수라장</p>
              <p className="text-gray-300 leading-relaxed mb-6">
                절대적인 신화 속 선조와, 그 피를 이은 역사의 후계자가 한 시공간에서 도화를 두고 마주친다면?<br />
                시공간을 찢고 벌어지는 핏빛 소유권 쟁탈전.
              </p>
              
              <div className="bg-ink/50 p-6 rounded-xl border border-white/5 mb-6">
                <h4 className="text-gold font-bold mb-4">현재 오픈된 챗:</h4>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">🐢</span>
                  <span className="text-emerald-500 font-bold">[북쪽의 방패]</span>
                  <span className="text-gray-300">현결(선조 현무) VS 무열(후대 가짜 후계자)</span>
                </div>

                {/* Images for AU 3 */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="aspect-square overflow-hidden rounded-lg border border-emerald-900/50 relative group">
                    <img src="https://i.postimg.cc/5yMkQ1gk/pp1.jpg" alt="현결" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                      <p className="text-emerald-500 font-serif text-center">현결</p>
                    </div>
                  </div>
                  <div className="aspect-square overflow-hidden rounded-lg border border-gray-100/20 relative group">
                    <img src="https://i.postimg.cc/D0KY4F6N/pp2.jpg" alt="무열" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                      <p className="text-gray-200 font-serif text-center">무열</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a
                    href="https://share.crack.wrtn.ai/nxpyz9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-ink border border-white/10 text-gray-300 font-bold rounded-xl hover:bg-white/5 hover:text-white transition-colors"
                  >
                    Safe 버전 입장하기 <ExternalLink size={18} />
                  </a>
                  <a
                    href="https://share.crack.wrtn.ai/ybu88g"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-ink border border-blood/30 text-blood font-bold rounded-xl hover:bg-blood/10 transition-colors"
                  >
                    Unsafe 버전 입장하기 <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              <p className="text-sm text-gray-500 italic">
                *🔥남쪽(주작), 💧동쪽(청룡), 🌪️서쪽(백호)의 전투는 곧 공개됩니다.
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
