import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon, PinIcon } from './Icons';

const roles = ['Java Full Stack Developer', 'Spring Boot & REST APIs', 'Software Engineer'];

function useTypewriter(words) {
  const [text, setText] = useState('');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setText(words[0]); return; }
    let w = 0, i = 0, del = false, t;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let delay = del ? 35 : 70;
      if (!del && i === word.length) { del = true; delay = 1800; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; delay = 300; }
      t = setTimeout(tick, delay);
    };
    t = setTimeout(tick, 600);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

export default function Hero() {
  const typed = useTypewriter(roles);
  const [imgOk, setImgOk] = useState(true);

  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="aurora aurora--1" />
        <div className="aurora aurora--2" />
        <div className="grid-dots" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="pill hero__pill" style={{ '--d': '0ms' }}>
            <span className="pulse" /> {profile.available}
          </p>

          <h1 className="hero__title">
            <span className="line"><span style={{ '--d': '80ms' }}>Hi, I'm {profile.firstName}.</span></span>
            <span className="line"><span className="muted-strong" style={{ '--d': '180ms' }}>I build software</span></span>
            <span className="line"><span className="gradient-text" style={{ '--d': '280ms' }}>that holds up.</span></span>
          </h1>

          <p className="hero__role mono" style={{ '--d': '380ms' }} aria-label={`${profile.title} | ${profile.subtitle}`}>
            <span aria-hidden="true">&gt; {typed}<span className="caret" /></span>
          </p>

          <p className="hero__intro" style={{ '--d': '460ms' }}>{profile.intro}</p>

          <div className="hero__cta" style={{ '--d': '540ms' }}>
            <a href="#projects" className="btn btn--primary">View projects <ArrowIcon /></a>
            <a href={profile.resume} className="btn btn--ghost" download="Sudhir-Gupta-Resume.pdf">
              <DownloadIcon /> Download résumé
            </a>
          </div>

          <div className="hero__social" style={{ '--d': '620ms' }}>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile"><GitHubIcon /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile"><LinkedInIcon /></a>
            <span className="hero__loc"><PinIcon /> {profile.location}</span>
          </div>
        </div>

        <div className="hero__visual" style={{ '--d': '300ms' }}>
          <div className="portrait">
            <div className="portrait__ring" aria-hidden="true" />
            {imgOk ? (
              <img
                src={profile.avatar}
                alt="Portrait of Sudhir Gupta"
                width="320" height="320"
                fetchpriority="high"
                onError={() => setImgOk(false)}
              />
            ) : (
              <div className="portrait__fallback" role="img" aria-label="Profile photo placeholder">SG</div>
            )}
          </div>
          <div className="code-card glass" aria-hidden="true">
            <div className="code-card__bar"><i /><i /><i /><span>Developer.java</span></div>
            <pre className="mono">
<span className="k">@RestController</span>{'\n'}
<span className="k">public class</span> <span className="t">Sudhir</span> {'{'}{'\n'}
{'  '}<span className="k">@GetMapping</span>(<span className="s">"/stack"</span>){'\n'}
{'  '}List&lt;String&gt; <span className="f">stack</span>() {'{'}{'\n'}
{'    '}<span className="k">return</span> List.<span className="f">of</span>(<span className="s">"Java"</span>, <span className="s">"Spring"</span>,{'\n'}
{'      '}<span className="s">"MySQL"</span>, <span className="s">"React"</span>);{'\n'}
{'  '}{'}'}{'\n'}
{'}'}
            </pre>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About"><span /></a>
    </section>
  );
}
