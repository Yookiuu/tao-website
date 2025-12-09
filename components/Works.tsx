
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';
import { Play, ChevronDown, X, Maximize2, MonitorPlay } from 'lucide-react';

// Helper to generate 9:16 placeholders
const getPortraitImages = (seed: string, count: number) =>
  Array.from({ length: count }).map((_, i) => `https://picsum.photos/seed/${seed}${i}/450/800`);

// Helper to generate standard placeholders
const getDetailImages = (seed: string, count: number) =>
  Array.from({ length: count }).map((_, i) => `https://picsum.photos/seed/${seed}${i}_detail/800/600`);

const projects: Project[] = [
  // --- AI VIDEO (4 items) ---
  { id: 'v1', title: 'cozeAI视频工作流', category: 'VIDEO', description: '基于 Coze 平台构建的端到端自动化短视频生成工作流。上传产品图 -> 大语言模型脚本 -> Sora视频模型 -> 15秒商业短片。', tools: ['Coze', 'Sora', 'LLM'], videoUrl: '/video/coze/cp01.mp4', imageUrl: '/video/coze/cp01.mp4', gallery: [ '/video/coze/cp01.mp4', '/video/coze/cp02.mp4', '/video/coze/cp03.mp4', '/video/coze/cp04.mp4' ], },
  { id: 'v2', title: '项目经历：装修AI视频', category: 'VIDEO', description: '本商业视频拆解网络爆款内容底层逻辑，结合实地拍摄的真实质感，最终通过即梦、海螺AI工具生成。', tools: ['即梦', '海螺'], imageUrl: '/image/zhuangxiu/cover.jpg', videoUrl: '/video/liangyu/01.mp4', },
  { id: 'v3', title: '汽车短片', category: 'VIDEO', description: '以大语言模型生成脚本完成分镜设计。运用即梦与Lovart平台产出分镜首帧，并借Veo3将每一镜头动态化，生成分段基础素材。最后通过剪辑软件合成视频。', tools: ['即梦', 'Veo3', 'LLM'], imageUrl: '/video/car/03版.mp4', videoUrl: '/video/car/03版.mp4', },
  { id: 'v4', title: '国风短片', category: 'VIDEO', description: '灵感来源于央视短片，运用生图技术生成非遗创意图片。依托海螺图生视频工具，将每一镜头动态化，实现从静到动的叙事跃迁与情感表达。', tools: ['即梦', '海螺'], imageUrl: '/video/feiyi/feiyi02.mp4', videoUrl: '/video/feiyi/feiyi02.mp4', },

  // --- AI ART (4 items total now) ---
  {
    id: 'a3',
    title: 'AI绘图第一个项目',
    category: 'AI_ART',
    description: 'AI绘图项目，展示四张不同季节和颜色的森林图片。',
    tools: ['Midjourney v6', 'Photoshop'],
    imageUrl: '/image/aihuitu/huitu1/jimeng-2025-11-29-2331-金秋十月，点面结合绘画，层层叠叠的圆形树冠，疏密相间，静谧的森林不同色阶的绿色。....png',
    gallery: [
      '/image/aihuitu/huitu1/jimeng-2025-11-29-2331-金秋十月，点面结合绘画，层层叠叠的圆形树冠，疏密相间，静谧的森林不同色阶的绿色。....png',
      '/image/aihuitu/huitu1/jimeng-2025-11-29-6804-金秋十月，点面结合绘画，层层叠叠的圆形树冠，疏密相间，静谧的森林不同色阶的红色。....png',
      '/image/aihuitu/huitu1/jimeng-2025-11-29-9885-金秋十月，点面结合绘画，层层叠叠的圆形树冠，疏密相间，静谧的森林不同色阶的黄色。....png',
      '/image/aihuitu/huitu1/jimeng-2025-11-29-2402-寒冬一月，点面结合绘画，层层叠叠的圆形树冠，疏密相间，静谧的森林不同色阶的白色。....png'
    ],
  },
  {
    id: 'a4',
    title: '新国潮插画系列',
    category: 'AI_ART',
    description: '将传统水墨笔触与现代扁平插画风格结合，通过 Niji 模型训练 LoRA，输出一系列用于节日营销的国潮视觉图。',
    tools: ['Niji Journey', 'LoRA Training'],
    imageUrl: '/image/aihuitu/huitu2/13.png',
    gallery: [
      '/image/aihuitu/huitu2/11.png',
      '/image/aihuitu/huitu2/12.png',
      '/image/aihuitu/huitu2/13.png',
      '/image/aihuitu/huitu2/14.png'
    ],
  },
  {
    id: 'a5',
    title: 'AI绘图第三个项目',
    category: 'AI_ART',
    description: 'AI绘图项目，展示四张不同风格的图片。',
    tools: ['Midjourney v6', 'Photoshop'],
    imageUrl: '/image/aihuitu/huitu3/21.png',
    gallery: [
      '/image/aihuitu/huitu3/21.png',
      '/image/aihuitu/huitu3/22.png',
      '/image/aihuitu/huitu3/23.png',
      '/image/aihuitu/huitu3/24.png'
    ],
  },
  {
    id: 'a6',
    title: 'AI绘图第四个项目',
    category: 'AI_ART',
    description: 'AI绘图项目，展示四张不同风格的图片。',
    tools: ['Midjourney v6', 'Photoshop'],
    imageUrl: '/image/aihuitu/huitu4/31.png',
    gallery: [
      '/image/aihuitu/huitu4/31.png',
      '/image/aihuitu/huitu4/32.png',
      '/image/aihuitu/huitu4/33.png',
      '/image/aihuitu/huitu4/34.png'
    ],
  },

  // --- COMMERCIAL (6 items) ---
  { id: 'c1', title: '重庆欢乐谷“惊奇潮玩节”', category: 'COMMERCIAL', description: '运用即梦 AI 及 MJ 技术高效生成十余张主题海报。实现百万级曝光，将线上热度直接转化为线下乐园人潮。', tools: ['Midjourney', '即梦 AI', 'Photoshop'], imageUrl: '/image/shangyeyingyong/huanleguhaibao/jimeng-2025-12-02-7343-_欢乐谷”“惊奇潮玩节___Wonder Toy Festival_，“2025....png', gallery: ['/image/shangyeyingyong/huanleguhaibao/jimeng-2025-12-02-1494-3D 卡通渲染风格，平视角度，中心构图，以万圣节夜晚的奇幻墓地为场景。画面中心是....png', '/image/shangyeyingyong/huanleguhaibao/jimeng-2025-12-02-5527-一幅有趣的3D插图，整体采用羊毛毡风格，色彩饱和度高，突出视觉吸引力；主题文案白....png', '/image/shangyeyingyong/huanleguhaibao/jimeng-2025-12-02-8098-海报，画面上方有橙色渐变的 “欢乐谷”“惊奇潮玩节” 卡通哥特式艺术字文案排版，....png', '/image/shangyeyingyong/huanleguhaibao/jimeng-2025-12-02-8266-一幅有趣的3D插图，整体采用卡通+3D拟物风格，色彩饱和度高，突出视觉吸引力；主....png', '/image/shangyeyingyong/huanleguhaibao/jimeng-2025-12-02-8279-海报，画面上方有橙色渐变的 “欢乐谷”“惊奇潮玩节” 卡通哥特式艺术字文案排版，....png', '/image/shangyeyingyong/huanleguhaibao/jimeng-2025-12-02-8379-以第一人称视角拍摄过山车极速转弯下坠瞬间，第三排位置拍摄，前两排坐着人，周围景物....png', '/image/shangyeyingyong/huanleguhaibao/jimeng-2025-12-02-9187-一幅有趣的3D插图，整体采用羊毛毡风格，色彩饱和度高，突出视觉吸引力；主题文案白....png', '/image/shangyeyingyong/huanleguhaibao/jimeng-2025-12-02-7343-_欢乐谷”“惊奇潮玩节___Wonder Toy Festival_，“2025....png'], },
  {
    id: 'c2',
    title: '良瑜国际养生谷 AI 设计',
    category: 'COMMERCIAL',
    description: '将室内设计线稿实时转化为照片级装修效果，既保留场景真实感以增强客户信任，又大幅提升提案效率。',
    tools: ['AI 渲染', 'ControlNet'],
    imageUrl: '/image/shangyeyingyong/liangyuAIsheji/1.png',
    gallery: [
      '/image/shangyeyingyong/liangyuAIsheji/2.png',
      '/image/shangyeyingyong/liangyuAIsheji/3.png',
      '/image/shangyeyingyong/liangyuAIsheji/4.png',
      '/image/shangyeyingyong/liangyuAIsheji/5.png',
      '/image/shangyeyingyong/liangyuAIsheji/6.png'
    ],
  },
  {
    id: 'a1',
    title: '角色 IP 定制',
    category: 'COMMERCIAL',
    description: '利用 ControlNet 骨架控制与 Character Sheet 锁定技术，解决 AI 绘画人物不一致痛点，打造稳定的品牌 IP 矩阵。',
    tools: ['ControlNet', 'Stable Diffusion', 'Blender'],
    imageUrl: '/image/shangyeyingyong/ip/Doll_Character_Costume_Showcase.png',
    gallery: [
      '/image/shangyeyingyong/ip/Doll_Turnaround_Sheet.png',
      '/image/shangyeyingyong/ip/1.png',
      '/image/shangyeyingyong/ip/2.png',
      '/image/shangyeyingyong/ip/3.png',
      '/image/shangyeyingyong/ip/4.png',
      '/image/shangyeyingyong/ip/5.png',
      '/image/shangyeyingyong/ip/6.png',
      '/image/shangyeyingyong/ip/7.png',
      '/image/shangyeyingyong/ip/8.png'
    ],
  },
  {
    id: 'a2',
    title: '“明前龙井”衍生品',
    category: 'COMMERCIAL',
    description: '以青绿色为主调，将茶文化渗透进现代生活场景（茶罐、手提袋、香薰等），拓宽品牌视觉边界。',
    tools: ['Nano-Banana', 'Photoshop'],
    imageUrl: '/image/shangyeyingyong/tea/1.png',
    gallery: [
      '/image/shangyeyingyong/tea/2.png',
      '/image/shangyeyingyong/tea/3.png',
      '/image/shangyeyingyong/tea/4.png',
      '/image/shangyeyingyong/tea/5.png',
      '/image/shangyeyingyong/tea/6.png',
      '/image/shangyeyingyong/tea/7.png',
      '/image/shangyeyingyong/tea/8.png',
      '/image/shangyeyingyong/tea/9.png'
    ],
  },
  {
    id: 'c5',
    title: '品牌创意海报',
    category: 'COMMERCIAL',
    description: '针对品牌调性定制的创意视觉海报，使用 ComfyUI 搭建工作流，批量生成具有高点击率的质感场景图。',
    tools: ['ComfyUI', 'Photoshop'],
    imageUrl: '/image/shangyeyingyong/pinpaihaibao/jimeng-2025-12-01-8220-微距摄影，微观模型，俯视，mi小米工厂，logo机械臂固定的巨大的小米手机立在工....png',
    gallery: [
      '/image/shangyeyingyong/pinpaihaibao/jimeng-2025-12-01-2017-把牛排变成七分熟.png',
      '/image/shangyeyingyong/pinpaihaibao/jimeng-2025-12-01-2036-产品包装设计，白色蓝色为主。一个奶茶热饮杯在中间（霸王茶几蓝色杯身，LOGO“C....png',
      '/image/shangyeyingyong/pinpaihaibao/jimeng-2025-12-01-4041-户外草地场景中，一只叼着黄色网球、穿着青蓝色衣服的白色小狗动态跳跃，背景衬以朦胧....png',
      '/image/shangyeyingyong/pinpaihaibao/jimeng-2025-12-01-5545-高端香水海报，品牌名 “PRADA”，主色调为粉金撞色（樱花粉 + 淡金）。尽显....png',
      '/image/shangyeyingyong/pinpaihaibao/jimeng-2025-12-01-8659-芦荟主题的护肤品，一支浅绿色护手霜站立摆在枯木上，自然植物芦荟环境里，视觉大片，....png'
    ],
  },
  {
    id: 'c6',
    title: '良瑜国际养生谷海报',
    category: 'COMMERCIAL',
    description: '为高端养生度假项目定制的系列海报，通过 AI 生成具有电影质感的自然山水与生活场景意向图。',
    tools: ['Midjourney', 'InDesign'],
    imageUrl: '/image/shangyeyingyong/liangyuhaibao/jimeng-2025-12-02-8814-海报，两个老年人在森林里的小路上散步，穿着运动服，早晨的阳光正明媚动人，透过树枝....png',
    gallery: [
      '/image/shangyeyingyong/liangyuhaibao/jimeng-2025-12-02-3467-作一张拟人化的大城市房产，楼盘高清的相片，有几个业主正在楼盘花园内散步，早晨的阳....png',
      '/image/shangyeyingyong/liangyuhaibao/jimeng-2025-12-02-3492-海报，一对夫妻推着婴儿车在湖边散步，下午的阳光正明媚动人，从人物前方拍摄，远处是....png',
      '/image/shangyeyingyong/liangyuhaibao/jimeng-2025-12-02-8157-海报，两个年轻人在无边框游泳池里游泳，带着泳帽，中午的阳光正明媚动人，从人物后方....png',
      '/image/shangyeyingyong/liangyuhaibao/jimeng-2025-12-02-9156-作一张拟人化的大城市房产，楼盘高清的相片，有几个业主正在楼盘花园内散步，早晨的阳....png'
    ],
  },

  // --- 3D MODEL (2 items) ---
  { id: 'm1', title: '3D场景搭建', category: '3D_MODEL', description: '运用 Blender 完成基础建模，随后导入UE5引擎，利用Nanite虚拟几何体技术实现高效渲染最终打造出兼具写实细节与沉浸氛围的三维场景', tools: ['Blender', 'UE5'], imageUrl: '/image/3Dchangjing/1.png', gallery: ['/image/3Dchangjing/水下遗迹.png', '/image/3Dchangjing/沙漠遗迹.png', '/image/3Dchangjing/酒馆.png'], layout: 'GRID_TWO_ROWS', },
  { id: 'm2', title: '3D人物建模', category: '3D_MODEL', description: '运用Blender与Zbrush完成人物基础三维建模雕刻；随后将模型三视图投喂至Gemini 3Pro，并辅以包含光影、材质、氛围及艺术风格的精准提示词进行生图；最终极大地丰富了场景细节与纹理质感', tools: ['Blender', 'Zbrush', 'Gemini 3Pro'], imageUrl: '/image/3drenwu/2.png', gallery: [], },
];

