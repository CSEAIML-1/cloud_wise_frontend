import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bot,
  BrainCircuit,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cloud,
  Cpu,
  Database,
  Gauge,
  Globe2,
  History,
  LayoutDashboard,
  Layers,
  LockKeyhole,
  LogOut,
  Menu,
  Play,
  Plus,
  Server,
  Settings,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useForm } from 'react-hook-form';
import { authService } from './services/authService';
import { advisorService } from './services/advisorService';
import { costService } from './services/costService';
import { simulationService } from './services/simulationService';
import { historyService } from './services/historyService';
import { dashboardService } from './services/dashboardService';
import cloudWiseLogo from './assets/afba3b8e-0280-4c30-a4f0-5018abf8429c.png';
import './App.css';
import './mobile.css';

type NavItem = { path: string; label: string; icon: LucideIcon };

const navItems: NavItem[] = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/advisor', label: 'Cloud Advisor', icon: Bot },
  { path: '/calculator', label: 'Cost Calculator', icon: BarChart3 },
  { path: '/simulator', label: 'Auto-Scaling', icon: Activity },
  { path: '/history', label: 'History', icon: History },
  { path: '/settings', label: 'Settings', icon: Settings },
];

const chartColors = ['#00e5ff', '#8b5cf6', '#1677ff', '#ec4899', '#38bdf8'];
const formatCurrency = (value: unknown) => `₹${Number(value || 0).toLocaleString('en-IN')}`;
const copyrightYear = new Date().getFullYear();
const siteNavLinks = [
  ['home', 'Home'],
  ['features', 'Features'],
  ['services', 'Services'],
  ['technology', 'Technology'],
  ['about', 'About'],
];

const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <section className={`card ${className}`}>{children}</section>
);

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link className={`brand ${compact ? 'brand-compact' : ''}`} to="/" aria-label="CloudWise home">
      <span className="brand-mark"><img src={cloudWiseLogo} alt="" /></span>
      <span className="brand-name">CloudWise</span>
    </Link>
  );
}

