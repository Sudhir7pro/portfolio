import { useState } from 'react';
import Section from './Section';
import { profile } from '../data/profile';
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name]) setErrors(validate(next));
  };
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    // No backend & no secrets: open the visitor's mail app with everything pre-filled.
    const subject = values.subject.trim() || `Portfolio enquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = profile.email; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] && touched[name] ? 'has-error' : ''}`}>
      <label htmlFor={`f-${name}`}>{label}</label>
      {props.textarea ? (
        <textarea id={`f-${name}`} name={name} rows="5" value={values[name]} onChange={onChange} onBlur={onBlur}
          aria-invalid={!!(errors[name] && touched[name])} aria-describedby={`e-${name}`} />
      ) : (
        <input id={`f-${name}`} name={name} type={props.type || 'text'} autoComplete={props.auto} value={values[name]}
          onChange={onChange} onBlur={onBlur} aria-invalid={!!(errors[name] && touched[name])} aria-describedby={`e-${name}`} />
      )}
      <p id={`e-${name}`} className="field__error" role="alert">{touched[name] ? errors[name] : ''}</p>
    </div>
  );

  return (
    <Section id="contact" index="06" eyebrow="Contact" title="Let's build something together." lead="Hiring for an internship or full-time role, or have a project in mind? I reply within a day.">
      <div className="contact">
        <div className="contact__info" data-reveal>
          <div className="card email-card">
            <span className="mono">Email</span>
            <a href={`mailto:${profile.email}`} className="email-card__addr">{profile.email}</a>
            <button className="btn btn--sm btn--ghost" onClick={copyEmail} aria-live="polite">
              {copied ? <><CheckIcon /> Copied</> : <><CopyIcon /> Copy email</>}
            </button>
          </div>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="card contact__link">
            <LinkedInIcon /><span><strong>LinkedIn</strong><small>Connect professionally</small></span>
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="card contact__link">
            <GitHubIcon /><span><strong>GitHub</strong><small>@{profile.githubUser}</small></span>
          </a>
        </div>

        <form className="card form" onSubmit={onSubmit} noValidate data-reveal>
          <div className="form__row">
            {field('name', 'Name', { auto: 'name' })}
            {field('email', 'Email', { type: 'email', auto: 'email' })}
          </div>
          {field('subject', 'Subject (optional)')}
          {field('message', 'Message', { textarea: true })}
          <button type="submit" className="btn btn--primary btn--block"><MailIcon /> Send message</button>
          <p className="form__note" role="status">
            {sent ? 'Your email app should open with the message ready to send.' : 'Opens your email app with the message pre-filled.'}
          </p>
        </form>
      </div>
    </Section>
  );
}
