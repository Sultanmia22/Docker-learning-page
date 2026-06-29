'use client'
import { useEffect, useState } from "react";

const terminalLines = [
  { type: "cmd", text: "docker pull nginx:alpine" },
  { type: "out", text: "alpine: Pulling from library/nginx" },
  { type: "out", text: "✓ 3 layers already present" },
  { type: "success", text: "Status: Image is up to date" },
  { type: "empty", text: "" },
  { type: "cmd", text: "docker run -d -p 8080:80 nginx:alpine" },
  { type: "out", text: "a3f8e12c9d4b7e0f1a2b3c..." },
  { type: "success", text: "✓ Container started on :8080" },
  { type: "empty", text: "" },
  { type: "cmd", text: "docker ps" },
  { type: "out", text: "CONTAINER ID   IMAGE          STATUS" },
  { type: "out", text: "a3f8e12c9d4b   nginx:alpine   Up 3s" },
  { type: "cursor", text: "" },
];

interface Concept { icon: string; tag: string; title: string; desc: string }
interface Phase { num: string; title: string; desc: string; tags: string[] }
interface CmdGroup { title: string; cmds: { code: string; note: string }[] }

const concepts: Concept[] = [
  { icon: "📦", tag: "01 · image", title: "Docker Images", desc: "Read-only templates that define your container — built from Dockerfiles, layered for efficiency." },
  { icon: "🚢", tag: "02 · container", title: "Containers", desc: "Runnable instances of images — isolated, lightweight, and ephemeral by design." },
  { icon: "📋", tag: "03 · dockerfile", title: "Dockerfile", desc: "Blueprint instructions that describe how to build your image, step by step." },
  { icon: "💾", tag: "04 · volume", title: "Volumes", desc: "Persistent data storage that survives container restarts — databases, uploads, logs." },
  { icon: "🌐", tag: "05 · network", title: "Networking", desc: "How containers talk to each other and to the outside world — bridge, host, overlay." },
  { icon: "🎼", tag: "06 · compose", title: "Docker Compose", desc: "Define and run multi-container apps with a single YAML file and one command." },
];

const phases: Phase[] = [
  { num: "PHASE 01", title: "Foundations", desc: "Install Docker, understand the architecture, pull your first image, run your first container.", tags: ["install", "docker run", "docker ps"] },
  { num: "PHASE 02", title: "Build Images", desc: "Write Dockerfiles, use multi-stage builds, publish to Docker Hub.", tags: ["Dockerfile", "docker build", "layers"] },
  { num: "PHASE 03", title: "Multi-Container", desc: "Compose a full-stack app — frontend, backend, database — with Docker Compose.", tags: ["compose.yml", "services", "depends_on"] },
  { num: "PHASE 04", title: "Production", desc: "Health checks, secrets, image optimization, CI/CD pipeline integration.", tags: ["health", "secrets", "GitHub Actions"] },
];

const cmdGroups: CmdGroup[] = [
  {
    title: "Containers",
    cmds: [
      { code: "docker run -it ubuntu", note: "Run an interactive container" },
      { code: "docker ps -a", note: "List all containers" },
      { code: "docker stop <id>", note: "Stop a running container" },
      { code: "docker rm <id>", note: "Remove a container" },
      { code: "docker exec -it <id> sh", note: "Open shell inside container" },
    ],
  },
  {
    title: "Images",
    cmds: [
      { code: "docker build -t myapp .", note: "Build image from Dockerfile" },
      { code: "docker images", note: "List local images" },
      { code: "docker pull nginx:alpine", note: "Pull image from registry" },
      { code: "docker push user/repo", note: "Push to Docker Hub" },
      { code: "docker rmi <name>", note: "Remove an image" },
    ],
  },
  {
    title: "Compose",
    cmds: [
      { code: "docker compose up -d", note: "Start all services (detached)" },
      { code: "docker compose down", note: "Stop and remove containers" },
      { code: "docker compose logs -f", note: "Follow live logs" },
      { code: "docker compose build", note: "Rebuild service images" },
    ],
  },
  {
    title: "System",
    cmds: [
      { code: "docker system prune", note: "Clean unused resources" },
      { code: "docker volume ls", note: "List volumes" },
      { code: "docker network ls", note: "List networks" },
      { code: "docker inspect <name>", note: "Deep-dive into any object" },
    ],
  },
];

