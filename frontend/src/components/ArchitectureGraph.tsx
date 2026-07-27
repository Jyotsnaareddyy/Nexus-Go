"use client";
import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import ForceGraph2D with SSR disabled since it uses canvas
const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), { ssr: false });

export default function ArchitectureGraph({ repoId }: { repoId: number }) {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });

  useEffect(() => {
    // In a real app, this fetches from /api/repository/{repoId}/architecture
    // Using mock data representing our own backend structure for visual demonstration
    const mockData = {
      nodes: [
        { id: 'main', name: "main.py", group: 1, val: 20 },
        { id: 'models', name: "models.py", group: 2, val: 15 },
        { id: 'scanner', name: "core/scanner.py", group: 3, val: 10 },
        { id: 'ast_parser', name: "core/ast_parser.py", group: 3, val: 10 },
        { id: 'graph', name: "core/graph.py", group: 4, val: 12 },
        { id: 'fastapi', name: "fastapi (lib)", group: 5, val: 8 },
        { id: 'sqlalchemy', name: "sqlalchemy (lib)", group: 5, val: 8 },
      ],
      links: [
        { source: 'main', target: 'models' },
        { source: 'main', target: 'scanner' },
        { source: 'main', target: 'ast_parser' },
        { source: 'main', target: 'graph' },
        { source: 'main', target: 'fastapi' },
        { source: 'models', target: 'sqlalchemy' },
        { source: 'ast_parser', target: 'graph' },
      ]
    };
    
    setGraphData(mockData as any);

    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight || 500
        });
      }
    };
    
    // Initial size update and listener
    setTimeout(updateDimensions, 100); // Wait for render
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [repoId]);

  return (
    <div ref={containerRef} className="w-full h-[500px] rounded-xl overflow-hidden border border-neutral-800 bg-neutral-950/80 shadow-inner relative">
      <div className="absolute top-4 left-4 z-10 bg-neutral-900/80 px-3 py-1.5 rounded-lg border border-neutral-700 backdrop-blur text-sm text-neutral-300 shadow-lg">
        Interactive Architecture Map
      </div>
      <ForceGraph2D
        width={dimensions.width}
        height={dimensions.height}
        graphData={graphData}
        nodeLabel="name"
        nodeColor={(node: any) => {
          const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#64748b'];
          return colors[node.group % colors.length];
        }}
        linkColor={() => 'rgba(255,255,255,0.15)'}
        nodeRelSize={6}
        backgroundColor="transparent"
        linkDirectionalParticles={2}
        linkDirectionalParticleSpeed={0.005}
      />
    </div>
  );
}
