const projects = [
  // ── GROUP 1: WEB APPLICATIONS & CLOUD PORTALS (9 items - Featured, sorted first) ──
  {
    id: "app-1",
    name: "iCloth Vercel Gateway",
    category: "webapp",
    featured: true,
    tagline: "High-performance streetwear storefront and interactive fashion portal hosted on Vercel.",
    url: "https://icloth.vercel.app/",
    tags: ["React/Vite", "Vercel", "Storefront", "Interactive"]
  },
  {
    id: "app-2",
    name: "iCloth Firebase Application",
    category: "webapp",
    featured: true,
    tagline: "E-commerce showcase platform built with Firebase serverless sync and modern styles.",
    url: "https://icloth-fashion.web.app/",
    tags: ["Firebase", "Serverless", "Lookbook", "Modern UI"]
  },
  {
    id: "app-3",
    name: "El-Toufan Vercel Portal",
    category: "webapp",
    featured: true,
    tagline: "Corporate scale web hub configured with immersive parallax components.",
    url: "https://eltoufan.vercel.app/",
    tags: ["Vercel", "GSAP Scroll", "Full Screen", "Creative UI"]
  },
  {
    id: "app-4",
    name: "MM2 Media Production",
    category: "webapp",
    featured: true,
    tagline: "Premium cinematic showcase and production portal, optimized for high contrast displays.",
    url: "https://allam1111.github.io/MM2/",
    tags: ["GitHub Pages", "Cinema Portfolio", "Aesthetic UI", "Media Hub"]
  },
  {
    id: "app-5",
    name: "ds2 Luxury Storefront",
    category: "webapp",
    featured: true,
    tagline: "Minimal luxury design system template demonstrating clean grids and elegant alignments.",
    url: "https://allam1111.github.io/ds2/",
    tags: ["GitHub Pages", "Luxe Theme", "Design System", "Gold Accents"]
  },
  {
    id: "app-6",
    name: "it Lumiere Apparel",
    category: "webapp",
    featured: false,
    tagline: "Corporate information technology portal with modern modular frameworks and layouts.",
    url: "https://allam1111.github.io/it/",
    tags: ["GitHub Pages", "Lumiere", "Corporate UI", "Clean Code"]
  },
  {
    id: "app-7",
    name: "Abo Hamza Services",
    category: "webapp",
    featured: false,
    tagline: "Tailored services gateway and client directory layout hosted on Netlify.",
    url: "https://abohamza.netlify.app/",
    tags: ["Netlify", "Business Gateway", "Custom CSS", "Responsive"]
  },
  {
    id: "app-8",
    name: "Diesel Kafr Shukr",
    category: "webapp",
    featured: false,
    tagline: "Industrial scale metrics dashboard and supplier directory hosted on Netlify.",
    url: "https://dieselkafrshukr.netlify.app/",
    tags: ["Netlify", "Commercial Hub", "Grid Sizing", "Directory"]
  },
  {
    id: "app-9",
    name: "Hub 212 GitHub Showcase",
    category: "webapp",
    featured: false,
    tagline: "Design portfolio hub demonstrating interactive typography layouts and scroll actions.",
    url: "https://yyyyyy12345612345-bit.github.io/212/",
    tags: ["GitHub Pages", "Minimalist", "Aesthetic UI", "Interactive"]
  },

  // ── GROUP 2: PRETTIEST CLIENT CONCEPTS & STOREFRONTS (Featured storefront/client links) ──
  {
    id: "storefront-3",
    name: "Maison Dorée Boutique",
    category: "storefront",
    featured: true,
    tagline: "Exclusive craftsmanship and haute atelier garments designed for refined European taste.",
    url: "../site3/index.html",
    tags: ["Atelier", "Gold Trim", "Playfair", "Storefront"]
  },
  {
    id: "client-3",
    name: "Maison Luxe Atelier",
    category: "client",
    featured: true,
    tagline: "Bespoke digital catalog deployed on GitHub Pages with premium warm gold accent configurations.",
    url: "https://allam1111.github.io/site3/",
    tags: ["GitHub Pages", "Luxury UI", "Gold Accents", "Client System"]
  },
  {
    id: "storefront-2",
    name: "Ivory Minimal Zen",
    category: "storefront",
    featured: false,
    tagline: "A quiet expression of form and organic texture, focusing on simplicity and zen aesthetics.",
    url: "../site2/index.html",
    tags: ["Zen Minimalist", "Asymmetric Grid", "Smooth Scroll", "Storefront"]
  },
  {
    id: "client-2",
    name: "Urban Edge Streetwear",
    category: "client",
    featured: false,
    tagline: "Custom clean layout system showcasing street apparel collections with pure grid spacing.",
    url: "https://allam1111.github.io/site2/",
    tags: ["GitHub Pages", "Minimalist", "Pure Layout", "Zen Design"]
  },
  {
    id: "storefront-20",
    name: "Emerald Court Dresswear",
    category: "storefront",
    featured: false,
    tagline: "Deep jewel tones and structured royal silhouettes featuring elegant crown details.",
    url: "../site20/index.html",
    tags: ["Royal Jewel", "Emerald Green", "Tenor Font", "Elegance Card"]
  },
  {
    id: "storefront-19",
    name: "Synthwave Retro Future",
    category: "storefront",
    featured: false,
    tagline: "Retro futuristic grid dreamscapes, vaporwave sunset shades, and glowing typography.",
    url: "../site19/index.html",
    tags: ["Vaporwave", "Retro Future", "Glowing Text", "Storefront"]
  },
  {
    id: "storefront-1",
    name: "Neon Pulse Techwear",
    category: "storefront",
    featured: false,
    tagline: "Synthetic pharaonic threads engineered for Egyptian netrunners. Glitch wear styles.",
    url: "../site1/index.html",
    tags: ["Cyberpunk", "Glow Accent", "Glassmorphism", "Storefront"]
  },
  {
    id: "client-1",
    name: "Élégance Custom Boutique",
    category: "client",
    featured: false,
    tagline: "Bespoke custom client portfolio deployed on GitHub Pages with creative responsive layouts.",
    url: "https://allam1111.github.io/site1/",
    tags: ["GitHub Pages", "Boutique", "GSAP Ready", "Storefront"]
  },
  {
    id: "storefront-18",
    name: "Dunes Linen Nomad",
    category: "storefront",
    featured: false,
    tagline: "Sahara sand sunset hues, warm minimal textures, and lightweight linen cataloging.",
    url: "../site18/index.html",
    tags: ["Sahara Sand", "Cinzel Font", "Linen Nomad", "Warm Tone"]
  },
  {
    id: "storefront-10",
    name: "Starfield Cosmic Nebula",
    category: "storefront",
    featured: false,
    tagline: "Out of this world styles. Astral beauty and deep cosmic nebula designs.",
    url: "../site10/index.html",
    tags: ["Cosmic Nebula", "Space Grotesk", "Dark Theme", "Parallax"]
  },
  {
    id: "client-10",
    name: "Kawaii Closet Catalog",
    category: "client",
    featured: false,
    tagline: "A beautiful space-themed design catalog deployed on GitHub Pages with nebula configurations.",
    url: "https://allam1111.github.io/site10/",
    tags: ["GitHub Pages", "Cosmic", "Dark UI", "Nebula Accent"]
  },
  {
    id: "storefront-13",
    name: "Gazette Vintage Press",
    category: "storefront",
    featured: false,
    tagline: "Monochrome editorial aesthetics. The news is fashion in vintage print format.",
    url: "../site13/index.html",
    tags: ["Vintage Press", "Baskerville", "Black & White", "Newspaper Border"]
  },
  {
    id: "client-13",
    name: "Evergreen Sustainable",
    category: "client",
    featured: false,
    tagline: "Monochrome Gazette newspaper print style catalog deployed on GitHub Pages.",
    url: "https://allam1111.github.io/site13/",
    tags: ["GitHub Pages", "Vintage Press", "Monochrome", "Clean Custom"]
  },
  {
    id: "storefront-7",
    name: "Amber Harvest Corduroy",
    category: "storefront",
    featured: false,
    tagline: "Earthy autumn palettes, corduroy textures, and warm season details.",
    url: "../site7/index.html",
    tags: ["Autumn Warmth", "Corduroy", "Organic Palettes", "Soft Transitions"]
  },
  {
    id: "client-7",
    name: "Wabi Japanese Minimal",
    category: "client",
    featured: false,
    tagline: "Autumn cozy layouts with amber tones customized and deployed on GitHub Pages.",
    url: "https://allam1111.github.io/site7/",
    tags: ["GitHub Pages", "Autumn Warmth", "Cozy Catalog", "Amber Theme"]
  },
  {
    id: "storefront-6",
    name: "Blueprint Tech Utility",
    category: "storefront",
    featured: false,
    tagline: "Engineered grid lines, technical fabrics, and modular cargo attachments.",
    url: "../site6/index.html",
    tags: ["Techwear", "Grid Systems", "IBM Plex", "Monochrome Tech"]
  },
  {
    id: "client-6",
    name: "Gatsby Art Deco Glamour",
    category: "client",
    featured: false,
    tagline: "Bespoke blueprint style grid system catalog deployed on GitHub Pages.",
    url: "https://allam1111.github.io/site6/",
    tags: ["GitHub Pages", "Techwear", "Modular Grid", "Corporate IT"]
  },
  {
    id: "storefront-4",
    name: "Petal Soft Pastel",
    category: "storefront",
    featured: false,
    tagline: "Soft colors, sweet pastel aesthetics, bubble details, and gentle cotton fabrics.",
    url: "../site4/index.html",
    tags: ["Pastel", "Bubble Badges", "Playful UI", "Soft Shadows"]
  },
  {
    id: "client-4",
    name: "Nordik Scandinavian",
    category: "client",
    featured: false,
    tagline: "Soft pastel dreamscapes shop customized for client and deployed on GitHub Pages.",
    url: "https://allam1111.github.io/site4/",
    tags: ["GitHub Pages", "Pastel Shop", "Boutique", "Soft UI"]
  },
  {
    id: "storefront-5",
    name: "Retro Vault Brutalist",
    category: "storefront",
    featured: false,
    tagline: "Bold brutalist geometries, retro boot consoles, and 90s digital assets.",
    url: "../site5/index.html",
    tags: ["90s Nostalgia", "Brutalist", "VT323 Font", "Terminal Border"]
  },
  {
    id: "client-5",
    name: "Boheme Free Spirit",
    category: "client",
    featured: false,
    tagline: "Brutalist retro vault custom styling catalog deployed on GitHub Pages.",
    url: "https://allam1111.github.io/site5/",
    tags: ["GitHub Pages", "Retro 90s", "VT323", "Brutalist"]
  },
  {
    id: "storefront-8",
    name: "Aqua Drift Oceanwear",
    category: "storefront",
    featured: false,
    tagline: "Cool surf and marine concepts, breezy fabrics, and aquatic ocean highlighting.",
    url: "../site8/index.html",
    tags: ["Ocean Breeze", "Sport Active", "Cyan Details", "Wavy Borders"]
  },
  {
    id: "client-8",
    name: "Velocity Athletic Wear",
    category: "client",
    featured: false,
    tagline: "Marine active catalog customized for surfing brand and hosted on GitHub Pages.",
    url: "https://allam1111.github.io/site8/",
    tags: ["GitHub Pages", "Ocean Breeze", "Surf Wear", "Activewear"]
  },
  {
    id: "storefront-9",
    name: "Terra Verde Sustainable",
    category: "storefront",
    featured: false,
    tagline: "Eco-friendly technical gear, organic forest dyes, and earth-conscious structures.",
    url: "../site9/index.html",
    tags: ["Eco-friendly", "Forest Shadow", "Sustainable", "Bitter Serif"]
  },
  {
    id: "client-9",
    name: "Retro Revival Vintage",
    category: "client",
    featured: false,
    tagline: "Sustainable forest-conscious outerwear catalog customized for client.",
    url: "https://allam1111.github.io/site9/",
    tags: ["GitHub Pages", "Forest Green", "Sustainable", "Eco Shop"]
  },
  {
    id: "storefront-11",
    name: "Rouge Velvet Crimson",
    category: "storefront",
    featured: false,
    tagline: "Rich velvet texture, crimson luxury styling, and passionate details in every stitch.",
    url: "../site11/index.html",
    tags: ["Crimson Drama", "Gold Fonts", "High Contrast", "Opera Velvet"]
  },
  {
    id: "client-11",
    name: "Côte d'Azur Mediterranean",
    category: "client",
    featured: false,
    tagline: "Crimson drama velvet collection catalog customized and deployed on GitHub.",
    url: "https://allam1111.github.io/site11/",
    tags: ["GitHub Pages", "Crimson Drama", "Velvet", "Luxury System"]
  },
  {
    id: "storefront-12",
    name: "Solar Active Apparel",
    category: "storefront",
    featured: false,
    tagline: "Solar flare high-energy activewear, bright orange details, and sports alignments.",
    url: "../site12/index.html",
    tags: ["Solar Flare", "Orange Accent", "High Contrast", "Sleek Cards"]
  },
  {
    id: "client-12",
    name: "Noir Romantique Gothic",
    category: "client",
    featured: false,
    tagline: "Solar activewear catalog customized for client and deployed on GitHub Pages.",
    url: "https://allam1111.github.io/site12/",
    tags: ["GitHub Pages", "Solar Flare", "Energy", "Bright UI"]
  },
  {
    id: "storefront-14",
    name: "Lavande Wisteria Wrap",
    category: "storefront",
    featured: false,
    tagline: "Lavander organic cotton wrappers, soft wisteria shades, and lightweight layouts.",
    url: "../site14/index.html",
    tags: ["Lavender Tones", "Rounded Cards", "Soft Violet", "Light Transitions"]
  },
  {
    id: "client-14",
    name: "Neon District Cyberpunk",
    category: "client",
    featured: false,
    tagline: "Lavender organic clothing catalog customized for client and hosted on GitHub Pages.",
    url: "https://allam1111.github.io/site14/",
    tags: ["GitHub Pages", "Sweet Lavender", "Karla", "Soft Violet"]
  },
  {
    id: "storefront-15",
    name: "Forge Workshop Wear",
    category: "storefront",
    featured: false,
    tagline: "Heavy utility workwear, cargo elements, and industrial steel boundaries.",
    url: "../site15/index.html",
    tags: ["Industrial Steel", "Cargo Utility", "Heavy Duty", "Workshop Grid"]
  },
  {
    id: "storefront-16",
    name: "Candy Pop Bubblegum",
    category: "storefront",
    featured: false,
    tagline: "Bubblegum vibrant aesthetics, rounded badges, and playful transition triggers.",
    url: "../site16/index.html",
    tags: ["Bubblegum Pop", "Pink Accent", "Rounded Badges", "Playful Hover"]
  },
  {
    id: "storefront-17",
    name: "Glacier Arctic Coat",
    category: "storefront",
    featured: false,
    tagline: "Arctic glacier snow outerwear, technical wraps, and teal highlighting details.",
    url: "../site17/index.html",
    tags: ["Arctic Ice", "Exo 2 Font", "Teal Highlights", "Outerwear"]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("portfolio-grid");
  const searchInput = document.getElementById("search-input");
  const clearSearch = document.getElementById("clear-search");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const emptyState = document.getElementById("empty-state");

  let activeFilter = "all";
  let searchQuery = "";

  // 1. Dynamic Rendering Loop
  function renderGrid() {
    // Filter data array
    const filtered = projects.filter(p => {
      const matchesFilter = activeFilter === "all" || p.category === activeFilter;
      const name = p.name.toLowerCase();
      const tagline = p.tagline.toLowerCase();
      const query = searchQuery.toLowerCase();
      
      const matchesSearch = !searchQuery || 
                            name.includes(query) || 
                            tagline.includes(query) ||
                            p.tags.some(tag => tag.toLowerCase().includes(query)) ||
                            p.index.toString() === query;
      return matchesFilter && matchesSearch;
    });

    // Handle empty state
    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyState.style.display = "block";
      gsap.fromTo(emptyState, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4 });
      return;
    }
    emptyState.style.display = "none";

    // Generate HTML
    grid.innerHTML = filtered.map((p, idx) => {
      const featuredClass = p.featured ? "featured" : "";
      const indexStr = String(p.index).padStart(2, '0');
      
      let categoryLabel = "Boutique Store";
      let actionIcon = "fa-solid fa-arrow-right";
      
      if (p.category === "client") {
        categoryLabel = "Client Catalog";
        actionIcon = "fa-solid fa-arrow-up-right-from-square";
      } else if (p.category === "webapp") {
        categoryLabel = "Cloud Portal";
        actionIcon = "fa-solid fa-cloud";
      }

      return `
        <div class="project-card ${featuredClass}">
          <div class="card-top">
            <span class="card-num">#${indexStr}</span>
            <span class="category-tag">${categoryLabel}</span>
          </div>
          <div class="card-body">
            <h3 class="card-title">${p.name}</h3>
            <p class="card-desc">${p.tagline}</p>
          </div>
          <div class="card-footer">
            <div class="tech-tags">
              ${p.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
            <a href="${p.url}" target="_blank" class="action-link" title="Open Live Site" aria-label="Visit ${p.name}">
              <i class="${actionIcon}"></i>
            </a>
          </div>
        </div>
      `;
    }).join("");

    // GSAP Stagger animations
    const cards = grid.querySelectorAll(".project-card");
    gsap.fromTo(cards, 
      { opacity: 0, y: 20, scale: 0.97 }, 
      { opacity: 1, y: 0, scale: 1, stagger: 0.02, duration: 0.5, ease: "power2.out", overwrite: "auto" }
    );
  }

  // 2. Count updates next to tabs
  function updateCounts() {
    const allCount = projects.length;
    const appsCount = projects.filter(p => p.category === "webapp").length;
    const storefrontsCount = projects.filter(p => p.category === "storefront").length;
    const clientsCount = projects.filter(p => p.category === "client").length;

    document.getElementById("count-all").textContent = allCount;
    document.getElementById("count-apps").textContent = appsCount;
    document.getElementById("count-shops").textContent = storefrontsCount;
    document.getElementById("count-clients").textContent = clientsCount;
    
    // Update stats counters values
    document.getElementById("stat-total").textContent = String(allCount).padStart(2, '0');
    document.getElementById("stat-apps").textContent = String(appsCount).padStart(2, '0');
    document.getElementById("stat-shops").textContent = String(storefrontsCount).padStart(2, '0');
    document.getElementById("stat-clients").textContent = String(clientsCount).padStart(2, '0');
  }

  // 3. Stats animated counting numbers
  function animateStats() {
    const statItems = [
      { id: "stat-total", target: projects.length },
      { id: "stat-apps", target: projects.filter(p => p.category === "webapp").length },
      { id: "stat-shops", target: projects.filter(p => p.category === "storefront").length },
      { id: "stat-clients", target: projects.filter(p => p.category === "client").length }
    ];

    statItems.forEach(item => {
      const el = document.getElementById(item.id);
      if (!el) return;

      let start = 0;
      const duration = 1200; // ms
      const stepTime = Math.abs(Math.floor(duration / item.target));

      const timer = setInterval(() => {
        start++;
        el.textContent = String(start).padStart(2, '0');
        if (start >= item.target) {
          el.textContent = String(item.target).padStart(2, '0');
          clearInterval(timer);
        }
      }, stepTime);
    });
  }

  // Set copyright year in footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

  // Load items
  updateCounts();
  renderGrid();
  animateStats();

  // Search filter
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    clearSearch.style.display = searchQuery ? "block" : "none";
    renderGrid();
  });

  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearch.style.display = "none";
    searchInput.focus();
    renderGrid();
  });

  // Filter tabs listeners
  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      filterTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeFilter = tab.getAttribute("data-filter");
      renderGrid();
    });
  });
});
