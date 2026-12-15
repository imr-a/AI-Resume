import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Cpu,
  ExternalLink,
  FileText,
  MessageSquare,
  Sparkles,
  UserCheck,
  Users,
  Video,
} from "lucide-react";
import styles from "../../styles/homePage.module.css";

const FEATURES = [
  {
    icon: Briefcase,
    title: "Find Your Dream Jobs",
    description:
      "Explore curated job listings tailored to your skills, experience, and career preferences.",
  },
  {
    icon: UserCheck,
    title: "Build Your Profile",
    description:
      "Showcase your skills, work history, and resume in a clean portfolio recruiters can evaluate fast.",
  },
  {
    icon: FileText,
    title: "Post Your Progress",
    description:
      "Share career milestones, projects, and insights with your professional community.",
  },
  {
    icon: Video,
    title: "Virtual Interviews",
    description:
      "Host and join real-time video interviews directly inside the platform with zero external setup.",
  },
  {
    icon: Users,
    title: "Grow Your Network",
    description:
      "Connect with industry peers, mentors, and hiring teams to expand your career opportunities.",
  },
  {
    icon: MessageSquare,
    title: "Direct Recruiter Chat",
    description:
      "Message recruiters and hiring managers directly for faster feedback and interview updates.",
  },
];

const TECHNOLOGIES = [
  {
    name: "React",
    iconUrl:
      "https://seeklogo.com/images/R/react-logo-7B3CE81517-seeklogo.com.png",
  },
  {
    name: "Node.js",
    iconUrl:
      "https://pluspng.com/img-png/nodejs-png-nodejs-icon-png-50-px-1600.png",
  },
  {
    name: "Express",
    iconUrl:
      "https://ajeetchaulagain.com/static/7cb4af597964b0911fe71cb2f8148d64/87351/express-js.png",
  },
  {
    name: "MongoDB",
    iconUrl:
      "https://images.crunchbase.com/image/upload/c_lpad,f_auto,q_auto:eco,dpr_1/erkxwhl1gd48xfhe2yld",
  },
  { name: "Material UI", iconUrl: "https://mui.com/static/logo.png" },
  {
    name: "Python",
    iconUrl: "https://openastronomy.org/pyastro/images/pyastro_logo.svg",
  },
  {
    name: "Flask",
    iconUrl:
      "https://static.javatpoint.com/tutorial/flask/images/flask-tutorial.png",
  },
  { name: "Vercel", iconUrl: "https://egw2023.eurac.edu/favicon.ico" },
  {
    name: "Redis",
    iconUrl:
      "https://microstream.one/blog/wp-content/uploads/2023/06/redis_logo-1.png",
  },
  {
    name: "AWS",
    iconUrl:
      "https://cdn.iconscout.com/icon/free/png-256/free-aws-3215369-2673787.png",
  },
  {
    name: "Docker",
    iconUrl:
      "https://cdn.icon-icons.com/icons2/2699/PNG/512/docker_tile_logo_icon_168248.png",
  },
  {
    name: "WebSocket",
    iconUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/WebSocket-logo.svg/1200px-WebSocket-logo.svg.png",
  },
  {
    name: "WebRTC",
    iconUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/WebRTC.png/1200px-WebRTC.png",
  },
  {
    name: "GraphQL",
    iconUrl:
      "https://upload.wikimedia.org/wikipedia/commons/1/17/GraphQL_Logo.svg",
  },
  {
    name: "Neo4j",
    iconUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Neo4j-logo.png/1200px-Neo4j-logo.png",
  },
  {
    name: "Vector DB",
    iconUrl: "https://vector-database.io/static/media/logo.6c8b8e2e.svg",
  },
];

