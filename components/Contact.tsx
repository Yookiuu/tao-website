
import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="py-24 relative z-10 border-t border-white/10 bg-black">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-white mb-8">期待合作</h2>
        <p className="text-gray-400 mb-12 text-lg">
          如果你想与我交流，可以通过以下方式联系我。
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="flex flex-col items-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
            <Phone className="w-8 h-8 text-white mb-4" />
            <span className="text-gray-300">18202678964</span>
          </div>
          <div className="flex flex-col items-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
            <Mail className="w-8 h-8 text-white mb-4" />
            <span className="text-gray-300">2710315187@qq.com</span>
          </div>
          <div className="flex flex-col items-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
            <MapPin className="w-8 h-8 text-white mb-4" />
            <span className="text-gray-300">中国</span>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-gray-500 text-sm">
            © 2025 TaoXu. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
