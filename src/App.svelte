<script>
  let taskTitle = $state('')
  let tasks = $state([
    { id: 1, title: 'Review onboarding flow', project: 'Website redesign', done: false },
    { id: 2, title: 'Ship the new dashboard', project: 'Mobile app', done: true },
    { id: 3, title: 'Share sprint update', project: 'Marketing site', done: false },
  ])
  let nextTaskId = 4

  const features = [
    { name: 'Task Boards', detail: 'Keep every task organized and moving forward.', icon: 'board' },
    { name: 'Sprint Planning', detail: 'Plan focused sprints your whole team can trust.', icon: 'plan' },
    { name: 'Real-time Collaboration', detail: 'Make decisions together, without the busywork.', icon: 'people' },
    { name: 'Analytics', detail: 'Turn progress into a clearer picture of what’s next.', icon: 'chart' },
    { name: 'Calendar', detail: 'See milestones, deadlines, and team capacity at a glance.', icon: 'calendar' },
    { name: 'Notifications', detail: 'Stay in the loop on the updates that matter.', icon: 'bell' },
  ]

  const projects = [
    {
      name: 'Website redesign',
      description: 'A faster, more thoughtful experience for every customer.',
      progress: 78,
      color: 'blue',
      people: ['KM', 'AL', 'JD'],
      deadline: 'Jun 28, 2026',
    },
    {
      name: 'Mobile app',
      description: 'Bring the whole workflow along, wherever work happens.',
      progress: 54,
      color: 'cyan',
      people: ['RS', 'MK', 'TW'],
      deadline: 'Jul 12, 2026',
    },
    {
      name: 'Marketing site',
      description: 'A clearer story and a better path from first click to sign-up.',
      progress: 32,
      color: 'violet',
      people: ['AF', 'CL', 'NP'],
      deadline: 'Aug 04, 2026',
    },
  ]

  function addTask() {
    const title = taskTitle.trim()
    if (!title) return

    tasks.unshift({ id: nextTaskId++, title, project: 'Personal tasks', done: false })
    taskTitle = ''
  }

  function toggleTask(id) {
    const task = tasks.find((item) => item.id === id)
    if (task) task.done = !task.done
  }

  function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id)
  }
</script>

<svelte:head>
  <meta
    name="description"
    content="Sprint Hub helps teams plan sprints, organize projects, and ship their best work."
  />
</svelte:head>

<header class="site-header">
  <nav class="nav shell" aria-label="Main navigation">
    <a class="brand" href="#home" aria-label="Sprint Hub home">
      <span class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 17.5 10 5l3.1 7 2-4 4.9 9.5H4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M8 17.5h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      </span>
      <span>Sprint Hub</span>
    </a>
    <div class="nav-links">
      <a href="#home">Home</a>
      <a href="#tasks">Tasks</a>
      <a href="#projects">Projects</a>
      <a href="#team">Team</a>
    </div>
    <a class="button button-small button-primary nav-cta" href="#pricing">Get Started <span aria-hidden="true">↗</span></a>
  </nav>
</header>

