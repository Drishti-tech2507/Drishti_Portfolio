(() => {
  // Mobile menu
  const menuBtn = document.getElementById("menu-btn");
  const nav = document.getElementById("nav");

  if (menuBtn && nav) {
    const setOpen = open => {
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    };

    menuBtn.addEventListener("click", () => {
      setOpen(!nav.classList.contains("open"));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") setOpen(false);
    });
  }

  // Skills terminal
  const entries = [
    ["3000/tcp",  "open", "next.js",        "build",  "Server-rendered apps"],
    ["5173/tcp",  "open", "react-vite",     "build",  "Fast front ends"],
    ["27017/tcp", "open", "mongodb",        "build",  "Data and libraries"],
    ["8443/tcp",  "open", "jwt-auth",       "build",  "Secure sign-in"],
    ["8080/tcp",  "open", "gemini-api",     "build",  "AI recommendations"],
    ["4444/tcp",  "open", "pentest",        "break",  "Recon and exploitation"],
    ["80/tcp",    "open", "nmap",           "break",  "Hosts, ports, services"],
    ["443/tcp",   "open", "aws",            "cloud",  "EC2, S3, KMS, API Gateway"],
    ["8000/tcp",  "open", "cloudformation", "cloud",  "Infrastructure as code"],
    ["1337/tcp",  "open", "figma",          "design", "UI and layouts"],
    ["1338/tcp",  "open", "canva",          "design", "Posters, banners, standees"]
  ];

  const categories = ["all", "build", "break", "cloud", "design"];

  const filters = document.getElementById("filters");
  const output = document.getElementById("out");
  if (!filters || !output) return;

  let active = "all";

  const makeCell = (className, text) => {
    const cell = document.createElement("span");
    cell.className = className;
    cell.textContent = text;
    return cell;
  };

  // Header row
  const head = document.createElement("div");
  head.className = "row head";
  ["Port", "State", "Service", "Note"].forEach(label => {
    head.appendChild(makeCell("", label));
  });
  output.appendChild(head);

  // Data rows
  entries.forEach(([port, state, service, category, note]) => {
    const row = document.createElement("div");
    row.className = "row";
    row.dataset.category = category;
    row.appendChild(makeCell("port", port));
    row.appendChild(makeCell("state", state));
    row.appendChild(makeCell("service", service));
    row.appendChild(makeCell("note", note));
    output.appendChild(row);
  });

  const render = () => {
    output.querySelectorAll(".row:not(.head)").forEach(row => {
      row.classList.toggle("dim", active !== "all" && row.dataset.category !== active);
    });
  };

  // Filter buttons
  categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === active));

    button.addEventListener("click", () => {
      active = category;
      filters.querySelectorAll("button").forEach(item => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      render();
    });

    filters.appendChild(button);
  });
})();