const categories = [
  { id: 'ALL', label: '全部' },
  { id: 'VIDEO', label: 'AI 视频' },
  { id: 'AI_ART', label: 'AI 绘图' },
  { id: 'COMMERCIAL', label: '商业应用' },
  { id: '3D_MODEL', label: '3D 建模' },
];

const Works: React.FC = () => {
  const [filter, setFilter] = useState('ALL');
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFilterChange = (categoryId: string) => {
    setFilter(categoryId);
    setVisibleCount(6);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const handleProjectClick = (project: Project) => {
    if (project.category === 'AI_ART' || project.category === 'COMMERCIAL' || project.category === 'VIDEO' || project.category === '3D_MODEL' || project.gallery) {
      setSelectedProject(project);
      setActiveSlide(0);
    }
  };

  const handleFullScreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const allFilteredProjects = projects.filter(p => filter === 'ALL' || p.category === filter);
  const displayedProjects = allFilteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < allFilteredProjects.length;

  return (
    <section id="works" className="py-24 bg-black/50 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">精选作品</h2>
            <p className="text-gray-400 max-w-xl">
              结合最前沿的生成式模型与创意设计，打破想象与现实的边界。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-6 md:mt-0 flex flex-wrap gap-2"
          >
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleFilterChange(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === cat.id
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <AnimatePresence mode='popLayout'>
            {displayedProjects.map((project) => {
              const isAiArt = project.category === 'AI_ART';

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={project.id}
                  onClick={() => handleProjectClick(project)}
                  className={`group relative rounded-3xl overflow-hidden aspect-[4/3] cursor-pointer ring-1 ring-white/5 hover:ring-white/20 transition-all`}
                >
                  {/* Image Background with Placeholder */}
                  <div className="absolute inset-0 bg-gray-800">
                    {project.category === 'VIDEO' ? (
                      <video
                        src={project.videoUrl}
                        title={project.title}
                        className={`w-full h-full object-cover transition-transform duration-700 opacity-80 group-hover:opacity-100 ${isAiArt ? 'scale-100 group-hover:scale-105 opacity-100' : 'group-hover:scale-110'}`}
                        muted
                        loop
                        playsInline
                        style={{ opacity: 1 }}
                        preload="metadata"
                      />
                    ) : (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        loading="lazy"
                        className={`w-full h-full object-cover transition-transform duration-700 opacity-80 group-hover:opacity-100 ${isAiArt ? 'scale-100 group-hover:scale-105 opacity-100' : 'group-hover:scale-110'}`}
                        onLoad={(e) => {
                          e.currentTarget.style.opacity = '1';
                        }}
                        style={{ opacity: 0, transition: 'opacity 0.3s ease-in-out' }}
                      />
                    )}
                  </div>

                  {/* Overlay Content - Hidden for AI_ART in list view */}
                  {!isAiArt && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 flex flex-col justify-end transition-opacity duration-300">
                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1 block">
                            {categories.find(c => c.id === project.category)?.label}
                          </span>
                          {project.category === 'VIDEO' && <Play className="w-8 h-8 text-white/80" fill="currentColor" />}
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2 leading-tight">{project.title}</h3>
                        <p className="text-gray-300 text-sm line-clamp-2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                          {project.tools.slice(0, 3).map(tool => (
                            <span key={tool} className="text-[10px] px-2 py-1 bg-white/20 backdrop-blur-sm rounded text-white">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Icon hint for Clickable AI Art */}
                  {isAiArt && (
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Maximize2 className="w-4 h-4 text-white" />
                    </div>
                  )}

                  {/* Icon hint for Clickable Video */}
                  {project.category === 'VIDEO' && (
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <MonitorPlay className="w-4 h-4 text-white" />
                    </div>
                  )}

                  {/* Icon hint for Clickable 3D Model */}
                  {project.category === '3D_MODEL' && (
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Maximize2 className="w-4 h-4 text-white" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {hasMore && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleLoadMore}
              className="group flex items-center gap-2 px-8 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span className="text-sm font-medium tracking-wide">加载更多作品</span>
              <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        )}

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-8"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-7xl max-h-[90vh] flex flex-col bg-[#1c1c1e] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10"
              >
                {/* Modal Header */}
                <div className={`flex justify-between items-center p-6 ${selectedProject.category === 'AI_ART' ? 'border-none pb-0' : 'border-b border-white/10 bg-black/20'}`}>
                  {selectedProject.category !== 'AI_ART' ? (
                    <div>
                      <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
                      <div className="flex gap-2 mt-2">
                        {selectedProject.tools.map(tool => (
                          <span key={tool} className="text-xs px-2 py-0.5 rounded bg-white/10 text-gray-300">{tool}</span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div></div> // Empty div for spacing when header text is hidden
                  )}

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="overflow-y-auto p-6 custom-scrollbar">
                  {/* Standard Description (Hidden for AI_ART) */}
                  {selectedProject.category !== 'AI_ART' && (
                    <p className="text-gray-300 mb-8 max-w-4xl leading-relaxed">
                      {selectedProject.description}
                    </p>
                  )}

                  {/* Project Content - Multiple Layouts */}
                  {(() => {
                    // Layout 1: Coze Video Switcher (ID: v1)
                    if (selectedProject.id === 'v1' && selectedProject.gallery) {
                      return (
                        <div className="flex flex-col items-center w-full h-full">
                          {/* Main Video Viewer - Sized relative to viewport height */}
                          <div className="relative h-[55vh] md:h-[60vh] aspect-[9/16] bg-black rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 mb-6 group">
                            <video
                              key={activeSlide}
                              ref={videoRef}
                              src={selectedProject.gallery[activeSlide]}
                              className="w-full h-full object-cover"
                              controls
                              autoPlay
                              loop
                              playsInline
                            />
                            {/* Previous Video Button */}
                            <button
                              onClick={() => setActiveSlide((prev) => (prev - 1 + selectedProject.gallery!.length) % selectedProject.gallery!.length)}
                              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full text-white transition-colors border border-white/10 opacity-100"
                              title="上一个视频"
                            >
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                            </button>
                            {/* Next Video Button */}
                            <button
                              onClick={() => setActiveSlide((prev) => (prev + 1) % selectedProject.gallery!.length)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full text-white transition-colors border border-white/10 opacity-100"
                              title="下一个视频"
                            >
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                            </button>
                            {/* Custom Full Screen Button */}
                            <button
                              onClick={handleFullScreen}
                              className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full text-white transition-colors border border-white/10 opacity-100"
                              title="全屏播放"
                            >
                              <Maximize2 size={20} />
                            </button>
                            <div className="absolute bottom-16 left-4 bg-black/60 backdrop-blur-sm px-4 py-1.5 rounded-lg text-sm text-white border border-white/10 pointer-events-none">
                              演示视频 {activeSlide + 1} / {selectedProject.gallery!.length}
                            </div>
                          </div>

                          {/* Thumbnail Switcher */}
                          <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 w-full max-w-5xl mx-auto border border-white/20 shadow-lg">
                            <div className="flex gap-4 flex-wrap justify-center px-4 min-h-[160px]">
                              <span className="text-white text-base font-bold whitespace-nowrap mr-4 flex items-center text-blue-400">
                                📹 选择视频 ({selectedProject.gallery.length} 个):
                              </span>
                              {selectedProject.gallery.map((videoSrc, idx) => {
                                // Extract video filename for display
                                const videoName = videoSrc.split('/').pop() || `视频 ${idx + 1}`;
                                return (
                                  <div key={idx} className="flex flex-col items-center">
                                    <button
                                      onClick={() => setActiveSlide(idx)}
                                      className={`relative w-24 h-32 flex-shrink-0 rounded-lg overflow-hidden border-3 transition-all duration-300 bg-black hover:scale-105 ${activeSlide === idx ? 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.8)] opacity-100' : 'border-gray-500 opacity-100 hover:border-blue-300'}`}
                                      title={`播放 ${videoName}`}
                                    >
                                      <video src={videoSrc} className="w-full h-full object-cover pointer-events-none" muted />
                                      {activeSlide === idx && (
                                        <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                                          <div className="w-6 h-6 bg-blue-500 rounded-full animate-pulse border-2 border-white"></div>
                                        </div>
                                      )}
                                      {/* Play icon overlay */}
                                      <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                                        <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                                          <svg className="w-6 h-6 text-blue-600 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                          </svg>
                                        </div>
                                      </div>
                                    </button>
                                    <span className="mt-2 text-white text-sm font-medium">{videoName.replace('.mp4', '')}</span>
                                  </div>
                                );
                              })}
                            </div>
                            <div className="text-center text-white text-xs mt-2 opacity-60">
                              💡 点击任意缩略图切换视频，或使用主视频播放器两侧的前后按钮
                            </div>
                          </div>
                        </div>
                      );
                    }

                    // Layout 2: Generic AI VIDEO Player (ID != v1)
                    if (selectedProject.category === 'VIDEO' && selectedProject.videoUrl) {
                      return (
                        <div className="w-full max-w-4xl mx-auto">
                          <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 group">
                            <video
                              ref={videoRef}
                              src={selectedProject.videoUrl}
                              className="w-full h-full object-contain"
                              controls
                              autoPlay
                              playsInline
                            />
                            {/* Custom Full Screen Button */}
                            <button
                              onClick={handleFullScreen}
                              className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full text-white transition-colors border border-white/10 opacity-0 group-hover:opacity-100"
                              title="全屏播放"
                            >
                              <Maximize2 size={20} />
                            </button>
                          </div>
                        </div>
                      );
                    }



                    // Layout 4: AI ART Grid (Other AI_ART or Custom Projects)
                    if ((selectedProject.category === 'AI_ART' || selectedProject.id === 'c1' || selectedProject.id === 'a2' || selectedProject.id === 'a1') && selectedProject.gallery) {
                      return (
                        // Role IP Customization uses 2 columns, others use 4 columns
                        <div className={`grid gap-4 ${selectedProject.id === 'a1' ? 'grid-cols-2 md:grid-cols-2' : 'grid-cols-2 md:grid-cols-4'}`}>
                          {selectedProject.gallery.map((img, idx) => (
                            <div key={idx} className={`${selectedProject.id === 'a1' ? '' : 'aspect-[9/16]'} rounded-lg overflow-hidden relative group`}>
                              <img
                                src={img}
                                alt={`${selectedProject.title} ${idx + 1}`}
                                className={`w-full h-full ${selectedProject.id === 'a1' ? 'object-contain bg-black' : 'object-cover'} transition-transform duration-700 group-hover:scale-105`}
                              />
                            </div>
                          ))}
                        </div>
                      );
                    }

                    // Layout 4: Commercial / Standard Detail Stack (Default)
                    if (selectedProject.id === 'c6') {
                      // 良瑜国际养生谷海报 - 5张图片并排布局
                      const allImages = [selectedProject.imageUrl, ...(selectedProject.gallery || [])];
                      return (
                        <div className="rounded-xl overflow-hidden bg-black/50">
                          {/* All Images - Side by Side Layout */}
                          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 p-4">
                            {allImages.map((img, idx) => (
                              <div key={idx} className="rounded-xl overflow-hidden bg-black/20">
                                <img
                                  src={img}
                                  alt={`海报 ${idx + 1}`}
                                  loading="lazy"
                                  className="w-full h-auto object-contain transition-transform duration-700 hover:scale-105"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    // Layout 5: 品牌创意海报 - 6张图片两排布局
                    if (selectedProject.id === 'c5') {
                      const allImages = [selectedProject.imageUrl, ...(selectedProject.gallery || [])];
                      return (
                        <div className="rounded-xl overflow-hidden bg-black/50">
                          {/* All Images - 2 Rows Layout */}
                          <div className="grid grid-cols-3 gap-4 p-4">
                            {allImages.map((img, idx) => (
                              <div key={idx} className="rounded-xl overflow-hidden bg-black/20 min-h-[300px] flex items-center justify-center">
                                <img
                                  src={img}
                                  alt={`品牌海报 ${idx + 1}`}
                                  loading="lazy"
                                  className="w-full h-full object-contain transition-transform duration-700 hover:scale-105"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    // Layout 6: 良瑜国际养生谷AI设计 - 6张图片两行布局
                    if (selectedProject.id === 'c2') {
                      const allImages = [selectedProject.imageUrl, ...(selectedProject.gallery || [])];
                      return (
                        <div className="rounded-xl overflow-hidden bg-black/50">
                          {/* All Images - 2 Rows Layout */}
                          <div className="grid grid-cols-3 gap-4 p-4">
                            {allImages.map((img, idx) => (
                              <div key={idx} className="rounded-xl overflow-hidden bg-black/20 min-h-[300px] flex items-center justify-center">
                                <img
                                  src={img}
                                  alt={`良瑜设计 ${idx + 1}`}
                                  loading="lazy"
                                  className="w-full h-full object-contain transition-transform duration-700 hover:scale-105"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    // Layout 7: 3D人物建模 - 单张图片完整显示布局
                    if (selectedProject.id === 'm2') {
                      // 3D人物建模项目 - 单张图片完整显示，不裁剪
                      return (
                        <div className="rounded-xl overflow-hidden bg-black/50">
                          <div className="w-full h-[500px] flex items-center justify-center bg-black/20">
                            <img
                              src={selectedProject.imageUrl}
                              alt={selectedProject.title}
                              loading="lazy"
                              className="max-w-full max-h-full object-contain transition-transform duration-700 hover:scale-105"
                              onLoad={(e) => {
                                e.currentTarget.style.opacity = '1';
                              }}
                              style={{ opacity: 0, transition: 'opacity 0.3s ease-in-out' }}
                            />
                          </div>
                        </div>
                      );
                    }

                    // Layout 8: 其他3D MODEL - 两行并列排布
                    if (selectedProject.category === '3D_MODEL' && selectedProject.gallery) {
                      const allImages = [selectedProject.imageUrl, ...selectedProject.gallery];
                      return (
                        <div className="rounded-xl overflow-hidden bg-black/50 p-4">
                          {/* All Images - Two Rows Layout */}
                          <div className="grid grid-cols-2 gap-4">
                            {allImages.map((img, idx) => (
                              <div key={idx} className="rounded-xl overflow-hidden bg-black/20 min-h-[300px] flex items-center justify-center">
                                <img
                                  src={img}
                                  alt={`${selectedProject.title} ${idx + 1}`}
                                  className="w-full h-full object-contain transition-transform duration-700 hover:scale-105"
                                  loading="lazy"
                                  onLoad={(e) => {
                                    e.currentTarget.style.opacity = '1';
                                  }}
                                  style={{ opacity: 0, transition: 'opacity 0.3s ease-in-out' }}
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    // Default Commercial Layout
                    return (
                      <div className="space-y-6">
                        {/* Main Image */}
                        <div className="rounded-xl overflow-hidden w-full bg-black/50">
                          <img
                            src={selectedProject.imageUrl}
                            alt={selectedProject.title}
                            className="w-full h-auto object-contain max-h-[60vh]"
                            loading="lazy"
                            onLoad={(e) => {
                              e.currentTarget.style.opacity = '1';
                            }}
                            style={{ opacity: 0, transition: 'opacity 0.3s ease-in-out' }}
                          />
                        </div>

                        {/* Gallery Images if available */}
                        {selectedProject.gallery && selectedProject.gallery.map((img, idx) => (
                          <div key={idx} className="rounded-xl overflow-hidden w-full bg-black/50">
                            <img
                              src={img}
                              alt={`Detail ${idx + 1}`}
                              className="w-full h-auto object-contain"
                              loading="lazy"
                              onLoad={(e) => {
                                e.currentTarget.style.opacity = '1';
                              }}
                              style={{ opacity: 0, transition: 'opacity 0.3s ease-in-out' }}
                            />
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Works;
