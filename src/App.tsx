/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  Terminal, 
  School, 
  Network, 
  Award, 
  CheckCircle2, 
  ArrowLeft,
  Microscope,
  Dna,
  Cpu,
  Globe,
  Mail,
  Phone,
  MapPin,
  FileEdit,
  User,
  Monitor,
  Leaf,
  Printer,
  Camera
} from 'lucide-react';
import caseImage from './assets/digital_twin_ecosystem.png';

// --- Types ---
type View = 'home' | 'task-detail';

// --- Components ---

const Navbar = ({ onViewChange, currentView }: { onViewChange: (v: View) => void, currentView: View }) => (
  <nav className="glass-nav">
    <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      <div 
        className="text-xl font-black tracking-tighter text-primary cursor-pointer font-headline"
        onClick={() => onViewChange('home')}
      >
        2026 AI+生命科学
      </div>
      <div className="hidden md:flex items-center gap-8">
        {[
          { label: '首页', view: 'home' },
          { label: '详情页', view: 'task-detail' }
        ].map((item) => (
          <button 
            key={item.label}
            onClick={() => onViewChange(item.view as View)}
            className={`text-sm font-medium tracking-wide transition-all hover:text-primary ${
              currentView === item.view
              ? 'text-primary border-b-2 border-primary pb-1' 
              : 'text-on-surface-variant'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  </nav>
);

const RegisterModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden"
        >
          <div className="dna-gradient h-2 w-full" />
          <div className="p-8 md:p-10 max-h-[85vh] overflow-y-auto custom-scrollbar">
            <h2 className="text-3xl font-bold mb-2">立即报名</h2>
            <p className="text-on-surface-variant mb-8 text-sm">请填写参赛队伍详细信息。我们将对您的信息严格保密。</p>
            
            <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert('报名系统维护中，请将以上信息发送至邮箱：1649307936@qq.com'); onClose(); }}>
              {/* 队伍与学校 */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-primary rounded-full" /> 队伍与学校
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold ml-1 text-on-surface-variant">学校名字</label>
                    <input type="text" required className="w-full bg-surface-container-low border border-black/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="请输入学校全称" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold ml-1 text-on-surface-variant">队伍名字</label>
                    <input type="text" required className="w-full bg-surface-container-low border border-black/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="请输入队伍名称" />
                  </div>
                </div>
              </div>

              {/* 指导老师 */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-secondary flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-secondary rounded-full" /> 指导老师
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-bold ml-1 text-on-surface-variant">指导老师名字</label>
                    <input type="text" required className="w-full bg-surface-container-low border border-black/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all" placeholder="请输入姓名" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold ml-1 text-on-surface-variant">指导老师联系电话</label>
                    <input type="tel" required className="w-full bg-surface-container-low border border-black/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all" placeholder="请输入手机号" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold ml-1 text-on-surface-variant">指导老师联系邮箱</label>
                    <input type="email" required className="w-full bg-surface-container-low border border-black/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all" placeholder="your@email.com" />
                  </div>
                </div>
              </div>

              {/* 参赛队员 */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-primary rounded-full" /> 参赛队员
                </h3>
                
                {/* 队员 1 */}
                <div className="p-4 bg-surface-container-low rounded-2xl border border-black/5 space-y-4">
                  <p className="font-bold text-sm text-primary">队员 1</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold ml-1 text-on-surface-variant">姓名</label>
                      <input type="text" required className="w-full bg-white border border-black/5 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold ml-1 text-on-surface-variant">性别</label>
                      <select required className="w-full bg-white border border-black/5 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                        <option value="">请选择</option>
                        <option value="male">男</option>
                        <option value="female">女</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold ml-1 text-on-surface-variant">年级</label>
                      <input type="text" required className="w-full bg-white border border-black/5 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="如：初一" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold ml-1 text-on-surface-variant">学籍副号</label>
                      <input type="text" required className="w-full bg-white border border-black/5 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                    </div>
                  </div>
                </div>

                {/* 队员 2 */}
                <div className="p-4 bg-surface-container-low rounded-2xl border border-black/5 space-y-4">
                  <p className="font-bold text-sm text-primary">队员 2</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold ml-1 text-on-surface-variant">姓名</label>
                      <input type="text" className="w-full bg-white border border-black/5 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold ml-1 text-on-surface-variant">性别</label>
                      <select className="w-full bg-white border border-black/5 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                        <option value="">请选择</option>
                        <option value="male">男</option>
                        <option value="female">女</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold ml-1 text-on-surface-variant">年级</label>
                      <input type="text" className="w-full bg-white border border-black/5 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold ml-1 text-on-surface-variant">学籍副号</label>
                      <input type="text" className="w-full bg-white border border-black/5 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                    </div>
                  </div>
                </div>

                {/* 队员 3-10 */}
                <div className="space-y-2">
                  <label className="text-xs font-bold ml-1 text-on-surface-variant">参赛队员 3-10 (如有)</label>
                  <textarea 
                    className="w-full bg-surface-container-low border border-black/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all min-h-[100px]" 
                    placeholder="请输入队员姓名、性别、年级及学籍副号，每行一位队员。"
                  />
                </div>
              </div>
              
              <button 
                type="submit"
                className="w-full dna-gradient text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98]"
              >
                提交报名申请
              </button>
            </form>
          </div>
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-on-surface-variant hover:text-primary transition-colors bg-white/80 p-1 rounded-full backdrop-blur-sm z-20"
          >
            <ArrowLeft className="rotate-90 md:rotate-0" size={24} />
          </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
);

const Hero = ({ onExplore, onRegister }: { onExplore: () => void, onRegister: () => void }) => (
  <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-12">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center" />
      <div className="grid-pattern absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-tr from-surface via-surface/60 to-transparent" />
    </div>
    
    <div className="container mx-auto px-6 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <span className="inline-block bg-secondary-container/20 text-secondary font-bold px-4 py-1 rounded-full text-xs uppercase tracking-widest mb-6">
          Live Digital Twin Ecosystem
        </span>
        <h1 className="text-5xl md:text-7xl font-bold kinetic-text leading-tight mb-6">
          2026 青少年 AI+生命科学 <br/>
          <span className="text-primary italic">“数字孪生生态”</span> <br/>
          上海学术大赛
        </h1>
        <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mb-10 leading-relaxed font-light">
          从DNA到数据云：构建生命系统的数字孪生。在这个数字化实验室内，我们将用代码重构生命的韵律，用算力预见未来的演化。
        </p>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={onExplore}
            className="dna-gradient text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all shadow-xl flex items-center gap-2"
          >
            立即开启探索 <Rocket size={20} />
          </button>
          <button 
            onClick={onRegister}
            className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-low transition-all border border-primary/20 flex items-center gap-2 shadow-sm"
          >
            立即报名 <User size={20} />
          </button>
        </div>
      </motion.div>
    </div>


  </section>
);

const Organizations = () => (
  <section className="py-16 bg-surface">
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-black/5 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <School className="text-primary" size={32} /> 竞赛单位
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0" />
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">主办单位</div>
                <div className="text-xl font-medium">上海市教师教育学院（上海市教育委员会教学研究室）</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-secondary mt-2.5 shrink-0" />
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">承办单位</div>
                <div className="text-xl font-medium">C-STEM 上海教研中心</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden lg:flex gap-8 items-center opacity-40">
          <Globe size={60} className="text-primary" />
          <Network size={60} className="text-secondary" />
          <Dna size={60} className="text-primary-container" />
        </div>
      </div>
    </div>
  </section>
);

const Highlights = () => (
  <section className="py-24 bg-surface-container-low">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-primary font-bold tracking-widest uppercase text-sm">Highlights</span>
        <h2 className="text-4xl font-bold mt-2">竞赛核心亮点</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-2 bg-violet-50 p-8 rounded-2xl shadow-sm border border-violet-100"
        >
          <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center text-violet-600 mb-6">
            <Cpu size={24} />
          </div>
          <h3 className="text-2xl font-bold mb-3">AI实践能力的硬核跃升</h3>
          <p className="text-on-surface-variant leading-relaxed">
            将AI从“聊天玩具”转化为解决复杂科学问题的“超级生产力”，深度融合AI大模型与数字孪生可视化引擎。
          </p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-2 md:row-span-2 bg-primary text-white p-10 rounded-2xl shadow-xl relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6">
              <Network size={24} />
            </div>
            <h3 className="text-3xl font-bold mb-4">STEAM 融合最佳实践</h3>
            <p className="text-white/80 text-lg mb-8">
              突出解剖真实赛题场景的跨学科交响。
            </p>
            <div className="space-y-4 text-xs">
              <div className="flex flex-col gap-1">
                <span className="font-bold text-secondary-container">S (Life Science - 生命科学)：</span>
                <span className="text-white/80">提取未知土壤样本的总DNA，利用高通量测序和生物信息学分析，探索隐形微生态。</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-bold text-secondary-container">T (AI & IT - 人工智能与信息技术)：</span>
                <span className="text-white/80">在NCBI、CNGBdb数据库中比对基因序列，获取物种信息。</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-bold text-secondary-container">E (Engineering - 工程学)：</span>
                <span className="text-white/80">利用3D打印技术，逐层堆积材料将生物数字模型（例如生物细胞结构模型）转化为实体。</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-bold text-secondary-container">A (Art & Macro-photography - 艺术素养)：</span>
                <span className="text-white/80">利用微观摄影技术捕捉令人惊叹的生物形态之美，并运用高级设计UI构建极具美学的数据可视化看板。</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-bold text-secondary-container">M (Math / Modeling - 数学建模与3D打印)：</span>
                <span className="text-white/80">运用数理统计分析物种丰度与环境元素相关性；通过数据建模，运用3D打印还原濒危物种形态或定制专属实验模具。</span>
              </div>
            </div>
          </div>
          <Dna size={200} className="absolute -bottom-10 -right-10 opacity-10 rotate-12" />
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-8 rounded-2xl shadow-sm border border-black/5"
        >
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
            <Microscope size={24} />
          </div>
          <h4 className="text-xl font-bold mb-2">学术思维的深度培养</h4>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            强调从“是什么”到“推演未来”的思维转变，培养拔尖创新人才。
          </p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-secondary-container/20 p-8 rounded-2xl shadow-sm border border-secondary-container/20"
        >
          <div className="w-12 h-12 bg-secondary-container/30 rounded-xl flex items-center justify-center text-secondary mb-6">
            <Award size={24} />
          </div>
          <h4 className="text-xl font-bold mb-2 text-secondary">学术会议演讲机会</h4>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            获得国际学术会议演讲机会，项目数据可以存放在国际公认的数据开放共享平台（CNGBdb）供长久访问。
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

const TaskModules = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-center mb-20">赛事设置</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* 基础模块 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-10 rounded-3xl border-2 border-secondary/20 bg-white shadow-sm"
        >
          <h3 className="text-3xl font-bold text-secondary text-center mb-10">基础模块</h3>
          <div className="space-y-10">
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                <Leaf size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-secondary mb-3">全景生态普查</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  系统记录选定区域内的植物、动物与微生物。完成采样，其中湿实验要求每队采集5份植物（尽量代表性）、5份昆虫（尽量代表性）、10份土壤样本（在1m*1m的区域内，采用棋盘式布点法进行采样），采样同时监测环境的指标，包括地理位置、pH值、含水率等。
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                <Microscope size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-secondary mb-3">微观影像计划</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  利用显微镜及相机拍摄土壤微生物的形态。
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 进阶模块 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-10 rounded-3xl border-2 border-secondary/20 bg-white shadow-sm"
        >
          <h3 className="text-3xl font-bold text-secondary text-center mb-10">进阶模块</h3>
          <div className="space-y-10">
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                <Printer size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-secondary mb-3">3D造物工坊</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  打印当地特色动植物模型或关键器官结构。从采集的动植物样本中选定器官（如叶片气孔、昆虫复眼）基于观察数据或参考图纸，使用3D建模软件构建该生物样本的模型，并通过3D打印制作实物模型。
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                <Dna size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-secondary mb-3">物种解码实验</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  借助宏基因组测序，揭示土壤微生物的多样性密码。
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Timeline = () => (
  <section className="py-24 bg-surface">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-center mb-20">赛事进程</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { 
            title: '4-6月：报名/采样', 
            icon: <FileEdit size={48} className="text-white" />, 
            desc: '完成报名、组队，制定课题计划及采样计划，完成基础模块任务。' 
          },
          { 
            title: '7-8月：实验/作品提交', 
            icon: <User size={48} className="text-white" />, 
            desc: '完成进阶模块任务并按要求提交作品，将作品要求中的4个材料，以“2026猛犸杯+团队名+队长手机号”命名.zip格式于8月20日前由作品提交任务卡上传至Bloom平台。' 
          },
          { 
            title: '8月底：答辩/评奖', 
            icon: <Monitor size={48} className="text-white" />, 
            desc: '每支队伍进行15-20分钟现场展演+5分钟评委提问，全方位呈现研究成果与学术素养。综合展示、答辩及论文评审结果，评选一、二、三等奖及优秀奖，并隆重举行颁奖仪式。' 
          }
        ].map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-3xl border-2 border-secondary/20 shadow-sm flex flex-col items-center text-center group"
          >
            <div className="w-24 h-24 bg-secondary rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-secondary/20">
              {item.icon}
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-6">{item.title}</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const TaskDetail = ({ onBack }: { onBack: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="min-h-screen bg-surface pt-24 pb-12"
  >
    <div className="max-w-5xl mx-auto px-6">
      <div className="flex justify-between items-center mb-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-primary font-bold hover:translate-x-1 transition-transform"
        >
          <ArrowLeft size={20} /> 返回首页
        </button>
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-black/5">
        <div className="flex flex-col md:flex-row gap-12 items-start mb-12">
          <div className="flex-1">
            <span className="bg-primary/10 text-primary font-bold px-4 py-1 rounded-full text-xs uppercase tracking-widest mb-4 inline-block">
              Task Theme 2026
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">构建生命系统的数字孪生</h1>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-8">
              参赛者聚焦选定区域，完成全景生态普查、微观影像计划、3D造物工坊、物种解码实验等任务，最终通过“线下实体沙盘+线上数字系统”相结合的方式，立体展示该区域生态从宏观生物到微观基因的“数字孪生体”，实现物理生态与数字空间的深度融合与互动。
            </p>
          </div>
          <div className="w-full md:w-80 aspect-square bg-surface-container-low rounded-2xl overflow-hidden relative group">
            <img 
              src={caseImage} 
              alt="Digital Twin Ecosystem" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <section className="bg-surface-container-low p-6 rounded-2xl border border-black/5">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
                <Microscope size={24} /> 赛题详情
              </h3>
              <p className="text-sm text-on-surface-variant font-medium mb-4">中学生聚焦选定区域，完成以下任务：</p>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="font-bold text-secondary text-sm flex items-center gap-2">
                    基础模块
                  </h4>
                  <ul className="space-y-1.5 pl-2">
                    <li className="flex gap-2 text-xs text-on-surface-variant">
                      <div className="w-1 h-1 rounded-full bg-secondary mt-1.5 shrink-0" />
                      <span>(1)全景生态普查：系统记录选定区域内的植物、动物与微生物；</span>
                    </li>
                    <li className="flex gap-2 text-xs text-on-surface-variant">
                      <div className="w-1 h-1 rounded-full bg-secondary mt-1.5 shrink-0" />
                      <span>(2)微观影像计划：把“看不见的生态”变成看得见的美图。</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-primary text-sm flex items-center gap-2">
                    进阶模块
                  </h4>
                  <ul className="space-y-1.5 pl-2">
                    <li className="flex gap-2 text-xs text-on-surface-variant">
                      <div className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>(1)3D造物工坊：打印当地特色动植物模型或关键器官结构；</span>
                    </li>
                    <li className="flex gap-2 text-xs text-on-surface-variant">
                      <div className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>(2)物种解码实验：借助宏基因组测序，揭示土壤微生物的多样性密码。</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-black/10">
                <p className="text-[11px] text-secondary font-bold italic">
                  备注： 参赛队伍仅需完成基础模块即可视为完赛；进阶模块为选拔项，供有余力的队伍挑战。
                </p>
              </div>
              
              <p className="mt-4 text-[11px] text-on-surface-variant leading-relaxed">
                最终通过“线下实体+线上数字系统”相结合的方式，立体展示该区域生态从宏观生物到微观基因的“数字孪生体”，实现物理生态与数字空间的深度融合与互动。
              </p>
            </section>

            <section className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
                <FileEdit size={24} /> 作品要求
              </h3>
              <ul className="space-y-3 pl-2">
                {[
                  "1）作品提交信息表（学校名+队伍名）",
                  "2）附件1：植物/动物照片",
                  "3）附件2：微观摄影照片（植物/动物器官或微生物显微照片）",
                  "4）附件3：3D模型文件以及3D打印实物照片（主视图、俯视图、侧视图）；",
                  "5）附件4：环境宏基因组分析报告：参赛队伍需按照报告模板，提交包含采样地点信息、实验过程及结果分析和解读的赛事报告；"
                ].map((text, i) => (
                  <li key={i} className="flex gap-2 text-xs text-on-surface-variant leading-relaxed">
                    <div className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-white rounded-xl border border-primary/10">
                <h4 className="font-bold text-sm mb-2">作品提交</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  将上述5个材料以“学术大赛+学校名+队伍名” 命名 .zip格式于8月20日23:59:59前发送至<span className="text-primary font-bold">1649307936@qq.com</span>。
                </p>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Globe className="text-secondary" size={24} /> 参赛资格与报名须知
              </h3>
              <div className="bg-surface-container-low p-6 rounded-2xl space-y-4">
                <div>
                  <h4 className="font-bold text-sm text-secondary mb-1">学籍要求</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    上海市所有中学在籍学生均可报名。不限学校类型、年级及学生年龄。
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-secondary mb-1">报名分类</h4>
                  <div className="space-y-2">
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      <span className="font-bold text-primary">公费名额：</span>经区级审核并公示后的资助队伍即视为报名成功，参赛费用由官方全额承担。
                    </p>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      <span className="font-bold text-primary">自费名额：</span>未入选资助名单的队伍仍可参赛。请带队老师联系周老师（邮箱：1649307936@qq.com）申请自由报名通道，费用自理。
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-secondary mb-1">资助名额</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    由上海市教师教育学院审批，各区择优资助 1-2 支队伍。
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Award className="text-primary" size={24} /> 评奖标准
              </h3>
              <div className="space-y-6">
                {[
                  { label: '科学性', val: '30%', desc: '评价项目的科学研究价值与准确度' },
                  { label: '创新性', val: '30%', desc: '评价项目的创新思维与方法' },
                  { label: '可视化效果', val: '20%', desc: '评价项目的展示效果与交互体验' },
                  { label: '汇报的逻辑性和专业性', val: '20%', desc: '评价团队在汇报中的逻辑表达与专业素养' }
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-1">
                      <span className="font-bold text-sm">{item.label}</span>
                      <span className="text-primary font-bold text-sm">{item.val}</span>
                    </div>
                    <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
                      <div className="bg-primary h-full" style={{ width: item.val }} />
                    </div>
                    <p className="text-[10px] text-on-surface-variant mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold mb-4">注意事项</h3>
              <div className="text-sm text-on-surface-variant space-y-4">
                <p>1、参赛队伍需严格遵守大赛规则和相关法律法规，确保参赛作品的原创性和数据真实性，如发现抄袭、造假等行为，将立即取消参赛资格，维护赛事学术权威性。</p>
                <p>2、大赛主办方有权对参赛作品进行展示、宣传等用途，但充分尊重参赛队伍的知识产权。本次活动的相关课程、资源、成果、集锦等拟在 “上海智慧教育平台· 微校” 展示。</p>
                <p>3、参赛队伍在比赛过程中需高度注意安全，严格遵守实验室操作规程和相关安全规定。如因参赛队伍自身原因导致安全事故，责任自负，保障赛事安全、顺利进行。</p>
                <p>4、大赛的最终解释权归大赛主办方所有。</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const Footer = () => (
  <footer className="bg-surface-container-low py-16 border-t border-black/5">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
      <div className="space-y-4">
        <div className="text-2xl font-black tracking-tighter text-primary font-headline">
          2026 AI+生命科学
        </div>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          致力于培养具备跨学科视野的未来科学家，在数字时代重构生命科学的无限可能。
        </p>
      </div>
      
      <div className="space-y-4">
        <h4 className="font-bold text-lg">联系我们</h4>
        <div className="space-y-3 text-sm text-on-surface-variant">
          <div className="flex items-center gap-3">
            <Mail size={16} className="text-primary" /> 1649307936@qq.com
          </div>
          <div className="flex items-center gap-3">
            <MapPin size={16} className="text-primary" /> 上海市徐汇区桂林路120号
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-bold text-lg">主办单位</h4>
        <p className="text-sm text-on-surface-variant font-medium">
          上海市教师教育学院（上海市教育委员会教学研究室）
        </p>
        <div className="flex gap-4 pt-4">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-black/5">
            <Globe size={20} className="text-primary" />
          </div>
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-black/5">
            <Dna size={20} className="text-secondary" />
          </div>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-black/5 text-center text-xs text-on-surface-variant">
      © 2026 Shanghai Teachers Education Institute & C-STEM Shanghai. All Rights Reserved.
    </div>
  </footer>
);

export default function App() {
  const [view, setView] = useState<View>('home');
  const [showRegister, setShowRegister] = useState(false);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onViewChange={setView} currentView={view} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {view === 'home' ? (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero onExplore={() => setView('task-detail')} onRegister={() => setShowRegister(true)} />
              
              <section className="py-24 bg-surface">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                  <div className="relative">
                    <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl rotate-3">
                      <img 
                        src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1000&q=80" 
                        alt="Lab work" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="absolute -bottom-6 -right-6 bg-secondary-container p-6 rounded-2xl shadow-xl -rotate-3">
                      <Microscope size={40} className="text-on-secondary-container" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-4xl font-bold mb-8">重塑生命科学的认知边界</h2>
                    <div className="space-y-6 text-on-surface-variant leading-relaxed text-lg font-light">
                      <p>为积极响应国家关于科教融合、数字化转型与生态文明建设的战略部署，上海市教师教育学院特举办“2026青少年AI+生命科学‘数字孪生生态’上海学术大赛”。本次大赛以“从DNA到数据云：构建生命系统的数字孪生”为核心主题，旨在搭建面向中学生的前沿科技实践平台。赛事将通过构建生命系统的数字孪生体，深入探索“AI+生命科学”的创新应用场景，致力于培养拔尖创新人才，推动人工智能与生命科学教育的深度交叉融合。</p>
                    </div>
                  </div>
                </div>
              </section>

              <Organizations />
              <Highlights />
              <TaskModules />
              <Timeline />
            </motion.div>
          ) : (
            <motion.div
              key="task"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <TaskDetail onBack={() => setView('home')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
      <RegisterModal isOpen={showRegister} onClose={() => setShowRegister(false)} />
    </div>
  );
}