function Terminal() {
  const [lines, setLines] = useState<typeof terminalLines>([]);

  useEffect(() => {
    let currentIndex = 0;
    let timer: NodeJS.Timeout;

    const animate = () => {
      if (currentIndex < terminalLines?.length) {
        setLines((prev) => [...prev, terminalLines[currentIndex]]);
        const line = terminalLines[currentIndex];
        const delay = line?.type === "cmd" ? 600 : line?.type === "empty" ? 200 : 250;
        currentIndex++;
        timer = setTimeout(animate, delay);
      }
    };

    timer = setTimeout(animate, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full rounded-xl overflow-hidden border border-[#2496ED]/25 bg-[#0A1520]">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#0F1E2E] border-b border-[#2496ED]/15">
        <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <div className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-2 font-mono text-xs text-[#7A9CC0]">bash — docker.learn</span>
      </div>
      {/* Body */}
      <div className="p-5 font-mono text-[0.82rem] leading-[1.8] min-h-[240px]">
        {lines?.map((line, i) => (
          <div key={i} className="flex gap-2 mb-0.5">
            {line?.type === "cmd" && (
              <>
                <span className="text-[#00E676]">$</span>
                <span className="text-[#F0F6FF]">{line?.text}</span>
              </>
            )}
            {line?.type === "out" && (
              <span className="text-[#7A9CC0] pl-4">{line?.text}</span>
            )}
            {line?.type === "success" && (
              <span className="text-[#00E676] pl-4">{line?.text}</span>
            )}
            {line?.type === "cursor" && (
              <>
                <span className="text-[#00E676]">$</span>
                <span className="text-[#F0F6FF]">&nbsp;</span>
                <span className="inline-block w-2 h-3.5 bg-[#4AABF5] align-middle ml-0.5 animate-pulse" />
              </>
            )}
            {line?.type === "empty" && <span>&nbsp;</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DockerLanding() {
  return (
    <div className="w-full overflow-x-hidden bg-[#0D1B2A] text-[#F0F6FF]">
      {/* NAV */}
      <nav className="w-full flex items-center justify-between px-12 py-5 sticky top-0 z-50 backdrop-blur-sm bg-[#0D1B2A]/90 border-b border-[#2496ED]/20">
        <div className="flex items-center gap-2 font-mono text-lg font-semibold text-[#4AABF5]">
          <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
            <rect x="4" y="20" width="8" height="8" rx="2" fill="#2496ED" />
            <rect x="14" y="20" width="8" height="8" rx="2" fill="#2496ED" />
            <rect x="24" y="20" width="8" height="8" rx="2" fill="#2496ED" />
            <rect x="14" y="10" width="8" height="8" rx="2" fill="#4AABF5" />
            <rect x="24" y="10" width="8" height="8" rx="2" fill="#4AABF5" />
            <path d="M40 26c0 0-2-4-8-4H8s-4 8 4 12h24c6-1 7-6 4-8z" fill="#2496ED" opacity="0.3" />
            <ellipse cx="38" cy="26" rx="4" ry="4" fill="#2496ED" opacity="0.5" />
          </svg>
          docker<span className="text-[#F0F6FF]">.learn</span>
        </div>

        <ul className="flex gap-8 list-none m-0 p-0">
          {["Concepts", "Commands", "Path", "Projects"]?.map((item) => (
            <li key={item}>
              <a href="#" className="text-sm font-medium no-underline text-[#7A9CC0] hover:text-[#F0F6FF] transition-colors duration-200">
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button className="px-5 py-2 rounded-md text-sm font-semibold cursor-pointer border-0 bg-[#2496ED] text-[#F0F6FF] hover:bg-[#4AABF5] transition-colors duration-200">
          Start Learning
        </button>
      </nav>

      {/* HERO */}
      <div className="w-full max-w-[1100px] mx-auto px-12 pt-20 pb-16 grid grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1 font-mono text-xs mb-6 bg-[#2496ED]/12 border border-[#2496ED]/20 text-[#4AABF5]">
            <span className="w-1.5 h-1.5 rounded-full inline-block bg-[#00E676] animate-pulse" />
            v27.0 · Getting Started Guide
          </div>

          <h1 className="text-5xl font-bold leading-[1.15] tracking-[-0.03em] mb-5">
            Ship apps, not{" "}
            <span className="text-[#4AABF5]">configuration headaches</span>
          </h1>

          <p className="text-lg mb-8 max-w-[480px] text-[#7A9CC0]">
            Learn Docker from zero to production — containers, images, volumes, networking, and Compose, with real hands-on projects.
          </p>

          <div className="flex gap-4 items-center">
            <button className="px-7 py-3 rounded-lg text-base font-semibold cursor-pointer border-0 text-white bg-[#2496ED] hover:bg-[#4AABF5] transition-colors duration-200">
              Start for free
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-lg text-base font-medium cursor-pointer bg-transparent text-[#7A9CC0] border border-[#2496ED]/20 hover:border-[#2496ED]/50 transition-colors duration-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Watch intro
            </button>
          </div>
        </div>

        <Terminal />
      </div>

      {/* STATS */}
      <div className="w-full flex justify-center gap-20 py-6 px-12 bg-[#0F2035] border-t border-[#2496ED]/20 border-b border-[#2496ED]/20">
        {[
          { num: "40+", label: "Lessons" },
          { num: "12", label: "Projects" },
          { num: "8h", label: "Video content" },
          { num: "∞", label: "Practice env" },
        ]?.map(({ num, label }) => (
          <div key={label} className="text-center">
            <span className="block font-mono font-bold text-[1.75rem] text-[#4AABF5]">{num}</span>
            <span className="text-xs uppercase tracking-widest text-[#7A9CC0]">{label}</span>
          </div>
        ))}
      </div>

      {/* CONCEPTS */}
      <div className="w-full max-w-[1100px] mx-auto px-12 py-20">
        <p className="font-mono text-xs uppercase tracking-[0.1em] mb-3 text-[#4AABF5]">// core concepts</p>
        <h2 className="text-4xl font-bold tracking-[-0.02em] mb-3">Everything containers, nothing extra</h2>
        <p className="text-base max-w-[540px] mb-12 text-[#7A9CC0]">We focus on what you actually need to deploy real applications, not theory for its own sake.</p>

        <div className="grid grid-cols-3 gap-5">
          {concepts?.map((c) => (
            <div
              key={c?.title}
              className="rounded-xl p-6 cursor-default transition-all duration-200 hover:-translate-y-0.5 bg-[#0F2035] border border-[#2496ED]/20 hover:border-[#2496ED]/50"
            >
              <div className="w-[42px] h-[42px] rounded-[10px] flex items-center justify-center mb-4 text-xl bg-[#2496ED]/10">{c?.icon}</div>
              <p className="font-mono text-sm mb-1 text-[#4AABF5]">{c?.tag}</p>
              <h3 className="text-base font-semibold mb-2">{c?.title}</h3>
              <p className="text-sm leading-relaxed text-[#7A9CC0]">{c?.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* LEARNING PATH */}
      <div className="w-full bg-[#0F2035] border-t border-[#2496ED]/20 border-b border-[#2496ED]/20">
        <div className="max-w-[1100px] mx-auto px-12 py-16">
          <p className="font-mono text-xs uppercase tracking-[0.1em] mb-3 text-[#4AABF5]">// learning path</p>
          <h2 className="text-4xl font-bold tracking-[-0.02em] mb-10">From zero to deployed</h2>

          <div className="grid grid-cols-4">
            {phases?.map((p, idx) => (
              <div
                key={p?.num}
                className={`py-8 px-6 ${idx < (phases?.length ?? 0) - 1 ? "border-r border-[#2496ED]/20" : ""}`}
              >
                <p className="font-mono text-[0.7rem] mb-2 opacity-60 text-[#4AABF5]">{p?.num}</p>
                <h3 className="text-base font-semibold mb-2">{p?.title}</h3>
                <p className="text-[0.82rem] leading-relaxed text-[#7A9CC0]">{p?.desc}</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {p?.tags?.map((tag) => (
                    <span key={tag} className="font-mono text-[0.68rem] px-2 py-0.5 rounded bg-[#2496ED]/10 border border-[#2496ED]/20 text-[#4AABF5]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* COMMANDS CHEATSHEET */}
      <div className="w-full max-w-[1100px] mx-auto px-12 py-20">
        <p className="font-mono text-xs uppercase tracking-[0.1em] mb-3 text-[#4AABF5]">// cheat sheet</p>
        <h2 className="text-4xl font-bold tracking-[-0.02em] mb-3">Commands you&apos;ll use every day</h2>
        <p className="text-base max-w-[540px] mb-12 text-[#7A9CC0]">The essential CLI reference — built into every lesson so you don&apos;t have to tab away.</p>

        <div className="grid grid-cols-2 gap-5">
          {cmdGroups?.map((group) => (
            <div key={group?.title} className="rounded-xl p-5 bg-[#0A1520] border border-[#2496ED]/20">
              <p className="text-xs uppercase tracking-[0.07em] font-medium mb-3 text-[#7A9CC0]">{group?.title}</p>
              {group?.cmds?.map((cmd, i) => (
                <div
                  key={cmd?.code}
                  className={`flex items-start gap-3 py-2 ${i < (group?.cmds?.length ?? 0) - 1 ? "border-b border-[#2496ED]/10" : ""}`}
                >
                  <span className="font-mono text-[0.8rem] whitespace-nowrap min-w-[180px] text-[#00D2FF]">{cmd?.code}</span>
                  <span className="text-[0.8rem] pt-px text-[#7A9CC0]">{cmd?.note}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="w-full border-t border-[#2496ED]/20 bg-[#0F2035]">
        <div className="text-center max-w-[600px] mx-auto px-12 py-20">
          <p className="font-mono text-xs mb-4 tracking-[0.08em] text-[#4AABF5]">// ready to ship?</p>
          <h2 className="text-[2.25rem] font-bold tracking-[-0.02em] mb-4">
            Your first container<br />is 3 minutes away
          </h2>
          <p className="mb-8 text-[#7A9CC0]">No config. No environment setup. Run Docker in the browser and start learning immediately.</p>
          <div className="flex gap-4 justify-center">
            <button className="px-9 py-3.5 rounded-lg text-lg font-semibold cursor-pointer border-0 text-white bg-[#2496ED] hover:bg-[#4AABF5] transition-colors duration-200">
              Start learning free
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-lg text-base cursor-pointer bg-transparent text-[#7A9CC0] border border-[#2496ED]/20 hover:border-[#2496ED]/50 transition-colors duration-200">
              View syllabus
            </button>
          </div>
          <p className="font-mono text-xs mt-5 text-[#7A9CC0]">$ docker run -it docker.learn/start</p>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="w-full flex justify-between items-center px-12 py-6 text-xs border-t border-[#2496ED]/20 text-[#7A9CC0]">
        <div className="font-mono text-sm text-[#4AABF5]">
          docker<span className="text-[#7A9CC0]">.learn</span>
        </div>
        <div className="flex gap-8">
          {["Privacy", "Terms", "GitHub", "Discord"]?.map((item) => (
            <a key={item} href="#" className="no-underline text-[#7A9CC0] hover:text-[#4AABF5] transition-colors duration-200">
              {item}
            </a>
          ))}
        </div>
        <div className="font-mono">v1.0.0 · MIT</div>
      </footer>
    </div>
  );
}