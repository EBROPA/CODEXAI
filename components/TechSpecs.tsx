import React from 'react';
import { Cpu, Shield, Zap, Globe, Database, Smartphone } from 'lucide-react';

export const TechSpecs: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950 border-b border-white/10 relative overflow-hidden">
      
      {/* Background Grid Blueprint */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
      
      <div className="px-4 md:px-12 max-w-[90rem] mx-auto relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
           <div>
               <div className="text-neon-acid font-mono text-xs uppercase tracking-widest mb-4">
                   // Technical Blueprint
               </div>
               <h2 className="text-4xl md:text-5xl font-serif font-bold text-white uppercase">
                   Архитектура
               </h2>
           </div>
           <div className="text-right">
               <div className="text-4xl font-mono text-white font-bold">100<span className="text-zinc-600 text-lg">/100</span></div>
               <div className="text-zinc-500 text-xs uppercase tracking-widest">Google PageSpeed Score</div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Core Stack */}
            <div className="border border-white/10 bg-black p-8">
                <div className="flex items-center gap-3 mb-6 text-white">
                    <Database size={20} className="text-neon-acid"/>
                    <h3 className="font-mono text-sm uppercase tracking-widest">Core Stack</h3>
                </div>
                <ul className="space-y-4 font-mono text-sm text-zinc-400">
                    <li className="flex justify-between border-b border-white/5 pb-2">
                        <span>Frontend</span>
                        <span className="text-white">Next.js 14 / React</span>
                    </li>
                    <li className="flex justify-between border-b border-white/5 pb-2">
                        <span>Styling</span>
                        <span className="text-white">Tailwind CSS</span>
                    </li>
                    <li className="flex justify-between border-b border-white/5 pb-2">
                        <span>Animation</span>
                        <span className="text-white">GSAP / Framer Motion</span>
                    </li>
                    <li className="flex justify-between pt-2">
                        <span>3D Engine</span>
                        <span className="text-white">Three.js / WebGL</span>
                    </li>
                </ul>
            </div>

            {/* Performance */}
            <div className="border border-white/10 bg-black p-8">
                <div className="flex items-center gap-3 mb-6 text-white">
                    <Zap size={20} className="text-neon-acid"/>
                    <h3 className="font-mono text-sm uppercase tracking-widest">Performance</h3>
                </div>
                <ul className="space-y-4 font-mono text-sm text-zinc-400">
                    <li className="flex justify-between border-b border-white/5 pb-2">
                        <span>Load Time</span>
                        <span className="text-white">&lt; 0.5s</span>
                    </li>
                    <li className="flex justify-between border-b border-white/5 pb-2">
                        <span>Optimization</span>
                        <span className="text-white">WebP / Lazy Load</span>
                    </li>
                    <li className="flex justify-between border-b border-white/5 pb-2">
                        <span>Global CDN</span>
                        <span className="text-white">Vercel Edge</span>
                    </li>
                    <li className="flex justify-between pt-2">
                        <span>SEO</span>
                        <span className="text-white">Server-Side Rendering</span>
                    </li>
                </ul>
            </div>

            {/* Security & Scale */}
            <div className="border border-white/10 bg-black p-8">
                <div className="flex items-center gap-3 mb-6 text-white">
                    <Shield size={20} className="text-neon-acid"/>
                    <h3 className="font-mono text-sm uppercase tracking-widest">Security & Scale</h3>
                </div>
                <ul className="space-y-4 font-mono text-sm text-zinc-400">
                    <li className="flex justify-between border-b border-white/5 pb-2">
                        <span>Protection</span>
                        <span className="text-white">DDoS Mitigation</span>
                    </li>
                    <li className="flex justify-between border-b border-white/5 pb-2">
                        <span>SSL</span>
                        <span className="text-white">TLS 1.3 Encryption</span>
                    </li>
                    <li className="flex justify-between border-b border-white/5 pb-2">
                        <span>Uptime</span>
                        <span className="text-white">99.99% SLA</span>
                    </li>
                    <li className="flex justify-between pt-2">
                        <span>Scalability</span>
                        <span className="text-white">Auto-Scaling</span>
                    </li>
                </ul>
            </div>

        </div>

        <div className="mt-8 p-4 border border-white/10 bg-zinc-900/30 font-mono text-xs text-zinc-500 uppercase flex items-center gap-4">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
             <span>System Architecture Status: Optimized for High Load</span>
        </div>

      </div>
    </section>
  );
};