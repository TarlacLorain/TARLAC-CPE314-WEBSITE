const milestones = [
  {
    name: "ABACUS",
    year: "4000 B.C.E.",
    description: "A bead-and-rod calculating tool used across ancient civilizations to speed up arithmetic tasks. It replaced doing large repetitive computations entirely by hand.",
    impact: "The abacus improved calculation speed and accuracy for merchants, surveyors, and scholars. It introduced the idea of using a practical tool to accelerate arithmetic, reducing errors and the time needed to perform large calculations compared to purely mental arithmetic. This concept of offloading work to a device is the seed for later mechanical and electronic accelerations.",
    image: "abacus.jpg" // <-- save this as images/abacus.jpg
  },
  {
    name: "NAPIER'S BONES",
    year: "1617",
    description: "A set of numbered rods invented by John Napier to turn multiplications and divisions into series of additions. It simplified complex arithmetic operations for engineers and astronomers.",
    impact: "Napier's Bones shortened the manual steps required for multiplication and division, lowering cognitive load and error rates. For repeated computations, time-to-result dropped dramatically compared to pen-and-paper methods. It demonstrated how arranging precomputed data and mechanical aids could reduce operational complexity — a technique mirrored later in lookup tables and cached data in computing.",
    image: "napiers bones.jpg" // <-- save this as images/napiers bones.jpg
  },
  {
    name: "MECHANICAL CALCULATORS",
    year: "17th–19th Century",
    description: "Gear-and-lever machines like Pascal's and later mechanical calculators automated addition, subtraction and eventually multiplication/division. They replaced slow hand calculation with mechanical operation.",
    impact: "Mechanical calculators increased throughput and reduced calculation errors, enabling routine industrial and commercial calculations at scale. Their deterministic mechanical processes improved reliability and repeatability, and the design patterns — carry mechanisms, geared logic — directly informed later electromechanical and electronic designs that further boosted clock speeds and throughput.",
    image: "mechanical calculators.jpg" // <-- save as images/mechanical calculators.jpg
  },
  {
    name: "STEPPED RECKONER",
    year: "1672",
    description: "Leibniz's Stepped Reckoner used the 'Leibniz wheel' to carry out multiplication and division mechanically. It went beyond basic adding machines to handle more complex arithmetic.",
    impact: "By enabling multiplication and division mechanically, performance for polynomial and tabular computation improved significantly versus manual methods. It demonstrated the engineering of operational complexity into a single device, influencing future automated computation concepts such as programmable steps and mechanical control flow.",
    image: "stepped reckoner.jpg" // <-- save as images/stepped reckoner.jpg
  },
  {
    name: "DIFFERENCE ENGINE",
    year: "1822",
    description: "Charles Babbage designed the Difference Engine to automatically compute polynomial value tables and print them without human transcription. It aimed to eliminate human error in published tables.",
    impact: "The Difference Engine reduced manual transcription errors and greatly sped production of numerical tables. It showcased automatic mechanical pipelines for computation and output — a clear predecessor to automated data processing and batch computation that later improved throughput in engineering and navigation tasks.",
    image: "difference.webp" // <-- save as images/difference.webp
  },
  {
    name: "ANALYTICAL ENGINE",
    year: "1837",
    description: "Babbage's Analytical Engine proposed a general-purpose mechanical computer with a mill (CPU), store (memory), and punched-card I/O. It was a conceptual programmable machine.",
    impact: "By separating program and data, the Analytical Engine foreshadowed stored-program architectures that allow flexible, repeatable computation. Its conceptual architecture implied massive gains in productivity: one machine could execute many tasks without rebuilding hardware, amplifying computational throughput across domains.",
    image: "analytical.jpg" // <-- save as images/analytical.jpg
  },
  {
    name: "TABULATING MACHINE",
    year: "1890",
    description: "Herman Hollerith’s punched-card tabulator automated the US Census data processing, replacing slow manual counting and sorting.",
    impact: "Tabulators turned data processing from months of labor into weeks or days, vastly improving throughput for large datasets. They inspired electromechanical data pipelines and early business automation, setting the stage for modern data batch processing systems where throughput and scalability are primary performance metrics.",
    image: "tabulating.webp" // <-- save as images/tabulating.webp
  },
  {
    name: "TURING MACHINE",
    year: "1936",
    description: "Alan Turing formalized a theoretical machine for symbol manipulation capable of expressing algorithms. This was a theoretical foundation rather than a physical device.",
    impact: "The Turing model provided a rigorous framework to reason about what computation can do and how effectively. It enabled performance reasoning — e.g., algorithmic efficiency — that would later guide practical optimizations, complexity analysis, and performance engineering in computing systems.",
    image: "turing.webp" // <-- save as images/turing.webp
  },
  {
    name: "Z3 COMPUTER",
    year: "1941",
    description: "Konrad Zuse’s Z3 was one of the first programmable electromechanical computers using relays. It executed stored programs via punched film.",
    impact: "Z3 demonstrated programmability in a physical machine, enabling more complex automated tasks to be executed reliably. Compared to manual calculation, it increased speed and reduced errors for large computational jobs, proving the value of mechanized program execution.",
    image: "z3 computer.jpg" // <-- save as images/z3 computer.jpg
  },
  {
    name: "COLOSSUS",
    year: "1943",
    description: "An early electronic machine built to break wartime ciphers; Colossus processed streaming data with logic circuits and vacuum tubes.",
    impact: "Colossus showed electronic computation could operate orders of magnitude faster than electromechanical devices, processing data in near-real-time for cryptanalysis. This performance leap enabled new classes of tasks and made clear that electronics would dominate high-throughput computing.",
    image: "colossus.jpg" // <-- save as images/colossus.jpg
  },
  {
    name: "ENIAC",
    year: "1945",
    description: "ENIAC was the first large-scale general-purpose electronic computer, using vacuum tubes for arithmetic and control.",
    impact: "ENIAC delivered dramatic speed improvements, performing thousands of calculations per second vs human clerks or mechanical devices. It established electronic switching as the performance path forward and catalyzed subsequent work that reduced size and increased reliability.",
    image: "eniac.png" // <-- save as images/eniac.png
  },
  {
    name: "UNIVAC I",
    year: "1951",
    description: "One of the first commercial electronic computers for business and government data processing applications.",
    impact: "UNIVAC demonstrated practical, reliable computing for industry workloads, improving batch processing throughput and enabling data-driven decisions at scale. It helped move computing from labs into enterprise operations, emphasizing reliable sustained performance for business tasks.",
    image: "univac.jpg" // <-- save as images/univac.jpg
  },
  {
    name: "TRANSISTOR",
    year: "1947–1950s",
    description: "The transistor replaced vacuum tubes as a smaller, lower-power, and more reliable switch in electronic circuits.",
    impact: "Transistors drastically improved performance per watt and enabled higher switching frequencies and miniaturization. Systems became faster and far more energy efficient, allowing higher computational density and leading directly to integrated circuits and modern microelectronics.",
    image: "transistor.jpg" // <-- save as images/transistor.jpg
  },
  {
    name: "INTEGRATED CIRCUIT",
    year: "1958",
    description: "Integrated circuits (ICs) put multiple transistors on a single chip, replacing discrete components and increasing complexity per package.",
    impact: "ICs boosted performance by shortening signal paths and enabling higher clock speeds while reducing power and cost. This enabled rapid increases in transistor count per chip, the core mechanism behind sustained performance scaling across decades.",
    image: "ic.webp" // <-- save as images/ic.webp
  },
  {
    name: "IBM SYSTEM/360",
    year: "1964",
    description: "A family of compatible mainframes standardizing hardware and instruction sets across multiple performance tiers.",
    impact: "System/360 made software portable across machines and allowed customers to scale performance by upgrading models. Standardization reduced development costs and optimized performance across enterprise workloads through dedicated mainframe designs.",
    image: "ibm system.jpg" // <-- save as images/ibm system.jpg
  },
  {
    name: "MICROPROCESSOR",
    year: "1971",
    description: "Intel’s 4004 integrated the CPU onto a single chip, replacing board-level CPUs built from many discrete parts.",
    impact: "Microprocessors made general-purpose computing compact and cost-effective, enabling personal computing and embedded systems. On-chip integration reduced latency and increased instruction throughput per squared-millimeter, accelerating adoption and performance per dollar.",
    image: "microprocessor.jpg" // <-- save as images/microprocessor.jpg
  },
  {
    name: "ALTAIR 8800",
    year: "1975",
    description: "A hobbyist kit that kickstarted the personal computer movement and a market for consumer-level software.",
    impact: "Altair lowered the barrier to entry for experimenting with computing hardware, spawning software companies and communities. The democratization of development accelerated software innovation, indirectly improving effective throughput of developers and applications across the industry.",
    image: "altair.jpg" // <-- save as images/altair.jpg
  },
  {
    name: "APPLE II",
    year: "1977",
    description: "A mass-market home computer that brought user-friendly personal computing to consumers and schools.",
    impact: "Apple II made computing accessible to a wide audience, encouraging software ecosystems and educational adoption. As more users and developers emerged, hardware and software optimizations proliferated, improving average application performance and responsiveness for consumers.",
    image: "apple.webp" // <-- save as images/apple.webp
  },
  {
    name: "IBM PC",
    year: "1981",
    description: "IBM's personal computer that set hardware standards and launched the modern PC ecosystem.",
    impact: "The IBM PC standardized hardware and allowed commodity scaling, fostering competition and incremental performance improvements. Standard components and open architectures reduced costs and accelerated improvements in CPU speed, memory, and I/O performance.",
    image: "ibm pc.jpg" // <-- save as images/ibm pc.jpg
  },
  {
    name: "WORLD WIDE WEB",
    year: "1991",
    description: "Tim Berners-Lee's Web made hyperlinked information accessible across the Internet via browsers, replacing siloed data sources.",
    impact: "The Web scaled information access globally and drove massive investment in servers, networks, and browser optimizations. Performance targets shifted to latency, throughput, and caching strategies — resulting in content delivery networks (CDNs), HTTP optimizations, and highly parallel server architectures.",
    image: "www.JPG" // <-- save as images/www.JPG
  },
  {
    name: "CLOUD COMPUTING",
    year: "2006",
    description: "On-demand computing platforms (notably AWS) that replaced owning fixed infrastructure with scalable rented compute and storage.",
    impact: "Cloud platforms dramatically increased effective throughput and scalability for applications by enabling horizontal scaling, elastic provisioning, and specialized hardware (GPUs, TPUs). They reduced time-to-deploy and allowed cost-effective burst performance, changing how systems are designed for throughput and resilience.",
    image: "cloud computing.jpg" // <-- save as images/cloud computing.jpg
  }
];

