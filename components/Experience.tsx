
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Experience, Skill } from '../types';
import { ChevronDown, ChevronUp, Image as ImageIcon, X } from 'lucide-react';

const experiences: Experience[] = [
  {
    id: '1',
    role: '新媒体宣传专员',
    company: '重庆旭能建筑有限公司',
    period: '2025.04 ~ 2025.12',
    type: 'work',
    summary: '主导抖音账号 AI 设计方向运营，运用 AI 技术生成高端视觉素材，提升品牌影响力。',
    imageUrl: 'https://picsum.photos/seed/xuneng/800/600',
    description: [
      '主导抖音账号 AI 设计方向的运营规划与内容策略制定，运用 AI 绘画技术生成项目专属视觉素材，精准传递酒店及养生谷高端健康的品牌定位，显著提升项目市场影响力。',
      '独立完成 AI 辅助下的宣传视频全流程制作，整合 AI 场景生成、AI 特效渲染及专业剪辑技术，输出符合品牌调性的高品质视觉内容，强化用户视觉体验。',
      '基于 AI 数据分析工具构建用户行为模型，深度拆解传播数据指标，迭代优化 AI 创意内容方向，实现粉丝量级与用户互动率的双重增长。',
      '通过 AI 风格化设计赋能品牌故事传播，打造差异化内容矩阵，助力项目在新媒体赛道建立核心竞争力。',
    ],
  },
  {
    id: '2',
    role: '剪辑运营',
    company: '武汉海伦科技有限公司',
    period: '2024.05 ~ 2024.12',
    type: 'work',
    summary: '从0到1搭建抖音账号，独立完成内容规划、拍摄及剪辑运营全流程。',
    description: [
      '搭建抖音账号，从0到1，包括明确定位、撰写文案、把控质量、内容规划及运营，并独立搭建拍摄场景并完成拍摄等。',
      '依据投放素材进行的数据分析，研究相关指标，精准用户喜好和行为。',
    ],
  },
  {
    id: '3',
    role: 'DIT (后期剪辑)',
    company: '爆谷文化传播有限公司',
    period: '2023.06 ~ 2023.12',
    type: 'internship',
    summary: '负责现场数码质量控制及后期素材管理，参与多部知名综艺影视制作。',
    imageUrl: 'https://picsum.photos/seed/baogu/800/600',
    description: [
      '为现场拍摄提供数码质量控制的技术支持，包括数码视频录制、采集、管理和传输等各项任务。',
      '对素材进行转码用 Pr 软件进行素材合板为后期剪辑流程做好基础。',
      '参与制作《这就是灌篮》《爱乐之城》《今天我当班》《绷不住了拉》等项目。',
    ],
  },
  {    id: '5',
    role: '导演助理 (实习)',
    company: '天津广播电视台',
    period: '2021.12 ~ 2023.06',
    type: 'internship',
    summary: '协助导演完成大型节目的前期调研、现场执行及后期制作包装工作。',
    imageUrl: '/image/geren/jingli/tianjinguangbodianshitai/111.png',
    gallery: [
      '/image/geren/jingli/tianjinguangbodianshitai/111.png',
      '/image/geren/jingli/tianjinguangbodianshitai/2022.jpg',
      '/image/geren/jingli/tianjinguangbodianshitai/2023.jpg',
      '/image/geren/jingli/tianjinguangbodianshitai/2024.jpg',
      '/image/geren/jingli/tianjinguangbodianshitai/2025.jpg',
      '/image/geren/jingli/tianjinguangbodianshitai/222.webp'
    ],
    description: [
      '配合完成节前期调研、脚本初设、后期剪辑和制作等工作。',
      '协助后期人员完成后期制作，对视频进行剪辑、包装等工作。',
      '配合导演做好现场的调度与执行，做好摄影器材的装备工作。',
      '参与录制天津广播电视台《2022-2025相声春晚》《爱情保卫战》《幸福来敲门》《青春守艺人》等知名节目。',
    ],
  },
  {
    id: '4',
    role: '数字媒体艺术 (本科)',
    company: '天津师范大学',
    period: '2019.09 ~ 2023.06',
    type: 'education',
    summary: '接受系统的数字媒体艺术教育，掌握从创意设计到三维动画制作的全方位技能。',
    imageUrl: 'https://picsum.photos/seed/tjnu/800/600',
    description: [
      '主修课程：设计创意、分镜头脚本设计、造型基础、影视后期剪辑、数字创意产品设计、交互数字设计、三维动画设计与制作、二维插画设计。',
      '在校期间积极参与各类创意设计大赛并获得优异成绩，打下了坚实的美学与技术基础。',
    ],
  },
];

