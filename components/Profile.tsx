
import React from 'react';
import { motion } from 'framer-motion';

const Profile: React.FC = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-24 bg-black relative z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          
          {/* Left Column: Photo */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full md:w-4/12 flex justify-center md:justify-end"
          >
            <div className="relative aspect-[3/4] w-full max-w-[280px] md:max-w-[320px] overflow-hidden rounded-none grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src="/image/geren/头像.png" 
                alt="Tao Xu" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </motion.div>

          {/* Right Column: Bio */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full md:w-7/12 text-left"
          >
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                  你好，我是陶旭
                </h2>
                <div className="flex items-center gap-3 text-xl text-gray-400 font-light">
                  <span>24岁</span>
                  <span className="w-px h-5 bg-gray-600"></span>
                  <span>AIGC 爱好者 & 新媒体运营</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 mt-2.5 bg-blue-500 rounded-full shrink-0"></div>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    毕业于 <span className="text-white font-medium">天津师范大学</span> 数字媒体艺术
                  </p>
                </div>
                <p className="text-lg text-gray-400 leading-relaxed pl-4 border-l border-white/10">
                  这个网站是我记录学习、分享想法和展示成果的地方。
                </p>
              </div>

              <div className="pt-12 mt-12 border-t border-white/10">
                <p className="font-scifi text-xl md:text-2xl text-white leading-relaxed tracking-wider text-scifi-glow opacity-90">
                  "If I never see you again, good morning, good afternoon and good night."
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Profile;
