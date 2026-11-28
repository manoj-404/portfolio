import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, GitFork, Github, Linkedin, Mail, Phone, Send, Star } from 'lucide-react';
import { profile, socials } from '../data/portfolio.js';
import MagneticButton from '../components/MagneticButton.jsx';

const GITHUB_USERNAME = 'manoj-404';

const fallbackRepos = [
  {
    id: 'agentic-ai',
    name: 'Agentic-ai',
    description:
      'AI-powered career platform with resume verification, hackathon & internship discovery, and Gemini voice interviews.',
    language: 'JavaScript',
    html_url: 'https://github.com/manoj-404/Agentic-ai',
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: 'agentic-ai-for-jobs',
    name: 'Agentic-ai-for-jobs',
    description:
      'Agentic AI job matching, placement guidance, and automated career workflow repository.',
    language: 'JavaScript',
    html_url: 'https://github.com/manoj-404/Agentic-ai-for-jobs',
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: 'student-tracker-app',
    name: 'Student-Tracker-App',
    description:
      'Student productivity dashboard with habit consistency monitoring, course management, and analytics.',
    language: 'CSS',
    html_url: 'https://github.com/manoj-404/Student-Tracker-App',
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: 'studenttracker',
    name: 'studenttracker',
    description:
      'Student activity tracking and habit-building prototype on GitHub.',
    language: 'JavaScript',
    html_url: 'https://github.com/manoj-404/studenttracker',
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: 'student-tracker',
    name: 'Student-Tracker',
    description:
      'Student tracker web application repository for tasks and consistency.',
    language: 'JavaScript',
    html_url: 'https://github.com/manoj-404/Student-Tracker',
    stargazers_count: 0,
    forks_count: 0,
  },
];

