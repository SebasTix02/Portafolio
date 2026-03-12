import { useEffect, useRef, useState, useMemo } from 'react';
import * as d3 from 'd3';
import { motion, AnimatePresence } from 'framer-motion';
import { skillNodes, skillLinks, projects } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

const width = 800;
const height = 600;

export default function SkillGraph() {
  const svgRef = useRef(null);
  const containerRef = useRef(null);
  const { t, lang } = useLanguage();
  const { theme } = useTheme();

  const [hoveredNode, setHoveredNode] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = useMemo(() => {
    const cats = new Set(skillNodes.map(n => n.category));
    return ['all', ...Array.from(cats)];
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove(); // Clear previous on remount/theme change

    const isDark = theme === 'dark';
    const textColor = isDark ? '#F1F5F9' : '#0F0F1A';
    const mutedColor = isDark ? '#475569' : '#9CA3AF';
    const linkColorDefault = isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)';
    const linkColorActive = '#6366F1'; // Indigo

    // Clone data so D3 can mutate it
    const nodes = skillNodes.map(d => ({ ...d }));
    const links = skillLinks.map(d => ({ ...d }));

    const getRadius = (level) => ((level / 100) * 20) + 10;

    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id(d => d.id).distance(100).strength(0.5))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(d => getRadius(d.level) + 10));

    // Links
    const link = svg.append('g')
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', linkColorDefault)
      .attr('stroke-width', 1.5)
      .attr('stroke-opacity', 0.6);

    // Nodes container
    const node = svg.append('g')
      .selectAll('g')
      .data(nodes)
      .join('g')
      .call(d3.drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended))
      .on('dblclick', dblclicked);

    // Node circles pulsing ring (hidden by default)
    node.append('circle')
      .attr('class', 'pulse-ring')
      .attr('r', d => getRadius(d.level) + 4)
      .attr('fill', 'none')
      .attr('stroke', d => d.color)
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '4,4')
      .attr('opacity', 0);

    // Node circles
    node.append('circle')
      .attr('class', 'main-node')
      .attr('r', d => getRadius(d.level))
      .attr('fill', d => d.color)
      .attr('stroke', d => `${d.color}60`) // darker/lighter border
      .attr('stroke-width', 2)
      .style('cursor', 'grab');

    // Node labels
    node.append('text')
      .attr('dy', d => getRadius(d.level) + 16)
      .attr('text-anchor', 'middle')
      .text(d => d.id)
      .attr('fill', textColor)
      .style('font-family', 'JetBrains Mono, monospace')
      .style('font-size', '11px')
      .style('pointer-events', 'none')
      .style('text-shadow', isDark ? '0 1px 3px rgba(0,0,0,0.8)' : '0 1px 3px rgba(255,255,255,0.8)');

    // Hover interactions
    node.on('mouseenter', (event, d) => {
      setHoveredNode(d);
      
      // Highlight connected links
      link
        .attr('stroke', l => (l.source.id === d.id || l.target.id === d.id) ? linkColorActive : linkColorDefault)
        .attr('stroke-width', l => (l.source.id === d.id || l.target.id === d.id) ? 2 : 1.5)
        .attr('stroke-opacity', l => (l.source.id === d.id || l.target.id === d.id) ? 1 : 0.15);

      // Dim unconnected nodes
      const connectedEdges = links.filter(l => l.source.id === d.id || l.target.id === d.id);
      const connectedNodeIds = new Set(connectedEdges.flatMap(l => [l.source.id, l.target.id]));
      node.style('opacity', n => connectedNodeIds.has(n.id) ? 1 : 0.1);

      // Animate node
      const currentGroup = d3.select(event.currentTarget);
      currentGroup.select('.main-node')
        .transition().duration(200)
        .attr('transform', 'scale(1.2)');
        
      // Show pulse ring with infinite rotation
      const pulseRing = currentGroup.select('.pulse-ring');
      pulseRing.attr('opacity', 0.8)
        .interrupt('rotation') // Stop any existing loop
        .attr('transform', 'rotate(0)'); // Reset

      function loopRotation() {
        pulseRing.transition('rotation').duration(2000).ease(d3.easeLinear)
          .attrTween("transform", () => d3.interpolateString("rotate(0)", "rotate(360)"))
          .on("end", loopRotation);
      }
      loopRotation();
    })
    .on('mousemove', (event) => {
      if (window.innerWidth < 768) return; // Ignore mousemove on mobile

      const rect = containerRef.current.getBoundingClientRect();
      let xPos = event.clientX - rect.left + 15;
      let yPos = event.clientY - rect.top + 15;

      // Prevent tooltip boundary overflow (~260px width, ~220px max height)
      if (xPos + 260 > rect.width) xPos = event.clientX - rect.left - 275; // Flip left
      if (yPos + 220 > rect.height) yPos = event.clientY - rect.top - 235; // Flip up

      setTooltipPos({
        x: xPos,
        y: yPos
      });
    })
    .on('mouseleave', (event) => {
      setHoveredNode(null);

      // Apply category filter if active, otherwise reset all
      if (activeCategory === 'all') {
        link.attr('stroke', linkColorDefault).attr('stroke-width', 1.5).attr('stroke-opacity', 0.6);
        node.style('opacity', 1);
      } else {
        node.style('opacity', n => n.category === activeCategory ? 1 : 0.1);
        link.attr('stroke', linkColorDefault).attr('stroke-width', 1.5)
            .attr('stroke-opacity', l => (l.source.category === activeCategory && l.target.category === activeCategory) ? 0.6 : 0.1);
      }

      const currentGroup = d3.select(event.currentTarget);
      currentGroup.select('.main-node')
        .transition().duration(200)
        .attr('transform', 'scale(1)');
        
      currentGroup.select('.pulse-ring')
        .interrupt('rotation')
        .transition().duration(200).attr('opacity', 0);
    });

    // Update positions on tick
    simulation.on('tick', () => {
      // Bounding box constraint
      nodes.forEach(d => {
        const r = getRadius(d.level);
        d.x = Math.max(r, Math.min(width - r, d.x));
        d.y = Math.max(r, Math.min(height - r, d.y));
      });

      link
        .attr('x1', d => d.source.x)
        .attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x)
        .attr('y2', d => d.target.y);

      node.attr('transform', d => `translate(${d.x},${d.y})`);
    });

    // Filtering logic
    if (activeCategory !== 'all') {
      node.style('opacity', n => n.category === activeCategory ? 1 : 0.1);
      link.attr('stroke-opacity', l => (l.source.category === activeCategory && l.target.category === activeCategory) ? 0.6 : 0.1);
    }

    // Drag functions
    function dragstarted(event, d) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
      d3.select(this).select('.main-node').style('cursor', 'grabbing');
    }

    function dragged(event, d) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event, d) {
      if (!event.active) simulation.alphaTarget(0);
      d3.select(this).select('.main-node').style('cursor', 'grab');
    }
    
    function dblclicked(event, d) {
      delete d.fx;
      delete d.fy;
      simulation.alpha(1).restart();
    }

    return () => simulation.stop();
  }, [theme, activeCategory]);

  const getProjectsWithSkill = (skillId) => {
    return projects.filter(p => p.stack.includes(skillId));
  };

  return (
    <div className="w-full flex-col items-center">
      {/* Category filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all capitalize border ${
              activeCategory === cat 
                ? 'bg-accent text-white border-accent' 
                : 'bg-transparent text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-hover)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div ref={containerRef} className="relative w-full max-w-[800px] h-[600px] mx-auto rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)] overflow-hidden shadow-inner cursor-crosshair">
        
        {/* Helper instructions */}
        <div className="absolute top-4 left-4 text-[10px] font-mono text-[var(--text-muted)] opacity-60 pointer-events-none select-none">
          Drag nodes to pin <br/> Double click to unpin
        </div>

        <svg
          ref={svgRef}
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full"
        />

        <AnimatePresence>
          {hoveredNode && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className="absolute md:pointer-events-none bg-[var(--bg-primary)]/90 backdrop-blur-md border border-[var(--border)] shadow-xl p-4 md:rounded-xl md:w-64 z-50 overflow-hidden 
                         /* MOBILE STYLES: Fixed to bottom of screen/container */
                         bottom-0 left-0 right-0 w-full rounded-t-xl
                         /* DESKTOP STYLES: Flow according to mouse */
                         md:bottom-auto md:right-auto"
              style={
                window.innerWidth >= 768 
                  ? { left: tooltipPos.x, top: tooltipPos.y } 
                  : {} // On mobile, rely on Tailwind bottom-0 left-0 right-0
              }
            >
              {/* Colored top bar */}
              <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: hoveredNode.color }} />
              
              <div className="flex items-center justify-between mb-2 mt-1">
                <span className="font-bold text-lg text-[var(--text-primary)]">{hoveredNode.id}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--bg-tertiary)] uppercase text-[var(--text-muted)] border border-[var(--border)]">
                  {hoveredNode.category}
                </span>
              </div>
              
              <div className="w-full bg-[var(--bg-tertiary)] h-1.5 rounded-full mb-4 overflow-hidden">
                <div 
                  className="h-full rounded-full" 
                  style={{ width: `${hoveredNode.level}%`, backgroundColor: hoveredNode.color }}
                />
              </div>

              <span className="text-xs font-medium text-[var(--text-secondary)] mb-2 block">
                {lang === 'es' ? 'Proyectos donde se utilizó:' : 'Used in projects:'}
              </span>
              
              <div className="flex flex-col gap-1.5">
                {getProjectsWithSkill(hoveredNode.id).map(p => (
                  <div key={p.id} className="text-[11px] text-[var(--text-muted)] flex items-center gap-1.5 bg-[var(--bg-secondary)] px-2 py-1 rounded">
                     <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                     {typeof p.title === 'object' ? p.title[lang] : p.title}
                  </div>
                ))}
                {getProjectsWithSkill(hoveredNode.id).length === 0 && (
                  <div className="text-[11px] text-[var(--text-muted)] italic">
                    {lang === 'es' ? 'Interés / Estudio continuo' : 'Interest / Continuous study'}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