// --- Utilities & rendering ---
const timeline = document.getElementById('timeline');
const searchBar = document.getElementById('searchBar');
const sortSelect = document.getElementById('sortSelect');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modal-title');
const modalYear = document.getElementById('modal-year');
const modalDesc = document.getElementById('modal-desc');
const modalImpact = document.getElementById('modal-impact');

function renderMilestones(list){
  timeline.innerHTML = '';
  if(list.length === 0){
    timeline.innerHTML = '<p style="color:rgba(255,255,255,0.7)">No results</p>';
    return;
  }
  list.forEach(m => {
    const card = document.createElement('article');
    card.className = 'milestone';

    // Use the image file from the /images/ folder
    if(m.image){
      card.style.backgroundImage = `url('images/${m.image}')`;
    } else {
      card.style.backgroundImage = "url('images/c:\Users\Admin\Desktop\computer history\image')"; // fallback image
    }

    card.innerHTML = `
      <div class="title">
        <h2>${m.name}</h2>
      </div>
      <div class="year">${m.year}</div>
      <div class="desc">${m.description}</div>
      <div class="card-actions">
        <button class="btn view-impact">View Impact</button>
      </div>
    `;

    // View impact -> open modal with full performance impact
    card.querySelector('.view-impact').addEventListener('click', (ev) => {
      ev.stopPropagation();
      openModal(m);
    });

    // Click card opens modal too
    card.addEventListener('click', () => openModal(m));

    timeline.appendChild(card);
  });
}