const HomePage = () => {
  const [contributors, setContributors] = useState([]);

  useEffect(() => {
    fetch("https://api.github.com/repos/priyam-03/Recruitify/contributors")
      .then((response) => response.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        const formattedContributors = data.map((contributor) => ({
          name: contributor.login,
          role: "Contributor",
          github: contributor.html_url,
          image: contributor.avatar_url,
        }));
        setContributors(formattedContributors);
      })
      .catch((error) => {
        console.error("Error fetching contributors:", error);
      });
  }, []);

  return (
    <div className={styles.pageWrapper}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroInner}>
          <div className={styles.heroBadge}>
            <Sparkles size={14} aria-hidden="true" />
            <span>AI-Powered Recruiting &amp; Talent Network</span>
          </div>

          <h1 className={styles.heroTitle}>
            Where top talent meets{" "}
            <span className={styles.heroAccent}>intelligent hiring.</span>
          </h1>

          <p className={styles.heroSubtitle}>
            Recruitify combines AI-driven candidate shortlisting, integrated
            virtual interviews, direct recruiter chat, and professional
            networking in one modern workspace.
          </p>

          <div className={styles.heroActions}>
            <Link to="/register" className={styles.primaryCta}>
              <span>Get started free</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/login" className={styles.secondaryCta}>
              Sign in to workspace
            </Link>
          </div>

          <div className={styles.capabilityRow}>
            <span className={styles.capabilityPill}>AI Shortlisting</span>
            <span className={styles.capabilityDot} aria-hidden="true" />
            <span className={styles.capabilityPill}>WebRTC Interviews</span>
            <span className={styles.capabilityDot} aria-hidden="true" />
            <span className={styles.capabilityPill}>Real-Time Messaging</span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className={styles.sectionBlock}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>Platform Capabilities</span>
          <h2 className={styles.sectionTitle}>
            Everything you need to hire or get hired
          </h2>
          <p className={styles.sectionDesc}>
            Designed for candidates building their careers and recruiting teams
            moving fast.
          </p>
        </div>

        <div className={styles.featureGrid}>
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <article key={title} className={styles.featureCard}>
              <div className={styles.featureIconWrap} aria-hidden="true">
                <Icon size={20} strokeWidth={2} />
              </div>
              <h3 className={styles.featureTitle}>{title}</h3>
              <p className={styles.featureDesc}>{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className={styles.sectionBlock}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>Architecture</span>
          <h2 className={styles.sectionTitle}>Powered by modern stack</h2>
          <p className={styles.sectionDesc}>
            Built with graph and vector databases, real-time sockets, and cloud
            infrastructure.
          </p>
        </div>

        <div className={styles.techGrid}>
          {TECHNOLOGIES.map((tech) => (
            <div className={styles.techPill} key={tech.name}>
              <img
                src={tech.iconUrl}
                alt=""
                className={styles.techIcon}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <Cpu size={14} className={styles.techFallbackIcon} aria-hidden="true" />
              <span className={styles.techName}>{tech.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Contributors Section */}
      {contributors.length > 0 && (
        <section className={styles.sectionBlock}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Open Source</span>
            <h2 className={styles.sectionTitle}>Meet Our Contributors</h2>
          </div>

          <div className={styles.contributorGrid}>
            {contributors.map((contributor) => (
              <a
                key={contributor.name}
                href={contributor.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contributorCard}
              >
                <img
                  src={contributor.image}
                  alt={contributor.name}
                  className={styles.contributorImage}
                />
                <div className={styles.contributorMeta}>
                  <span className={styles.contributorName}>
                    {contributor.name}
                  </span>
                  <span className={styles.contributorRole}>
                    {contributor.role}
                  </span>
                </div>
                <ExternalLink
                  size={14}
                  className={styles.contributorExternal}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>
            &copy; 2024 &ndash; {new Date().getFullYear()} Recruitify. All rights
            reserved.
          </span>
          <div className={styles.footerLinks}>
            <Link to="/login" className={styles.footerLink}>
              Login
            </Link>
            <Link to="/register" className={styles.footerLink}>
              Register
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
