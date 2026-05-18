import React, { useState, useEffect } from 'react';

interface AnimatedHeadingProps {
  text: string;
  delay?: number;
  charDelay?: number;
  className?: string;
}

export const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({
  text,
  delay = 200,
  charDelay = 30,
  className = ""
}) => {
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimated(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const lines = text.split('\n');

  return (
    <h1 className={className} style={{ letterSpacing: '-0.04em' }}>
      {lines.map((line, lineIndex) => {
        const characters = line.split('');
        const previousLinesLength = lines
          .slice(0, lineIndex)
          .reduce((acc, l) => acc + l.length, 0);

        return (
          <div key={lineIndex} className="block overflow-hidden">
            {characters.map((char, charIndex) => {
              const globalCharIndex = previousLinesLength + charIndex;
              const staggerDelay = globalCharIndex * charDelay;

              return (
                <span
                  key={charIndex}
                  className="inline-block transition-all duration-500 ease-out"
                  style={{
                    opacity: isAnimated ? 1 : 0,
                    transform: isAnimated ? 'translateX(0)' : 'translateX(-18px)',
                    transitionDelay: `${staggerDelay}ms`,
                    whiteSpace: char === ' ' ? 'pre' : 'normal',
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              );
            })}
            {lineIndex < lines.length - 1 && <br />}
          </div>
        );
      })}
    </h1>
  );
};
