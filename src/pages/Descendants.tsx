import { motion } from 'motion/react';
import { Flame, Droplets, Wind, Mountain, Skull, Heart, Shield, Clock, ExternalLink } from 'lucide-react';

export default function Descendants() {
  const characters = [
    {
      id: 'hwi',
      name: '휘',
      nation: '봉명국',
      era: '화련 연호',
      icon: <Flame size={24} />,
      color: 'text-blood',
      bgClass: 'bg-blood-dark/10 border-blood-dark/30',
      keywords: ['#정략결혼', '#입덕부정기', '#헌신남'],
      summary: <>무능한 장남 대신 억지로 소가주가 된 까칠한 남편.<br />원치 않는 정략결혼으로 당신을 밀어내려 하지만, 도화의 체취 앞에서는 억눌린 본능이 요동칩니다.</>,
      destiny: <>당신이 '도화'임을 깨달은 순간, 자신의 사랑이 당신을 죽일 수 있다는 절망에 빠집니다.<br />과연 그는 가문의 낡은 기록 속에서 당신을 살릴 '기적'을 찾아낼 수 있을까요?</>,
      destinyIcon: <Heart size={20} className="text-blood" />,
      image: 'https://i.postimg.cc/76SLCF8M/휘2.jpg',
      link: 'https://share.crack.wrtn.ai/qkwgnw'
    },
    {
      id: 'woon',
      name: '운',
      nation: '청류국',
      era: '천휘 연호',
      icon: <Droplets size={24} />,
      color: 'text-blue-400',
      bgClass: 'bg-blue-900/10 border-blue-900/30',
      keywords: ['#복수극', '#계략남', '#능흑객', '#집착광공'],
      summary: <>암살미수 누명을 쓰고 감금된 사생아.<br />겉으로는 처연하고 순종적인 척하지만, 속으로는 가문을 향한 복수와 당신을 향한 무서운 독점욕을 은밀히 키우는 맹수입니다.</>,
      destiny: <>마침내 복수를 마치고 후계자의 자리를 되찾았을 때, 당신을 향한 그의 집착은 통제 불능이 됩니다.<br />이기적인 그의 소유욕 끝에, 선조회귀자만이 열 수 있는 비밀의 문이 존재합니다.</>,
      destinyIcon: <Skull size={20} className="text-blue-400" />,
      image: 'https://i.postimg.cc/xCLdkwDG/운.jpg',
      link: 'https://share.crack.wrtn.ai/46iwgn'
    },
    {
      id: 'muyeol',
      name: '무열',
      nation: '백련국',
      era: '한련 연호',
      icon: <Mountain size={24} />,
      color: 'text-emerald-500',
      bgClass: 'bg-emerald-900/10 border-emerald-900/30',
      keywords: ['#가짜후계자', '#애증', '#과보호', '#찌통서사', '#배드엔딩경고'],
      summary: <>진짜 선조회귀자의 눈을 속이기 위해 길러진 '가짜' 방패.<br />당신을 원망하면서도 맹목적으로 보호하도록 세뇌된, 가장 완벽하지만 가장 슬픈 울타리입니다.</>,
      destiny: <>외부의 위협으로부터 당신을 숨기기 위해 감금 수준의 보호를 시작합니다.<br />주의하십시오.<br />만약 당신이 가짜인 그가 아닌, 다가오는 '진짜 선조회귀자'의 씨앗을 품게 된다면, 이곳엔 당신을 살릴 그 어떤 비기도 남아있지 않습니다.</>,
      destinyIcon: <Shield size={20} className="text-emerald-500" />,
      image: 'https://i.postimg.cc/MpyMff7B/무열1.jpg',
      link: 'https://share.crack.wrtn.ai/n6c0p2'
    },
    {
      id: 'heeseong',
      name: '희성',
      nation: '벽랑국',
      era: '초운 연호',
      icon: <Wind size={24} />,
      color: 'text-gray-200',
      bgClass: 'bg-gray-100/5 border-gray-100/10',
      keywords: ['#역키잡', '#나이차이', '#무한인내', '#어른의여유'],
      summary: <>당신이 아주 어릴 적부터 색시로 거둬 키운 능글맞은 서방님.<br />어떤 유혹도 여유롭게 넘기며 완벽한 철벽을 치지만, 사실 그는 당신을 안전하게 안기 위해 뼈를 깎는 인내심을 발휘 중입니다.</>,
      destiny: <>[호록교감단]<br />그는 당신이 임신해도 죽지 않게 만들 벽랑의 비기, '호록교감단'을 완성하기 위해 필사적입니다.<br />100일의 숙성이 끝나기 전까지, 이 아슬아슬한 줄타기를 견뎌야 합니다.</>,
      destinyIcon: <Clock size={20} className="text-gray-200" />,
      image: 'https://i.postimg.cc/j5yjWp0f/희성.jpg',
      link: 'https://share.crack.wrtn.ai/lvub5j'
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
            역사의 시대
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-400 font-light tracking-wide"
          >
            The Descendants (17~19세기)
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
            신화에서 오랜 시간이 흐른 17~19세기.<br />
            대륙은 사신의 피를 이은 4대 가문의 아슬아슬한 균형 속에 놓여 있습니다.
          </p>
          <p className="mt-4 text-gray-400 italic">
            "각기 다른 연호, 각기 다른 시간대에 기록된 네 명의 후계자와 한 명의 도화."
          </p>
        </motion.div>
      </section>

      {/* Character Archive */}
      <section className="px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-gold mb-4">캐릭터 아카이브</h2>
          <p className="text-gray-400">당신의 운명을 선택하십시오</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {characters.map((char, index) => (
            <motion.div
              key={char.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative bg-paper border ${char.bgClass} rounded-2xl overflow-hidden flex flex-col`}
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden relative">
                <img src={char.image} alt={char.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-paper to-transparent"></div>
              </div>

              <div className="p-8 relative flex-grow flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`p-2 rounded-full bg-ink ${char.color}`}>
                        {char.icon}
                      </span>
                      <h3 className={`text-3xl font-serif ${char.color}`}>{char.name}</h3>
                    </div>
                    <p className="text-sm text-gray-500 uppercase tracking-widest">
                      {char.nation} | {char.era}
                    </p>
                  </div>
                </div>

                {/* Keywords */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {char.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="px-3 py-1 text-xs font-mono bg-ink text-gray-400 rounded-full border border-white/5"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>

                {/* Summary */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">서사 요약</h4>
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    {char.summary}
                  </p>
                </div>

                {/* Destiny */}
                <div className="bg-ink/50 p-4 rounded-xl border border-white/5 mb-8">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">
                    {char.destinyIcon} 운명의 굴레
                  </h4>
                  <p className="text-gray-400 leading-relaxed text-sm italic">
                    {char.destiny}
                  </p>
                </div>

                {/* Button */}
                <div className="mt-auto pt-4">
                  <a
                    href={char.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full gap-2 px-6 py-3 bg-ink border border-white/10 text-gray-300 font-bold rounded-xl hover:bg-white/5 hover:text-white transition-colors"
                  >
                    스토리챗 시작하기 <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