function useCurrentTime() {
  const [currentTime, setCurrentTime] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setCurrentTime(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return currentTime;
}

function LiveClock({ currentTime }: { currentTime: Date }) {
  return (
    <div className="live-clock" aria-label="Local time">
      <Clock size={15} aria-hidden="true" />
      <time dateTime={currentTime.toISOString()}>
        {currentTime.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </time>
    </div>
  );
}

function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="page-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useState(() => JSON.parse(localStorage.getItem('cloudwise_user') || '{}'));
  const route = useLocation();
  const reduceMotion = useReducedMotion();
  const currentTime = useCurrentTime();
  const userName = location.name || 'Cloud workspace';
  const initials = userName === 'Cloud workspace' ? 'CW' : String(userName).split(' ').map((part: string) => part[0]).slice(0, 2).join('').toUpperCase();
  const currentPage = navItems.find(item => item.path === route.pathname)?.label || 'Workspace';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [route.pathname, reduceMotion]);

  const signOut = () => {
    localStorage.removeItem('cloudwise_token');
    localStorage.removeItem('cloudwise_user');
    window.location.assign('/auth');
  };

  return (
    <div className={`workspace-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      {menuOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand-row">
          <Brand />
          <button className="icon-button sidebar-collapse" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            {collapsed ? <Menu size={17} /> : <ChevronLeft size={17} />}
          </button>
        </div>
        <div className="workspace-label"><span className="status-dot" /> WORKSPACE</div>
        <nav className="side-nav" aria-label="Workspace navigation">
          {navItems.map(({ path, label, icon: Icon }) => (
            <NavLink className={({ isActive }) => `side-link ${isActive ? 'side-link-active' : ''}`} to={path} key={path} title={collapsed ? label : undefined} onClick={() => setMenuOpen(false)}>
              <Icon size={18} />
              <span>{label}</span>
              {path === '/dashboard' && <span className="side-link-indicator" />}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <Sparkles size={17} />
            <div><strong>Cloud decisions, clearer.</strong><span>Explore insights across your account.</span></div>
          </div>
          <div className="sidebar-user">
            <span className="avatar">{initials}</span>
            <div className="sidebar-user-copy"><strong>{userName}</strong><span>{localStorage.getItem('cloudwise_token') ? 'Account workspace' : 'Sign in to save history'}</span></div>
            {localStorage.getItem('cloudwise_token')
              ? <button className="icon-button" onClick={signOut} title="Sign out" aria-label="Sign out"><LogOut size={16} /></button>
              : <Link className="sidebar-login" to="/auth">Sign in</Link>}
          </div>
        </div>
      </aside>
      <div className="app-main">
        <header className="app-header">
          <div className="header-leading">
            <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
            <div className="breadcrumb"><span>CloudWise</span><ChevronRight size={14} /><strong>{currentPage}</strong></div>
          </div>
          <div className="header-actions">
            <div className="header-date"><CalendarDays size={15} /><span>{currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span></div>
            <LiveClock currentTime={currentTime} />
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button>
            {localStorage.getItem('cloudwise_token')
              ? <Link className="header-profile" to="/settings"><span className="avatar">{initials}</span><span>{userName}</span><ChevronDown size={14} /></Link>
              : <Link className="button button-primary button-small" to="/auth">Sign in <ArrowRight size={15} /></Link>}
          </div>
        </header>
        <main className="page-content">
          <AnimatePresence mode="wait">
            <motion.div key={route.pathname} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.22 }}>
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <nav className="mobile-bottom-nav" aria-label="Quick navigation">
        {navItems.slice(0, 4).map(({ path, label, icon: Icon }) => (
          <NavLink to={path} key={path} onClick={() => setMenuOpen(false)}><Icon size={18} /><span>{label === 'Cost Calculator' ? 'Costs' : label === 'Auto-Scaling' ? 'Scale' : label}</span></NavLink>
        ))}
      </nav>
    </div>
  );
}

function HeroArtwork() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="hero-art" aria-label="Glowing cloud technology illustration">
      <div className="hero-halo" />
      <div className="hero-grid" />
      <svg className="light-trails" viewBox="0 0 700 520" fill="none" aria-hidden="true">
        <path d="M35 310C145 285 164 175 276 186c101 10 97 138 208 126 70-8 104-59 173-66" />
        <path d="M18 362c116-32 155-125 255-117 85 7 106 114 200 106 80-7 126-54 194-46" />
        <path d="M95 405c88-40 119-96 197-92 87 5 104 71 191 68 61-2 109-30 169-24" />
      </svg>
      <motion.div
        className="cloud-core"
        animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="cloud-core-glow" />
        <Cloud className="cloud-outline" strokeWidth={1.15} />
        <div className="cloud-core-caption"><span className="status-dot" /> CLOUDWISE ENGINE</div>
      </motion.div>
      <div className="orbit orbit-one"><span /></div>
      <div className="orbit orbit-two"><span /></div>
      <div className="art-chip chip-ai"><BrainCircuit size={16} /><span>AI powered</span></div>
      <div className="art-chip chip-cost"><Zap size={16} /><span>Cost intelligence</span></div>
      <div className="art-chip chip-scale"><Activity size={16} /><span>Auto scaling</span></div>
      <div className="art-node node-one"><Cpu size={16} /></div>
      <div className="art-node node-two"><Database size={16} /></div>
      <div className="art-node node-three"><Globe2 size={16} /></div>
    </div>
  );
}

function Landing() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const currentTime = useCurrentTime();
  useEffect(() => {
    const sections = siteNavLinks.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="landing">
      <header className="site-nav">
        <div className="site-nav-inner">
          <Brand />
          <button className="icon-button site-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`site-links ${menuOpen ? 'site-links-open' : ''}`} aria-label="Main navigation">
            {siteNavLinks.map(([id, label]) => <a className={activeSection === id ? 'site-link-active' : ''} href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <div className="mobile-auth-links"><Link to="/auth" onClick={() => setMenuOpen(false)}>Login</Link><Link to="/auth?mode=register" onClick={() => setMenuOpen(false)}>Sign up</Link></div>
          </nav>
          <div className="site-nav-actions">
            <LiveClock currentTime={currentTime} />
            <Link className="button button-quiet" to="/auth">Login</Link>
            <Link className="button button-primary button-small" to="/auth?mode=register">Sign up <ArrowRight size={15} /></Link>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-backdrop-glow" />
          <div className="hero-inner">
            <div className="hero-copy">
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <span className="eyebrow eyebrow-pill"><span className="eyebrow-pulse" /> INTELLIGENT CLOUD COMPUTING PLATFORM</span>
                <h1>Your Cloud.<br /><span className="text-gradient-cyan">Smarter. Faster.</span><br /><span className="text-gradient-purple">More Affordable.</span></h1>
                <p className="hero-description">Make smarter cloud decisions with AI-powered service recommendations, intelligent cost estimation and advanced auto-scaling simulations. Simplify your cloud journey with CloudWise.</p>
                <div className="hero-actions">
                  <Link className="button button-primary button-large" to="/advisor">Explore CloudWise <ArrowRight size={17} /></Link>
                  <a className="button button-outline button-large" href="#features">Discover features <ChevronDown size={16} /></a>
                </div>
                <div className="trust-indicators">
                  <span><BrainCircuit size={15} /> Intelligent Cloud Advisor</span>
                  <span><Zap size={15} /> Real-Time Cost Estimation</span>
                  <span><Activity size={15} /> Smart Auto Scaling</span>
                </div>
              </motion.div>
            </div>
            <HeroArtwork />
          </div>
          <a href="#features" className="scroll-cue"><span /> Scroll to explore</a>
        </section>

        <section id="features" className="content-section features-section">
          <Reveal><div className="section-heading"><span className="eyebrow">BUILT FOR BETTER CLOUD DECISIONS</span><h2>Everything you need to <span className="text-gradient-cyan">move smarter.</span></h2><p>One calm, capable workspace for planning, estimating and understanding your cloud workloads.</p></div></Reveal>
          <div className="feature-grid">
            {[
              { icon: Bot, label: '01 / ADVISOR', title: 'Cloud Advisor', text: 'AI-powered service and deployment recommendations shaped around your workload.', accent: 'cyan', path: '/advisor' },
              { icon: BarChart3, label: '02 / COSTS', title: 'Cost Calculator', text: 'Estimate monthly cloud spend with the official ABES Cloud rate card and a clear breakdown.', accent: 'purple', path: '/calculator' },
              { icon: Activity, label: '03 / CAPACITY', title: 'Auto-Scaling Simulator', text: 'Explore 24-hour CPU patterns, scaling decisions and instance needs before deployment.', accent: 'blue', path: '/simulator' },
              { icon: Gauge, label: '04 / INSIGHTS', title: 'Analytics Dashboard', text: 'Review saved recommendations, estimate history and simulation performance in one view.', accent: 'pink', path: '/dashboard' },
            ].map(({ icon: Icon, label, title, text, accent, path }, index) => (
              <Reveal delay={index * 0.07} key={title}>
                <Link to={path} className={`feature-card accent-${accent}`}>
                  <div className="feature-card-top"><span className="feature-icon"><Icon size={21} /></span><span>{label}</span><ArrowUpRight size={17} /></div>
                  <h3>{title}</h3><p>{text}</p>
                  <span className="feature-card-link">Explore feature <ArrowRight size={15} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="services" className="content-section workflow-section">
          <Reveal>
            <div className="section-heading section-heading-left"><span className="eyebrow">A CLEARER CLOUD WORKFLOW</span><h2>From questions to <span className="text-gradient-purple">confidence.</span></h2><p>CloudWise keeps the hard decisions understandable, so every next step feels clear.</p></div>
          </Reveal>
          <div className="workflow-grid">
            {[
              { icon: Layers, number: '01', title: 'Configure your requirements', text: 'Describe your workload, organization, technical needs and operating priorities.' },
              { icon: BrainCircuit, number: '02', title: 'Analyze with CloudWise', text: 'Use the advisor, cost model and scaling simulator to explore your options.' },
              { icon: ShieldCheck, number: '03', title: 'Get intelligent recommendations', text: 'Review practical results and save them to your account for later.' },
            ].map(({ icon: Icon, number, title, text }, index) => (
              <Reveal className="workflow-step" delay={index * 0.1} key={number}>
                <div className="workflow-number">{number}</div><span className="workflow-icon"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="technology" className="content-section technology-section">
          <Reveal><div className="section-heading"><span className="eyebrow">THE BUILDING BLOCKS</span><h2>Cloud technology, <span className="text-gradient-cyan">made clear.</span></h2><p>Explore the ideas behind resilient, efficient cloud infrastructure.</p></div></Reveal>
          <div className="technology-grid">
            {[
              { icon: Cloud, name: 'Cloud Computing' }, { icon: BrainCircuit, name: 'Artificial Intelligence' },
              { icon: Server, name: 'Infrastructure as a Service' }, { icon: Layers, name: 'Platform as a Service' },
              { icon: Globe2, name: 'Software as a Service' }, { icon: Activity, name: 'Auto Scaling' },
              { icon: Zap, name: 'Cost Optimization' },
            ].map(({ icon: Icon, name }, index) => <Reveal delay={index * 0.04} key={name}><div className="technology-card"><Icon size={20} /><span>{name}</span><ArrowUpRight size={14} /></div></Reveal>)}
          </div>
        </section>

        <section id="about" className="final-cta content-section">
          <div className="cta-glow" />
          <Reveal><span className="eyebrow">YOUR NEXT CLOUD DECISION STARTS HERE</span><h2>Ready to make smarter<br />cloud decisions?</h2><p>Explore a smarter approach to cloud computing, resource optimization and cost management.</p><div className="hero-actions"><Link className="button button-primary button-large" to="/auth?mode=register">Get started <ArrowRight size={17} /></Link><Link className="button button-outline button-large" to="/dashboard">Explore dashboard <LayoutDashboard size={16} /></Link></div></Reveal>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main"><div className="footer-brand"><Brand /><p>Thoughtful tools for the cloud choices that shape what comes next.</p><span className="footer-status"><span className="status-dot" /> Cloud decisions, made clearer</span></div>
          <div className="footer-links"><div><strong>Product</strong><Link to="/advisor">Cloud Advisor</Link><Link to="/calculator">Cost Calculator</Link><Link to="/simulator">Auto-Scaling</Link></div><div><strong>Workspace</strong><Link to="/dashboard">Dashboard</Link><Link to="/history">History</Link><Link to="/settings">Settings</Link></div><div><strong>Explore</strong><a href="#features">Features</a><a href="#technology">Technology</a><a href="#about">About CloudWise</a></div><div><strong>Contact</strong><span className="footer-contact-copy">For workspace access, sign in or contact your CloudWise workspace administrator.</span><Link to="/auth">Account access</Link></div></div>
        </div>
        <div className="footer-bottom"><span>© {copyrightYear} CloudWise. Built for better cloud decisions.</span><span>Cloud intelligence for everyone.</span></div>
      </footer>
    </div>
  );
}

function MetricCard({ label, value, detail, icon: Icon, tone }: { label: string; value: ReactNode; detail: string; icon: LucideIcon; tone: string }) {
  return <Card className={`metric-card metric-${tone}`}><div className="metric-top"><span>{label}</span><span className="metric-icon"><Icon size={18} /></span></div><strong className="metric-value">{value}</strong><span className="metric-detail">{detail}</span></Card>;
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return <div className="chart-tooltip"><span>{label}</span>{payload.map((item: any) => <strong key={item.dataKey} style={{ color: item.color }}>{item.name}: {item.dataKey === 'cost' ? formatCurrency(item.value) : `${item.value}${item.dataKey === 'cpu' ? '%' : ''}`}</strong>)}</div>;
}

function Dashboard() {
  const [overview, setOverview] = useState<any>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    dashboardService.overview()
      .then(setOverview)
      .catch((e: any) => setError(e.response?.status === 401 ? 'Sign in to view your account dashboard.' : 'Unable to load dashboard data. Check the API connection and try again.'))
      .finally(() => setLoading(false));
  }, []);

  const costTrend = [...(overview?.costHistory || [])].reverse().map((record: any) => ({
    label: new Date(record.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    cost: Number(record.totalMonthlyCost),
  }));
  const cpuTrend = [...(overview?.simulationHistory || [])].reverse().map((record: any) => ({
    label: new Date(record.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    cpu: Number(record.peakCpu),
    instances: Number(record.maximumActiveInstances),
  }));
  const activities = [
    ...(overview?.recentRecommendations || []).map((record: any) => ({ id: record.id, title: record.project?.name || 'Cloud recommendation', detail: `${record.recommendedServiceModel} · ${record.recommendedDeploymentModel}`, date: record.createdAt, icon: Bot })),
    ...(overview?.costHistory || []).map((record: any) => ({ id: `cost-${record.createdAt}`, title: 'Cost estimate', detail: `${record.serviceModel} · ${formatCurrency(record.totalMonthlyCost)}/month`, date: record.createdAt, icon: BarChart3 })),
    ...(overview?.simulationHistory || []).map((record: any) => ({ id: `simulation-${record.createdAt}`, title: record.simulationName, detail: `${record.totalScalingEvents} scaling events · ${record.maximumActiveInstances} max instances`, date: record.createdAt, icon: Activity })),
  ].sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 6);

  return (
    <div className="dashboard-page">
      <PageHeading eyebrow="CLOUDWISE / OVERVIEW" title="Your cloud, at a glance." description="A clear view of your saved recommendations, cost estimates and simulations." action={<Link className="button button-primary" to="/advisor"><Plus size={16} /> New assessment</Link>} />
      {error && <div className="inline-alert"><ShieldCheck size={18} /><span>{error}</span>{error.startsWith('Sign in') && <Link to="/auth">Sign in <ArrowRight size={14} /></Link>}</div>}
      <div className="metrics-grid">
        <MetricCard label="Cloud recommendations" value={loading ? '—' : overview?.recommendations ?? 0} detail="Saved to your account" icon={Bot} tone="cyan" />
        <MetricCard label="Estimated monthly cost" value={loading ? '—' : formatCurrency(overview?.monthlyEstimatedExpenditure)} detail={`${overview?.costs ?? 0} saved estimates`} icon={BarChart3} tone="purple" />
        <MetricCard label="Scaling events" value={loading ? '—' : overview?.scalingEvents ?? 0} detail={`${overview?.simulations ?? 0} saved simulations`} icon={Activity} tone="blue" />
        <MetricCard label="Peak resource utilization" value={loading ? '—' : overview?.latestSimulation ? `${overview.latestSimulation.peakCpu}%` : '—'} detail={overview?.latestSimulation?.simulationName || 'No simulation data yet'} icon={Gauge} tone="pink" />
      </div>

      <div className="dashboard-chart-grid">
        <Card className="chart-card">
          <div className="card-heading"><div><span className="eyebrow">SAVED ESTIMATES</span><h2>Cost history</h2></div><span className="chart-legend"><i className="legend-dot cyan-dot" /> Monthly total</span></div>
          {costTrend.length ? <div className="chart-wrap"><ResponsiveContainer width="100%" height={250}><AreaChart data={costTrend} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}><defs><linearGradient id="costFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00e5ff" stopOpacity={0.3} /><stop offset="95%" stopColor="#00e5ff" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#ffffff10" vertical={false} /><XAxis dataKey="label" tick={{ fill: '#7586a6', fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: '#7586a6', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={value => `₹${value}`} /><Tooltip content={<ChartTooltip />} /><Area type="monotone" dataKey="cost" name="Estimate" stroke="#00e5ff" strokeWidth={2.5} fill="url(#costFill)" activeDot={{ r: 5, fill: '#00e5ff' }} /></AreaChart></ResponsiveContainer></div> : <div className="chart-empty"><BarChart3 size={24} /><span>{loading ? 'Loading saved estimates…' : 'Your saved cost estimates will appear here.'}</span></div>}
        </Card>
        <Card className="chart-card">
          <div className="card-heading"><div><span className="eyebrow">SIMULATION RESULTS</span><h2>Peak CPU utilization</h2></div><span className="chart-legend"><i className="legend-dot purple-dot" /> Peak CPU</span></div>
          {cpuTrend.length ? <div className="chart-wrap"><ResponsiveContainer width="100%" height={250}><ComposedChart data={cpuTrend} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}><CartesianGrid stroke="#ffffff10" vertical={false} /><XAxis dataKey="label" tick={{ fill: '#7586a6', fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis yAxisId="cpu" domain={[0, 100]} unit="%" tick={{ fill: '#7586a6', fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis yAxisId="instances" orientation="right" allowDecimals={false} tick={{ fill: '#7586a6', fontSize: 11 }} axisLine={false} tickLine={false} /><Tooltip content={<ChartTooltip />} /><Area yAxisId="cpu" type="monotone" dataKey="cpu" name="Peak CPU" stroke="#8b5cf6" fill="#8b5cf622" strokeWidth={2} /><Line yAxisId="instances" type="monotone" dataKey="instances" name="Max instances" stroke="#00e5ff" strokeWidth={2} dot={{ r: 3 }} /></ComposedChart></ResponsiveContainer></div> : <div className="chart-empty"><Activity size={24} /><span>{loading ? 'Loading simulations…' : 'Run and save a simulation to see its results.'}</span></div>}
        </Card>
      </div>

      <div className="dashboard-bottom-grid">
        <Card className="chart-card">
          <div className="card-heading"><div><span className="eyebrow">COST MIX</span><h2>Service model distribution</h2></div></div>
          {overview?.costDistribution?.length ? <div className="distribution-layout"><div className="distribution-chart"><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={overview.costDistribution} dataKey="totalCost" nameKey="serviceModel" innerRadius={62} outerRadius={88} paddingAngle={4} stroke="none">{overview.costDistribution.map((item: any, index: number) => <Cell key={item.serviceModel} fill={chartColors[index % chartColors.length]} />)}</Pie><Tooltip formatter={value => formatCurrency(value)} contentStyle={{ background: '#0a1024', border: '1px solid #ffffff1a', borderRadius: 12 }} /></PieChart></ResponsiveContainer></div><div className="distribution-legend">{overview.costDistribution.map((item: any, index: number) => <div key={item.serviceModel}><span><i style={{ background: chartColors[index % chartColors.length] }} />{item.serviceModel}</span><strong>{formatCurrency(item.totalCost)}</strong></div>)}</div></div> : <div className="chart-empty"><Layers size={24} /><span>{loading ? 'Loading cost data…' : 'Cost distribution appears after you save estimates.'}</span></div>}
        </Card>
        <Card className="chart-card activity-card">
          <div className="card-heading"><div><span className="eyebrow">LATEST FROM YOUR WORKSPACE</span><h2>Recent activity</h2></div><Link className="text-link" to="/history">View history <ArrowRight size={14} /></Link></div>
          {activities.length ? <div className="activity-list">{activities.map(({ id, title, detail, date, icon: Icon }: any) => <div className="activity-row" key={id}><span className="activity-icon"><Icon size={16} /></span><div className="activity-copy"><strong>{title}</strong><span>{detail}</span></div><time>{new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</time></div>)}</div> : <div className="chart-empty"><History size={24} /><span>{loading ? 'Loading activity…' : 'Saved work will show up here.'}</span></div>}
        </Card>
      </div>
    </div>
  );
}

function Advisor() {
  const [step, setStep] = useState(1);
  const [result, setResult] = useState<any>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, getValues } = useForm<any>({ defaultValues: { 'Project name': '', Industry: '', 'Project description': '', 'Organization size': '' } });
  const steps = ['Project information', 'Technical requirements', 'Business requirements'];
  const fields = step === 1
    ? ['Project name', 'Industry', 'Project description', 'Organization size']
    : step === 2
      ? ['Infrastructure control', 'Server management', 'Storage requirements', 'Expected workload']
      : ['Monthly budget', 'Security requirements', 'Data privacy', 'Availability'];

  const submit = async () => {
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    try {
      setLoading(true);
      setError('');
      const values = getValues();
      const recommendation = await advisorService.recommend({
        projectName: values['Project name'] || 'Untitled project',
        projectDescription: values['Project description'],
        industry: values.Industry,
        organizationSize: values['Organization size'],
        infrastructureControl: values['Infrastructure control'],
        serverManagementPreference: values['Server management'],
        storageRequirements: values['Storage requirements'],
        expectedWorkload: values['Expected workload'],
        monthlyBudget: values['Monthly budget'],
        securityRequirements: values['Security requirements'],
        dataPrivacyRequirements: values['Data privacy'],
        availabilityRequirements: values.Availability,
      });
      setResult(recommendation);
      setStep(4);
    } catch (e: any) {
      setError(e.response?.data?.message || 'Unable to generate a recommendation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (step === 4) {
    return (
      <div className="page-stack">
        <PageHeading eyebrow="CLOUDWISE / ADVISOR" title="Your recommendation." description="A workload-aware direction to help guide your next cloud decision." />
        <Card className="recommendation-result">
          <div className="result-kicker"><Sparkles size={16} /> {result?.confidenceScore}% confidence</div>
          <span className="eyebrow">RECOMMENDED SERVICE MODEL</span>
          <h2>{result?.recommendedServiceModel}</h2>
          <p className="result-explanation">{result?.explanation}</p>
          {result?.saveWarning && <div className="inline-alert"><ShieldCheck size={17} /><span>{result.saveWarning}</span><Link to="/auth">Sign in <ArrowRight size={14} /></Link></div>}
          <div className="recommendation-details">
            <div><span>Deployment model</span><strong>{result?.recommendedDeploymentModel}</strong></div>
            <div><span>Advantages</span><p>{result?.advantages?.join(' · ')}</p></div>
            <div><span>Considerations</span><p>{result?.limitations?.join(' · ')}</p></div>
          </div>
          <div className="result-actions"><button className="button button-outline" onClick={() => setStep(1)}><ArrowDownRight size={16} /> Refine requirements</button><Link className="button button-primary" to="/calculator">Explore cost estimate <ArrowRight size={16} /></Link></div>
        </Card>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <PageHeading eyebrow="CLOUDWISE / ADVISOR" title="Find your cloud fit." description="Share a little about your workload. CloudWise will recommend a service and deployment model." />
      <div className="advisor-layout">
        <Card className="advisor-form-card">
          <div className="stepper">{steps.map((label, index) => <div className={`stepper-item ${step >= index + 1 ? 'stepper-active' : ''}`} key={label}><span>{step > index + 1 ? <Check size={14} /> : `0${index + 1}`}</span><small>{label}</small></div>)}</div>
          <form onSubmit={handleSubmit(submit)}>
            <div className="form-section-heading"><span className="eyebrow">STEP 0{step}</span><h2>{steps[step - 1]}</h2><p>{step === 1 ? 'Start with a name and the context around your project.' : step === 2 ? 'Tell us what your application needs to run well.' : 'Add the business and governance priorities that matter.'}</p></div>
            <div className="field-grid">
              {fields.map(label => <label className="field" key={label}><span>{label}{label === 'Project name' && <i>*</i>}</span>
                {label === 'Project description'
                  ? <textarea rows={3} {...register(label)} placeholder="What are you building?" />
                  : <input {...register(label, { required: label === 'Project name' })} placeholder={label === 'Project name' ? 'e.g. Customer platform' : `Enter ${label.toLowerCase()}`} />}
              </label>)}
            </div>
            {error && <p className="form-error">{error}</p>}
            <div className="form-footer"><button type="button" className="button button-quiet" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}>Back</button><button className="button button-primary" disabled={loading}>{loading ? 'Analyzing…' : step === 3 ? 'Generate recommendation' : 'Continue'} {loading ? <span className="spinner" /> : <ArrowRight size={16} />}</button></div>
          </form>
        </Card>
        <aside className="advisor-aside"><div className="advisor-aside-glow" /><span className="feature-icon"><BrainCircuit size={22} /></span><span className="eyebrow">INTELLIGENT GUIDANCE</span><h3>Better cloud decisions start with the right questions.</h3><p>The recommendation uses the CloudWise backend engine and the workload details you provide.</p><div className="advisor-benefit"><Check size={16} /><span>Service model recommendation</span></div><div className="advisor-benefit"><Check size={16} /><span>Deployment model guidance</span></div><div className="advisor-benefit"><Check size={16} /><span>Clear explanation and trade-offs</span></div></aside>
      </div>
    </div>
  );
}

function CalculatorPage() {
  const [instanceCount, setInstanceCount] = useState(4);
  const [result, setResult] = useState<any>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm<any>({ defaultValues: { serviceModel: 'paas', computeUnits: 4, storageGB: 500, dataTransferGB: 100, usageHours: 720 } });

  const submit = async (values: any) => {
    try {
      setLoading(true);
      setError('');
      const estimate = await costService.calculate({
        ...values,
        computeUnits: Number(values.computeUnits),
        storageGB: Number(values.storageGB),
        dataTransferGB: Number(values.dataTransferGB),
        usageHours: Number(values.usageHours),
        instanceCount,
      });
      setResult(estimate);
    } catch (e: any) {
      setError(e.response?.data?.message || 'Unable to calculate costs. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const breakdown = result ? [
    { name: 'Compute', value: Number(result.computeCost || 0) },
    { name: 'Storage', value: Number(result.storageCost || 0) },
    { name: 'Network', value: Number(result.networkCost || 0) },
    { name: 'Additional', value: Number(result.additionalCost || 0) },
  ].filter(item => item.value > 0) : [];

  return (
    <div className="page-stack">
      <PageHeading eyebrow="CLOUDWISE / COST INTELLIGENCE" title="Understand your cloud costs." description="Estimate monthly spend using the official ABES Cloud rate card." />
      <div className="calculator-layout">
        <Card className="form-card">
          <div className="card-heading"><div><span className="eyebrow">CONFIGURATION</span><h2>Workload details</h2></div><span className="feature-icon feature-icon-small"><BarChart3 size={18} /></span></div>
          <form onSubmit={handleSubmit(submit)}>
            <label className="field"><span>Service model</span><select {...register('serviceModel')}><option value="paas">PaaS app instance</option><option value="iaas">IaaS on-demand</option><option value="reserved-iaas">Reserved IaaS</option><option value="saas">SaaS subscription</option><option value="on-premise">On-premise server</option></select></label>
            <label className="field"><span>Compute units</span><input type="number" min="1" {...register('computeUnits')} /></label>
            <label className="field"><span>Compute instances <b>{instanceCount}</b></span><input type="range" min="1" max="12" value={instanceCount} onChange={event => setInstanceCount(Number(event.target.value))} /></label>
            <div className="field-grid"><label className="field"><span>Storage (GB)</span><input type="number" min="0" {...register('storageGB')} /></label><label className="field"><span>Data transfer (GB)</span><input type="number" min="0" {...register('dataTransferGB')} /></label></div>
            <label className="field"><span>Usage hours per month</span><input type="number" min="0" max="720" {...register('usageHours')} /></label>
            {error && <p className="form-error">{error}</p>}
            <button className="button button-primary button-full" disabled={loading}>{loading ? 'Calculating…' : 'Calculate estimate'} <ArrowRight size={16} /></button>
          </form>
          <p className="form-footnote"><LockKeyhole size={13} /> Estimates use the existing ABES Cloud pricing model.</p>
        </Card>
        <div className="calculator-results">
          <Card className="total-cost-card"><span className="eyebrow">ESTIMATED MONTHLY COST</span><div className="cost-total">{result ? formatCurrency(result.totalMonthlyCost) : '₹—'}</div><p>{result ? 'Estimate calculated from your workload configuration.' : 'Submit your workload to see a detailed estimate.'}</p>{result?.saveWarning && <div className="save-warning">{result.saveWarning} <Link to="/auth">Sign in to save <ArrowRight size={13} /></Link></div>}</Card>
          <div className="cost-detail-grid"><Card className="cost-breakdown"><div className="card-heading"><div><span className="eyebrow">BREAKDOWN</span><h2>Where it goes</h2></div></div>{[['Compute',result?.computeCost],['Storage',result?.storageCost],['Network',result?.networkCost],['Additional services',result?.additionalCost]].map(([label,value]:any,index)=><div className="cost-row" key={label}><span><i style={{ background: chartColors[index] }} />{label}</span><strong>{result ? formatCurrency(value) : '—'}</strong></div>)}</Card><Card className="cost-visual"><div className="card-heading"><div><span className="eyebrow">COST MIX</span><h2>Resource share</h2></div></div>{breakdown.length ? <><div className="cost-pie"><ResponsiveContainer width="100%" height={172}><PieChart><Pie data={breakdown} dataKey="value" nameKey="name" innerRadius={48} outerRadius={72} paddingAngle={3} stroke="none">{breakdown.map((item, index) => <Cell key={item.name} fill={chartColors[index]} />)}</Pie><Tooltip formatter={value => formatCurrency(value)} contentStyle={{ background: '#0a1024', border: '1px solid #ffffff1a', borderRadius: 10 }} /></PieChart></ResponsiveContainer></div><div className="mini-legend">{breakdown.map((item, index) => <span key={item.name}><i style={{ background: chartColors[index] }} />{item.name}</span>)}</div></> : <div className="chart-empty compact"><BarChart3 size={21} /><span>Breakdown appears after calculation.</span></div>}</Card></div>
        </div>
      </div>
    </div>
  );
}

function Simulator() {
  const [result, setResult] = useState<any>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm<any>({ defaultValues: { simulationName: 'Customer API workload', minimumInstances: 1, maximumInstances: 8, initialInstances: 2, scaleUpThreshold: 70, scaleDownThreshold: 30 } });

  const run = async (values: any) => {
    try {
      setLoading(true);
      setError('');
      const simulation = await simulationService.run(Object.fromEntries(Object.entries(values).map(([key, value]) => [key, key === 'simulationName' ? String(value) : Number(value)])));
      setResult(simulation);
    } catch (e: any) {
      setError(e.response?.data?.message || 'Unable to run simulation. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  const points = result?.points || [];

  return (
    <div className="page-stack">
      <PageHeading eyebrow="CLOUDWISE / AUTO-SCALING" title="Model your workload." description="Explore how capacity responds to CPU demand across a 24-hour simulation." />
      <div className="simulator-layout">
        <Card className="form-card">
          <div className="card-heading"><div><span className="eyebrow">SIMULATION SETUP</span><h2>Scaling configuration</h2></div><span className="feature-icon feature-icon-small"><Activity size={18} /></span></div>
          <form onSubmit={handleSubmit(run)}>
            {[['Simulation name','simulationName','text'],['Minimum instances','minimumInstances','number'],['Maximum instances','maximumInstances','number'],['Initial instances','initialInstances','number'],['Scale-up threshold (%)','scaleUpThreshold','number'],['Scale-down threshold (%)','scaleDownThreshold','number']].map(([label,key,type]) => <label className="field" key={key}><span>{label}</span><input type={type} min={type === 'number' ? 0 : undefined} {...register(key)} /></label>)}
            {error && <p className="form-error">{error}</p>}
            <button className="button button-primary button-full" disabled={loading}>{loading ? 'Simulating…' : 'Run simulation'} {loading ? <span className="spinner" /> : <Play size={15} />}</button>
          </form>
          <p className="form-footnote"><ShieldCheck size={13} /> This models scaling behavior; it does not provision infrastructure.</p>
        </Card>
        <div className="simulation-results">
          {result?.saveWarning && <div className="save-warning">{result.saveWarning} <Link to="/auth">Sign in to save <ArrowRight size={13} /></Link></div>}
          <div className="metrics-grid metrics-grid-small">
            <MetricCard label="Peak CPU" value={result ? `${result.peakCpu}%` : '—'} detail="Observed in simulation" icon={Cpu} tone="cyan" />
            <MetricCard label="Maximum instances" value={result?.maximumActiveInstances ?? '—'} detail="Capacity reached" icon={Server} tone="purple" />
            <MetricCard label="Scaling events" value={result?.totalScalingEvents ?? '—'} detail="Scale up or down" icon={Activity} tone="blue" />
          </div>
          <Card className="chart-card simulator-chart"><div className="card-heading"><div><span className="eyebrow">24-HOUR SIMULATION</span><h2>CPU & instance capacity</h2></div><span className="chart-legend"><i className="legend-dot cyan-dot" /> CPU <i className="legend-dot purple-dot" /> Instances</span></div>
            {points.length ? <div className="chart-wrap"><ResponsiveContainer width="100%" height={300}><ComposedChart data={points} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}><CartesianGrid stroke="#ffffff10" vertical={false} /><XAxis dataKey="hour" tick={{ fill: '#7586a6', fontSize: 10 }} axisLine={false} tickLine={false} interval={3} /><YAxis yAxisId="cpu" domain={[0,100]} unit="%" tick={{ fill: '#7586a6', fontSize: 10 }} axisLine={false} tickLine={false} /><YAxis yAxisId="instances" orientation="right" allowDecimals={false} tick={{ fill: '#7586a6', fontSize: 10 }} axisLine={false} tickLine={false} /><Tooltip content={<ChartTooltip />} /><Area yAxisId="cpu" type="monotone" dataKey="cpu" name="CPU" stroke="#00e5ff" strokeWidth={2.3} fill="#00e5ff20" activeDot={{ r: 5 }} /><Line yAxisId="instances" type="stepAfter" dataKey="activeInstances" name="Instances" stroke="#8b5cf6" strokeWidth={2} dot={false} /></ComposedChart></ResponsiveContainer></div> : <div className="chart-empty"><Activity size={24} /><span>Run a simulation to see the backend-generated workload curve.</span></div>}
          </Card>
          <Card className="chart-card"><div className="card-heading"><div><span className="eyebrow">EVENT LOG</span><h2>Scaling timeline</h2></div><span className="event-count">{result?.events?.length ?? 0} events</span></div>
            {result?.events?.length ? <div className="event-list">{result.events.map((event: any) => <div className="event-row" key={`${event.timestamp}-${event.eventType}`}><span className={`event-marker ${event.eventType === 'scale_up' ? 'event-up' : 'event-down'}`}>{event.eventType === 'scale_up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}</span><time>{String(event.timestamp).padStart(2,'0')}:00</time><div><strong>{event.eventType === 'scale_up' ? 'Scale up' : 'Scale down'}</strong><span>{event.description}</span></div><b>{event.cpuUtilization}% CPU</b></div>)}</div> : <p className="muted-copy">Scaling events from the backend appear here after a run.</p>}
          </Card>
        </div>
      </div>
    </div>
  );
}

function HistoryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    historyService.list().then((data: any) => {
      const rows = [
        ...(data.recommendations || []).map((item: any) => ({ id: item.id, name: item.project?.name || 'Cloud recommendation', type: 'Recommendation', result: `${item.recommendedServiceModel} · ${item.recommendedDeploymentModel}`, date: item.createdAt, icon: Bot })),
        ...(data.costs || []).map((item: any) => ({ id: item.id, name: 'Cost estimate', type: 'Cost comparison', result: `${formatCurrency(item.totalMonthlyCost)}/month`, date: item.createdAt, icon: BarChart3 })),
        ...(data.simulations || []).map((item: any) => ({ id: item.id, name: item.simulationName, type: 'Scaling simulation', result: `${item.maximumActiveInstances} max instances · ${item.totalScalingEvents} events`, date: item.createdAt, icon: Activity })),
      ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setItems(rows);
    }).catch((e: any) => setError(e.response?.status === 401 ? 'Sign in to view your saved history.' : 'Unable to load saved history. Check the API connection and try again.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-stack">
      <PageHeading eyebrow="CLOUDWISE / HISTORY" title="Your work, in one place." description="Revisit recommendations, cost estimates and simulation results saved to your account." />
      {error ? <div className="inline-alert"><ShieldCheck size={18} /><span>{error}</span><Link to="/auth">Sign in <ArrowRight size={14} /></Link></div> : <Card className="history-card">
        <div className="history-toolbar"><div><span className="eyebrow">ACCOUNT RECORDS</span><h2>{loading ? 'Loading history…' : `${items.length} saved ${items.length === 1 ? 'record' : 'records'}`}</h2></div><span className="history-lock"><LockKeyhole size={14} /> Private to your account</span></div>
        {loading ? <div className="history-loading"><span className="spinner" /> Loading saved records…</div> : items.length ? <div className="history-table-wrap"><table className="history-table"><thead><tr><th>Project / name</th><th>Type</th><th>Result</th><th>Date</th></tr></thead><tbody>{items.map(({ id, name, type, result, date, icon: Icon }) => <tr key={id}><td><span className="history-name"><i><Icon size={16} /></i>{name}</span></td><td><span className="type-pill">{type}</span></td><td>{result}</td><td>{new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td></tr>)}</tbody></table></div> : <div className="empty-state"><History size={28} /><h3>No saved work yet</h3><p>Sign in before running an advisor, cost calculation or simulation to keep its result in your history.</p><Link className="button button-primary" to="/auth">Sign in to your account <ArrowRight size={15} /></Link></div>}
      </Card>}
    </div>
  );
}

function SettingsPage() {
  const savedUser = JSON.parse(localStorage.getItem('cloudwise_user') || '{"name":"","email":""}');
  const { register, handleSubmit, formState: { errors } } = useForm<{ name: string; email: string }>({ defaultValues: savedUser });
  const [notice, setNotice] = useState('');
  const [preferences, setPreferences] = useState(() => JSON.parse(localStorage.getItem('cloudwise_preferences') || '{"emailNotifications":true,"weeklyInsights":true,"usageAlerts":true}'));
  const saveProfile = async (values: { name: string; email: string }) => {
    try {
      const updated: any = await authService.updateProfile(values);
      localStorage.setItem('cloudwise_user', JSON.stringify(updated));
      setNotice('Profile saved to your CloudWise account.');
    } catch (e: any) {
      setNotice(e.response?.data?.message || 'Unable to save your profile. Sign in and try again.');
    }
  };
  const togglePreference = (key: string) => {
    const updated = { ...preferences, [key]: !preferences[key] };
    setPreferences(updated);
    localStorage.setItem('cloudwise_preferences', JSON.stringify(updated));
  };

  return (
    <div className="page-stack">
      <PageHeading eyebrow="CLOUDWISE / SETTINGS" title="Your workspace, your way." description="Manage account details and workspace preferences." />
      <div className="settings-grid">
        <Card className="form-card"><div className="card-heading"><div><span className="eyebrow">ACCOUNT PROFILE</span><h2>Personal details</h2></div><UserRound size={19} /></div>
          <form onSubmit={handleSubmit(saveProfile)}><label className="field"><span>Full name</span><input {...register('name',{required:true,minLength:2})} /></label>{errors.name&&<p className="form-error">Enter at least 2 characters.</p>}<label className="field"><span>Email address</span><input type="email" {...register('email',{required:true})} /></label>{errors.email&&<p className="form-error">Enter a valid email address.</p>}{notice&&<p className={notice.startsWith('Unable')?'form-error':'success-message'}>{notice}</p>}<button className="button button-primary">Save profile <Check size={15} /></button></form>
        </Card>
        <Card className="settings-options"><div className="card-heading"><div><span className="eyebrow">PREFERENCES</span><h2>Workspace settings</h2></div><Settings size={19} /></div>
          {[['emailNotifications','Email notifications','Updates about account activity'],['weeklyInsights','Weekly insights','A summary of saved cloud work'],['usageAlerts','Usage alerts','Notices about your saved estimates']].map(([key,title,description])=><div className="preference-row" key={key}><div><strong>{title}</strong><span>{description}</span></div><button className={`switch ${preferences[key]?'switch-on':''}`} role="switch" aria-checked={preferences[key]} aria-label={title} onClick={()=>togglePreference(key)}><i /></button></div>)}
        </Card>
        <Card className="security-card"><div className="security-icon"><ShieldCheck size={20} /></div><div><span className="eyebrow">SECURITY</span><h2>Account protection</h2><p>Your workspace data is scoped to your signed-in CloudWise account. Use sign out on the sidebar to end this session on a shared device.</p><div className="security-status"><span className="status-dot" /> JWT session protection enabled</div></div></Card>
      </div>
    </div>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentTime = useCurrentTime();
  const [registerMode, setRegisterMode] = useState(searchParams.get('mode') === 'register');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm<{ name: string; email: string; password: string }>();

  const submit = async (values: { name: string; email: string; password: string }) => {
    try {
      setLoading(true);
      setError('');
      const result: any = registerMode ? await authService.register(values) : await authService.login(values);
      localStorage.setItem('cloudwise_token', result.token);
      localStorage.setItem('cloudwise_user', JSON.stringify(result.user));
      navigate('/dashboard');
    } catch (e: any) {
      setError(e.response?.data?.message || 'Unable to connect to CloudWise. Check the API and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-glow" />
      <div className="auth-top"><Brand /><div className="auth-top-actions"><LiveClock currentTime={currentTime} /><Link className="button button-quiet" to="/">Back to home <ArrowRight size={15} /></Link></div></div>
      <div className="auth-layout">
        <div className="auth-promo"><span className="eyebrow">YOUR CLOUD WORKSPACE</span><h1>Make room for<br /><span className="text-gradient-cyan">clearer decisions.</span></h1><p>Sign in to keep your recommendations, estimates and simulations together in one private workspace.</p><div className="auth-promo-points"><span><Check size={15} /> Private account history</span><span><Check size={15} /> CloudWise recommendations</span><span><Check size={15} /> Saved cost and scaling results</span></div></div>
        <Card className="auth-card"><span className="eyebrow">{registerMode ? 'CREATE YOUR ACCOUNT' : 'WELCOME BACK'}</span><h2>{registerMode ? 'Start with CloudWise.' : 'Sign in to continue.'}</h2><p>{registerMode ? 'Create an account to save your cloud work.' : 'Your cloud workspace is ready when you are.'}</p>
          <form onSubmit={handleSubmit(submit)}>{registerMode&&<label className="field"><span>Full name</span><input {...register('name',{required:true,minLength:2})} placeholder="Your name" /></label>}<label className="field"><span>Email address</span><input type="email" {...register('email',{required:true})} placeholder="you@example.com" /></label><label className="field"><span>Password</span><input type="password" {...register('password',{required:true,minLength:8})} placeholder={registerMode?'At least 8 characters':'Your password'} /></label>{error&&<p className="form-error">{error}</p>}<button className="button button-primary button-full" disabled={loading}>{loading?'Please wait…':registerMode?'Create account':'Sign in'} <ArrowRight size={16} /></button></form>
          <button className="auth-switch" onClick={()=>{setRegisterMode(!registerMode);setError('')}}>{registerMode?'Already have an account? Sign in':'New to CloudWise? Create an account'}</button>
        </Card>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<Shell><Dashboard /></Shell>} />
        <Route path="/advisor" element={<Shell><Advisor /></Shell>} />
        <Route path="/calculator" element={<Shell><CalculatorPage /></Shell>} />
        <Route path="/simulator" element={<Shell><Simulator /></Shell>} />
        <Route path="/history" element={<Shell><HistoryPage /></Shell>} />
        <Route path="/settings" element={<Shell><SettingsPage /></Shell>} />
      </Routes>
    </BrowserRouter>
  );
}
