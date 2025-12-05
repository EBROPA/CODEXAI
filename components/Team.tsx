import React from 'react';

const team = [
  { name: "ALEX VOID", role: "Creative Director" },
  { name: "SARAH GLITCH", role: "Lead Developer" },
  { name: "MAXIMUS", role: "3D Artist" },
  { name: "KATE NOISE", role: "UX Researcher" },
  { name: "DMITRY CODE", role: "Backend Architect" }
];

export const Team: React.FC = () => {
  return (
    <section className="py-32 bg-void relative border-t border-white/10">
      <div className="px-4 md:px-12 max-w-[90rem] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
           <h2 className="text-6xl md:text-8xl font-serif font-bold text-white uppercase tracking-tighter">
             Команда <br/><span className="text-zinc-600">Credits</span>
           </h2>
           <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest max-w-md text-right mt-8 md:mt-0">
             Люди, которые превращают кофеин в цифровые шедевры. Безликие корпорации мертвы. Мы — живые художники.
           </p>
        </div>

        <div className="border-t border-white/20">
           {team.map((member, idx) => (
              <div 
                key={idx} 
                className="group flex items-center justify-between py-8 border-b border-white/10 hover:bg-white hover:px-8 transition-all duration-300 cursor-none"
              >
                 <span className="text-3xl md:text-5xl font-serif text-zinc-400 group-hover:text-black transition-colors">
                    {member.name}
                 </span>
                 <div className="flex items-center gap-4">
                    <span className="font-mono text-xs uppercase text-neon-acid group-hover:text-black transition-colors">
                       {member.role}
                    </span>
                    <div className="w-2 h-2 bg-neon-acid rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 </div>
              </div>
           ))}
        </div>
      </div>
    </section>
  );
};