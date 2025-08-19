import React from 'react';

// Logo Followers animé
export const FollowersLogo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <div className={`${className} relative group`}>
    <svg 
      viewBox="0 0 100 100" 
      className="w-full h-full animate-pulse group-hover:animate-none"
      style={{ filter: 'drop-shadow(0 0 8px #00FFFF)' }}
    >
      {/* Cercle principal avec effet de pulsation */}
      <circle 
        cx="50" 
        cy="35" 
        r="15" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2"
        className="animate-matrix-pulse"
      />
      
      {/* Corps principal */}
      <path 
        d="M35 50 Q35 45 40 45 L60 45 Q65 45 65 50 L65 75 Q65 80 60 80 L40 80 Q35 80 35 75 Z" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2"
        className="animate-matrix-glow"
      />
      
      {/* Followers satellites */}
      <g className="animate-energy-particles">
        <circle cx="25" cy="25" r="6" fill="currentColor" opacity="0.7">
          <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="75" cy="25" r="6" fill="currentColor" opacity="0.7">
          <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="20" cy="60" r="5" fill="currentColor" opacity="0.6">
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="80" cy="60" r="5" fill="currentColor" opacity="0.6">
          <animate attributeName="opacity" values="0.8;0.3;0.8" dur="1.5s" repeatCount="indefinite" />
        </circle>
      </g>
      
      {/* Lignes de connexion animées */}
      <g stroke="currentColor" strokeWidth="1" opacity="0.5">
        <line x1="31" y1="31" x2="44" y2="44" className="animate-matrix-border-scan">
          <animate attributeName="stroke-dasharray" values="0,20;10,10;0,20" dur="3s" repeatCount="indefinite" />
        </line>
        <line x1="69" y1="31" x2="56" y2="44" className="animate-matrix-border-scan">
          <animate attributeName="stroke-dasharray" values="10,10;0,20;10,10" dur="3s" repeatCount="indefinite" />
        </line>
        <line x1="25" y1="54" x2="40" y2="54" className="animate-matrix-border-scan">
          <animate attributeName="stroke-dasharray" values="0,15;7,8;0,15" dur="2.5s" repeatCount="indefinite" />
        </line>
        <line x1="75" y1="54" x2="60" y2="54" className="animate-matrix-border-scan">
          <animate attributeName="stroke-dasharray" values="7,8;0,15;7,8" dur="2.5s" repeatCount="indefinite" />
        </line>
      </g>
      
      {/* Effet de scan Matrix */}
      <rect x="0" y="0" width="100" height="2" fill="url(#scanGradient)" opacity="0.8">
        <animateTransform 
          attributeName="transform" 
          type="translate" 
          values="0,-2;0,100;0,-2" 
          dur="4s" 
          repeatCount="indefinite"
        />
      </rect>
      
      {/* Définition du gradient pour l'effet de scan */}
      <defs>
        <linearGradient id="scanGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="50%" stopColor="currentColor" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
    </svg>
    
    {/* Particules d'énergie autour du logo */}
    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-energy-particles"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            animationDelay: `${i * 0.2}s`,
            animationDuration: `${1.5 + Math.random() * 0.5}s`,
            boxShadow: '0 0 4px #00FFFF'
          }}
        />
      ))}
    </div>
  </div>
);

