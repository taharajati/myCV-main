import React, { useState, useEffect, useRef } from 'react';
import { FaProjectDiagram, FaCode, FaUsers, FaAward } from 'react-icons/fa';
import './Statistics.css';

const Statistics = () => {
  const [counters, setCounters] = useState({
    projects: 0,
    experience: 0,
    clients: 0,
    awards: 0
  });
  
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    {
      icon: <FaProjectDiagram />,
      end: 30,
      suffix: '+',
      label: 'Projects Completed',
      key: 'projects'
    },
    {
      icon: <FaCode />,
      end: 3,
      suffix: '+',
      label: 'Years Experience',
      key: 'experience'
    },
    {
      icon: <FaUsers />,
      end: 50,
      suffix: '+',
      label: 'Happy Clients',
      key: 'clients'
    },
    {
      icon: <FaAward />,
      end: 15,
      suffix: '+',
      label: 'Achievements',
      key: 'awards'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated]);

  const animateCounters = () => {
    stats.forEach(stat => {
      const duration = 2000;
      const steps = 60;
      const increment = stat.end / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.end) {
          current = stat.end;
          clearInterval(timer);
        }
        setCounters(prev => ({
          ...prev,
          [stat.key]: Math.floor(current)
        }));
      }, duration / steps);
    });
  };

  return (
    <section id="statistics" ref={sectionRef}>
      <div className="container statistics__container">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="stat__item"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="stat__icon">{stat.icon}</div>
            <div className="stat__number">
              {counters[stat.key]}{stat.suffix}
            </div>
            <div className="stat__label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Statistics;
