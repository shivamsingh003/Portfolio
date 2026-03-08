const WireframeSphere = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
    <div className="animate-sphere" style={{ opacity: 0.12, filter: 'blur(1.5px)' }}>
      <svg width="700" height="700" viewBox="0 0 700 700" fill="none">
        {/* Soft glow filter */}
        <defs>
          <filter id="sphereGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#sphereGlow)">
          {/* Horizontal circles */}
          {[0.2, 0.4, 0.6, 0.8, 1].map((r, i) => (
            <ellipse
              key={`h${i}`}
              cx="350" cy="350"
              rx={320 * r} ry={320 * r * 0.28}
              stroke="hsl(183 100% 50%)"
              strokeWidth="0.5"
              opacity={0.3 + i * 0.08}
            />
          ))}
          {/* Vertical circles */}
          {[0, 30, 60, 90, 120, 150].map((deg, i) => (
            <ellipse
              key={`v${i}`}
              cx="350" cy="350"
              rx={90} ry={320}
              stroke="hsl(183 100% 50%)"
              strokeWidth="0.4"
              opacity={0.2}
              transform={`rotate(${deg} 350 350)`}
            />
          ))}
          {/* Outer circle */}
          <circle cx="350" cy="350" r="320" stroke="hsl(183 100% 50%)" strokeWidth="0.6" opacity="0.4" />
          {/* Inner glow circle */}
          <circle cx="350" cy="350" r="160" stroke="hsl(270 100% 65%)" strokeWidth="0.3" opacity="0.15" strokeDasharray="4 8" />
        </g>
      </svg>
    </div>
  </div>
);

export default WireframeSphere;