// Logo Robot animé
export const RobotLogo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <div className={`${className} relative group`}>
    <svg 
      viewBox="0 0 100 100" 
      className="w-full h-full animate-matrix-glow group-hover:animate-matrix-warp"
      style={{ filter: 'drop-shadow(0 0 8px #FF0041)' }}
    >
      {/* Antennes */}
      <g stroke="currentColor" strokeWidth="2" fill="none">
        <line x1="35" y1="15" x2="35" y2="5">
          <animate attributeName="stroke-opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
        </line>
        <line x1="65" y1="15" x2="65" y2="5">
          <animate attributeName="stroke-opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite" />
        </line>
        <circle cx="35" cy="5" r="2" fill="currentColor">
          <animate attributeName="fill-opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="65" cy="5" r="2" fill="currentColor">
          <animate attributeName="fill-opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite" />
        </circle>
      </g>
      
      {/* Tête du robot */}
      <rect 
        x="25" 
        y="15" 
        width="50" 
        height="35" 
        rx="8" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2"
        className="animate-matrix-pulse"
      />
      
      {/* Yeux avec effet de scan */}
      <g>
        <circle cx="38" cy="30" r="4" fill="currentColor">
          <animate attributeName="fill-opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="62" cy="30" r="4" fill="currentColor">
          <animate attributeName="fill-opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
        </circle>
        
        {/* Rayons des yeux */}
        <g stroke="currentColor" strokeWidth="1" opacity="0.6">
          <line x1="42" y1="30" x2="48" y2="30">
            <animate attributeName="stroke-dasharray" values="0,6;3,3;0,6" dur="1s" repeatCount="indefinite" />
          </line>
          <line x1="52" y1="30" x2="58" y2="30">
            <animate attributeName="stroke-dasharray" values="3,3;0,6;3,3" dur="1s" repeatCount="indefinite" />
          </line>
        </g>
      </g>
      
      {/* Bouche/Interface */}
      <rect 
        x="40" 
        y="38" 
        width="20" 
        height="6" 
        rx="3" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1.5"
      >
        <animate attributeName="stroke-opacity" values="0.4;0.9;0.4" dur="3s" repeatCount="indefinite" />
      </rect>
      
      {/* Corps */}
      <rect 
        x="30" 
        y="50" 
        width="40" 
        height="30" 
        rx="5" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2"
        className="animate-matrix-glow"
      />
      
      {/* Interface centrale */}
      <rect 
        x="42" 
        y="58" 
        width="16" 
        height="10" 
        rx="2" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1"
      >
        <animate attributeName="stroke-opacity" values="0.3;0.8;0.3" dur="2.5s" repeatCount="indefinite" />
      </rect>
      
      {/* Lignes de code Matrix dans l'interface */}
      <g stroke="currentColor" strokeWidth="0.5" opacity="0.7">
        <line x1="44" y1="60" x2="56" y2="60">
          <animate attributeName="stroke-dasharray" values="0,12;6,6;0,12" dur="1.8s" repeatCount="indefinite" />
        </line>
        <line x1="44" y1="63" x2="52" y2="63">
          <animate attributeName="stroke-dasharray" values="4,4;0,8;4,4" dur="1.5s" repeatCount="indefinite" />
        </line>
        <line x1="46" y1="66" x2="56" y2="66">
          <animate attributeName="stroke-dasharray" values="0,10;5,5;0,10" dur="2s" repeatCount="indefinite" />
        </line>
      </g>
      
      {/* Bras */}
      <g stroke="currentColor" strokeWidth="2" fill="none">
        <line x1="25" y1="58" x2="15" y2="58" className="animate-matrix-pulse" />
        <line x1="75" y1="58" x2="85" y2="58" className="animate-matrix-pulse" />
        <circle cx="15" cy="58" r="3" fill="currentColor" opacity="0.8">
          <animate attributeName="fill-opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="85" cy="58" r="3" fill="currentColor" opacity="0.8">
          <animate attributeName="fill-opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
        </circle>
      </g>
      
      {/* Jambes */}
      <g stroke="currentColor" strokeWidth="2" fill="none">
        <line x1="40" y1="80" x2="40" y2="90" className="animate-matrix-pulse" />
        <line x1="60" y1="80" x2="60" y2="90" className="animate-matrix-pulse" />
        <rect x="35" y="90" width="10" height="5" rx="2" fill="currentColor" opacity="0.7" />
        <rect x="55" y="90" width="10" height="5" rx="2" fill="currentColor" opacity="0.7" />
      </g>
      
      {/* Effet de scan vertical */}
      <rect x="0" y="0" width="2" height="100" fill="url(#verticalScanGradient)" opacity="0.6">
        <animateTransform 
          attributeName="transform" 
          type="translate" 
          values="-2,0;100,0;-2,0" 
          dur="3s" 
          repeatCount="indefinite"
        />
      </rect>
      
      {/* Définition du gradient vertical */}
      <defs>
        <linearGradient id="verticalScanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="50%" stopColor="currentColor" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
    </svg>
    
    {/* Particules d'énergie Matrix autour du robot */}
    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-red-400 rounded-full animate-energy-particles"
          style={{
            left: `${5 + Math.random() * 90}%`,
            top: `${5 + Math.random() * 90}%`,
            animationDelay: `${i * 0.15}s`,
            animationDuration: `${1.2 + Math.random() * 0.6}s`,
            boxShadow: '0 0 4px #FF0041'
          }}
        />
      ))}
    </div>
    
    {/* Code Matrix flottant */}
    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-60 transition-opacity duration-700">
      {['01', '10', 'AI', 'X#'].map((code, i) => (
        <div
          key={i}
          className="absolute text-red-400/70 font-mono text-xs font-bold animate-matrix-rain"
          style={{
            left: `${10 + i * 20}%`,
            animationDelay: `${i * 0.3}s`,
            animationDuration: `${2 + Math.random() * 0.5}s`,
            textShadow: '0 0 4px #FF0041'
          }}
        >
          {code}
        </div>
      ))}
    </div>
  </div>
);