import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const WaveBackground: React.FC = () => {
  const wave1Ref = useRef(null);
  const wave2Ref = useRef(null);
  const wave3Ref = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      repeat: -1,
      yoyo: false,
    });

    // Animate x position for a horizontal drift
    tl.to(wave1Ref.current, { duration: 20, x: '-=100', ease: 'sine.inOut' }, 0);
    tl.to(wave2Ref.current, { duration: 25, x: '+=100', ease: 'sine.inOut' }, 0);
    tl.to(wave3Ref.current, { duration: 30, x: '-=80', ease: 'sine.inOut' }, 0);
    
    // Animate y position for a vertical wave motion
    gsap.to(wave1Ref.current, { duration: 8, y: '-=20', repeat: -1, yoyo: true, ease: 'sine.inOut'});
    gsap.to(wave2Ref.current, { duration: 10, y: '+=20', repeat: -1, yoyo: true, ease: 'sine.inOut', delay: -2});
    gsap.to(wave3Ref.current, { duration: 12, y: '-=15', repeat: -1, yoyo: true, ease: 'sine.inOut', delay: -4});

    return () => {
      gsap.killTweensOf([wave1Ref.current, wave2Ref.current, wave3Ref.current]);
    };
  }, []);

  return (
    <div className="absolute inset-0 bg-[#0a0a0f]">
        <svg
            className="w-full h-full"
            preserveAspectRatio="none"
            viewBox="0 0 1440 320"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: 'rgba(168, 85, 247, 0.6)' }} />
                    <stop offset="100%" style={{ stopColor: 'rgba(236, 72, 153, 0.6)' }} />
                </linearGradient>
                <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: 'rgba(236, 72, 153, 0.5)' }} />
                    <stop offset="100%" style={{ stopColor: 'rgba(96, 165, 250, 0.5)' }} />
                </linearGradient>
                <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: 'rgba(96, 165, 250, 0.4)' }} />
                    <stop offset="100%" style={{ stopColor: 'rgba(168, 85, 247, 0.4)' }} />
                </linearGradient>
                <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="10" />
                </filter>
            </defs>
            <g filter="url(#blur)">
                <path
                    ref={wave3Ref}
                    fill="url(#grad3)"
                    d="M-100,128L60,149.3C120,171,240,213,360,229.3C480,245,600,235,720,208C840,181,960,139,1080,112C1200,85,1320,75,1380,69.3L1540,64L1540,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L-100,320Z"
                ></path>
                <path
                    ref={wave2Ref}
                    fill="url(#grad2)"
                    d="M-100,224L48,213.3C96,203,192,181,288,176C384,171,480,181,576,202.7C672,224,768,256,864,245.3C960,235,1056,181,1152,160C1248,139,1344,149,1392,154.7L1540,160L1540,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L-100,320Z"
                ></path>
                <path
                    ref={wave1Ref}
                    fill="url(#grad1)"
                    d="M-100,160L48,181.3C96,203,192,245,288,256C384,267,480,245,576,213.3C672,181,768,139,864,138.7C960,139,1056,181,1152,186.7C1248,192,1344,160,1392,144L1540,128L1540,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L-100,320Z"
                ></path>
            </g>
        </svg>
    </div>
  );
};

export default WaveBackground;