const skills: Skill[] = [
  { category: 'AIGC 核心工具', items: ['ComfyUI', 'Coze', 'Stable Diffusion', 'Midjourney', 'Nano Banana', 'Veo'] },
  { category: '视觉设计', items: ['Photoshop', 'Illustrator', 'Figma'] },
  { category: '影视后期 & 3D', items: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Maya', 'Blender'] },
];

const ExperienceSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [modalImage, setModalImage] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [currentGallery, setCurrentGallery] = useState<string[]>([]);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">核心职业履历</h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            从数字媒体艺术专业出发，在电视台、传媒公司及科技企业积累了丰富的实战经验。
          </p>
        </motion.div>

        {/* Minimalist Vertical Timeline */}
        <div className="relative mb-32 max-w-6xl mx-auto">
          {/* Central Line (Desktop) / Left Line (Mobile) - Ultra Thin */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/5 md:-translate-x-1/2"></div>

          <div className="space-y-16 md:space-y-24">
            {experiences.map((exp, index) => (
              <div key={exp.id} className={`relative flex flex-col md:flex-row items-start md:items-center group ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                
                {/* Timeline Dot - Refined Design */}
                <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 z-10 flex items-center justify-center">
                   <div className={`w-3 h-3 rounded-full transition-all duration-500 border border-white/20 ${expandedId === exp.id ? 'bg-blue-500 scale-125 shadow-[0_0_15px_rgba(59,130,246,0.6)]' : 'bg-black group-hover:bg-white/20'}`}></div>
                </div>

                {/* Date Display (Desktop only - Opposite side) */}
                <div className={`hidden md:flex w-1/2 px-16 ${index % 2 === 0 ? 'justify-end text-right' : 'justify-start text-left'}`}>
                  {/* Changed font-mono to font-sans for simpler look */}
                  <span className={`text-xl font-sans font-bold tracking-tight transition-all duration-300 ${expandedId === exp.id ? 'text-blue-400 scale-105' : 'text-gray-300 group-hover:text-white'}`}>
                    {exp.period}
                  </span>
                </div>

                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="w-full pl-16 md:pl-0 md:w-1/2 md:px-16"
                >
                  <div 
                    onClick={() => toggleExpand(exp.id)}
                    className={`relative rounded-xl transition-all duration-500 cursor-pointer overflow-hidden ${
                      expandedId === exp.id 
                        ? 'bg-white/5 backdrop-blur-md p-8 border border-white/10 shadow-2xl ring-1 ring-white/10' 
                        : 'p-0 hover:translate-x-2 md:hover:translate-x-0 md:hover:-translate-y-1 transition-transform'
                    }`}
                  >
                    {/* Content */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-3 mb-1">
                         {/* Mobile Date - Changed font-mono to font-sans */}
                         <span className="md:hidden text-sm font-sans font-bold text-blue-400">{exp.period}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className={`text-xl md:text-2xl font-bold tracking-tight transition-colors duration-300 ${expandedId === exp.id ? 'text-blue-400' : 'text-white'}`}>
                          {exp.role}
                        </h3>
                         {exp.type === 'internship' && <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 tracking-wide">实习</span>}
                         {exp.type === 'education' && <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 tracking-wide">教育</span>}
                      </div>
                      
                      <h4 className="text-sm font-medium text-gray-400 tracking-wide uppercase">
                        {exp.company}
                      </h4>
                    </div>

                    {/* Summary (Visible when collapsed) */}
                    <AnimatePresence mode="wait">
                      {expandedId !== exp.id && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="mt-4"
                        >
                          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 group-hover:text-gray-400 transition-colors">
                            {exp.summary}
                          </p>
                          <div className="mt-4 flex items-center text-xs text-gray-600 group-hover:text-blue-400 transition-colors">
                             <span className="mr-1">查看详情</span> <ChevronDown size={12} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Expanded Content */}
                    <AnimatePresence>
                      {expandedId === exp.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="h-px w-full bg-gradient-to-r from-blue-500/50 to-transparent my-6 opacity-30"></div>
                          <ul className="space-y-4 mb-6">
                            {exp.description.map((item, i) => (
                              <li key={i} className="text-gray-300 text-sm leading-7 flex items-start">
                                <span className="mr-3 mt-2 w-1 h-1 bg-blue-400 rounded-full flex-shrink-0 opacity-80"></span>
                                {item}
                              </li>
                            ))}
                          </ul>
                          
                          <div className="flex justify-between items-center pt-2">
                             {exp.imageUrl && !["爆谷文化传播有限公司", "重庆旭能建筑有限公司", "天津师范大学"].includes(exp.company) ? (
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setModalImage(exp.imageUrl!);
                                  setCurrentImageIndex(0);
                                  setCurrentGallery(exp.gallery || [exp.imageUrl!]);
                                }}
                                className="group/btn flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-blue-500/20 text-white text-xs tracking-wide transition-all border border-white/5 hover:border-blue-500/30"
                              >
                                <ImageIcon size={14} className="text-gray-400 group-hover/btn:text-blue-400 transition-colors" />
                                <span>现场/作品影像</span>
                              </button>
                             ) : <div></div>}
                              
                             <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleExpand(exp.id);
                                }}
                                className="p-2 rounded-full hover:bg-white/10 text-gray-500 hover:text-white transition-colors"
                              >
                                <ChevronUp size={18} />
                              </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Section - Redesigned for minimalism */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mt-32"
        >
            <div className="border-t border-white/5 pt-16">
              <h3 className="text-xs font-mono text-gray-600 text-center mb-16 uppercase tracking-[0.3em]">Skill Set</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-left">
                {skills.map((skill) => (
                  <div key={skill.category} className="group">
                    <div className="flex items-center justify-center md:justify-start gap-3 mb-8">
                       <div className="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{skill.category}</h4>
                    </div>
                    <div className="flex flex-wrap gap-x-2 gap-y-3 md:justify-start justify-center">
                      {skill.items.map((item) => (
                        <span key={item} className="px-3 py-1.5 text-sm text-gray-400 bg-white/5 rounded hover:bg-white/10 hover:text-white transition-all cursor-default">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
        </motion.div>

        {/* Image Modal with Gallery Support */}
        <AnimatePresence>
          {modalImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setModalImage(null);
                setCurrentGallery([]);
              }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 sm:p-8"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative max-w-6xl w-full max-h-[90vh] rounded-xl overflow-y-auto shadow-2xl ring-1 ring-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button 
                  onClick={() => {
                    setModalImage(null);
                    setCurrentGallery([]);
                  }}
                  className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-white/10 rounded-full text-white transition-colors backdrop-blur-sm"
                >
                  <X size={24} />
                </button>
                
                {/* Images Grid */}
                <div className="w-full p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {currentGallery.map((img, idx) => (
                      <motion.div key={idx} className="relative bg-gray-800 rounded-lg overflow-hidden">
                        <motion.img
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                          src={img}
                          alt={`Experience detail ${idx + 1}`}
                          className="w-full h-auto object-contain rounded-lg bg-black/30 p-2"
                          loading="lazy"
                          onLoad={(e) => {
                            e.currentTarget.style.opacity = '1';
                          }}
                          style={{ opacity: 0, transition: 'opacity 0.3s ease-in-out' }}
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default ExperienceSection;
