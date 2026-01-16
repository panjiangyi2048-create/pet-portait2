
import React from 'react';

const StorySection: React.FC = () => {
  return (
    <section className="py-24 bg-[#fdfbf7]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 leading-tight">
              致那些教会我们<br />
              <span className="italic text-orange-800 font-normal">“爱”的毛孩子们</span>
            </h2>
            
            <p className="text-lg text-gray-700 leading-relaxed font-light">
              “我们都知道那个残酷的事实：它们的生命比我们短得多。”
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed font-light">
              我创办这个品牌的契机，是当我看着我的金毛变老时。它的胡须白了，脚步慢了。我翻遍手机，有几千张照片，但没有一张能真正代表它看着我时的那种眼神。
            </p>

            <blockquote className="border-l-4 border-orange-200 pl-6 py-2 italic text-gray-600 text-xl">
              “照片会丢失，云端会遗忘。但在数字时代，我们真正拥有的记忆太少了。”
            </blockquote>

            <p className="text-lg text-gray-700 leading-relaxed font-light">
              所以我们不想只做“图片处理”。我们是一群想要对抗时间的宠物主。我们拿起画笔，不是为了复制照片，而是为了<span className="font-bold text-gray-900">Capture Their Soul</span>。
            </p>
          </div>

          <div className="relative">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-inner bg-gray-100 grainy">
              <img 
                src="https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=800" 
                alt="Artist painting a cat" 
                className="w-full h-full object-cover mix-blend-multiply opacity-90"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl max-w-xs border border-orange-50">
              <p className="font-serif text-2xl text-orange-900 mb-2">Our Promise</p>
              <p className="text-sm text-gray-600">把那一瞬的眼神，变成墙上永恒的艺术品。这是我们对它的承诺，也是给你的承诺。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
