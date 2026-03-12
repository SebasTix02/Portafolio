import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { personalInfo, skills, projects, experiences, education, certifications } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';

export default function Terminal() {
  const [history, setHistory] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isBooting, setIsBooting] = useState(true);
  const [showInput, setShowInput] = useState(false);
  
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  
  const { lang } = useLanguage();

  // Boot sequence
  useEffect(() => {
    const bootSequence = [
      { text: 'Initializing portfolio v2.0...          [████████████] 100%', delay: 400 },
      { text: 'Loading profile data...                 OK', delay: 800 },
      { text: 'Mounting components...                  OK', delay: 1200 },
      { text: "Welcome to Mateo's interactive portfolio", delay: 1600 },
      { text: "Type 'help' to see available commands.", delay: 2000 },
      { text: '─────────────────────────────────────────', delay: 2400 },
    ];

    let timeouts = [];

    // Start boot sequence after 500ms
    const startTimeout = setTimeout(() => {
      bootSequence.forEach((item, index) => {
        const timeout = setTimeout(() => {
          setHistory(prev => [...prev, { type: 'system', output: item.text }]);
          if (index === bootSequence.length - 1) {
            setIsBooting(false);
            setShowInput(true);
          }
        }, item.delay);
        timeouts.push(timeout);
      });
    }, 500);

    return () => {
      clearTimeout(startTimeout);
      timeouts.forEach(clearTimeout);
    };
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history, isBooting, inputValue]);

  // Command handlers
  const handleCommand = (cmd) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return null;

    setCmdHistory(prev => [...prev, trimmedCmd]);
    setHistoryIndex(-1);

    const args = trimmedCmd.split(' ');
    const baseCmd = args[0].toLowerCase();

    let output = null;

    if (baseCmd === 'clear') {
      setHistory([]);
      return;
    }

    switch (baseCmd) {
      case 'help':
        output = (
          <div className="flex flex-col gap-1">
            <div className="text-[var(--text-primary)]">Available commands:</div>
            <div className="grid grid-cols-[200px_1fr] gap-2 ml-4">
              <span className="text-accent">whoami</span><span>→ About Mateo</span>
              <span className="text-accent">mateo --skills</span><span>→ Tech stack overview</span>
              <span className="text-accent">mateo --skills --category</span><span>→ Filter by [languages|frameworks|databases|tools]</span>
              <span className="text-accent">mateo --projects</span><span>→ All projects</span>
              <span className="text-accent">mateo --projects --filter</span><span>→ Filter by type [ml|web|geo|iot]</span>
              <span className="text-accent">mateo --experience</span><span>→ Work history</span>
              <span className="text-accent">mateo --education</span><span>→ Academic background</span>
              <span className="text-accent">mateo --contact</span><span>→ Contact information</span>
              <span className="text-accent">mateo --certs</span><span>→ Certifications</span>
              <span className="text-accent">clear</span><span>→ Clear terminal</span>
              <span className="text-accent">ls</span><span>→ List all sections</span>
              <span className="text-accent">cd &lt;section&gt;</span><span>→ Navigate to section</span>
              <span className="text-accent">echo &lt;text&gt;</span><span>→ Print text</span>
              <span className="text-accent">date</span><span>→ Current date</span>
            </div>
          </div>
        );
        break;

      case 'whoami':
        output = (
          <div className="border border-[var(--border)] rounded px-4 py-3 inline-block bg-[var(--bg-secondary)]/50">
            <div className="font-bold text-accent mb-1">{personalInfo.name} {personalInfo.lastName}</div>
            <div>{typeof personalInfo.role === 'object' ? personalInfo.role[lang] : personalInfo.role}</div>
            <div>📍 {personalInfo.location}</div>
            <div>🎓 Ingeniero de Software — UTA (9.2/10)</div>
            <div>📚 Máster en BI & Big Data — IEP (En progreso)</div>
            <div>🏆 2do Lugar Hatunsoft 2023</div>
          </div>
        );
        break;

      case 'mateo':
        if (args[1] === '--skills') {
          if (args[2] === '--category' && args[3]) {
            const cat = args[3].toLowerCase();
            output = (
              <div>
                <div className="mb-2">Category: {cat}</div>
                {skills.map(group => {
                  const groupName = typeof group.category === 'object' ? group.category.en.toLowerCase() : group.category.toLowerCase();
                  if (groupName.includes(cat) || cat.includes(groupName.split(' ')[0])) {
                    return group.items.map(skill => (
                      <div key={skill.name} className="flex gap-4">
                        <span className="w-24 text-[var(--text-primary)]">{skill.name}</span>
                        <span className="text-accent">{'█'.repeat(Math.round(skill.level / 5))}{'░'.repeat(20 - Math.round(skill.level / 5))}</span>
                        <span className="w-12 text-right">{skill.level}%</span>
                      </div>
                    ));
                  }
                  return null;
                })}
              </div>
            );
          } else {
            output = (
              <div className="flex flex-col gap-1">
                <div className="flex gap-4"><span className="w-32">LANGUAGES</span><span className="text-accent">██████████████████░░</span><span>90%</span></div>
                <div className="flex gap-4"><span className="w-32">FRAMEWORKS</span><span className="text-accent">█████████████████░░░</span><span>85%</span></div>
                <div className="flex gap-4"><span className="w-32">DATABASES</span><span className="text-accent">████████████████░░░░</span><span>80%</span></div>
                <div className="flex gap-4"><span className="w-32">BI & TOOLS</span><span className="text-accent">███████████████░░░░░</span><span>75%</span></div>
                <div className="mt-2 text-[var(--text-muted)]">Top skill: Python (90%) | Most used: React + PostgreSQL</div>
              </div>
            );
          }
        } else if (args[1] === '--projects') {
          if (args[2] === '--filter' && args[3]) {
            const filter = args[3].toLowerCase();
            output = (
              <div className="flex flex-col gap-3">
                <div className="text-[var(--text-muted)]">Filtered by: {filter}</div>
                {projects.filter(p => p.type.toLowerCase().includes(filter) || p.stack.some(s => s.toLowerCase() === filter)).map(p => (
                  <div key={p.id} className="border border-[var(--border)] p-3 rounded bg-[var(--bg-secondary)]/50">
                    <div className="text-accent font-bold">[{p.id.toString().padStart(2, '0')}] {typeof p.title === 'string' ? p.title : p.title[lang]}</div>
                    <div className="text-sm text-[var(--text-muted)]">Stack: {p.stack.join(' · ')}</div>
                  </div>
                ))}
              </div>
            );
          } else {
            output = (
              <div className="flex flex-col gap-1">
                <div className="grid grid-cols-[30px_1fr_60px_80px] gap-2 border-b border-[var(--border)] pb-2 mb-2 font-bold text-[var(--text-primary)]">
                  <span>ID</span><span>PROJECT</span><span>YEAR</span><span>TYPE</span>
                </div>
                {projects.map(p => (
                  <div key={p.id} className="grid grid-cols-[30px_1fr_60px_80px] gap-2">
                    <span className="text-accent">{p.id.toString().padStart(2, '0')}</span>
                    <span className="truncate">{typeof p.title === 'string' ? p.title : p.title[lang]}</span>
                    <span>{typeof p.date === 'string' ? p.date.split(' ').pop() : p.date[lang].split(' ').pop()}</span>
                    <span>{p.type}</span>
                  </div>
                ))}
                <div className="mt-2 text-[var(--text-muted)]">Use: mateo --projects --filter [type]</div>
              </div>
            );
          }
        } else if (args[1] === '--experience') {
          output = (
            <div className="flex flex-col gap-4">
              <div className="text-[var(--text-primary)]">Work Experience Timeline:</div>
              {experiences.map(exp => (
                <div key={exp.id} className="flex gap-4">
                  <div className="font-bold text-accent">{typeof exp.period === 'string' ? exp.period.substring(0,4) : exp.period[lang].substring(0,4)} ──►</div>
                  <div>
                    <div className="font-bold">{exp.company}</div>
                    <div className="text-[var(--text-primary)] text-sm">{typeof exp.role === 'string' ? exp.role : exp.role[lang]}</div>
                    <ul className="list-disc pl-4 mt-1 text-sm text-[var(--text-muted)]">
                      {(typeof exp.description === 'object' && Array.isArray(exp.description[lang]) ? exp.description[lang] : []).map((desc, i) => (
                        <li key={i}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          );
        } else if (args[1] === '--contact') {
          output = (
            <div className="border border-[var(--border)] rounded px-4 py-3 inline-block bg-[var(--bg-secondary)]/50">
              <div className="flex items-center gap-3"><span>📧</span> <span>{personalInfo.email}</span></div>
              <div className="flex items-center gap-3"><span>📱</span> <span>{personalInfo.phone}</span></div>
              <div className="flex items-center gap-3"><span>💼</span> <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline break-all">LinkedIn</a></div>
              <div className="flex items-center gap-3"><span>💻</span> <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline break-all">GitHub</a></div>
              <div className="flex items-center gap-3 mt-1"><span>📍</span> <span>{personalInfo.location}</span></div>
            </div>
          );
        } else if (args[1] === '--certs') {
          output = (
            <div className="flex flex-col gap-2">
              <div className="text-[var(--text-primary)]">Certifications (sorted by date):</div>
              {certifications.map(cert => (
                <div key={cert.name} className="flex gap-2 text-sm justify-between">
                  <span className="w-16">[{cert.date.match(/\d{4}/)?.[0] || '2025'}]</span>
                  <span className="flex-1 text-[var(--text-primary)]">{cert.name}</span>
                  <span className="text-[var(--text-muted)] line-clamp-1">{cert.issuer}</span>
                  <span className="text-accent hidden sm:inline">★★★★★</span>
                </div>
              ))}
            </div>
          );
        } else if (args[1] === '--education') {
            output = (
               <div className="flex flex-col gap-3">
               {education.map(edu => (
                <div key={edu.id} className="flex gap-4">
                  <div className="font-bold text-accent">{typeof edu.period === 'string' ? edu.period.substring(0,4) : edu.period[lang].substring(0,4)} ──►</div>
                  <div>
                    <div className="font-bold">{edu.institution}</div>
                    <div className="text-[var(--text-primary)] text-sm">{typeof edu.degree === 'string' ? edu.degree : edu.degree[lang]}</div>
                  </div>
                </div>
              ))}
              </div>
            );
        } else {
          output = `mateo: unrecognized argument '${args[1] || ''}'`;
        }
        break;

      case 'ls':
        output = (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-accent">
            <span>drwxr-xr-x about/</span>
            <span>drwxr-xr-x skills/</span>
            <span>drwxr-xr-x experience/</span>
            <span>drwxr-xr-x projects/</span>
            <span>drwxr-xr-x education/</span>
            <span>drwxr-xr-x contact/</span>
            <span className="text-[var(--text-primary)]">-rw-r--r-- README.md</span>
            <span className="text-[var(--text-primary)]">-rw-r--r-- cv.pdf</span>
          </div>
        );
        break;
      
      case 'cd':
        if (!args[1]) {
          output = '';
        } else {
          const section = args[1].toLowerCase().replace('/', '');
          const validSections = ['about', 'skills', 'experience', 'projects', 'education', 'contact'];
          if (validSections.includes(section)) {
            output = `Navigating to ${section}...`;
            // Trigger smooth scroll using DOM manipulation instead of react-scroll here, 
            // since we are deeply nested. Or simple window.location.hash.
            const el = document.getElementById(section === 'about' ? 'sobre-mi' : 
                       section === 'skills' ? 'habilidades' : 
                       section === 'experience' ? 'experiencia' : 
                       section === 'projects' ? 'proyectos' : 
                       section === 'education' ? 'educacion' : 
                       section === 'contact' ? 'contacto' : section);
            if (el) setTimeout(() => window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' }), 500);
          } else {
            output = `cd: no such file or directory: ${args[1]}`;
          }
        }
        break;

      case 'date':
        output = new Date().toLocaleString(lang === 'es' ? 'es-ES' : 'en-US');
        break;

      case 'echo':
        output = <span className="text-accent">{args.slice(1).join(' ')}</span>;
        break;

      default:
        output = (
          <div>
            <span className="text-red-400">command not found:</span> {baseCmd}
            <br />
            Type <span className="text-accent">'help'</span> for available commands.
          </div>
        );
        break;
    }

    setHistory(prev => [
      ...prev,
      { type: 'input', cmd: trimmedCmd },
      ...(output ? [{ type: 'output', output }] : [])
    ]);

  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(inputValue);
      setInputValue('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const newIndex = historyIndex + 1 < cmdHistory.length ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setInputValue(cmdHistory[cmdHistory.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInputValue(cmdHistory[cmdHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputValue('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Basic autocomplete for 'mateo '
      if (inputValue.startsWith('mat') && inputValue !== 'mateo ') {
        setInputValue('mateo ');
      }
    }
  };

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 2, ease: "easeOut" }}
      className="w-full max-w-[580px] h-[320px] rounded-xl overflow-hidden shadow-[0_25px_50px_rgba(0,0,0,0.5)] border border-indigo-500/30 flex flex-col font-mono text-sm group"
      // the terminal is ALWAYS dark, #1C1C1E or #0D1117 (let's use #0D1117)
      style={{ backgroundColor: '#0D1117', color: '#E6EDF3' }}
      onClick={focusInput}
    >
      {/* Mac OS Header */}
      <div className="h-10 bg-black/60 backdrop-blur flex items-center px-4 border-b border-white/5 relative shrink-0">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-50">
          <span className="text-xs">mateo@portfolio:~$</span>
        </div>
      </div>

      {/* Terminal Body */}
      <div 
        ref={containerRef}
        className="flex-1 p-4 overflow-y-auto scrollbar-hide text-left flex flex-col gap-1.5"
      >
        {history.map((item, i) => (
          <div key={i} className="break-words">
            {item.type === 'system' && (
              <span className="text-[var(--text-muted)] opacity-80">{item.output}</span>
            )}
            {item.type === 'input' && (
              <div className="flex items-start gap-2">
                <span className="text-emerald-400 shrink-0">mateo@portfolio:~$</span>
                <span>{item.cmd}</span>
              </div>
            )}
            {item.type === 'output' && (
              <div className="text-slate-300 ml-0">
                {item.output}
              </div>
            )}
          </div>
        ))}

        {showInput && (
          <div className="flex items-center gap-2 mt-1">
            <span className="text-emerald-400 shrink-0">mateo@portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              className="flex-1 bg-transparent outline-none border-none text-[#E6EDF3] caret-indigo-500"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck="false"
              autoComplete="off"
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}