// modal helpers
function openModal(m){
  modalTitle.textContent = m.name;
  modalYear.textContent = m.year;
  modalDesc.textContent = m.description;
  modalImpact.textContent = m.impact;
  modal.setAttribute('aria-hidden', 'false');
}
function closeModal(){
  modal.setAttribute('aria-hidden', 'true');
}
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e)=>{
  if(e.target === modal) closeModal();
});
document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });

// search & sort
function applyFilters(){
  const q = searchBar.value.trim().toLowerCase();
  let filtered = milestones.filter(m =>
    m.name.toLowerCase().includes(q) || m.year.toLowerCase().includes(q)
  );

  // sort
  const sort = sortSelect.value;
  if(sort === 'year-asc'){
    filtered.sort((a,b)=> extractYear(a.year) - extractYear(b.year));
  } else if(sort === 'year-desc'){
    filtered.sort((a,b)=> extractYear(b.year) - extractYear(a.year));
  } else if(sort === 'name-asc'){
    filtered.sort((a,b)=> a.name.localeCompare(b.name));
  }
  renderMilestones(filtered);
}

function extractYear(y){
  // try to pull numeric year; fallback to 0
  const match = String(y).match(/-?\d{3,4}/);
  return match ? parseInt(match[0].replace('–','').replace('—','')) : 0;
}

// wire events
searchBar.addEventListener('input', applyFilters);
sortSelect.addEventListener('change', applyFilters);

// initial render
renderMilestones(milestones);