<main>
  <section class="hero shell" id="home">
    <div class="hero-copy">
      <div class="eyebrow"><span class="eyebrow-dot"></span> A calmer way to get work done</div>
      <h1>Manage your sprints.<br /><span>Ship faster.</span></h1>
      <p class="hero-description">
        Bring your team, tasks, and timelines together. Spend less time chasing updates and more time making great work.
      </p>
      <div class="hero-actions">
        <a class="button button-primary" href="#tasks">Start Free <span aria-hidden="true">→</span></a>
        <a class="button button-quiet" href="#dashboard"><span class="play-icon" aria-hidden="true">▶</span> View Demo</a>
      </div>
      <div class="hero-proof">
        <div class="proof-avatars" aria-hidden="true">
          <span>KM</span><span>AL</span><span>JD</span><span>+</span>
        </div>
        <p><strong>Teams doing their best work.</strong><br />Join 12,000+ teams on Sprint Hub</p>
      </div>
    </div>

    <div class="hero-visual" id="dashboard">
      <div class="visual-glow"></div>
      <div class="dashboard-window">
        <div class="window-top">
          <div class="window-dots"><i></i><i></i><i></i></div>
          <span>Workspace / Product team</span>
          <button class="more-button" aria-label="More dashboard options">···</button>
        </div>
        <div class="dash-content">
          <div class="dash-heading">
            <div><span class="muted-label">MONDAY, JUNE 22</span><h2>Good morning, Karim <span>✦</span></h2></div>
            <button class="dash-add" aria-label="Add a dashboard item">+</button>
          </div>
          <div class="dash-stats">
            <article class="mini-stat"><span>SPRINT PROGRESS</span><strong>72%</strong><div class="progress-track"><i style="width: 72%"></i></div><small>On track for Friday</small></article>
            <article class="mini-stat"><span>COMPLETED</span><strong>18 <small>/ 25 tasks</small></strong><div class="mini-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
          </div>
          <div class="dash-section-title"><strong>Today’s focus</strong><a href="#tasks">View all <span aria-hidden="true">→</span></a></div>
          <div class="focus-list">
            <div class="focus-row"><span class="check-mark">✓</span><span>Finalize component library</span><b class="status status-done">Done</b></div>
            <div class="focus-row"><span class="check-empty"></span><span>Review mobile prototypes</span><b class="status status-progress">In Progress</b></div>
            <div class="focus-row"><span class="check-empty"></span><span>Write release notes</span><b class="status status-todo">To Do</b></div>
          </div>
          <div class="dash-footer"><div class="dash-people"><span>KM</span><span>AL</span><span>JD</span><span>+2</span></div><span>5 people working today</span><div class="activity-pulse"></div></div>
        </div>
      </div>
      <div class="floating-note"><span class="note-icon">↗</span><div><strong>Looking good!</strong><small>Team velocity is up 18%</small></div></div>
    </div>

    <div class="hero-stats">
      <div><strong>12k<span>+</span></strong><span>Teams</span></div>
      <div><strong>98<span>%</span></strong><span>Satisfaction</span></div>
      <div><strong>40<span>+</span></strong><span>Countries</span></div>
      <p>Built for teams that<br />care about the details.</p>
    </div>
  </section>

  <section class="section features-section" id="features">
    <div class="shell">
      <div class="section-heading">
        <div><span class="section-kicker">Everything in sync</span><h2>Less busywork.<br /><span>More momentum.</span></h2></div>
        <p>All the tools your team needs to stay aligned, focused, and moving in the same direction.</p>
      </div>
      <div class="feature-grid">
        {#each features as feature}
          <article class="feature-card">
            <div class="feature-icon" aria-hidden="true">
              {#if feature.icon === 'board'}
                <svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="4" width="17" height="16" rx="3" stroke="currentColor" stroke-width="1.6" /><path d="M9 4v16m6-16v10m-9-6h3m3 0h3m-3 3h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
              {:else if feature.icon === 'plan'}
                <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.6" /><path d="M12 7v5l3.5 2M8 2.8 6.5 4M16 2.8 17.5 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
              {:else if feature.icon === 'people'}
                <svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="1.6" /><path d="M3.5 19v-1.2A4.8 4.8 0 0 1 8.3 13h1.4a4.8 4.8 0 0 1 4.8 4.8V19m-.2-13.8a3 3 0 0 1 0 5.7m2 2.2a4.8 4.8 0 0 1 4.2 4.7V19" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
              {:else if feature.icon === 'chart'}
                <svg viewBox="0 0 24 24" fill="none"><path d="M4 19.5h16M6.5 16v-4m5 4V6m5 10V9m5 7V4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
              {:else if feature.icon === 'calendar'}
                <svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="15.5" rx="3" stroke="currentColor" stroke-width="1.6" /><path d="M7.5 3.5v3m9-3v3M4 9.5h16M8 13h2m4 0h2m-8 3h2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
              {:else}
                <svg viewBox="0 0 24 24" fill="none"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /><path d="M19 3v3m-1.5-1.5h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
              {/if}
            </div>
            <h3>{feature.name}</h3>
            <p>{feature.detail}</p>
            <span class="feature-arrow" aria-hidden="true">↗</span>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <section class="section projects-section" id="projects">
    <div class="shell">
      <div class="section-heading projects-heading">
        <div><span class="section-kicker">Work, in perspective</span><h2>Your projects,<br /><span>all in one place.</span></h2></div>
        <a class="text-link" href="#tasks">Explore your workspace <span aria-hidden="true">→</span></a>
      </div>
      <div class="project-grid">
        {#each projects as project}
          <article class="project-card">
            <div class="project-topline"><span class="project-symbol {project.color}"><span></span></span><button class="more-button" aria-label="More options for {project.name}">···</button></div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div class="project-progress-label"><span>Project progress</span><strong>{project.progress}%</strong></div>
            <div class="progress-track project-track"><i class="{project.color}" style="width: {project.progress}%"></i></div>
            <div class="project-bottom"><div class="project-avatars" aria-label="Project team">{#each project.people as person}<span>{person}</span>{/each}</div><span class="deadline">Due {project.deadline}</span></div>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <section class="section tasks-section" id="tasks">
    <div class="shell tasks-layout">
      <div class="tasks-intro">
        <span class="section-kicker">Make a little progress</span>
        <h2>Start with<br /><span>what’s next.</span></h2>
        <p>A good plan starts with one clear next step. Add a task and keep the momentum going.</p>
        <div class="task-quote"><span aria-hidden="true">“</span><p>Great things are done by a series of small things brought together.</p><small>— Vincent van Gogh</small></div>
      </div>
      <div class="task-panel">
        <div class="task-panel-header"><div><span class="section-kicker">YOUR TASKS</span><h3>Today’s priorities</h3></div><span class="task-count">{tasks.filter((task) => !task.done).length} left</span></div>
        <form class="task-form" onsubmit={(event) => { event.preventDefault(); addTask() }}>
          <label class="sr-only" for="new-task">Add a task</label>
          <input id="new-task" bind:value={taskTitle} placeholder="What needs to get done?" />
          <button class="button button-primary add-task-button" type="submit" aria-label="Add task">Add task <span aria-hidden="true">+</span></button>
        </form>
        <ul class="task-list">
          {#each tasks as task (task.id)}
            <li class:task-done={task.done}>
              <button class="task-checkbox" class:checked={task.done} onclick={() => toggleTask(task.id)} aria-label={task.done ? `Mark ${task.title} as not done` : `Mark ${task.title} as done`}>{#if task.done}<span>✓</span>{/if}</button>
              <span class="task-copy"><strong>{task.title}</strong><small>{task.project}</small></span>
              <button class="delete-task" onclick={() => deleteTask(task.id)} aria-label="Delete {task.title}">×</button>
            </li>
          {/each}
          {#if tasks.length === 0}<li class="empty-tasks">You’re all clear. Add a task when you’re ready.</li>{/if}
        </ul>
        <div class="task-panel-footer"><span><span class="footer-dot"></span> Your list is just for you</span><span>{tasks.length} total</span></div>
      </div>
    </div>
  </section>

  <section class="section pricing-section" id="pricing">
    <div class="shell">
      <div class="pricing-heading"><span class="section-kicker">Simple, thoughtful pricing</span><h2>Room to grow.<br /><span>No surprises.</span></h2><p>Start free. Find your rhythm. Upgrade when you’re ready.</p></div>
      <div class="pricing-grid">
        <article class="price-card"><span class="plan-name">Free</span><p>For finding your flow.</p><div class="price"><strong>$0</strong><span>/ forever</span></div><a class="button button-outline" href="#tasks">Get started free <span aria-hidden="true">→</span></a><span class="includes-label">THE ESSENTIALS</span><ul><li>Up to 5 team members</li><li>Unlimited tasks & projects</li><li>Basic sprint boards</li><li>7-day activity history</li></ul></article>
        <article class="price-card featured-price"><div class="popular-label">MOST POPULAR</div><span class="plan-name">Pro</span><p>For teams in their stride.</p><div class="price"><strong>$8</strong><span>/ member / month</span></div><a class="button button-primary" href="#tasks">Start 14-day trial <span aria-hidden="true">→</span></a><span class="includes-label">EVERYTHING IN FREE, PLUS</span><ul><li>Unlimited team members</li><li>Advanced sprint planning</li><li>Project insights & reports</li><li>Unlimited activity history</li></ul></article>
        <article class="price-card"><span class="plan-name">Team</span><p>For work at every scale.</p><div class="price"><strong>$16</strong><span>/ member / month</span></div><a class="button button-outline" href="#tasks">Talk to our team <span aria-hidden="true">→</span></a><span class="includes-label">EVERYTHING IN PRO, PLUS</span><ul><li>Dedicated team workspace</li><li>Custom roles & permissions</li><li>Priority support</li><li>Advanced security controls</li></ul></article>
      </div>
      <p class="pricing-note">All plans include a 14-day trial of Pro. No credit card required.</p>
    </div>
  </section>

  <section class="closing-cta">
    <div class="shell closing-content"><div><span class="section-kicker">Your next sprint starts here</span><h2>Make room for<br /><span>your best work.</span></h2></div><a class="button button-primary" href="#tasks">Get started for free <span aria-hidden="true">→</span></a></div>
  </section>
</main>

<footer class="site-footer">
  <div class="shell footer-main">
    <div class="footer-brand"><a class="brand" href="#home"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 17.5 10 5l3.1 7 2-4 4.9 9.5H4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M8 17.5h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg></span><span>Sprint Hub</span></a><p>A little more focus.<br />A lot more forward.</p></div>
    <div class="footer-links"><div><strong>Product</strong><a href="#features">Features</a><a href="#projects">Projects</a><a href="#pricing">Pricing</a></div><div><strong>Explore</strong><a href="#team">Our team</a><a href="#tasks">Get started</a><a href="#dashboard">Product demo</a></div><div><strong>Social</strong><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://x.com/" target="_blank" rel="noreferrer">X / Twitter ↗</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a></div></div>
  </div>
  <div class="shell footer-bottom"><span>© 2026 Karim Faddoul. All rights reserved.</span><span>Made for teams that move together <span class="footer-heart">✦</span></span></div>
</footer>

<style>
  :global(html) { scroll-behavior: smooth; scroll-padding-top: 88px; }
  :global(body) { background: #0A0A0F; color: #94A3B8; }
  :global(button), :global(input) { font: inherit; }
  :global(a) { color: inherit; text-decoration: none; }
  .shell { width: min(1160px, calc(100% - 64px)); margin-inline: auto; }
  .site-header { position: sticky; z-index: 20; top: 0; border-bottom: 1px solid rgba(148, 163, 184, .12); background: rgba(10, 10, 15, .88); backdrop-filter: blur(18px); }
  .nav { min-height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 30px; }
  .brand { display: inline-flex; align-items: center; gap: 10px; color: #94A3B8; font-size: 16px; font-weight: 700; letter-spacing: -.4px; white-space: nowrap; }
  .brand-mark { width: 30px; height: 30px; display: grid; place-items: center; border-radius: 9px; color: #94A3B8; background: #2563EB; }
  .brand-mark svg { width: 20px; height: 20px; }
  .nav-links { display: flex; align-items: center; gap: 34px; margin-left: auto; margin-right: auto; }
  .nav-links a, .footer-links a { color: #94A3B8; font-size: 13px; transition: color .2s ease; }
  .nav-links a:hover, .footer-links a:hover { color: #22D3EE; }
  .button { min-height: 48px; display: inline-flex; align-items: center; justify-content: center; gap: 14px; padding: 0 21px; border: 1px solid transparent; border-radius: 9px; font-size: 13px; font-weight: 650; transition: transform .2s ease, background .2s ease, border-color .2s ease; cursor: pointer; }
  .button:hover { transform: translateY(-2px) scale(1.02); }
  .button-primary { background: #2563EB; color: #94A3B8; }
  .button-primary:hover { background: #2563EB; box-shadow: 0 8px 26px rgba(37, 99, 235, .24); }
  .button-small { min-height: 39px; padding: 0 15px; }
  .button-quiet { border-color: rgba(148, 163, 184, .2); color: #94A3B8; background: transparent; }
  .button-quiet:hover, .button-outline:hover { border-color: #2563EB; background: rgba(37, 99, 235, .1); }
  .play-icon { font-size: 10px; color: #22D3EE; }
  .hero { display: grid; grid-template-columns: .95fr 1.05fr; align-items: center; column-gap: 55px; padding-top: 102px; padding-bottom: 49px; animation: fade-up .75s ease both; }
  .hero-copy { position: relative; z-index: 1; }
  .eyebrow, .section-kicker { color: #22D3EE; font-size: 10px; font-weight: 700; letter-spacing: 1.6px; text-transform: uppercase; }
  .eyebrow { display: inline-flex; align-items: center; gap: 9px; padding: 9px 12px; border: 1px solid rgba(34, 211, 238, .18); border-radius: 30px; background: rgba(34, 211, 238, .04); }
  .eyebrow-dot, .footer-dot { width: 6px; height: 6px; border-radius: 50%; background: #22D3EE; box-shadow: 0 0 12px rgba(34, 211, 238, .7); }
  h1, h2, h3, p { margin: 0; }
  .hero h1 { margin-top: 26px; color: #94A3B8; font-size: clamp(42px, 5.25vw, 66px); line-height: 1.04; letter-spacing: -3.2px; font-weight: 650; }
  .hero h1 span, .section-heading h2 span, .tasks-intro h2 span, .pricing-heading h2 span, .closing-content h2 span { color: #2563EB; }
  .hero-description { max-width: 430px; margin-top: 22px; color: #94A3B8; font-size: 15px; line-height: 1.85; }
  .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
  .hero-proof { display: flex; align-items: center; gap: 13px; margin-top: 37px; }
  .proof-avatars, .project-avatars, .dash-people { display: flex; align-items: center; }
  .proof-avatars span, .project-avatars span, .dash-people span { display: grid; place-items: center; border: 2px solid #111118; border-radius: 50%; color: #94A3B8; background: #111118; font-size: 9px; font-weight: 700; }
  .proof-avatars span { width: 28px; height: 28px; margin-left: -6px; }
  .proof-avatars span:first-child, .project-avatars span:first-child, .dash-people span:first-child { margin-left: 0; background: rgba(37, 99, 235, .32); }
  .proof-avatars span:nth-child(2), .project-avatars span:nth-child(2) { background: rgba(34, 211, 238, .2); }
  .proof-avatars span:nth-child(3), .project-avatars span:nth-child(3) { background: rgba(139, 92, 246, .25); }
  .proof-avatars span:last-child { background: #111118; }
  .hero-proof p { color: #94A3B8; font-size: 10px; line-height: 1.65; }
  .hero-proof strong { color: #94A3B8; font-size: 11px; }
  .hero-visual { position: relative; padding: 10px 0 30px; }
  .visual-glow { position: absolute; z-index: -1; width: 78%; height: 70%; top: 14%; left: 12%; border-radius: 50%; background: rgba(37, 99, 235, .15); filter: blur(75px); }
  .dashboard-window { overflow: hidden; border: 1px solid rgba(148, 163, 184, .19); border-radius: 13px; background: #111118; box-shadow: 0 28px 80px rgba(0, 0, 0, .35); transform: perspective(1200px) rotateY(-3deg) rotateX(1deg); }
  .window-top { height: 43px; display: flex; align-items: center; justify-content: space-between; padding: 0 15px; border-bottom: 1px solid rgba(148, 163, 184, .12); color: #94A3B8; font-size: 9px; }
  .window-dots { display: flex; gap: 5px; }
  .window-dots i { width: 6px; height: 6px; border-radius: 50%; background: #94A3B8; opacity: .4; }
  .window-dots i:first-child { background: #8B5CF6; opacity: .85; }
  .more-button { border: 0; background: none; color: #94A3B8; font-size: 21px; line-height: 1; cursor: pointer; }
  .dash-content { padding: 23px 24px 17px; }
  .dash-heading { display: flex; align-items: center; justify-content: space-between; }
  .muted-label, .mini-stat > span { color: #94A3B8; font-size: 8px; letter-spacing: 1px; }
  .dash-heading h2 { margin-top: 7px; color: #94A3B8; font-size: 15px; font-weight: 600; }
  .dash-heading h2 span { color: #22D3EE; font-size: 13px; }
  .dash-add { width: 26px; height: 26px; border: 1px solid rgba(148, 163, 184, .16); border-radius: 7px; background: #111118; color: #94A3B8; font-size: 18px; }
  .dash-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 20px; }
  .mini-stat { min-height: 102px; padding: 13px; border: 1px solid rgba(148, 163, 184, .13); border-radius: 8px; background: rgba(10, 10, 15, .6); }
  .mini-stat > span { display: block; }
  .mini-stat > strong { display: block; margin-top: 8px; color: #94A3B8; font-size: 22px; font-weight: 600; }
  .mini-stat > strong small { color: #94A3B8; font-size: 9px; font-weight: 400; }
  .mini-stat > small { display: block; margin-top: 8px; color: #94A3B8; font-size: 8px; }
  .progress-track { overflow: hidden; height: 4px; border-radius: 8px; background: rgba(148, 163, 184, .14); }
  .progress-track i { display: block; height: 100%; border-radius: inherit; background: #2563EB; }
  .mini-stat .progress-track { margin-top: 6px; }
  .mini-bars { height: 19px; display: flex; align-items: end; gap: 4px; margin-top: 3px; }
  .mini-bars i { width: 9%; border-radius: 2px 2px 0 0; background: rgba(37, 99, 235, .65); }
  .mini-bars i:nth-child(1) { height: 35%; }.mini-bars i:nth-child(2) { height: 55%; }.mini-bars i:nth-child(3) { height: 45%; }.mini-bars i:nth-child(4) { height: 78%; }.mini-bars i:nth-child(5) { height: 60%; }.mini-bars i:nth-child(6) { height: 88%; }.mini-bars i:nth-child(7) { height: 100%; background: #22D3EE; }
  .dash-section-title { display: flex; justify-content: space-between; align-items: center; margin: 21px 0 9px; color: #94A3B8; font-size: 10px; }
  .dash-section-title a { color: #22D3EE; font-size: 9px; }
  .focus-list { border: 1px solid rgba(148, 163, 184, .12); border-radius: 8px; }
  .focus-row { min-height: 37px; display: flex; align-items: center; gap: 9px; padding: 0 10px; border-bottom: 1px solid rgba(148, 163, 184, .09); color: #94A3B8; font-size: 8px; }
  .focus-row:last-child { border-bottom: 0; }
  .check-mark, .check-empty { width: 12px; height: 12px; display: grid; place-items: center; border: 1px solid rgba(148, 163, 184, .3); border-radius: 4px; font-size: 8px; }
  .check-mark { border-color: #2563EB; background: #2563EB; color: #94A3B8; }
  .status { margin-left: auto; padding: 4px 6px; border-radius: 4px; font-size: 7px; font-weight: 500; }
  .status-done { color: #22D3EE; background: rgba(34, 211, 238, .1); }
  .status-progress { color: #8B5CF6; background: rgba(139, 92, 246, .12); }
  .status-todo { color: #94A3B8; background: rgba(148, 163, 184, .1); }
  .dash-footer { display: flex; align-items: center; gap: 8px; margin-top: 15px; color: #94A3B8; font-size: 8px; }
  .dash-people span { width: 20px; height: 20px; margin-left: -6px; font-size: 6px; }
  .activity-pulse { width: 6px; height: 6px; margin-left: auto; border-radius: 50%; background: #22D3EE; box-shadow: 0 0 10px rgba(34, 211, 238, .6); }
  .floating-note { position: absolute; right: -25px; bottom: 3px; display: flex; align-items: center; gap: 10px; padding: 12px 15px; border: 1px solid rgba(148, 163, 184, .16); border-radius: 9px; background: #111118; box-shadow: 0 14px 35px rgba(0, 0, 0, .35); animation: float 4s ease-in-out infinite; }
  .note-icon { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 8px; background: rgba(34, 211, 238, .11); color: #22D3EE; }
  .floating-note strong, .floating-note small { display: block; }
  .floating-note strong { color: #94A3B8; font-size: 10px; }
  .floating-note small { margin-top: 3px; color: #94A3B8; font-size: 8px; }
  .hero-stats { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr) 1.7fr; align-items: center; margin-top: 62px; padding-top: 27px; border-top: 1px solid rgba(148, 163, 184, .14); }
  .hero-stats div { display: flex; align-items: baseline; gap: 10px; }
  .hero-stats div strong { color: #94A3B8; font-size: 25px; letter-spacing: -1px; }
  .hero-stats div strong span { color: #22D3EE; font-size: 17px; }
  .hero-stats div > span { color: #94A3B8; font-size: 11px; }
  .hero-stats > p { justify-self: end; color: #94A3B8; font-size: 10px; line-height: 1.6; }
  .section { padding: 106px 0; }
  .features-section { border-top: 1px solid rgba(148, 163, 184, .1); background: #111118; }
  .section-heading { display: flex; justify-content: space-between; align-items: end; gap: 30px; margin-bottom: 42px; }
  .section-heading h2, .tasks-intro h2, .pricing-heading h2, .closing-content h2 { margin-top: 15px; color: #94A3B8; font-size: clamp(34px, 4vw, 47px); line-height: 1.08; letter-spacing: -1.9px; font-weight: 600; }
  .section-heading > p { max-width: 330px; padding-bottom: 5px; color: #94A3B8; font-size: 13px; line-height: 1.85; }
  .feature-grid { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid rgba(148, 163, 184, .13); border-left: 1px solid rgba(148, 163, 184, .13); }
  .feature-card { position: relative; min-height: 190px; padding: 24px 24px 22px; border-right: 1px solid rgba(148, 163, 184, .13); border-bottom: 1px solid rgba(148, 163, 184, .13); transition: transform .22s ease, background .22s ease; }
  .feature-card:hover, .project-card:hover { z-index: 1; transform: translateY(-5px); background-color: rgba(37, 99, 235, .04); }
  .feature-icon { width: 37px; height: 37px; display: grid; place-items: center; border: 1px solid rgba(37, 99, 235, .23); border-radius: 10px; color: #22D3EE; background: rgba(37, 99, 235, .1); }
  .feature-icon svg { width: 19px; height: 19px; }
  .feature-card h3 { margin-top: 21px; color: #94A3B8; font-size: 13px; font-weight: 600; }
  .feature-card p { max-width: 235px; margin-top: 8px; color: #94A3B8; font-size: 11px; line-height: 1.7; }
  .feature-arrow { position: absolute; top: 27px; right: 25px; color: #94A3B8; font-size: 14px; opacity: 0; transition: opacity .2s ease; }
  .feature-card:hover .feature-arrow { opacity: 1; color: #22D3EE; }
  .projects-section { background: #0A0A0F; }
  .projects-heading { align-items: end; }
  .text-link { padding-bottom: 7px; color: #94A3B8; font-size: 11px; transition: color .2s ease; }
  .text-link span { margin-left: 8px; color: #22D3EE; }
  .text-link:hover { color: #22D3EE; }
  .project-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .project-card { min-height: 240px; padding: 21px; border: 1px solid rgba(148, 163, 184, .15); border-radius: 11px; background: #111118; transition: transform .22s ease, border-color .22s ease, background .22s ease; }
  .project-card:hover { border-color: rgba(37, 99, 235, .45); }
  .project-topline { display: flex; align-items: center; justify-content: space-between; }
  .project-symbol { width: 33px; height: 33px; display: grid; place-items: center; border-radius: 9px; background: rgba(37, 99, 235, .15); }
  .project-symbol span { width: 11px; height: 11px; border: 2px solid #2563EB; border-radius: 3px; transform: rotate(45deg); }
  .project-symbol.cyan { background: rgba(34, 211, 238, .1); }.project-symbol.cyan span { border-color: #22D3EE; border-radius: 50%; }
  .project-symbol.violet { background: rgba(139, 92, 246, .13); }.project-symbol.violet span { border-color: #8B5CF6; border-radius: 2px; transform: rotate(0); }
  .project-card h3 { margin-top: 19px; color: #94A3B8; font-size: 14px; font-weight: 600; }
  .project-card > p { min-height: 34px; margin-top: 7px; color: #94A3B8; font-size: 10px; line-height: 1.7; }
  .project-progress-label { display: flex; justify-content: space-between; margin-top: 20px; color: #94A3B8; font-size: 9px; }
  .project-progress-label strong { color: #94A3B8; font-size: 10px; }
  .project-track { height: 5px; margin-top: 8px; }
  .project-track i.cyan { background: #22D3EE; }.project-track i.violet { background: #8B5CF6; }
  .project-bottom { display: flex; justify-content: space-between; align-items: center; margin-top: 17px; }
  .project-avatars span { width: 23px; height: 23px; margin-left: -6px; font-size: 6px; }
  .deadline { color: #94A3B8; font-size: 8px; }
  .tasks-section { border-top: 1px solid rgba(148, 163, 184, .1); border-bottom: 1px solid rgba(148, 163, 184, .1); background: #111118; }
  .tasks-layout { display: grid; grid-template-columns: .8fr 1.2fr; align-items: center; gap: 90px; }
  .tasks-intro h2 { margin-top: 16px; }
  .tasks-intro > p { max-width: 340px; margin-top: 17px; color: #94A3B8; font-size: 12px; line-height: 1.85; }
  .task-quote { max-width: 315px; position: relative; margin-top: 44px; padding-left: 18px; border-left: 1px solid rgba(34, 211, 238, .45); }
  .task-quote > span { position: absolute; top: -11px; left: 17px; color: #22D3EE; font-size: 25px; }
  .task-quote p { padding-top: 12px; color: #94A3B8; font-size: 11px; font-style: italic; line-height: 1.7; }
  .task-quote small { display: block; margin-top: 8px; color: #94A3B8; font-size: 9px; }
  .task-panel { padding: 24px; border: 1px solid rgba(148, 163, 184, .17); border-radius: 12px; background: #0A0A0F; box-shadow: 0 20px 55px rgba(0, 0, 0, .22); }
  .task-panel-header { display: flex; align-items: center; justify-content: space-between; }
  .task-panel-header h3 { margin-top: 8px; color: #94A3B8; font-size: 16px; font-weight: 600; }
  .task-count { padding: 6px 9px; border-radius: 5px; color: #22D3EE; background: rgba(34, 211, 238, .09); font-size: 9px; }
  .task-form { display: flex; gap: 8px; margin-top: 21px; }
  .task-form input { width: 100%; min-width: 0; height: 43px; padding: 0 12px; border: 1px solid rgba(148, 163, 184, .17); border-radius: 7px; outline: none; background: #111118; color: #94A3B8; font-size: 10px; transition: border-color .2s ease; }
  .task-form input:focus { border-color: #2563EB; }
  .task-form input::placeholder { color: #94A3B8; opacity: .65; }
  .add-task-button { min-height: 43px; flex: 0 0 auto; padding-inline: 13px; font-size: 10px; }
  .task-list { padding: 0; margin: 16px 0 0; list-style: none; }
  .task-list li { min-height: 58px; display: flex; align-items: center; gap: 11px; border-bottom: 1px solid rgba(148, 163, 184, .1); }
  .task-checkbox { width: 17px; height: 17px; flex: 0 0 auto; display: grid; place-items: center; padding: 0; border: 1px solid rgba(148, 163, 184, .36); border-radius: 5px; background: transparent; color: #94A3B8; font-size: 10px; cursor: pointer; }
  .task-checkbox.checked { border-color: #2563EB; background: #2563EB; }
  .task-copy { min-width: 0; display: flex; flex: 1; flex-direction: column; gap: 4px; }
  .task-copy strong { overflow: hidden; color: #94A3B8; font-size: 10px; font-weight: 550; text-overflow: ellipsis; white-space: nowrap; }
  .task-copy small { color: #94A3B8; font-size: 8px; }
  .task-done .task-copy strong { text-decoration: line-through; opacity: .55; }
  .delete-task { width: 26px; height: 26px; border: 0; border-radius: 6px; background: transparent; color: #94A3B8; font-size: 18px; opacity: .55; cursor: pointer; transition: color .2s ease, background .2s ease, opacity .2s ease; }
  .delete-task:hover { color: #22D3EE; background: rgba(34, 211, 238, .08); opacity: 1; }
  .task-list .empty-tasks { min-height: 78px; justify-content: center; color: #94A3B8; font-size: 10px; }
  .task-panel-footer { display: flex; justify-content: space-between; margin-top: 16px; color: #94A3B8; font-size: 8px; }
  .task-panel-footer > span:first-child { display: flex; align-items: center; gap: 7px; }
  .footer-dot { width: 5px; height: 5px; }
  .pricing-section { background: #0A0A0F; }
  .pricing-heading { text-align: center; }
  .pricing-heading h2 { margin-top: 14px; }
  .pricing-heading > p { margin-top: 14px; color: #94A3B8; font-size: 12px; }
  .pricing-grid { display: grid; grid-template-columns: repeat(3, 1fr); align-items: stretch; gap: 16px; margin-top: 43px; }
  .price-card { position: relative; padding: 26px 23px 25px; border: 1px solid rgba(148, 163, 184, .15); border-radius: 11px; background: #111118; transition: transform .2s ease, border-color .2s ease; }
  .price-card:hover { transform: translateY(-4px); border-color: rgba(148, 163, 184, .36); }
  .featured-price { border-color: rgba(37, 99, 235, .75); box-shadow: 0 0 40px rgba(37, 99, 235, .1); }
  .popular-label { position: absolute; top: -11px; right: 19px; padding: 6px 9px; border-radius: 5px; background: #2563EB; color: #94A3B8; font-size: 7px; font-weight: 700; letter-spacing: .8px; }
  .plan-name { color: #94A3B8; font-size: 13px; font-weight: 650; }
  .price-card > p { margin-top: 6px; color: #94A3B8; font-size: 9px; }
  .price { display: flex; align-items: baseline; gap: 7px; margin: 24px 0 19px; }
  .price strong { color: #94A3B8; font-size: 31px; letter-spacing: -1px; }
  .price span { color: #94A3B8; font-size: 9px; }
  .price-card .button { width: 100%; min-height: 42px; font-size: 10px; }
  .button-outline { border-color: rgba(148, 163, 184, .2); color: #94A3B8; background: transparent; }
  .includes-label { display: block; margin-top: 24px; color: #94A3B8; font-size: 8px; letter-spacing: .9px; }
  .price-card ul { display: grid; gap: 13px; padding: 0; margin: 15px 0 0; list-style: none; }
  .price-card li { position: relative; padding-left: 18px; color: #94A3B8; font-size: 9px; }
  .price-card li::before { content: '✓'; position: absolute; left: 0; color: #22D3EE; font-size: 10px; }
  .pricing-note { margin-top: 21px; color: #94A3B8; text-align: center; font-size: 9px; }
  .closing-cta { padding: 60px 0; border-block: 1px solid rgba(148, 163, 184, .12); background: #111118; }
  .closing-content { display: flex; align-items: end; justify-content: space-between; gap: 25px; }
  .closing-content h2 { margin-top: 13px; font-size: 38px; }
  .closing-content > .button { margin-bottom: 5px; }
  .site-footer { background: #0A0A0F; }
  .footer-main { display: flex; justify-content: space-between; gap: 50px; padding-top: 48px; padding-bottom: 40px; }
  .footer-brand p { margin-top: 14px; color: #94A3B8; font-size: 10px; line-height: 1.8; }
  .footer-links { display: grid; grid-template-columns: repeat(3, minmax(100px, 1fr)); gap: 42px; }
  .footer-links > div { display: grid; align-content: start; gap: 12px; }
  .footer-links strong { margin-bottom: 4px; color: #94A3B8; font-size: 10px; font-weight: 600; }
  .footer-links a { font-size: 9px; }
  .footer-bottom { display: flex; justify-content: space-between; gap: 20px; padding-top: 17px; padding-bottom: 18px; border-top: 1px solid rgba(148, 163, 184, .12); color: #94A3B8; font-size: 8px; }
  .footer-heart { color: #22D3EE; }
  .sr-only { position: absolute; overflow: hidden; width: 1px; height: 1px; padding: 0; margin: -1px; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  @keyframes fade-up { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
  @media (max-width: 900px) {
    .shell { width: min(100% - 44px, 720px); }
    .hero { grid-template-columns: 1fr; row-gap: 38px; padding-top: 75px; }
    .hero-copy { max-width: 590px; }
    .hero-visual { width: min(100%, 590px); justify-self: center; }
    .hero-stats { margin-top: 24px; }
    .tasks-layout { grid-template-columns: 1fr; gap: 42px; }
    .tasks-intro > p { max-width: 520px; }
    .task-quote { margin-top: 24px; }
    .project-card { padding: 17px; }
    .project-bottom { align-items: start; flex-direction: column; gap: 8px; }
  }
  @media (max-width: 640px) {
    .shell { width: calc(100% - 36px); }
    .nav { min-height: 67px; gap: 12px; }
    .brand { font-size: 14px; gap: 7px; }
    .brand-mark { width: 27px; height: 27px; }
    .nav-links { position: fixed; z-index: 25; right: 0; bottom: 0; left: 0; justify-content: space-around; gap: 0; padding: 14px 10px calc(14px + env(safe-area-inset-bottom)); border-top: 1px solid rgba(148, 163, 184, .16); background: rgba(10, 10, 15, .96); backdrop-filter: blur(18px); }
    .nav-links a { font-size: 10px; }
    .nav-cta { min-height: 35px; padding: 0 10px; font-size: 10px; }
    .hero { padding-top: 65px; padding-bottom: 36px; }
    .hero h1 { font-size: clamp(39px, 11vw, 56px); letter-spacing: -2.4px; }
    .hero-description { font-size: 13px; }
    .hero-actions .button { min-height: 44px; padding-inline: 14px; font-size: 11px; }
    .hero-stats { grid-template-columns: repeat(3, 1fr); row-gap: 19px; margin-top: 22px; }
    .hero-stats div { flex-direction: column; gap: 0; }
    .hero-stats div strong { font-size: 21px; }
    .hero-stats div > span { font-size: 9px; }
    .hero-stats > p { grid-column: 1 / -1; justify-self: start; }
    .dashboard-window { transform: none; }
    .dash-content { padding: 18px 13px 14px; }
    .floating-note { right: -3px; }
    .section { padding: 74px 0; }
    .section-heading { align-items: start; flex-direction: column; gap: 17px; margin-bottom: 29px; }
    .section-heading h2, .tasks-intro h2, .pricing-heading h2 { font-size: 37px; }
    .section-heading > p { font-size: 11px; }
    .feature-grid { grid-template-columns: repeat(2, 1fr); }
    .feature-card { min-height: 175px; padding: 17px 13px; }
    .feature-card h3 { margin-top: 17px; font-size: 11px; }
    .feature-card p { font-size: 9px; }
    .feature-icon { width: 32px; height: 32px; }
    .project-grid, .pricing-grid { grid-template-columns: 1fr; }
    .project-card { min-height: 220px; padding: 20px; }
    .project-bottom { align-items: center; flex-direction: row; }
    .projects-heading .text-link { margin-top: -3px; }
    .tasks-layout { gap: 34px; }
    .task-panel { padding: 17px 13px; }
    .task-form { gap: 6px; }
    .task-form input { padding-inline: 9px; font-size: 9px; }
    .add-task-button { gap: 6px; padding-inline: 9px; font-size: 9px; }
    .pricing-grid { gap: 19px; margin-top: 32px; }
    .price-card { padding: 24px 20px; }
    .closing-cta { padding: 45px 0; }
    .closing-content { align-items: start; flex-direction: column; }
    .closing-content h2 { font-size: 34px; }
    .footer-main { align-items: start; flex-direction: column; gap: 34px; padding-top: 38px; }
    .footer-links { width: 100%; gap: 10px; }
    .footer-bottom { flex-direction: column; gap: 8px; padding-bottom: 82px; font-size: 8px; }
  }
  @media (prefers-reduced-motion: reduce) {
    :global(html) { scroll-behavior: auto; }
    *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  }
</style>
