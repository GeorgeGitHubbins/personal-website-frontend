import React from 'react';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: 'Web Dev' | 'AI & Automation' | 'Cloud' | 'Systems Eng' | 'Startups';
  tags: string[];
  contentText: string; // Plain text version for searching and reading time calculation
  content: React.ReactNode;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'google-sites-to-react',
    title: 'From Google Sites to React: Why I Migrated My Personal Brand',
    excerpt: 'How and why I moved my portfolio from a drag-and-drop Google Sites page to a fully customized, autonomous React and TypeScript platform hosted on AWS S3.',
    date: '2026-05-15',
    category: 'Web Dev',
    tags: ['React', 'Web Performance', 'TypeScript', 'SEO'],
    contentText: `From Google Sites to React: Why I Migrated My Personal Brand. For several years, my online portfolio lived on Google Sites. It was simple, free, and easy to maintain. As my career in data science and systems engineering evolved, the limits of drag-and-drop website builders became obvious.
A Single-Page Application (SPA) is a web application that loads a single HTML shell and dynamically updates the view in the browser without full-page reloads. Migrating to a custom React, TypeScript, and Vite SPA removed four core bottlenecks: no custom JavaScript, rigid styling, no programmatic control, and no AI-agent integration.
By moving to React, TypeScript, and Vite, I built an Interactive Systems Node Graph in the Playground, a searchable Career Assistant, an interactive Work Experience timeline, and an automated AWS S3 and CloudFront deployment pipeline costing under $0.50 per month.`,
    content: (
      <article className="blog-post-body">
        <p>For several years, my online portfolio lived on Google Sites. It was simple, free, and easy to maintain. However, as my work in <a href="/experience">systems engineering and data science</a> evolved, the limitations of drag-and-drop website builders became glaringly obvious.</p>
        <p>A <strong>Single-Page Application (SPA)</strong> is a web application that loads a single HTML shell and dynamically updates views in the browser without full-page reloads. Migrating from Google Sites to a custom <a href="https://react.dev/" target="_blank" rel="noopener noreferrer">React</a>, <a href="https://www.typescriptlang.org/" target="_blank" rel="noopener noreferrer">TypeScript</a>, and <a href="https://vite.dev/" target="_blank" rel="noopener noreferrer">Vite</a> SPA turned a static resume into a living engineering project.</p>

        <h2>The Core Bottlenecks of Google Sites</h2>
        <p>Google Sites works well for internal wikis, but it falls short for an engineering portfolio in four specific ways:</p>
        <ul>
          <li><strong>No Custom JavaScript:</strong> You cannot build stateful interactive tools like physics-based Canvas simulations or client-side search.</li>
          <li><strong>Styling Restrictions:</strong> You are locked into rigid block layouts rather than responsive CSS tokens and accessible design systems.</li>
          <li><strong>No Programmatic Control:</strong> You cannot fetch live API data, manage structured JSON-LD metadata, or automate deployments.</li>
          <li><strong>No AI-Agent Integration:</strong> A closed drag-and-drop platform cannot be audited, tested, or evolved by an autonomous agent in Git.</li>
        </ul>

        <blockquote>
          "As an engineer, your personal website shouldn't just list your projects; it should be one of your projects."
        </blockquote>

        <h2>Why React, TypeScript, and Vite?</h2>
        <table>
          <thead>
            <tr>
              <th>Layer</th>
              <th>Choice</th>
              <th>Why It Fits This Portfolio</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>UI Framework</strong></td>
              <td><a href="https://react.dev/" target="_blank" rel="noopener noreferrer">React</a> + <a href="https://vite.dev/" target="_blank" rel="noopener noreferrer">Vite</a></td>
              <td>Fast builds, modular components, and clean isolation for features like the <a href="/playground">Playground</a>.</td>
            </tr>
            <tr>
              <td><strong>Type Safety</strong></td>
              <td><a href="https://www.typescriptlang.org/" target="_blank" rel="noopener noreferrer">TypeScript</a></td>
              <td>Strict compile-time guardrails that prevent runtime bugs for both humans and autonomous agents.</td>
            </tr>
            <tr>
              <td><strong>Hosting</strong></td>
              <td>AWS S3 + CloudFront</td>
              <td>Static edge delivery for under $0.50/month—covered in detail in <a href="/blog/serverless-portfolio-aws">Building a Serverless Portfolio on AWS</a>.</td>
            </tr>
          </tbody>
        </table>

        <h2>What the Migration Unlocked</h2>
        <p>Moving to a custom codebase enabled features that were impossible on Google Sites:</p>
        <ul>
          <li>An <strong>Interactive Systems Node Graph</strong> simulation in the <a href="/playground">Playground</a> (detailed in <a href="/blog/data-driven-systems-engineering">Data-Driven Decisions in Systems Engineering</a>).</li>
          <li>An interactive <a href="/experience">Work Experience</a> timeline and filterable <a href="/projects">Projects</a> showcase.</li>
          <li>Automated CI/CD maintenance via GitHub Actions and Gemini CLI—explained in <a href="/blog/automating-personal-website">Automating a Personal Website with Gemini CLI and GitHub Actions</a>.</li>
        </ul>

        <h2>Key Takeaway</h2>
        <p>If your portfolio only needs a bio and a link to LinkedIn, a site builder is fine. If you want your website to demonstrate how you architect, test, and automate software, owning the codebase pays for itself on day one.</p>
      </article>
    )
  },
  {
    slug: 'automating-personal-website',
    title: 'Automating a Personal Website with Gemini CLI and GitHub Actions',
    excerpt: 'A hands-on CI/CD walkthrough of how Gemini CLI runs on a scheduled GitHub Action every 3 days to read my backlog, ship features, run tests, and deploy to AWS.',
    date: '2026-05-28',
    category: 'AI & Automation',
    tags: ['AI Agents', 'CI/CD', 'GitHub Actions', 'Automation'],
    contentText: `Automating a Personal Website with Gemini CLI and GitHub Actions. What if your website could improve itself while you sleep? An Autonomous CI/CD Loop is a scheduled software pipeline in which an AI coding agent reads repository instructions, implements a scoped task, verifies tests, and commits changes without manual prompting.
In this portfolio, a GitHub Actions workflow runs every 3 days at 05:37 UTC (cron 37 5 */3 * *). It checks out the repository, installs Node.js dependencies, loads GEMINI.md and TODO.md, and invokes Gemini CLI to pick a task, edit files, run npm run lint, npm run build, and npm test, and push verified commits that trigger AWS S3 and CloudFront deployment.
Strict guardrails keep the loop safe: every commit must pass ESLint, TypeScript compilation, and Vitest checks, stay within AWS Free Tier cost limits, and avoid type-assertion shortcuts.`,
    content: (
      <article className="blog-post-body">
        <p>What if your personal website could improve itself while you sleep? After migrating my portfolio in <a href="/blog/google-sites-to-react">From Google Sites to React</a>, I wired <a href="https://github.com/google-gemini/gemini-cli" target="_blank" rel="noopener noreferrer">Gemini CLI</a> into <a href="https://docs.github.com/en/actions" target="_blank" rel="noopener noreferrer">GitHub Actions</a> so the repository can autonomously pick up backlog tasks, run verification, and deploy.</p>
        <p>An <strong>Autonomous CI/CD Loop</strong> is a scheduled software pipeline in which an AI coding agent reads repository instructions, implements a scoped change, verifies lint and test suites, and pushes commits without manual prompting.</p>

        <h2>The Scheduled Loop Architecture</h2>
        <p>The workflow lives in <code>.github/workflows/daily-improvement.yml</code> and runs on a cron schedule of <code>37 5 */3 * *</code>—every 3 days at 05:37 UTC to avoid top-of-the-hour runner spikes:</p>

        <div className="blog-code-container">
          <pre><code>{`+---------------------+      +------------------+      +------------------+
| GitHub Action       | ---> | Gemini CLI       | ---> | Reads GEMINI.md  |
| Every 3 Days (05:37)|      | Autonomous Mode  |      | & TODO.md        |
+---------------------+      +------------------+      +------------------+
                                                                |
                                                                v
+---------------------+      +------------------+      +------------------+
| Push Commit         | <--- | Self-Correct &   | <--- | Implements Code  |
| Triggers AWS Deploy |      | Lint/Build/Test  |      | & Writes Tests   |
+---------------------+      +------------------+      +------------------+`}</code></pre>
        </div>

        <ol>
          <li><strong>Cron Trigger:</strong> GitHub Actions launches an Ubuntu runner every 3 days at 05:37 UTC (and supports manual <code>workflow_dispatch</code> runs).</li>
          <li><strong>Context Loading:</strong> The runner installs Node.js dependencies and feeds <code>GEMINI.md</code> (architecture rules) and <code>TODO.md</code> (prioritized backlog) into Gemini CLI.</li>
          <li><strong>Scoped Implementation:</strong> The agent selects one concrete improvement, edits the relevant TypeScript/React files, and adds or updates <a href="https://vitest.dev/" target="_blank" rel="noopener noreferrer">Vitest</a> unit tests.</li>
          <li><strong>Verification Loop:</strong> The pipeline runs <code>npm run lint</code>, <code>npm run build</code>, and <code>npm test</code>. If a check fails, the agent reads the error output and iterates until everything passes.</li>
          <li><strong>Deploy on Push:</strong> Pushing the verified commit triggers the <a href="/blog/serverless-portfolio-aws">AWS S3 and CloudFront deployment workflow</a>.</li>
        </ol>

        <h2>Safety &amp; Quality Guardrails</h2>
        <p>Giving an autonomous agent write access to a production portfolio requires explicit constraints:</p>
        <ul>
          <li><strong>Mandatory CI Gates:</strong> Every change must pass ESLint, <code>tsc -b</code>, Vite production builds, and Vitest tests before syncing to <code>georgegittins.com</code>.</li>
          <li><strong>Zero Paid Dependencies:</strong> New features must remain static or client-side so monthly hosting stays under $0.50.</li>
          <li><strong>Clean TypeScript Only:</strong> Suppressing warnings or bypassing types with <code>any</code> is prohibited in <code>GEMINI.md</code>.</li>
        </ul>

        <h2>Key Takeaway</h2>
        <p>This workflow is the hands-on implementation behind the broader shift I reflect on in <a href="/blog/future-ai-powered-development">The Future of AI-Powered Development</a>. Clear repository rules (<code>GEMINI.md</code>) and automated tests turn an LLM from a chat helper into a reliable teammate. You can inspect the results across my <a href="/projects">Projects</a> and <a href="/playground">Playground</a>.</p>
      </article>
    )
  },
  {
    slug: 'serverless-portfolio-aws',
    title: 'Building a Serverless Portfolio on AWS: S3, CloudFront, and Route 53',
    excerpt: 'A step-by-step architecture guide to hosting a fast, HTTPS-secured React SPA on AWS S3, CloudFront, and Route 53 for under $0.50 per month.',
    date: '2026-06-10',
    category: 'Cloud',
    tags: ['AWS', 'CloudFront', 'S3', 'Serverless', 'DevOps'],
    contentText: `Building a Serverless Portfolio on AWS: S3, CloudFront, and Route 53. Personal websites should be fast, secure, and inexpensive to operate. Serverless Static Hosting is a cloud deployment model that serves pre-built HTML, CSS, and JavaScript files directly from object storage and edge caches without managing persistent servers.
This site combines Amazon S3 for durable static origin storage, Amazon CloudFront with AWS Certificate Manager for global HTTPS edge caching, and Amazon Route 53 for DNS alias routing.
To support client-side React Router paths like /experience or /blog without returning 404 errors on refresh, CloudFront is configured with a Custom Error Response mapping HTTP 404 to /index.html with an HTTP 200 status. Under the AWS CloudFront Always Free tier (1 TB data transfer out per month), total monthly cost stays below $0.50—consisting only of Route 53 hosted-zone fees.`,
    content: (
      <article className="blog-post-body">
        <p>Personal websites should be fast, secure, and cheap to operate. After moving off Google Sites in <a href="/blog/google-sites-to-react">From Google Sites to React</a>, I wanted hosting with zero server patching and predictable near-zero cost.</p>
        <p><strong>Serverless Static Hosting</strong> is a cloud deployment model that serves pre-built HTML, CSS, and JavaScript bundles directly from object storage and edge caches without provisioning or maintaining virtual machines.</p>

        <h2>The AWS Serverless Stack</h2>
        <p>Three AWS services work together to serve <code>georgegittins.com</code> globally:</p>
        <ul>
          <li><strong><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html" target="_blank" rel="noopener noreferrer">Amazon S3</a> (Origin Storage):</strong> Stores the compiled Vite production bundle (HTML, JS chunks, CSS, and WebP assets) with 11 nines of durability.</li>
          <li><strong><a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html" target="_blank" rel="noopener noreferrer">Amazon CloudFront</a> (Global CDN &amp; TLS):</strong> Caches assets at global edge locations and terminates HTTPS using a free TLS certificate from <a href="https://aws.amazon.com/certificate-manager/" target="_blank" rel="noopener noreferrer">AWS Certificate Manager (ACM)</a>.</li>
          <li><strong><a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html" target="_blank" rel="noopener noreferrer">Amazon Route 53</a> (DNS):</strong> Maps both <code>georgegittins.com</code> and <code>www.georgegittins.com</code> to the CloudFront distribution via alias records.</li>
        </ul>

        <h2>Solving SPA Routing on Static Storage</h2>
        <p>When a React SPA uses client-side routing, clicking from <code>/</code> to <a href="/experience">/experience</a> works inside the browser. However, refreshing <code>https://www.georgegittins.com/experience</code> sends a direct request to S3—which looks for a file named <code>experience</code> and returns <strong>404 Not Found</strong>.</p>
        <p>The clean serverless fix is a CloudFront <strong>Custom Error Response</strong>:</p>

        <div className="blog-code-container">
          <pre><code>{`CloudFront Custom Error Response:
------------------------------------------
HTTP Error Code:             404 (Not Found)
Error Caching Minimum TTL:   0 seconds
Customize Error Response:    Yes
Response Page Path:          /index.html
HTTP Response Code:          200 (OK)`}</code></pre>
        </div>

        <p>CloudFront intercepts the 404 from S3, serves <code>/index.html</code> with HTTP 200, and React Router renders the requested route seamlessly.</p>

        <h2>Cost &amp; Performance Breakdown</h2>
        <table>
          <thead>
            <tr>
              <th>Component</th>
              <th>AWS Free Tier / Pricing Basis</th>
              <th>Monthly Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>CloudFront CDN</strong></td>
              <td><a href="https://aws.amazon.com/cloudfront/pricing/" target="_blank" rel="noopener noreferrer">Always Free Tier</a>: 1 TB transfer out &amp; 10M requests/month</td>
              <td>$0.00</td>
            </tr>
            <tr>
              <td><strong>S3 Storage &amp; ACM SSL</strong></td>
              <td>&lt;5 MB static bundle + free public TLS certificate</td>
              <td>~$0.00</td>
            </tr>
            <tr>
              <td><strong>Route 53 Hosted Zone</strong></td>
              <td>Standard hosted zone fee ($0.50/zone/month)</td>
              <td>~$0.50</td>
            </tr>
          </tbody>
        </table>

        <h2>Key Takeaway</h2>
        <p>Pairing S3, CloudFront, and Route 53 with <a href="/blog/automating-personal-website">GitHub Actions CI/CD</a> gives you sub-second global loads, automatic HTTPS, and cache invalidation on every push—for less than the price of a coffee per year.</p>
      </article>
    )
  },
  {
    slug: 'data-driven-systems-engineering',
    title: 'Data-Driven Decisions in Systems Engineering: A Case Study',
    excerpt: 'How systems thinking, requirements traceability, Pareto trade studies, and an interactive node-graph simulation help navigate complex engineering trade-offs.',
    date: '2026-06-22',
    category: 'Systems Eng',
    tags: ['Systems Engineering', 'Data Visualization', 'Complexity', 'Modeling'],
    contentText: `Data-Driven Decisions in Systems Engineering: A Case Study. Systems Engineering is an interdisciplinary methodology for designing, integrating, and managing complex systems across their entire life cycle. In energy grids, transport infrastructure, and software platforms, components interact non-linearly and create emergent behavior that static documents cannot capture.
Three quantitative tools help engineers navigate complexity: Requirements Traceability Matrices linking stakeholder needs to subsystems, Parametric Trade Studies mapping optimal trade-offs along a Pareto Frontier, and Network Topology models that reveal single points of failure and cascading risks.
To make these ideas tangible, I built an Interactive Systems Node Graph simulation in the Playground using an HTML5 Canvas force-directed layout so visitors can drag nodes, add dependencies, and trigger cascading failures in real time.`,
    content: (
      <article className="blog-post-body">
        <p><strong>Systems Engineering</strong> is an interdisciplinary discipline for designing, integrating, and managing complex socio-technical systems across their full life cycle, as formalized by <a href="https://www.incose.org/about-systems-engineering/system-and-se-definitions" target="_blank" rel="noopener noreferrer">INCOSE</a>. From my MSc in Complex Systems Engineering and Management at <a href="https://www.tudelft.nl/" target="_blank" rel="noopener noreferrer">TU Delft</a> to my consulting work in energy and infrastructure (see <a href="/experience">Experience</a>), one lesson stands out: static documents fail when subsystems interact non-linearly.</p>

        <h2>Why Complex Systems Resist Intuition</h2>
        <p>In a complex system, individual modules interact through feedback loops to produce <em>emergent behavior</em>—system-level outcomes that cannot be predicted by inspecting any single part in isolation. A minor delay in sensor telemetry or a small capacity constraint in one grid node can cascade into a system-wide outage.</p>

        <h2>Three Data-Driven Systems Methods</h2>
        <ol>
          <li><strong>Requirements Traceability Matrices:</strong> A <strong>Requirements Traceability Matrix (RTM)</strong> is a structured mapping that links every stakeholder requirement to specific system components, software modules, and verification tests—so the blast radius of any requirement change is visible immediately.</li>
          <li><strong>Parametric Trade Studies &amp; Pareto Frontiers:</strong> A <strong>Pareto Frontier</strong> is the set of design configurations where no single objective (such as cost, latency, or resilience) can be improved without degrading another. Plotting candidate architectures against this frontier replaces gut-feel compromises with transparent trade-offs.</li>
          <li><strong>Network Topology &amp; Graph Analysis:</strong> Modeling physical and informational flows as a directed graph lets engineers compute node centrality (spotting single points of failure) and simulate failure cascades before deploying to production.</li>
        </ol>

        <h2>Interactive Case Study: The Systems Node Graph</h2>
        <p>To make network resilience intuitive rather than abstract, I built the <a href="/playground">Interactive Systems Node Graph</a> right inside this website's Playground using an HTML5 Canvas force-directed physics engine:</p>
        <ul>
          <li><strong>Dynamic Forces:</strong> Subsystem nodes (Power, Navigation, Comms, Control) repel via electrostatic forces while dependency links behave like springs.</li>
          <li><strong>Cascading Failure Simulation:</strong> Triggering a failure on a single node propagates disruption across connected subsystems in real time.</li>
          <li><strong>Live Topology Editing:</strong> Visitors can drag, add, and reconnect nodes to test how redundancy changes overall resilience.</li>
        </ul>

        <h2>Key Takeaway</h2>
        <p>Modern systems engineering is shifting from static PDF specifications toward living, data-driven models. That same principle—modeling how tasks, people, and technology interact as a system—also underpins my work on enterprise AI workflows in <a href="/blog/exposure-to-value-agentic-diagnostic">From Exposure to Value</a> and my <a href="/projects">Projects</a>.</p>
      </article>
    )
  },
  {
    slug: 'future-ai-powered-development',
    title: 'The Future of AI-Powered Development: My Experience with Gemini CLI',
    excerpt: 'Reflecting on the shift from reactive coding copilots to proactive autonomous agents—and what running Gemini CLI in production taught me about human-agent collaboration.',
    date: '2026-06-30',
    category: 'AI & Automation',
    tags: ['AI Agents', 'LLMs', 'Future of Work', 'Software Engineering'],
    contentText: `The Future of AI-Powered Development: My Experience with Gemini CLI. Software engineering is shifting from reactive autocomplete tools to autonomous, context-aware coding agents. An AI Coding Agent is a software system that can plan multi-file changes, invoke shell and file tools, run tests, and iteratively debug its own output toward a stated goal.
Unlike a reactive Copilot that waits for a prompt in a single editor tab, an autonomous agent inspects the full repository, follows explicit project conventions (such as GEMINI.md), and closes its own feedback loop using compiler and test output.
Autonomous agents do not replace engineers; they elevate the role toward system architecture, guardrail design, and product judgment.`,
    content: (
      <article className="blog-post-body">
        <p>Software engineering is moving rapidly past inline autocomplete into autonomous, context-aware coding agents. After wiring <a href="https://github.com/google-gemini/gemini-cli" target="_blank" rel="noopener noreferrer">Gemini CLI</a> into this website's CI pipeline (covered step-by-step in <a href="/blog/automating-personal-website">Automating a Personal Website</a>), I saw firsthand how differently engineering feels when AI can plan, test, and self-correct.</p>
        <p>An <strong>AI Coding Agent</strong> is an LLM-driven system that can inspect a codebase, plan multi-file changes, execute build and test commands, and iteratively repair errors toward a defined engineering goal.</p>

        <h2>Copilots vs. Autonomous Agents</h2>
        <table>
          <thead>
            <tr>
              <th>Dimension</th>
              <th>AI Copilots (Reactive)</th>
              <th>AI Agents (Proactive)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Execution Scope</strong></td>
              <td>Single-line completion or single-file chat snippets.</td>
              <td>Multi-file refactors, new components, and unit tests.</td>
            </tr>
            <tr>
              <td><strong>Workflow</strong></td>
              <td>Human prompts, reviews, copies, and runs every step.</td>
              <td>Human defines objective; agent plans, edits, builds, and verifies.</td>
            </tr>
            <tr>
              <td><strong>Self-Correction</strong></td>
              <td>Human pastes compiler errors back into chat.</td>
              <td>Agent reads CLI output from <code>tsc</code>/<code>eslint</code>/<code>vitest</code> and fixes root causes.</td>
            </tr>
            <tr>
              <td><strong>Context</strong></td>
              <td>Active editor tab or short chat window.</td>
              <td>Repository-wide search guided by explicit project rules (<code>GEMINI.md</code>).</td>
            </tr>
          </tbody>
        </table>

        <h2>Why Guardrails Beat Prompts</h2>
        <p>The biggest surprise in agentic development is that <strong>repository hygiene matters more than prompt cleverness</strong>. When a codebase has strict <a href="https://www.typescriptlang.org/" target="_blank" rel="noopener noreferrer">TypeScript</a> types, fast <a href="https://vitest.dev/" target="_blank" rel="noopener noreferrer">Vitest</a> tests, and a clear <code>GEMINI.md</code> operating manual, an agent can reliably diagnose a build error, fix the interface mismatch, and re-verify on its own.</p>
        <p>Without those deterministic feedback loops, an agent simply produces plausible-looking regressions faster.</p>

        <h2>The Engineer as Systems Architect</h2>
        <p>Autonomous agents do not remove the need for engineers—they shift the center of gravity. Routine refactors, boilerplate tests, and maintenance chores become delegable, freeing engineers to focus on architecture, user experience, and workflow design. It is the exact same pattern I see at the enterprise level in <a href="/blog/exposure-to-value-agentic-diagnostic">From Exposure to Value</a> and across my <a href="/projects">Projects</a>.</p>
      </article>
    )
  },
  {
    slug: 'exposure-to-value-agentic-diagnostic',
    title: 'From Exposure to Value: Rebuilding the Sia OrgReview AI Diagnostic',
    excerpt: 'How we rebuilt Sia’s AI OrgReview engine using agentic workflows and LLM orchestration to measure task-level AI exposure and redesign work around real adoption.',
    date: '2026-07-29',
    category: 'AI & Automation',
    tags: ['Agentic AI', 'Workflow Design', 'Systems Engineering', 'LLMs'],
    contentText: `From Exposure to Value: Rebuilding the Sia OrgReview AI Diagnostic. AI capability is no longer the bottleneck; organizational readiness and workflow design are. Industry surveys such as McKinsey's State of AI report show that while a majority of large organizations now use generative AI, most have yet to see material enterprise-level EBIT impact because only a minority have fundamentally redesigned their underlying workflows.
The AI Adoption Gap is the difference between the share of tasks in a role that AI can technically perform (technical exposure) and the share employees actually use AI for in daily work (real adoption).
To bridge this gap, I helped rebuild Sia's AI OrgReview diagnostic using an agentic LLM architecture that decomposes roles into atomic tasks, scores exposure, maps adoption gaps, and recommends concrete workflow redesigns. The key lesson: redesign the workflow before you redesign the roles.`,
    content: (
      <article className="blog-post-body">
        <p>For the past few years, enterprise AI conversations focused almost entirely on capability: <em>"Can an LLM write this code?"</em> or <em>"Can it analyze this dataset?"</em> Today, the answer is almost always <strong>yes</strong>.</p>
        <p>Yet a persistent value gap remains. According to <a href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai" target="_blank" rel="noopener noreferrer">McKinsey's State of AI research</a>, over 70% of organizations have adopted generative AI in at least one business function, while more than 80% report no material enterprise-level EBIT impact—and only around 21% have fundamentally redesigned their workflows. That gap is exactly what we targeted when rebuilding <a href="https://www.sia-partners.com/" target="_blank" rel="noopener noreferrer">Sia</a>'s <strong>AI OrgReview</strong> diagnostic.</p>

        <blockquote>
          "Redesign the workflow before you redesign the roles."
        </blockquote>

        <h2>Defining the Adoption Gap</h2>
        <p>The <strong>AI Adoption Gap</strong> is the measurable difference between the share of tasks in a role that AI can technically assist or automate (<em>technical exposure</em>) and the share employees actually use AI for day to day (<em>real adoption</em>).</p>
        <table>
          <thead>
            <tr>
              <th>Illustrative Role</th>
              <th>Technical Exposure</th>
              <th>Typical Real Adoption</th>
              <th>Untapped Adoption Gap</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Marketing Manager</strong></td>
              <td>~60% of tasks (copy, research, reporting)</td>
              <td>~20% (ad-hoc chat prompts)</td>
              <td><strong>~40%</strong> workflow redesign opportunity</td>
            </tr>
          </tbody>
        </table>
        <p>Closing that 40% gap is not a model-selection problem—it is a <a href="/blog/data-driven-systems-engineering">systems and workflow design</a> problem. Giving staff an open chat box rarely changes P&amp;L outcomes until the underlying process is rebuilt around human-AI collaboration.</p>

        <h2>Rebuilding OrgReview with Agentic Workflows</h2>
        <p>Moving OrgReview from static spreadsheets to a dynamic, agent-driven engine mirrored the shift I wrote about in <a href="/blog/future-ai-powered-development">The Future of AI-Powered Development</a>. The rebuilt pipeline orchestrates four stages:</p>
        <ol>
          <li><strong>Task Decomposition:</strong> Agents parse unstructured role descriptions into discrete, atomic tasks.</li>
          <li><strong>Exposure Assessment:</strong> Each task is scored against structured AI capability frameworks to estimate potential time and quality gains.</li>
          <li><strong>Adoption Modeling:</strong> Comparing exposure against survey and usage signals quantifies the role-level adoption gap.</li>
          <li><strong>Workflow Optimization:</strong> The engine recommends specific workflow redesigns—showing which repetitive steps to delegate to AI and where humans should reinvest their time.</li>
        </ol>

        <h2>Key Takeaway</h2>
        <p>Well-designed automation makes work <em>more</em> human, not less. When teams delegate repetitive data processing to agentic workflows, people spend more time on judgment, advisory work, and relationships. You can read more about my consulting background on my <a href="/experience">Experience</a> page or see how joining Sia followed my startup journey in <a href="/blog/young-startup-ceo-instantflows">Becoming a Startup CEO Out of University</a>.</p>
      </article>
    )
  },
  {
    slug: 'young-startup-ceo-instantflows',
    title: 'Becoming a Startup CEO Out of University—and Knowing When to Walk Away',
    excerpt: 'What I learned co-founding and running InstantFlows straight after my master’s: leading a remote team of 12 talented students, finding community through Global Shapers The Hague, moving to London, and making the hard call to leave.',
    date: '2026-11-28',
    category: 'Startups',
    tags: ['Startups', 'Leadership', 'Entrepreneurship', 'InstantFlows', 'Global Shapers', 'Career'],
    contentText: `Becoming a Startup CEO Out of University—and Knowing When to Walk Away. Straight after finishing my master's degree at TU Delft, I stepped into a role I never expected to hold that early in my career: CEO and co-founder of InstantFlows, a Rotterdam-based AI market research startup using large language models and virtual personas to simulate survey responses.
Synthetic Market Research is the practice of using AI-generated virtual personas to simulate target-audience survey responses in minutes rather than weeks of traditional panel recruitment.
Before InstantFlows, I worked part-time as a student data analyst for an entrepreneur who ran his own consultancy. When I graduated, he asked if I wanted to build his idea together under his holding company. It was a healthy working relationship with high autonomy: I ran recruitment, onboarding, two weekly stand-ups, open-door screen-sharing calls, bi-monthly check-ins, and yearly reviews for a remote team of 12 talented students.
Coordinating 12 people fully remotely meant organizing social gatherings to build camaraderie while still fighting the reality of working on separate islands over calls and online pair coding. Missing peer camaraderie outside work led me to Global Shapers The Hague—a World Economic Forum initiative where I became Vice Curator and Tech Officer and helped build NGO Link.
Ultimately, three realities converged: misalignment with my long-term goals in energy, deeper AI, and policy; unresolved stock option structures due to tax complexity; and financial strain when moving out of my accommodation. Working remotely let me spend a few months living in London, which gave me the mental levity to make a career switch into Sia. Even with the hard ending, I am deeply thankful for the chance to build a team, lead, and call myself CEO.`,
    content: (
      <article className="blog-post-body">
        <p>Straight after finishing my MSc at <a href="https://www.tudelft.nl/" target="_blank" rel="noopener noreferrer">TU Delft</a>, I stepped into a role I never expected to hold that early in my career: CEO and co-founder of <a href="https://instantflows.com" target="_blank" rel="noopener noreferrer"><strong>InstantFlows</strong></a>, a Rotterdam-based AI startup building synthetic market research tools.</p>
        <p><strong>Synthetic Market Research</strong> is the practice of using LLM-powered virtual personas to simulate target-audience survey responses in minutes rather than spending months recruiting traditional human panels. From the outside, "young AI startup CEO" sounds glossy. From the inside, it was a crash course in autonomy, remote leadership, building a team from scratch, and—eventually—learning when to walk away.</p>

        <h2>From Part-Time Student Analyst to Co-Founder</h2>
        <p>Before InstantFlows, I worked part-time as a student data analyst at JOR Energy Consultancy (see my full timeline on <a href="/experience">Experience</a>). When I graduated, the founder asked if I wanted to start something new together.</p>
        <p>The setup was unusual—and surprisingly healthy. InstantFlows was his brainchild, funded under his holding company while he continued running his consultancy part-time. I didn't have capital to invest, so we discussed stock options to reflect my contribution, and he gave me wide-open room to run the operation. I carried the brunt of the day-to-day execution, made operational calls, and learned leadership on the job.</p>

        <h2>Leading a Remote Team of 12 Talented Students</h2>
        <p>We always hoped to get an office someday, but in practice we operated fully remotely. I owned recruitment end-to-end: screening candidates, deciding who was a strong fit, bringing finalists to my co-founder for an interview, and onboarding them. Over time, I was leading a team of <strong>12 very talented students</strong>, several of whom later graduated into full-time roles.</p>
        <p>My week-to-week rhythm focused on keeping everyone unblocked and aligned:</p>
        <ul>
          <li><strong>Two weekly stand-ups:</strong> Reviewing what shipped, setting upcoming goals, and turning every meeting into a concrete to-do list.</li>
          <li><strong>Open-door troubleshooting:</strong> Anyone could message me when stuck, jump on a quick call, share their screen, and pair-code through the problem together.</li>
          <li><strong>Coaching &amp; reviews:</strong> Running bi-monthly check-ins and yearly reviews to track growth and keep everyone supported.</li>
        </ul>
        <p>Working with part-time students also meant adapting to uneven velocity. Exam weeks slowed output to a crawl, and then a massive burst of work would suddenly land the following week.</p>

        <h2>Working on Remote Islands—and Learning Without a Playbook</h2>
        <p>Even with such a capable group, coordinating 12 people fully remotely introduces real friction. We intentionally organized social gatherings to build camaraderie and stay connected as humans. Still, remote work inevitably leaves people operating on separate islands—deep collaboration is tough to sustain when almost every interaction happens over scheduled calls, screen sharing, and online pair coding.</p>

        <blockquote>
          "You can organize social gatherings and jump on endless screen shares, but in a fully remote startup, it still takes constant effort to stop a talented team from drifting onto separate islands."
        </blockquote>

        <p>Barely out of university myself, I built my management style in real time. I leaned on regular one-on-ones with my co-founder, who also joined our main group calls. He also connected me with an experienced DevOps practitioner he had worked with previously—an invaluable technical sounding board and trusted second opinion.</p>

        <h2>The Isolation of "King of the Hill"—and Finding Global Shapers The Hague</h2>
        <p>Being fully remote at the top—with very little seniority above me—had a quieter personal cost. I regularly missed the everyday camaraderie of an office and working alongside peers rather than always being "the boss."</p>
        <p>Looking for an in-person community outside of work led me to <a href="https://www.globalshapersthehague.com/" target="_blank" rel="noopener noreferrer"><strong>Global Shapers The Hague</strong></a>, an initiative of the <a href="https://www.globalshapers.org/" target="_blank" rel="noopener noreferrer">World Economic Forum</a>. Growing up in The Hague, it was also a meaningful way to stay rooted in my hometown.</p>
        <p>That community kept me in good spirits through months of non-stop remote startup work—and opened unexpected doors. I eventually stepped onto the hub's leadership team as <strong>Vice Curator &amp; Tech Officer</strong>, helping shape our operations and digital systems and contributing to local impact projects like <strong>NGO Link</strong> (featured in my <a href="/projects">Projects</a>).</p>

        <h2>Why I Chose to Leave—and How London Unlocked the Move</h2>
        <p>Deciding to leave InstantFlows was the hardest call of the entire journey. The working relationship with my co-founder was healthy, the product was genuinely fun to build, and I felt real pride in what we created. Walking away felt like letting go of something I had poured myself into.</p>
        <p>In the end, three realities converged:</p>
        <ol>
          <li><strong>Misalignment with long-term goals:</strong> InstantFlows was originally my co-founder's vision. I loved building it, but market research didn't match where I wanted my career to go—whether in the future of the energy sector, deeper into AI, or toward policy and politics.</li>
          <li><strong>Unresolved equity:</strong> Stock options were part of the plan from the start, yet navigating the tax structures meant we never finalized a concrete agreement. Even though I trusted we would eventually recognize my efforts, leaving it unsettled made it feel increasingly distant.</li>
          <li><strong>Financial strain and pace:</strong> Growth wasn't moving fast enough to keep up with real life. When I had to move out of my accommodation, the startup salary wasn't high enough to qualify for a new local rental.</li>
        </ol>
        <p>Ironically, that housing crunch became the turning point. Because InstantFlows was fully remote, I realized I could work from anywhere. I reached out to a friend and spent a few months living in <strong>London</strong>—an opportunity I recognize as a real privilege. Making that leap gave me an unexpected mental levity: if I could pick up my life, move to a new city, and genuinely thrive there, I could make a career switch too. That realization is what finally pushed me to search for my next chapter.</p>

        <h2>What Came Next—and Staying Grateful</h2>
        <p>Moving into my current role at <a href="https://www.sia-partners.com/" target="_blank" rel="noopener noreferrer"><strong>Sia</strong></a> (where I work on energy, infrastructure, and <a href="/blog/exposure-to-value-agentic-diagnostic">agentic AI diagnostics</a>) confirmed what I had been missing. Working with peers beside me, junior colleagues to mentor, and experienced leaders above me fits this stage of my life far better—I am learning faster and achieving more because of that dynamic.</p>
        <p>Even though I am candid about the frustrations and the hard ending, I am deeply thankful for the InstantFlows chapter. Not many people get to recruit a team of 12 right out of university, carry real responsibility, and call themselves a CEO—and I still enjoy having my friends joke about it. Leaving didn't erase what I built; it taught me that leadership isn't just about knowing how to start, it's also about having the clarity to know when it is time to move on.</p>
      </article>
    )
  }
];
