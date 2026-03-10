import { motion } from 'motion/react';
import { Info, Clock, MapPin, Hash, AlertTriangle } from 'lucide-react';

export default function Guide() {
  const triggers = [
    {
      color: 'bg-yellow-500',
      icon: '🟨',
      stage: '초반',
      description: '경계, 외면, 혹은 엇갈림의 시기.',
      details: <>서로를 알아가며 긴장감이 감도는 단계입니다.<br />선택에 따라 관계의 방향이 결정됩니다.</>
    },
    {
      color: 'bg-orange-500',
      icon: '🟧',
      stage: '중반',
      description: '깊어지는 감정과 억누를 수 없는 본능의 충돌.',
      details: <>도화의 체취와 사신의 본능이 맞부딪히며,<br />이성으로 통제하기 어려운 감정선이 전개됩니다.</>
    },
    {
      color: 'bg-red-600',
      icon: '🟥',
      stage: '후반',
      description: '명백한 사랑과 맹목적인 소유욕의 폭발.',
      details: <>위험과 해법이 교차하는 시점입니다.<br />당신을 향한 집착이 극에 달하며, 생존을 위한 결단이 필요합니다.</>
    },
    {
      color: 'bg-black border border-gray-800',
      icon: '⬛',
      stage: '비극',
      description: '피할 수 없는 죽음의 루트.',
      details: <>특정 조건 발동 시 진입하는 배드 엔딩 루트입니다.<br />되돌릴 수 없는 선택의 결과입니다.</>
    }
  ];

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
            이용 가이드
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-400 font-light tracking-wide"
          >
            System & Rules
          </motion.p>
          <div className="mt-8 w-16 h-1 bg-blood mx-auto"></div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-paper border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden"
        >
          <div className="flex items-center gap-4 mb-6">
            <Info size={32} className="text-gold" />
            <h2 className="text-2xl md:text-3xl font-serif text-gold">시스템 안내</h2>
          </div>
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            캐릭터챗의 몰입도를 높이기 위한 서사 트리거(상태 변화) 및 HUD 안내 페이지입니다.<br />
            본 가이드를 숙지하여 더욱 깊이 있는 롤플레잉(RP)을 경험해 보세요.
          </p>
        </motion.div>
      </section>

      {/* HUD System */}
      <section className="px-4 max-w-7xl mx-auto mb-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-gold mb-4">HUD 시스템</h2>
          <p className="text-gray-400">모든 챗에는 현재 상태를 나타내는 정보가 표시됩니다.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-paper border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center"
          >
            <Hash size={40} className="text-gray-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-300 mb-2">턴수</h3>
            <p className="text-sm text-gray-500">현재 대화가 진행된 횟수</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-paper border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center"
          >
            <Clock size={40} className="text-blue-400 mb-4" />
            <h3 className="text-xl font-bold text-gray-300 mb-2">시간</h3>
            <p className="text-sm text-gray-500">세계관 내 현재 시각</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-paper border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center"
          >
            <MapPin size={40} className="text-emerald-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-300 mb-2">위치</h3>
            <p className="text-sm text-gray-500">캐릭터가 위치한 장소</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-paper border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center"
          >
            <AlertTriangle size={40} className="text-blood mb-4" />
            <h3 className="text-xl font-bold text-gray-300 mb-2">서사 트리거</h3>
            <p className="text-sm text-gray-500">현재 감정선 및 진행도 색상</p>
          </motion.div>
        </div>
      </section>

      {/* Narrative Triggers */}
      <section className="px-4 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-gold mb-4">서사 트리거 안내</h2>
          <p className="text-gray-400">색상으로 구분되는 관계의 변화 단계</p>
        </div>

        <div className="space-y-6">
          {triggers.map((trigger, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col md:flex-row items-start md:items-center gap-6 bg-paper border border-white/5 p-6 rounded-2xl"
            >
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-3xl shadow-lg shrink-0 ${trigger.color}`}>
                {trigger.icon}
              </div>
              <div>
                <h3 className="text-2xl font-serif text-gray-200 mb-2 flex items-center gap-3">
                  {trigger.stage}
                </h3>
                <p className="text-lg text-gray-300 font-medium mb-1">
                  {trigger.description}
                </p>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {trigger.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