function dedupeRepos(list) {
  const seen = new Set();
  return list.filter((repo) => {
    const key = (repo?.name || '').trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function ContactForm() {
  const initial = { name: '', email: '', subject: '', message: '' };
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    if (Object.values(values).some((v) => !v.trim())) return 'Please complete every field.';
    if (values.name.trim().length < 2) return 'Name must be at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) return 'Enter a valid email address.';
    if (values.subject.trim().length < 3) return 'Subject must be at least 3 characters.';
    if (values.message.trim().length < 10) return 'Message must be at least 10 characters.';
    return '';
  };

  const submit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      setStatus({ type: 'error', text: error });
      return;
    }
    setSubmitting(true);
    setStatus({ type: '', text: '' });
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
      const res = await fetch(`${baseUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.message || 'Unable to send your message.');
      setValues(initial);
      setStatus({ type: 'success', text: data.message || 'Message sent successfully.' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Unable to send your message.' });
    } finally {
      setSubmitting(false);
    }
  };

  const update = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="field-row">
        <label className="form-label">
          Name
          <input
            name="name"
            value={values.name}
            onChange={update}
            maxLength={100}
            autoComplete="name"
            placeholder="Your name"
          />
        </label>
        <label className="form-label">
          Email
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={update}
            maxLength={254}
            autoComplete="email"
            placeholder="your@email.com"
          />
        </label>
      </div>
      <label className="form-label">
        Subject
        <input
          name="subject"
          value={values.subject}
          onChange={update}
          maxLength={150}
          placeholder="What's this about?"
        />
      </label>
      <label className="form-label">
        Message
        <textarea
          name="message"
          value={values.message}
          onChange={update}
          maxLength={5000}
          rows={5}
          placeholder="Tell me about your project or opportunity…"
        />
      </label>
      {status.text && (
        <div className={`form-alert alert ${status.type}`} role="status" aria-live="polite">
          {status.text}
        </div>
      )}
      <MagneticButton
        className="btn-primary"
        type="submit"
        disabled={submitting}
        style={{ alignSelf: 'flex-start' }}
      >
        {submitting ? 'Sending…' : <><Send size={15} /> Send message</>}
      </MagneticButton>
    </form>
  );
}

/**
 * CHAPTER 06 — CONNECT (#connect)
 * Atmospheric closing chapter with genuine @manoj-404 GitHub activity,
 * verified email (sidzerax@gmail.com), social links, and preserved contact API form.
 */
export default function ConnectChapter() {
  const [ghProfile, setGhProfile] = useState(null);
  const [repos, setRepos] = useState(fallbackRepos);
  const reduced = useReducedMotion();

  useEffect(() => {
    let active = true;
    const cacheKey = `gh_cache_${GITHUB_USERNAME}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < 30 * 60 * 1000) {
          if (parsed.profile) setGhProfile(parsed.profile);
          if (parsed.repos?.length) setRepos(dedupeRepos(parsed.repos));
          return undefined;
        }
      }
    } catch {
      // Ignore storage errors
    }

    const load = async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`),
        ]);
        if (!active) return;
        let nextProfile = null;
        let nextRepos = null;
        if (uRes.ok) {
          nextProfile = await uRes.json();
          setGhProfile(nextProfile);
        }
        if (rRes.ok) {
          const repoData = await rRes.json();
          if (Array.isArray(repoData) && repoData.length > 0) {
            nextRepos = dedupeRepos(repoData);
            setRepos(nextRepos);
          }
        }
        try {
          sessionStorage.setItem(
            cacheKey,
            JSON.stringify({ ts: Date.now(), profile: nextProfile, repos: nextRepos }),
          );
        } catch {
          // Ignore storage errors
        }
      } catch {
        // Keep verified fallbackRepos when offline or rate-limited
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <motion.section
      id="connect"
      className="chapter connect-chapter"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55 }}
    >
      <div className="connect-atmosphere" aria-hidden="true" />

      <div className="chapter-header">
        <h2 className="chapter-title">Let&apos;s build the next chapter together</h2>
      </div>

      {/* Live GitHub Universe Strip */}
      <div className="github-wrapper">
        <div className="github-profile-card">
          <div className="github-avatar">
            <img
              src={ghProfile?.avatar_url || `https://github.com/${GITHUB_USERNAME}.png?size=96`}
              alt="Manoj Kumar GitHub avatar"
              loading="lazy"
              width={88}
              height={88}
            />
          </div>
          <p className="github-username">{ghProfile?.name || profile.name}</p>
          <p className="github-handle">@{GITHUB_USERNAME}</p>
          {ghProfile && (
            <div className="github-meta-row">
              <span>{ghProfile.public_repos} Repos</span>
              <span>{ghProfile.followers} Followers</span>
            </div>
          )}
          <a
            className="github-link"
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={15} /> View GitHub
          </a>
        </div>

        <div className="github-repos-grid">
          {repos.map((repo) => (
            <a
              key={repo.id}
              className="github-repo-card"
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
            >
              <div className="github-repo-name">
                <span>{repo.name}</span>
                <ExternalLink size={14} />
              </div>
              <p className="github-repo-desc">{repo.description || 'Repository on GitHub.'}</p>
              <div className="github-repo-foot">
                {repo.language && <span>{repo.language}</span>}
                <span className="repo-stat">
                  <Star size={12} /> {repo.stargazers_count ?? 0}
                </span>
                <span className="repo-stat">
                  <GitFork size={12} /> {repo.forks_count ?? 0}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Contact Grid */}
      <div className="contact-grid">
        <div className="contact-info">
          <p>
            Open to internships, full-stack collaborations, and meaningful engineering
            opportunities. Send a message directly and it will land straight in my inbox.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            <Mail size={17} /> {profile.email}
          </a>
          <div className="contact-socials">
            {socials.map((s) => (
              <a
                key={s.name}
                className="social-btn"
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
              >
                {s.name === 'GitHub' ? <Github size={18} /> : <Linkedin size={18} />}
              </a>
            ))}
            <a
              className="social-btn"
              href={`tel:${profile.phone}`}
              aria-label="Call +91 9952420554"
              title="Call +91 9952420554"
            >
              <Phone size={18} />
            </a>
            <a
              className="social-btn"
              href={`https://wa.me/${profile.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp +91 9952420554"
              title="WhatsApp +91 9952420554"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                <path d="M9.5 9.5c.3 1.8 2.2 3.7 4 4l1.2-.8 1.8.7v1.4a1.5 1.5 0 0 1-1.6 1.5 7 7 0 0 1-6.4-6.4 1.5 1.5 0 0 1 1.5-1.6h1.4l.7 1.8-.8 1.2z" />
              </svg>
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </motion.section>
  );
}

