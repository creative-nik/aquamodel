import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic({ root: './' }))

// ── HOME ──────────────────────────────────────────────────────────────────────
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AquaModel Consulting | Water Resources & Hydrological Modelling</title>
  <meta name="description" content="Expert water resources consultancy specialising in hydrological modelling, hydraulic modelling, eutrophication modelling, and Water Framework Directive river basin management plans." />
  <meta name="keywords" content="water resources consultancy, hydrological modelling, hydraulic modelling, eutrophication modelling, river basin management plan, Water Framework Directive, HydroPRO, flood risk modelling" />
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <style>
    body { font-family: 'Inter', sans-serif; }
    .hero-bg {
      background: linear-gradient(135deg, rgba(10,36,99,0.92) 0%, rgba(18,78,120,0.88) 50%, rgba(6,95,70,0.85) 100%),
      url('https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=80') center/cover no-repeat;
    }
    .gradient-text { background: linear-gradient(90deg,#38bdf8,#34d399); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
    .card-hover { transition: transform .3s, box-shadow .3s; }
    .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,.15); }
    .nav-link { transition: color .2s; }
    .nav-link:hover { color: #38bdf8; }
    .stat-card { background: linear-gradient(135deg,#1e3a5f,#0c4a6e); }
    .section-wave { clip-path: ellipse(100% 55% at 50% 45%); }
    .btn-primary { background: linear-gradient(90deg,#0ea5e9,#10b981); transition: opacity .2s; }
    .btn-primary:hover { opacity: .9; }
    .service-icon { background: linear-gradient(135deg,#0ea5e9,#0891b2); }
    html { scroll-behavior: smooth; }
    .mobile-menu { display:none; }
    .mobile-menu.open { display:block; }
  </style>
</head>
<body class="bg-white text-gray-800">

<!-- NAVBAR -->
<nav class="fixed top-0 w-full z-50 bg-white/95 backdrop-blur shadow-sm">
  <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
    <a href="/" class="flex items-center gap-2">
      <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
        <i class="fas fa-water text-white text-sm"></i>
      </div>
      <span class="font-bold text-xl text-blue-900">AquaModel<span class="text-teal-500">.</span></span>
    </a>
    <div class="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
      <a href="/" class="nav-link text-blue-700 font-semibold">Home</a>
      <a href="/services" class="nav-link">Services</a>
      <a href="/projects" class="nav-link">Projects</a>
      <a href="/methodology" class="nav-link">Methodology</a>
      <a href="/tools" class="nav-link">Tools</a>
      <a href="/team" class="nav-link">Team</a>
      <a href="/resources" class="nav-link">Resources</a>
      <a href="/contact" class="btn-primary text-white px-4 py-2 rounded-lg text-sm font-semibold">Contact Us</a>
    </div>
    <button onclick="document.getElementById('mobileMenu').classList.toggle('open')" class="md:hidden text-gray-700 text-xl">
      <i class="fas fa-bars"></i>
    </button>
  </div>
  <div id="mobileMenu" class="mobile-menu md:hidden bg-white border-t px-4 py-3 space-y-2 text-sm font-medium text-gray-700">
    <a href="/" class="block py-1">Home</a>
    <a href="/services" class="block py-1">Services</a>
    <a href="/projects" class="block py-1">Projects</a>
    <a href="/methodology" class="block py-1">Methodology</a>
    <a href="/tools" class="block py-1">Tools</a>
    <a href="/team" class="block py-1">Team</a>
    <a href="/resources" class="block py-1">Resources</a>
    <a href="/contact" class="block py-1 text-blue-600 font-semibold">Contact Us</a>
  </div>
</nav>

<!-- HERO -->
<section class="hero-bg min-h-screen flex items-center pt-16">
  <div class="max-w-7xl mx-auto px-4 py-24 text-white">
    <div class="max-w-3xl">
      <span class="inline-block bg-teal-500/20 border border-teal-400/40 text-teal-300 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
        WFD Compliant · ISO Certified · 20+ Years
      </span>
      <h1 class="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
        Science-Driven<br/>
        <span class="gradient-text">Water Resources</span><br/>
        Consultancy
      </h1>
      <p class="text-lg text-blue-100 mb-8 leading-relaxed max-w-2xl">
        From hydrological and hydraulic modelling to eutrophication analysis and WFD River Basin Management Plans — we deliver evidence-based solutions that protect water resources and drive sustainable outcomes.
      </p>
      <div class="flex flex-wrap gap-4 mb-10">
        <a href="/services" class="btn-primary text-white px-8 py-4 rounded-xl font-bold text-base shadow-lg">
          <i class="fas fa-layer-group mr-2"></i>Explore Services
        </a>
        <a href="/contact" class="border border-white/40 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white/10 transition">
          <i class="fas fa-calendar-check mr-2"></i>Request a Proposal
        </a>
      </div>
      <div class="flex flex-wrap gap-6 text-sm text-blue-200">
        <span><i class="fas fa-check-circle text-teal-400 mr-1"></i>Hydrological &amp; Hydraulic Modelling</span>
        <span><i class="fas fa-check-circle text-teal-400 mr-1"></i>Eutrophication &amp; WQ Modelling</span>
        <span><i class="fas fa-check-circle text-teal-400 mr-1"></i>WFD River Basin Management Plans</span>
      </div>
    </div>
  </div>
</section>

<!-- STATS -->
<section class="bg-blue-950 py-14">
  <div class="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
    ${[
      ['150+','Projects Completed'],['20+','Years of Expertise'],['30+','Countries Served'],['98%','Client Satisfaction']
    ].map(([n,l])=>`
    <div class="stat-card rounded-2xl p-6">
      <div class="text-4xl font-extrabold gradient-text mb-1">${n}</div>
      <div class="text-blue-200 text-sm">${l}</div>
    </div>`).join('')}
  </div>
</section>

<!-- SERVICES OVERVIEW -->
<section class="py-20 bg-gray-50">
  <div class="max-w-7xl mx-auto px-4">
    <div class="text-center mb-14">
      <span class="text-teal-600 font-semibold uppercase tracking-wider text-sm">What We Do</span>
      <h2 class="text-4xl font-bold text-blue-900 mt-2 mb-4">Comprehensive Water Resources Services</h2>
      <p class="text-gray-600 max-w-2xl mx-auto">From data collection to river basin management — we cover the full modelling cycle required by the EU Water Framework Directive.</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      ${[
        {icon:'fa-chart-line', title:'Hydrological Modelling', desc:'Rainfall-runoff analysis, flow regime assessment, and long-term hydrological trend modelling using SWAT, HBV and HydroPRO.', color:'from-blue-500 to-blue-700'},
        {icon:'fa-water', title:'Hydraulic & Flood Modelling', desc:'1D/2D river and floodplain modelling with HEC-RAS and MIKE FLOOD for flood risk assessment and infrastructure design.', color:'from-cyan-500 to-blue-600'},
        {icon:'fa-flask', title:'Eutrophication & WQ Modelling', desc:'Nutrient dynamics, algal bloom prediction, dissolved oxygen and trophic status modelling using WASP, CE-QUAL-W2 and MIKE ECO Lab.', color:'from-teal-500 to-cyan-600'},
        {icon:'fa-map', title:'Groundwater Modelling', desc:'Aquifer characterisation, groundwater flow and contaminant transport modelling using MODFLOW and FeFlow.', color:'from-green-500 to-teal-600'},
        {icon:'fa-cloud-sun-rain', title:'Climate Scenario Analysis', desc:'IPCC-based climate impact assessments, drought and extreme event projections for adaptive water resource planning.', color:'from-indigo-500 to-blue-600'},
        {icon:'fa-file-alt', title:'WFD Basin Management Plans', desc:'Full WFD-compliant River Basin Management Plans including status assessment, measures programme, and monitoring design.', color:'from-blue-700 to-indigo-700'},
      ].map(s=>`
      <div class="card-hover bg-white rounded-2xl p-7 shadow-md border border-gray-100">
        <div class="service-icon w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${s.color}">
          <i class="fas ${s.icon} text-white text-lg"></i>
        </div>
        <h3 class="text-lg font-bold text-blue-900 mb-2">${s.title}</h3>
        <p class="text-gray-600 text-sm leading-relaxed">${s.desc}</p>
        <a href="/services" class="inline-block mt-4 text-teal-600 text-sm font-semibold hover:underline">Learn more <i class="fas fa-arrow-right ml-1 text-xs"></i></a>
      </div>`).join('')}
    </div>
    <div class="text-center mt-10">
      <a href="/services" class="btn-primary text-white px-8 py-3 rounded-xl font-bold inline-block">View All Services</a>
    </div>
  </div>
</section>

<!-- WFD HIGHLIGHT -->
<section class="py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-teal-800 text-white">
  <div class="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
    <div class="lg:w-1/2">
      <span class="text-teal-300 font-semibold uppercase text-xs tracking-widest">EU Policy Compliance</span>
      <h2 class="text-4xl font-bold mt-2 mb-6">Fully Aligned with the Water Framework Directive</h2>
      <p class="text-blue-100 leading-relaxed mb-6">
        Our integrated approach covers all WFD requirements: basin characterisation, ecological and chemical status assessment, modelling for pressure analysis, programme of measures design, and public participation processes.
      </p>
      <ul class="space-y-3 text-sm text-blue-100">
        ${['Article 5 – Basin Characterisation & Impact Assessment','Article 8 – Monitoring Programme Design','Article 9 – Cost Recovery & Pricing Analysis','Article 11 – Programme of Measures','Article 13 – River Basin Management Plans','Article 15 – Reporting to the European Commission'].map(i=>`
        <li><i class="fas fa-check-circle text-teal-400 mr-2"></i>${i}</li>`).join('')}
      </ul>
    </div>
    <div class="lg:w-1/2 grid grid-cols-2 gap-4">
      ${[
        {icon:'fa-tint', label:'Ecological Status', val:'Assessed & Classified'},
        {icon:'fa-vials', label:'Chemical Status', val:'Priority Substances'},
        {icon:'fa-project-diagram', label:'Pressures & Impacts', val:'Identified & Modelled'},
        {icon:'fa-clipboard-list', label:'Measures Programme', val:'Designed & Costed'},
      ].map(b=>`
      <div class="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20">
        <i class="fas ${b.icon} text-teal-300 text-2xl mb-3 block"></i>
        <div class="font-bold text-sm mb-1">${b.label}</div>
        <div class="text-teal-200 text-xs">${b.val}</div>
      </div>`).join('')}
    </div>
  </div>
</section>

<!-- FEATURED PROJECTS -->
<section class="py-20 bg-white">
  <div class="max-w-7xl mx-auto px-4">
    <div class="text-center mb-14">
      <span class="text-teal-600 font-semibold uppercase tracking-wider text-sm">Case Studies</span>
      <h2 class="text-4xl font-bold text-blue-900 mt-2 mb-4">Featured Projects</h2>
      <p class="text-gray-600 max-w-xl mx-auto">Real-world solutions delivering measurable results for governments, utilities and basin authorities.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      ${[
        {tag:'WFD / RBMP', title:'Vardar River Basin Management Plan', client:'Ministry of Environment – North Macedonia', desc:'Full WFD-compliant basin characterisation, hydrological modelling with HydroPRO, water quality assessment and programme of measures for the Vardar River Basin (25,000 km²).', icon:'fa-map-marked-alt', color:'bg-blue-600'},
        {tag:'Flood Risk', title:'Danube Tributary Flood Modelling', client:'EU Cohesion Fund Project', desc:'2D hydraulic modelling using HEC-RAS 2D for 12 river reaches; produced FEMA-style flood hazard maps supporting €42M infrastructure investment decisions.', icon:'fa-house-flood-water', color:'bg-cyan-600'},
        {tag:'Eutrophication', title:'Lake Ohrid Water Quality Study', client:'International Lake Environment Committee', desc:'Multi-year eutrophication modelling with CE-QUAL-W2 assessing phosphorus loads, algal dynamics and ecological status; supported WFD-compliant restoration measures.', icon:'fa-flask', color:'bg-teal-600'},
      ].map(p=>`
      <div class="card-hover bg-gray-50 rounded-2xl overflow-hidden shadow border border-gray-100">
        <div class="${p.color} p-6 text-white">
          <span class="text-xs font-bold bg-white/20 px-2 py-1 rounded-full">${p.tag}</span>
          <i class="fas ${p.icon} float-right text-3xl opacity-60"></i>
          <h3 class="text-lg font-bold mt-4">${p.title}</h3>
          <p class="text-sm opacity-80 mt-1">${p.client}</p>
        </div>
        <div class="p-6">
          <p class="text-sm text-gray-600 leading-relaxed">${p.desc}</p>
          <a href="/projects" class="inline-block mt-4 text-blue-700 text-sm font-semibold hover:underline">View case study <i class="fas fa-arrow-right ml-1 text-xs"></i></a>
        </div>
      </div>`).join('')}
    </div>
    <div class="text-center mt-10">
      <a href="/projects" class="border border-blue-700 text-blue-700 px-8 py-3 rounded-xl font-bold inline-block hover:bg-blue-50 transition">View All Projects</a>
    </div>
  </div>
</section>

<!-- TOOLS STRIP -->
<section class="py-14 bg-gray-50 border-y border-gray-200">
  <div class="max-w-6xl mx-auto px-4 text-center">
    <p class="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">Software &amp; Tools We Use</p>
    <div class="flex flex-wrap justify-center gap-4 text-sm font-semibold text-gray-600">
      ${['HydroPRO','HEC-RAS','MIKE FLOOD','SWAT','WASP','CE-QUAL-W2','MODFLOW','FeFlow','ArcGIS','Python','R','Remote Sensing'].map(t=>`
      <span class="bg-white border border-gray-200 px-4 py-2 rounded-full shadow-sm hover:border-blue-400 transition cursor-default">${t}</span>`).join('')}
    </div>
  </div>
</section>

<!-- TESTIMONIAL -->
<section class="py-20 bg-blue-950 text-white">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <i class="fas fa-quote-left text-5xl text-teal-400 mb-6 block opacity-60"></i>
    <blockquote class="text-xl md:text-2xl font-light leading-relaxed text-blue-100 mb-8">
      "AquaModel's hydrological modelling and WFD reporting work was outstanding. Their HydroPRO-based data management system transformed our monitoring programme and directly supported our River Basin Management Plan approval."
    </blockquote>
    <div class="text-teal-300 font-semibold">Dr. Ana Dimitrieva</div>
    <div class="text-blue-300 text-sm">Director of Water Resources, Ministry of Environment</div>
  </div>
</section>

<!-- CTA -->
<section class="py-20 bg-gradient-to-r from-teal-600 to-blue-700 text-white">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <h2 class="text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
    <p class="text-teal-100 text-lg mb-8">Request a free consultation with our senior water resources experts today.</p>
    <div class="flex flex-wrap justify-center gap-4">
      <a href="/contact" class="bg-white text-blue-800 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition">
        <i class="fas fa-envelope mr-2"></i>Request a Proposal
      </a>
      <a href="/contact" class="border border-white/40 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition">
        <i class="fas fa-phone mr-2"></i>Book a Consultation
      </a>
    </div>
  </div>
</section>

<!-- FOOTER -->
${footer()}

</body>
</html>`)
})

// ── SERVICES ──────────────────────────────────────────────────────────────────
app.get('/services', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Services | AquaModel Consulting</title>
  <meta name="description" content="Hydrological modelling, hydraulic modelling, eutrophication modelling, groundwater modelling, WFD river basin management plans and more." />
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    body{font-family:'Inter',sans-serif;}
    .gradient-text{background:linear-gradient(90deg,#38bdf8,#34d399);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
    .btn-primary{background:linear-gradient(90deg,#0ea5e9,#10b981);transition:opacity .2s;}
    .btn-primary:hover{opacity:.9;}
    html{scroll-behavior:smooth;}
    .mobile-menu{display:none;} .mobile-menu.open{display:block;}
    .service-card{border-top:4px solid;}
  </style>
</head>
<body class="bg-gray-50 text-gray-800">
${navbar('Services')}

<!-- PAGE HEADER -->
<section class="bg-gradient-to-r from-blue-900 to-teal-800 text-white py-20 pt-32">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <span class="text-teal-300 text-xs font-semibold uppercase tracking-widest">What We Offer</span>
    <h1 class="text-5xl font-extrabold mt-2 mb-4">Our Services</h1>
    <p class="text-blue-100 text-lg max-w-2xl mx-auto">Integrated water resources consulting — from data management and modelling to WFD compliance and capacity building.</p>
  </div>
</section>

<!-- SERVICES GRID -->
<section class="py-20">
  <div class="max-w-7xl mx-auto px-4 space-y-16">

    ${[
      {
        id:'hydro', icon:'fa-chart-line', color:'border-blue-600', badge:'bg-blue-100 text-blue-800',
        title:'Hydrological Modelling', tag:'Core Service',
        desc:'We apply state-of-the-art hydrological modelling techniques to characterise catchment behaviour, quantify flow regimes and assess water availability. Our models support everything from operational water management to long-term climate resilience planning.',
        deliverables:['Flow duration curves & frequency analysis','Rainfall-runoff model calibration/validation reports','HydroPRO hydrometric database and reports','Long-term trend analysis and change detection','Drought indices and low-flow statistics'],
        software:['HydroPRO','SWAT','HBV','HEC-HMS','Python/R'],
        clients:['National hydrometeorological services','River basin authorities','Ministries of environment','Water utilities']
      },
      {
        id:'hydraulic', icon:'fa-water', color:'border-cyan-600', badge:'bg-cyan-100 text-cyan-800',
        title:'Hydraulic & Flood Modelling', tag:'Core Service',
        desc:'Our hydraulic modelling team delivers 1D and 2D river and floodplain models for flood risk assessment, infrastructure design, and emergency planning. We produce regulatory-compliant flood hazard maps and hydraulic design reports.',
        deliverables:['1D/2D hydraulic model setup and calibration','Flood hazard & risk maps (return periods 2–500 yr)','Flood routing and dam-break analysis','Hydraulic design for bridges, weirs and culverts','Flood warning system support'],
        software:['HEC-RAS 2D','MIKE FLOOD','InfoWorks ICM','ISIS/Flood Modeller'],
        clients:['Civil protection agencies','Transport ministries','Municipal governments','EU Cohesion Fund projects']
      },
      {
        id:'eutro', icon:'fa-flask', color:'border-teal-600', badge:'bg-teal-100 text-teal-800',
        title:'Eutrophication & Water Quality Modelling', tag:'Specialist Service',
        desc:'We model nutrient dynamics, eutrophication processes and ecological responses in rivers, lakes and reservoirs. Our water quality models quantify pollution loads, predict algal blooms and define critical thresholds for WFD compliance.',
        deliverables:['Nutrient loading assessments (N, P)','Eutrophication status classification','Algal bloom risk assessment and early-warning','Lake/reservoir thermal stratification modelling','WFD ecological status and quality ratios'],
        software:['WASP 8','CE-QUAL-W2','MIKE ECO Lab','EUTROMOD','Delft3D-WAQ'],
        clients:['Environmental protection agencies','Lake management authorities','Water treatment utilities','International conservation bodies']
      },
      {
        id:'groundwater', icon:'fa-layer-group', color:'border-green-600', badge:'bg-green-100 text-green-800',
        title:'Groundwater Modelling', tag:'Specialist Service',
        desc:'From aquifer characterisation to contaminant transport, we deliver rigorous groundwater modelling for resource management, environmental impact assessment and WFD groundwater status assessments.',
        deliverables:['Conceptual and numerical hydrogeological models','Groundwater flow and level simulations','Contaminant transport and remediation design','Aquifer vulnerability and protection zone delineation','WFD groundwater chemical/quantitative status'],
        software:['MODFLOW','FeFlow','Visual MODFLOW','GMS','PEST'],
        clients:['Water supply utilities','Mining companies','Environmental regulators','Infrastructure developers']
      },
      {
        id:'climate', icon:'fa-cloud-sun-rain', color:'border-indigo-600', badge:'bg-indigo-100 text-indigo-800',
        title:'Climate Scenario Analysis & Impact Assessments', tag:'Strategic Service',
        desc:'We translate IPCC climate projections into actionable hydrological impact assessments, enabling water managers to plan adaptation strategies for changing precipitation patterns, increased drought frequency and extreme flood events.',
        deliverables:['Downscaled climate projection analysis','Hydrological impact assessment (flows, groundwater)','Drought probability and severity assessments','Adaptation strategy options reports','Cost-benefit analysis of adaptation measures'],
        software:['SWAT','HEC-HMS','R (climate4R)','Python','Ensemble climate datasets'],
        clients:['National adaptation planning agencies','Development banks','Basin management authorities','Agricultural ministries']
      },
      {
        id:'monitoring', icon:'fa-satellite-dish', color:'border-purple-600', badge:'bg-purple-100 text-purple-800',
        title:'Monitoring & Data Management (HydroPRO)', tag:'Technical Service',
        desc:'We implement and optimise HydroPRO-based hydrometric and water quality monitoring programmes, including sensor networks, data quality control, and integration with national databases to meet WFD monitoring obligations.',
        deliverables:['HydroPRO database setup and optimisation','Monitoring programme design (WFD Art. 8)','Hydrometric station network assessment','Data quality control and gap-filling','Annual hydrological and WQ yearbooks'],
        software:['HydroPRO','HydroML','WISKI','ArcGIS','Python'],
        clients:['Hydrometeorological services','Environmental monitoring agencies','Basin management organisations','SDC/GIZ development projects']
      },
      {
        id:'gis', icon:'fa-map', color:'border-yellow-600', badge:'bg-yellow-100 text-yellow-800',
        title:'Remote Sensing & GIS', tag:'Support Service',
        desc:'We integrate satellite remote sensing and advanced GIS workflows to support catchment analysis, land use classification, water body mapping, and spatial presentation of modelling outputs.',
        deliverables:['Catchment delineation and topographic analysis','Land use/cover classification from satellite imagery','Inundation mapping from SAR/optical imagery','GIS-based spatial data management','Interactive web maps and dashboards'],
        software:['ArcGIS Pro','QGIS','Google Earth Engine','ESA Copernicus','Python (GeoPandas, Rasterio)'],
        clients:['All water sector clients','Urban planning authorities','Agricultural agencies','International development projects']
      },
      {
        id:'wfd', icon:'fa-file-contract', color:'border-blue-800', badge:'bg-blue-100 text-blue-900',
        title:'WFD River Basin Management Plans', tag:'Policy Service',
        desc:'We lead and support the preparation of WFD-compliant River Basin Management Plans (RBMPs), integrating all technical assessments into a legally compliant planning document with stakeholder engagement and reporting to the European Commission.',
        deliverables:['Basin characterisation (Article 5)','Significant water management issues report','Environmental objectives and exemptions','Programme of Measures (Article 11)','Full RBMP documentation and EC reporting','Public participation process support'],
        software:['GIS','HydroPRO','All modelling platforms'],
        clients:['Ministries of environment','River basin authorities','EU candidate and member states','GEF/World Bank projects']
      },
      {
        id:'capacity', icon:'fa-graduation-cap', color:'border-orange-500', badge:'bg-orange-100 text-orange-800',
        title:'Capacity Building & Training', tag:'Advisory Service',
        desc:'We design and deliver technical training programmes for government agencies and professionals, covering hydrological modelling, WFD implementation, HydroPRO operation and water quality monitoring.',
        deliverables:['Hands-on modelling workshops (HydroPRO, HEC-RAS, SWAT)','WFD implementation training courses','Institutional strengthening programmes','Training manuals and e-learning materials','On-site technical mentoring'],
        software:['All project tools'],
        clients:['Hydrometeorological services','Environmental agencies','Universities','SDC/EU-funded capacity projects']
      },
    ].map(s=>`
    <div id="${s.id}" class="bg-white rounded-2xl shadow-md border border-gray-100 service-card ${s.color} overflow-hidden">
      <div class="p-8">
        <div class="flex items-start justify-between flex-wrap gap-4 mb-4">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center flex-shrink-0">
              <i class="fas ${s.icon} text-white text-xl"></i>
            </div>
            <div>
              <span class="text-xs font-semibold ${s.badge} px-2 py-1 rounded-full">${s.tag}</span>
              <h2 class="text-2xl font-bold text-blue-900 mt-1">${s.title}</h2>
            </div>
          </div>
          <a href="/contact" class="btn-primary text-white px-5 py-2 rounded-lg text-sm font-semibold flex-shrink-0">Request Quote</a>
        </div>
        <p class="text-gray-600 leading-relaxed mb-6">${s.desc}</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 class="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Typical Deliverables</h4>
            <ul class="space-y-1">
              ${s.deliverables.map(d=>`<li class="text-sm text-gray-600 flex gap-2"><i class="fas fa-check text-teal-500 mt-0.5 flex-shrink-0"></i>${d}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h4 class="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Software & Tools</h4>
            <div class="flex flex-wrap gap-2">
              ${s.software.map(t=>`<span class="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full border">${t}</span>`).join('')}
            </div>
          </div>
          <div>
            <h4 class="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Typical Clients</h4>
            <ul class="space-y-1">
              ${s.clients.map(cl=>`<li class="text-sm text-gray-600 flex gap-2"><i class="fas fa-building text-blue-400 mt-0.5 flex-shrink-0"></i>${cl}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </div>`).join('')}

  </div>
</section>

<!-- CTA -->
<section class="py-16 bg-gradient-to-r from-blue-900 to-teal-800 text-white text-center">
  <h2 class="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
  <p class="text-blue-100 mb-8">Contact our experts to discuss your specific water resources challenge.</p>
  <a href="/contact" class="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition">Get in Touch</a>
</section>

${footer()}
</body>
</html>`)
})

// ── PROJECTS ──────────────────────────────────────────────────────────────────
app.get('/projects', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Projects & Case Studies | AquaModel Consulting</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <style>body{font-family:'Inter',sans-serif;} .btn-primary{background:linear-gradient(90deg,#0ea5e9,#10b981);} html{scroll-behavior:smooth;} .mobile-menu{display:none;} .mobile-menu.open{display:block;}</style>
</head>
<body class="bg-gray-50 text-gray-800">
${navbar('Projects')}

<section class="bg-gradient-to-r from-blue-900 to-teal-800 text-white py-20 pt-32">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <span class="text-teal-300 text-xs font-semibold uppercase tracking-widest">Our Work</span>
    <h1 class="text-5xl font-extrabold mt-2 mb-4">Projects & Case Studies</h1>
    <p class="text-blue-100 text-lg max-w-2xl mx-auto">Delivering measurable outcomes for water resources challenges across Europe and beyond.</p>
  </div>
</section>

<!-- FILTER TAGS -->
<div class="max-w-7xl mx-auto px-4 py-8 flex flex-wrap gap-3">
  ${['All','WFD / RBMP','Flood Risk','Eutrophication','Groundwater','Climate','Monitoring'].map((t,i)=>`
  <button onclick="filterProjects(this,'${t}')" class="filter-btn px-4 py-2 rounded-full text-sm font-semibold border transition ${i===0?'bg-blue-700 text-white border-blue-700':'bg-white text-gray-600 border-gray-300 hover:border-blue-400'}">${t}</button>`).join('')}
</div>

<!-- PROJECTS GRID -->
<section class="pb-20">
  <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8" id="projectsGrid">
    ${[
      {
        tag:'WFD / RBMP', color:'bg-blue-700',icon:'fa-map-marked-alt',
        title:'Vardar River Basin Management Plan',
        client:'Ministry of Environment – North Macedonia',
        year:'2022–2024', budget:'€850,000',
        challenge:'Develop the first fully WFD-compliant RBMP for the 25,000 km² Vardar River Basin, spanning two countries, with limited historical data and capacity constraints.',
        approach:'Comprehensive basin characterisation using HydroPRO for hydrological data management, SWAT for rainfall-runoff modelling, WASP for water quality assessment, and GIS-based pressure analysis covering point and diffuse sources.',
        results:['82 water bodies classified by ecological/chemical status','34 significant water management issues identified','Programme of 156 measures designed with €220M investment plan','Full WFD reporting package submitted to EC'],
        testimonial:'"The most comprehensive water resources assessment ever conducted for our basin. AquaModel\'s technical expertise and HydroPRO integration was exceptional." — Dr. M. Trajkovski, Project Director'
      },
      {
        tag:'Flood Risk', color:'bg-cyan-700', icon:'fa-house-flood-water',
        title:'Danube Tributary Flood Risk Assessment',
        client:'EU Cohesion Fund – Structural Engineering Programme',
        year:'2021–2023', budget:'€620,000',
        challenge:'Produce flood hazard and risk maps for 12 river reaches (340 km total) to support EU Cohesion Fund infrastructure investment decisions and comply with the EU Floods Directive.',
        approach:'High-resolution 2D hydraulic modelling using HEC-RAS 2D with LiDAR-derived 1m DEMs. Hydrological analysis provided design flows for 5, 10, 25, 50, 100 and 500-year return periods using HEC-HMS with 40-year calibration records.',
        results:['340 km of rivers mapped at return periods 2–500 years','58,000 residents and €42M assets in floodplain quantified','12 flood risk management measures prioritised','Full EU Floods Directive PFRA report delivered'],
        testimonial:'"AquaModel delivered exceptional quality flood maps that directly informed our infrastructure investment programme." — Eng. P. Nikolić, Project Manager'
      },
      {
        tag:'Eutrophication', color:'bg-teal-700', icon:'fa-flask',
        title:'Lake Ohrid Eutrophication Assessment',
        client:'International Lake Environment Committee / UNEP',
        year:'2020–2022', budget:'€480,000',
        challenge:'Assess eutrophication status and phosphorus loading threats to Lake Ohrid (UNESCO World Heritage site), and provide science-based recommendations for WFD-compliant restoration.',
        approach:'3D hydrodynamic and water quality modelling using CE-QUAL-W2 for thermal stratification and nutrient dynamics. Nutrient loading from 15 tributaries quantified. Scenario modelling assessed impact of wastewater treatment upgrades and agricultural best management practices.',
        results:['Annual phosphorus load quantified at 48 tonnes/yr','5 management scenarios modelled for load reduction','Wastewater upgrades shown to reduce P load by 35%','UNESCO/IUCN management recommendations implemented'],
        testimonial:'"Rigorous science delivered with excellent stakeholder communication. The modelling results directly shaped our conservation strategy." — Dr. A. Spirovska, ILEC'
      },
      {
        tag:'Groundwater', color:'bg-green-700', icon:'fa-layer-group',
        title:'Pelagonia Plain Groundwater Model',
        client:'Ministry of Agriculture – Water Directorate',
        year:'2021–2022', budget:'€290,000',
        challenge:'Assess groundwater availability and nitrate contamination in the Pelagonia agricultural plain, North Macedonia\'s largest agricultural area, to support WFD groundwater status assessment.',
        approach:'3D MODFLOW model of the Quaternary alluvial aquifer (420 km²) calibrated against 8 years of groundwater level records. MODPATH particle tracking for vulnerability analysis. Nitrate transport modelling with MT3D to assess agricultural contamination pathways.',
        results:['Aquifer safe yield estimated at 1.2 m³/s','3 priority protection zones delineated','Nitrate contamination plume mapped','WFD groundwater chemical status assessment completed'],
        testimonial:'"The MODFLOW model gave us the quantitative tools to make evidence-based groundwater allocation decisions." — Eng. B. Kotevski, Water Directorate'
      },
      {
        tag:'Climate', color:'bg-indigo-700', icon:'fa-cloud-sun-rain',
        title:'Bregalnica Basin Climate Adaptation Plan',
        client:'SDC Water Governance Programme',
        year:'2023–2024', budget:'€190,000',
        challenge:'Assess climate change impacts on water resources in the semi-arid Bregalnica Basin and develop a prioritised adaptation strategy for water managers and agricultural users.',
        approach:'Ensemble of 10 CORDEX regional climate models downscaled using bias-correction spatial disaggregation. SWAT hydrological model driven by climate scenarios (RCP4.5 and RCP8.5, 2040 and 2070 horizons). Economic valuation of climate risks and adaptation options.',
        results:['15–25% reduction in mean annual flows projected by 2070','Agricultural water demand deficit of 28 Mm³/yr by 2050','12 prioritised adaptation measures identified','Cost-benefit ratios of 1:4.2 for top measures'],
        testimonial:'"The climate risk assessment gave our water managers a clear roadmap for adaptation investment." — N. Ristova, SDC Programme Manager'
      },
      {
        tag:'Monitoring', color:'bg-purple-700', icon:'fa-satellite-dish',
        title:'HydroPRO Modernisation – HMS North Macedonia',
        client:'Swiss Development Cooperation (SDC)',
        year:'2022–2023', budget:'€140,000',
        challenge:'Reactivate and modernise HydroPRO at the Hydrometeorological Service of North Macedonia to support WFD monitoring obligations and the Vardar RBMP development.',
        approach:'Technical audit of existing HydroPRO installation; database migration and upgrade; integration of 25 automatic hydrometric stations; development of quality control procedures; training of 12 technical staff; production of annual hydrological yearbook template.',
        results:['25 stations transmitting data in real-time via HydroPRO','100% WFD Art. 8 monitoring programme coverage','Annual hydrological yearbook restarted after 8-year gap','12 HMS staff fully trained in HydroPRO operation'],
        testimonial:'"HydroPRO is now the backbone of our monitoring programme. The training and support from AquaModel was excellent." — M. Jovanovska, HMS Director'
      },
    ].map(p=>`
    <div class="project-card bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden" data-tag="${p.tag}">
      <div class="${p.color} p-6 text-white">
        <div class="flex justify-between items-start">
          <span class="text-xs font-bold bg-white/20 px-2 py-1 rounded-full">${p.tag}</span>
          <i class="fas ${p.icon} text-3xl opacity-50"></i>
        </div>
        <h3 class="text-xl font-bold mt-4">${p.title}</h3>
        <p class="text-sm opacity-75 mt-1">${p.client}</p>
        <div class="flex gap-4 mt-3 text-xs opacity-80">
          <span><i class="fas fa-calendar mr-1"></i>${p.year}</span>
          <span><i class="fas fa-euro-sign mr-1"></i>${p.budget}</span>
        </div>
      </div>
      <div class="p-6 space-y-4">
        <div>
          <h4 class="text-xs font-bold uppercase text-gray-500 tracking-wide mb-1">Challenge</h4>
          <p class="text-sm text-gray-600">${p.challenge}</p>
        </div>
        <div>
          <h4 class="text-xs font-bold uppercase text-gray-500 tracking-wide mb-1">Our Approach</h4>
          <p class="text-sm text-gray-600">${p.approach}</p>
        </div>
        <div>
          <h4 class="text-xs font-bold uppercase text-gray-500 tracking-wide mb-2">Key Results</h4>
          <ul class="space-y-1">
            ${p.results.map(r=>`<li class="text-sm text-gray-700 flex gap-2"><i class="fas fa-check-circle text-teal-500 mt-0.5 flex-shrink-0"></i>${r}</li>`).join('')}
          </ul>
        </div>
        <blockquote class="border-l-4 border-blue-300 pl-4 text-xs text-gray-500 italic">${p.testimonial}</blockquote>
        <a href="/contact" class="inline-block mt-2 text-blue-700 text-sm font-semibold hover:underline">Discuss a similar project <i class="fas fa-arrow-right ml-1 text-xs"></i></a>
      </div>
    </div>`).join('')}
  </div>
</section>

<section class="py-16 bg-gradient-to-r from-blue-900 to-teal-800 text-white text-center">
  <h2 class="text-3xl font-bold mb-4">Have a Similar Challenge?</h2>
  <p class="text-blue-100 mb-8">Let our experts design the right solution for your water resources project.</p>
  <a href="/contact" class="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition">Request a Proposal</a>
</section>

${footer()}
<script>
function filterProjects(btn, tag) {
  document.querySelectorAll('.filter-btn').forEach(b=>{b.className='filter-btn px-4 py-2 rounded-full text-sm font-semibold border transition bg-white text-gray-600 border-gray-300 hover:border-blue-400';});
  btn.className='filter-btn px-4 py-2 rounded-full text-sm font-semibold border transition bg-blue-700 text-white border-blue-700';
  document.querySelectorAll('.project-card').forEach(card=>{
    card.style.display=(tag==='All'||card.dataset.tag===tag)?'block':'none';
  });
}
</script>
</body>
</html>`)
})

// ── METHODOLOGY ───────────────────────────────────────────────────────────────
app.get('/methodology', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Methodology | AquaModel Consulting</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Inter',sans-serif;} .btn-primary{background:linear-gradient(90deg,#0ea5e9,#10b981);} html{scroll-behavior:smooth;} .mobile-menu{display:none;} .mobile-menu.open{display:block;}</style>
</head>
<body class="bg-gray-50 text-gray-800">
${navbar('Methodology')}

<section class="bg-gradient-to-r from-blue-900 to-teal-800 text-white py-20 pt-32">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <span class="text-teal-300 text-xs font-semibold uppercase tracking-widest">How We Work</span>
    <h1 class="text-5xl font-extrabold mt-2 mb-4">Our Methodology</h1>
    <p class="text-blue-100 text-lg max-w-2xl mx-auto">A rigorous, transparent and WFD-aligned workflow — from first data collection to final reporting and stakeholder engagement.</p>
  </div>
</section>

<section class="py-20">
  <div class="max-w-5xl mx-auto px-4">

    <!-- TIMELINE STEPS -->
    <div class="relative">
      <div class="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-teal-500 hidden md:block"></div>
      <div class="space-y-10">

        ${[
          {step:'01',icon:'fa-database',title:'Data Collection & Quality Control',color:'bg-blue-600',
           desc:'We begin every project with systematic data collection covering hydrometry, water quality, meteorology, land use and socioeconomic variables. All data are ingested into HydroPRO or equivalent data management systems and subjected to rigorous QC procedures including outlier detection, gap analysis and homogeneity testing.',
           items:['Hydrometric and WQ station data compilation','Meteorological and climate data acquisition','Remote sensing data (Copernicus, Landsat)','Historical and contemporary GIS data','Data quality control and gap-filling']},
          {step:'02',icon:'fa-sitemap',title:'Catchment & Basin Characterisation',color:'bg-cyan-600',
           desc:'We characterise the catchment or basin using GIS, remote sensing and field surveys. This includes delineating sub-catchments, mapping land use, soils and geology, identifying water bodies, and undertaking preliminary WFD Article 5 characterisation of pressures and impacts.',
           items:['Catchment delineation and morphometry','Land use / land cover classification','Point and diffuse source pressure inventory','Significant impact analysis','Water body typology and reference conditions']},
          {step:'03',icon:'fa-sliders-h',title:'Model Selection, Setup & Calibration',color:'bg-teal-600',
           desc:'Model selection is guided by project objectives, data availability and regulatory requirements. We apply internationally recognised models, set them up using best available data, and calibrate against observed records using formal optimisation algorithms (PEST, SWAT-CUP, Monte Carlo). Calibration statistics (NSE, KGE, PBIAS) are documented and benchmarked against best-practice thresholds.',
           items:['Multi-criteria model selection framework','Full model setup and parameterisation','Automated calibration with PEST/SWAT-CUP','Split-sample validation against independent data','Calibration performance benchmarking (NSE, KGE, PBIAS)']},
          {step:'04',icon:'fa-tasks',title:'Scenario Development & Simulation',color:'bg-green-600',
           desc:'We develop baseline, stress-test and management scenarios agreed with the client and stakeholders. Scenarios cover climate change, land use change, infrastructure development, pollution loading changes and management measures. All scenario assumptions are documented and reviewed for plausibility.',
           items:['Baseline scenario (current conditions)','Climate change scenarios (RCP/SSP ensembles)','Land use change and development scenarios','Management measure and mitigation scenarios','Combinations for adaptive management']},
          {step:'05',icon:'fa-shield-alt',title:'Uncertainty & Sensitivity Analysis',color:'bg-indigo-600',
           desc:'We quantify model uncertainty through parameter uncertainty analysis, input data uncertainty propagation and model structural uncertainty assessment. Sensitivity analysis identifies critical parameters and data gaps that most influence outputs, guiding targeted data collection.',
           items:['Parameter uncertainty (Monte Carlo / GLUE)','Input data uncertainty propagation','Model structural uncertainty assessment','Sensitivity analysis (Morris, Sobol)','Uncertainty bounds on all key outputs']},
          {step:'06',icon:'fa-chart-bar',title:'Results Analysis & Interpretation',color:'bg-purple-600',
           desc:'Model outputs are systematically analysed and interpreted against WFD thresholds, regulatory standards and client objectives. We translate technical modelling results into clear management insights, using visualisations, maps, time series and statistical summaries.',
           items:['WFD status classification and gap analysis','Flood frequency and hazard statistics','Water quality trend analysis and projections','Cost-benefit analysis of measures','Spatial visualisation and mapping']},
          {step:'07',icon:'fa-users',title:'Reporting & Stakeholder Engagement',color:'bg-orange-500',
           desc:'We deliver clear, actionable technical reports tailored to the audience — from detailed technical appendices for engineers to executive summaries for decision-makers. We facilitate stakeholder workshops, public consultations and regulatory review meetings, and support the full WFD public participation process.',
           items:['Technical modelling reports (incl. full uncertainty documentation)','Executive summaries and policy briefs','WFD RBMP documentation and EC reporting','Stakeholder workshop facilitation','Public consultation support and response']},
        ].map((s,i)=>`
        <div class="relative flex gap-6 md:gap-10 pl-0 md:pl-16 items-start">
          <div class="absolute left-0 top-2 w-12 h-12 ${s.color} rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg hidden md:flex flex-shrink-0">
            ${s.step}
          </div>
          <div class="bg-white rounded-2xl shadow border border-gray-100 p-8 flex-1">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 ${s.color} rounded-xl flex items-center justify-center flex-shrink-0">
                <i class="fas ${s.icon} text-white"></i>
              </div>
              <h2 class="text-xl font-bold text-blue-900">${s.title}</h2>
            </div>
            <p class="text-gray-600 text-sm leading-relaxed mb-4">${s.desc}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${s.items.map(it=>`<div class="flex gap-2 text-sm text-gray-700"><i class="fas fa-check-circle text-teal-500 mt-0.5 flex-shrink-0"></i>${it}</div>`).join('')}
            </div>
          </div>
        </div>`).join('')}

      </div>
    </div>

    <!-- QUALITY ASSURANCE -->
    <div class="mt-16 bg-gradient-to-r from-blue-900 to-teal-800 text-white rounded-2xl p-8">
      <h3 class="text-2xl font-bold mb-4 flex items-center gap-3"><i class="fas fa-award text-teal-300"></i>Quality Assurance & Standards</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div><h4 class="font-bold text-teal-300 mb-2">ISO Standards</h4><p class="text-blue-100">All hydrological and environmental work complies with ISO 748, ISO 1100, ISO 9001 and relevant EN standards for water quality monitoring and analysis.</p></div>
        <div><h4 class="font-bold text-teal-300 mb-2">WFD Technical Guidance</h4><p class="text-blue-100">We follow the EU Water Framework Directive technical guidance documents (WFD CIS guidance series) for basin characterisation, classification, monitoring and RBMP preparation.</p></div>
        <div><h4 class="font-bold text-teal-300 mb-2">Independent Peer Review</h4><p class="text-blue-100">All major modelling projects include an independent peer review stage for model setup, calibration performance and scenario assumptions before final report submission.</p></div>
      </div>
    </div>
  </div>
</section>

${footer()}
</body>
</html>`)
})

// ── TOOLS ─────────────────────────────────────────────────────────────────────
app.get('/tools', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tools & Technologies | AquaModel Consulting</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Inter',sans-serif;} html{scroll-behavior:smooth;} .mobile-menu{display:none;} .mobile-menu.open{display:block;}</style>
</head>
<body class="bg-gray-50 text-gray-800">
${navbar('Tools')}

<section class="bg-gradient-to-r from-blue-900 to-teal-800 text-white py-20 pt-32">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <span class="text-teal-300 text-xs font-semibold uppercase tracking-widest">Technology Stack</span>
    <h1 class="text-5xl font-extrabold mt-2 mb-4">Tools & Technologies</h1>
    <p class="text-blue-100 text-lg max-w-2xl mx-auto">Industry-standard and cutting-edge software deployed by our expert team for water resources modelling and data management.</p>
  </div>
</section>

<section class="py-20">
  <div class="max-w-7xl mx-auto px-4 space-y-14">

    ${[
      {
        cat:'Hydrological Modelling', icon:'fa-chart-line', color:'bg-blue-600',
        tools:[
          {name:'HydroPRO', badge:'Core Platform', desc:'Professional hydrometric data management and analysis platform. Used for data ingestion, QC, storage and reporting from monitoring networks. Backbone of our WFD monitoring support services.'},
          {name:'SWAT / SWAT+', badge:'Rainfall-Runoff', desc:'Soil and Water Assessment Tool. Applied for long-term catchment-scale water balance, sediment and nutrient transport modelling. Ideal for climate change impact assessments.'},
          {name:'HBV', badge:'Conceptual', desc:'Hydrologiska Byråns Vattenbalansavdelning model. Simple but powerful bucket model for flow simulation and climate impact studies.'},
          {name:'HEC-HMS', badge:'Event-Scale', desc:'Hydrologic Engineering Centre – Hydrologic Modelling System. Applied for design storm analysis, flood frequency estimation and design flood generation.'},
        ]
      },
      {
        cat:'Hydraulic & Flood Modelling', icon:'fa-water', color:'bg-cyan-600',
        tools:[
          {name:'HEC-RAS 2D', badge:'Flood Mapping', desc:'USACE Hydrologic Engineering Centre River Analysis System 2D. Industry standard for 1D/2D river and floodplain hydraulic modelling, flood hazard mapping and dam-breach analysis.'},
          {name:'MIKE FLOOD', badge:'DHI Premium', desc:'DHI integrated 1D-2D flood modelling platform. Used for complex urban and coastal-river interactions, real-time flood forecasting systems.'},
          {name:'InfoWorks ICM', badge:'Urban Flood', desc:'Integrated Catchment Model combining 2D surface flow with sewer network modelling for urban flood risk assessment.'},
          {name:'ISIS / Flood Modeller', badge:'River Routing', desc:'1D river routing model for long-reach hydraulic simulations and operational flood forecasting support.'},
        ]
      },
      {
        cat:'Water Quality & Eutrophication', icon:'fa-flask', color:'bg-teal-600',
        tools:[
          {name:'WASP 8', badge:'WQ Simulation', desc:'EPA Water Analysis Simulation Program. Versatile water quality model for rivers, lakes and estuaries — nutrient cycling, eutrophication, dissolved oxygen and toxic substance fate.'},
          {name:'CE-QUAL-W2', badge:'Lakes & Reservoirs', desc:'2D laterally averaged hydrodynamic and water quality model optimised for lakes and reservoirs. Used for thermal stratification, phosphorus dynamics and algal bloom modelling.'},
          {name:'MIKE ECO Lab', badge:'Ecological', desc:'DHI ecological modelling framework integrated with MIKE 3 for 3D lake and coastal water quality and ecological status modelling.'},
          {name:'Delft3D-WAQ', badge:'3D Water Quality', desc:'Deltares water quality module for 3D modelling of nutrient, algal and ecological dynamics in complex water bodies.'},
        ]
      },
      {
        cat:'Groundwater Modelling', icon:'fa-layer-group', color:'bg-green-600',
        tools:[
          {name:'MODFLOW 6', badge:'Industry Standard', desc:'USGS Modular 3D Groundwater Flow Model. The global standard for groundwater flow modelling in aquifer management, wellfield design and WFD groundwater status assessment.'},
          {name:'FeFlow', badge:'Advanced FEM', desc:'Finite element groundwater modelling software for complex hydrogeological systems including variable density flow and geothermal applications.'},
          {name:'MT3D-USGS', badge:'Transport', desc:'Modular 3D multi-species transport model coupled with MODFLOW for solute and contaminant transport in groundwater.'},
          {name:'PEST / PEST++', badge:'Calibration', desc:'Parameter estimation and uncertainty analysis software. Used for automated model calibration and formal uncertainty quantification.'},
        ]
      },
      {
        cat:'GIS & Remote Sensing', icon:'fa-map', color:'bg-yellow-600',
        tools:[
          {name:'ArcGIS Pro', badge:'Spatial Analysis', desc:'Esri ArcGIS Professional GIS platform for catchment delineation, spatial analysis, map production, geodatabase management and web map publishing.'},
          {name:'QGIS', badge:'Open Source GIS', desc:'Free and open-source GIS for spatial data processing, hydrological analysis and map production. Used alongside ArcGIS and for client deliverables in open environments.'},
          {name:'Google Earth Engine', badge:'Cloud Remote Sensing', desc:'Cloud-based geospatial analysis platform for processing large-scale satellite imagery — land use change detection, flood inundation mapping, vegetation and water indices.'},
          {name:'ESA Copernicus', badge:'Satellite Data', desc:'EU/ESA Copernicus Earth observation programme. Sentinel-1 SAR for flood mapping, Sentinel-2 multispectral for land use and Sentinel-3 for water quality and river monitoring.'},
        ]
      },
      {
        cat:'Data Science & Automation', icon:'fa-code', color:'bg-purple-600',
        tools:[
          {name:'Python', badge:'Scripting & ML', desc:'Primary scripting language for hydrological data processing, model pre/post-processing, statistics, machine learning (scikit-learn, TensorFlow) and API integrations. Key libraries: NumPy, Pandas, SciPy, Matplotlib, GeoPandas.'},
          {name:'R', badge:'Statistics', desc:'Statistical computing environment for hydrological frequency analysis, trend detection, climate downscaling and advanced statistical modelling of water quality data.'},
          {name:'MATLAB', badge:'Signal Processing', desc:'Used for signal processing of continuous monitoring data, sensor data fusion and advanced time series analysis of hydrometric records.'},
          {name:'PostgreSQL/PostGIS', badge:'Spatial Database', desc:'Open-source spatial database for large-scale hydrological and water quality data management, underpinning our web-based monitoring dashboards.'},
        ]
      },
    ].map(cat=>`
    <div>
      <div class="flex items-center gap-3 mb-6">
        <div class="w-10 h-10 ${cat.color} rounded-xl flex items-center justify-center text-white"><i class="fas ${cat.icon}"></i></div>
        <h2 class="text-2xl font-bold text-blue-900">${cat.cat}</h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${cat.tools.map(t=>`
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div class="flex justify-between items-start mb-2">
            <h3 class="text-lg font-bold text-blue-900">${t.name}</h3>
            <span class="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded-full">${t.badge}</span>
          </div>
          <p class="text-sm text-gray-600 leading-relaxed">${t.desc}</p>
        </div>`).join('')}
      </div>
    </div>`).join('')}

  </div>
</section>

${footer()}
</body>
</html>`)
})

// ── TEAM ──────────────────────────────────────────────────────────────────────
app.get('/team', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Our Team | AquaModel Consulting</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Inter',sans-serif;} .btn-primary{background:linear-gradient(90deg,#0ea5e9,#10b981);} html{scroll-behavior:smooth;} .mobile-menu{display:none;} .mobile-menu.open{display:block;}</style>
</head>
<body class="bg-gray-50 text-gray-800">
${navbar('Team')}

<section class="bg-gradient-to-r from-blue-900 to-teal-800 text-white py-20 pt-32">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <span class="text-teal-300 text-xs font-semibold uppercase tracking-widest">The People</span>
    <h1 class="text-5xl font-extrabold mt-2 mb-4">Our Team</h1>
    <p class="text-blue-100 text-lg max-w-2xl mx-auto">Senior water resources experts with decades of combined experience in modelling, WFD implementation and international consultancy.</p>
  </div>
</section>

<section class="py-20">
  <div class="max-w-7xl mx-auto px-4">

    <!-- LEADERSHIP -->
    <h2 class="text-2xl font-bold text-blue-900 mb-8">Senior Leadership</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
      ${[
        {initials:'DK', name:'Dr. David Kovačević', role:'Founder & Managing Director', exp:'PhD Hydrology, 22 years', skills:['Hydrological Modelling','WFD Implementation','HydroPRO','Climate Adaptation'],bio:'David founded AquaModel Consulting with a vision to deliver science-driven water resources solutions across South-Eastern Europe. He has led 60+ projects in 20 countries, specialising in WFD River Basin Management Plans and HydroPRO-based monitoring programmes. Former head of hydrology at the national hydrometeorological service.', color:'from-blue-600 to-blue-800'},
        {initials:'MS', name:'Dr. Maria Stankova', role:'Technical Director – Modelling', exp:'PhD Environmental Eng., 18 years', skills:['Eutrophication Modelling','Water Quality','CE-QUAL-W2','WASP'],bio:'Maria leads the water quality and eutrophication modelling practice. She has delivered lake and river water quality assessments across the Balkans, Danube and Eastern Europe, and is a recognised expert in CE-QUAL-W2 and WASP applications for WFD ecological status classification.', color:'from-teal-600 to-teal-800'},
        {initials:'PJ', name:'Eng. Peter Janković', role:'Director – Hydraulic Modelling', exp:'MSc Civil & Water Eng., 20 years', skills:['HEC-RAS 2D','MIKE FLOOD','Flood Risk','EU Floods Directive'],bio:'Peter heads the hydraulic and flood risk practice, having produced flood hazard maps for more than 400 km of rivers across South-Eastern Europe. He is a certified HEC-RAS instructor and has delivered training to national flood authorities in 8 countries.', color:'from-cyan-600 to-cyan-800'},
      ].map(m=>`
      <div class="bg-white rounded-2xl shadow border border-gray-100 overflow-hidden">
        <div class="bg-gradient-to-br ${m.color} p-6 text-white text-center">
          <div class="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold mx-auto mb-3">${m.initials}</div>
          <h3 class="text-xl font-bold">${m.name}</h3>
          <p class="text-sm opacity-75 mt-1">${m.role}</p>
          <p class="text-xs opacity-60 mt-1">${m.exp}</p>
        </div>
        <div class="p-6">
          <div class="flex flex-wrap gap-2 mb-4">
            ${m.skills.map(s=>`<span class="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full border border-blue-200">${s}</span>`).join('')}
          </div>
          <p class="text-sm text-gray-600 leading-relaxed">${m.bio}</p>
        </div>
      </div>`).join('')}
    </div>

    <!-- SENIOR EXPERTS -->
    <h2 class="text-2xl font-bold text-blue-900 mb-8">Senior Experts</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
      ${[
        {initials:'AN', name:'Dr. Anna Nikolova', role:'Senior Groundwater Specialist', exp:'PhD Hydrogeology, 16 years', color:'from-green-600 to-green-800'},
        {initials:'TM', name:'Eng. Tomas Mitrović', role:'Senior GIS & Remote Sensing Analyst', exp:'MSc Environmental GIS, 12 years', color:'from-yellow-600 to-yellow-700'},
        {initials:'LB', name:'Dr. Lucie Bartoš', role:'Senior WFD & Policy Specialist', exp:'PhD Environmental Law, 14 years', color:'from-indigo-600 to-indigo-800'},
        {initials:'SF', name:'Eng. Sara Filipovska', role:'HydroPRO & Monitoring Specialist', exp:'MSc Hydrology, 10 years', color:'from-purple-600 to-purple-800'},
      ].map(m=>`
      <div class="bg-white rounded-2xl shadow border border-gray-100 overflow-hidden text-center">
        <div class="bg-gradient-to-br ${m.color} p-5 text-white">
          <div class="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold mx-auto mb-2">${m.initials}</div>
          <h3 class="font-bold">${m.name}</h3>
          <p class="text-xs opacity-75 mt-1">${m.role}</p>
          <p class="text-xs opacity-50 mt-0.5">${m.exp}</p>
        </div>
        <div class="p-4">
          <a href="/contact" class="text-blue-600 text-xs font-semibold hover:underline">Contact Expert</a>
        </div>
      </div>`).join('')}
    </div>

    <!-- VALUES -->
    <div class="bg-gradient-to-r from-blue-900 to-teal-800 text-white rounded-2xl p-8">
      <h3 class="text-2xl font-bold mb-6 text-center">Our Values</h3>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
        ${[
          {icon:'fa-microscope', title:'Scientific Rigour', desc:'Every model, every parameter, every conclusion backed by peer-reviewed science and best practice.'},
          {icon:'fa-handshake', title:'Client Partnership', desc:'We work as an extension of your team, not just a service provider. Long-term relationships built on trust.'},
          {icon:'fa-globe', title:'Sustainability', desc:'All our work aims to support sustainable water resources management for current and future generations.'},
          {icon:'fa-graduation-cap', title:'Knowledge Transfer', desc:'We build local capacity — every project includes training components to strengthen our clients\' in-house expertise.'},
        ].map(v=>`
        <div>
          <i class="fas ${v.icon} text-teal-300 text-3xl mb-3 block"></i>
          <h4 class="font-bold mb-2">${v.title}</h4>
          <p class="text-blue-100 text-sm">${v.desc}</p>
        </div>`).join('')}
      </div>
    </div>

    <!-- JOIN US -->
    <div class="mt-10 bg-white rounded-2xl shadow border border-gray-100 p-8 text-center">
      <h3 class="text-2xl font-bold text-blue-900 mb-3">Join Our Team</h3>
      <p class="text-gray-600 mb-6 max-w-xl mx-auto">We are always looking for talented water resources engineers, hydrologists and environmental scientists. Send your CV and a cover letter.</p>
      <a href="/contact" class="btn-primary text-white px-8 py-3 rounded-xl font-bold inline-block">Explore Careers</a>
    </div>

  </div>
</section>

${footer()}
</body>
</html>`)
})

// ── RESOURCES ─────────────────────────────────────────────────────────────────
app.get('/resources', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Resources | AquaModel Consulting</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Inter',sans-serif;} .btn-primary{background:linear-gradient(90deg,#0ea5e9,#10b981);} html{scroll-behavior:smooth;} .mobile-menu{display:none;} .mobile-menu.open{display:block;}</style>
</head>
<body class="bg-gray-50 text-gray-800">
${navbar('Resources')}

<section class="bg-gradient-to-r from-blue-900 to-teal-800 text-white py-20 pt-32">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <span class="text-teal-300 text-xs font-semibold uppercase tracking-widest">Knowledge Hub</span>
    <h1 class="text-5xl font-extrabold mt-2 mb-4">Resources</h1>
    <p class="text-blue-100 text-lg max-w-2xl mx-auto">Technical publications, reports, guidelines and brochures from our water resources practice.</p>
  </div>
</section>

<section class="py-20">
  <div class="max-w-7xl mx-auto px-4">

    <!-- DOWNLOADS -->
    <h2 class="text-2xl font-bold text-blue-900 mb-8">Publications & Reports</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
      ${[
        {icon:'fa-file-pdf', color:'bg-red-100 text-red-600', type:'Technical Guide', title:'HydroPRO Best Practice Guide for WFD Monitoring', desc:'Comprehensive guide to setting up and operating HydroPRO for WFD Article 8 monitoring compliance. Covers data management, QC procedures and reporting templates. 42 pages.', tags:['HydroPRO','WFD','Monitoring']},
        {icon:'fa-file-alt', color:'bg-blue-100 text-blue-600', type:'White Paper', title:'Eutrophication Modelling for WFD Ecological Status Classification', desc:'Technical white paper reviewing best-practice approaches to eutrophication modelling in support of WFD ecological status assessment, including model selection framework and uncertainty guidance. 28 pages.', tags:['WQ Modelling','Eutrophication','WFD']},
        {icon:'fa-file-pdf', color:'bg-red-100 text-red-600', type:'Case Study Report', title:'Vardar Basin: Integrated Hydrological Assessment', desc:'Summary report from the Vardar River Basin Management Plan project, presenting the hydrological assessment methodology, key findings and recommendations for the programme of measures. 18 pages.', tags:['SWAT','HydroPRO','RBMP']},
        {icon:'fa-file-alt', color:'bg-green-100 text-green-600', type:'Technical Paper', title:'2D Flood Modelling with HEC-RAS: Calibration Guidelines', desc:'Practical guidelines for 2D flood model calibration and validation in data-limited environments, developed from experience across 15+ Balkan river basins. 22 pages.', tags:['HEC-RAS','Flood Risk','Calibration']},
        {icon:'fa-file-pdf', color:'bg-red-100 text-red-600', type:'Brochure', title:'AquaModel Consulting – Company Brochure 2024', desc:'Full overview of AquaModel services, projects, team and approach. Suitable for introduction to potential clients and partners. Includes portfolio highlights and contact information. 8 pages.', tags:['Company','Overview']},
        {icon:'fa-file-alt', color:'bg-purple-100 text-purple-600', type:'Technical Note', title:'Climate Change Impact Assessment on Balkan Water Resources', desc:'Technical note summarising key findings from ensemble climate modelling studies across 12 river basins in South-Eastern Europe, with implications for WFD planning horizons. 16 pages.', tags:['Climate','SWAT','Adaptation']},
      ].map(r=>`
      <div class="bg-white rounded-2xl shadow border border-gray-100 p-6 flex flex-col">
        <div class="flex items-start gap-3 mb-3">
          <div class="w-10 h-10 ${r.color} rounded-xl flex items-center justify-center flex-shrink-0"><i class="fas ${r.icon}"></i></div>
          <div>
            <span class="text-xs font-semibold text-gray-500 uppercase tracking-wide">${r.type}</span>
            <h3 class="font-bold text-blue-900 mt-0.5 leading-tight">${r.title}</h3>
          </div>
        </div>
        <p class="text-sm text-gray-600 leading-relaxed flex-1 mb-4">${r.desc}</p>
        <div class="flex flex-wrap gap-2 mb-4">
          ${r.tags.map(t=>`<span class="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">${t}</span>`).join('')}
        </div>
        <a href="/contact" class="btn-primary text-white text-sm font-semibold py-2 px-4 rounded-lg text-center block hover:opacity-90">
          <i class="fas fa-download mr-2"></i>Download (Register Free)
        </a>
      </div>`).join('')}
    </div>

    <!-- NEWSLETTER -->
    <div class="bg-gradient-to-r from-blue-900 to-teal-800 text-white rounded-2xl p-8 text-center">
      <i class="fas fa-envelope-open text-teal-300 text-4xl mb-4 block"></i>
      <h3 class="text-2xl font-bold mb-3">Subscribe to Our Newsletter</h3>
      <p class="text-blue-100 mb-6 max-w-xl mx-auto">Receive quarterly updates on water resources modelling advances, WFD policy developments and new project insights.</p>
      <form onsubmit="submitNewsletter(event)" class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input type="email" id="newsletterEmail" placeholder="your.email@organisation.com" required class="flex-1 px-4 py-3 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-400" />
        <button type="submit" class="bg-teal-500 hover:bg-teal-400 text-white px-6 py-3 rounded-xl font-bold transition">Subscribe</button>
      </form>
      <div id="newsletterMsg" class="mt-3 text-teal-300 text-sm hidden">Thank you! You'll receive a confirmation email shortly.</div>
    </div>

  </div>
</section>

${footer()}
<script>
function submitNewsletter(e) {
  e.preventDefault();
  document.getElementById('newsletterMsg').classList.remove('hidden');
  document.getElementById('newsletterEmail').value='';
}
</script>
</body>
</html>`)
})

// ── CONTACT ───────────────────────────────────────────────────────────────────
app.get('/contact', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Contact | AquaModel Consulting</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Inter',sans-serif;} .btn-primary{background:linear-gradient(90deg,#0ea5e9,#10b981);} html{scroll-behavior:smooth;} .mobile-menu{display:none;} .mobile-menu.open{display:block;}</style>
</head>
<body class="bg-gray-50 text-gray-800">
${navbar('Contact')}

<section class="bg-gradient-to-r from-blue-900 to-teal-800 text-white py-20 pt-32">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <span class="text-teal-300 text-xs font-semibold uppercase tracking-widest">Get In Touch</span>
    <h1 class="text-5xl font-extrabold mt-2 mb-4">Contact Us</h1>
    <p class="text-blue-100 text-lg max-w-2xl mx-auto">Ready to discuss your water resources challenge? Our team of experts is here to help.</p>
  </div>
</section>

<section class="py-20">
  <div class="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-10">

    <!-- CONTACT INFO -->
    <div class="space-y-6">
      <div class="bg-white rounded-2xl shadow border border-gray-100 p-6">
        <h3 class="text-lg font-bold text-blue-900 mb-4">Office Locations</h3>
        ${[
          {city:'Skopje, North Macedonia', addr:'Blvd. Partizanski Odredi 42, 1000 Skopje', phone:'+389 2 307 xxxx', flag:'🇲🇰'},
          {city:'Vienna, Austria', addr:'Wagramer Strasse 5, 1220 Vienna', phone:'+43 1 260 xxxx', flag:'🇦🇹'},
        ].map(o=>`
        <div class="mb-4 pb-4 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
          <div class="font-semibold text-gray-800">${o.flag} ${o.city}</div>
          <div class="text-sm text-gray-500 mt-1"><i class="fas fa-map-marker-alt mr-1 text-blue-400"></i>${o.addr}</div>
          <div class="text-sm text-gray-500 mt-1"><i class="fas fa-phone mr-1 text-teal-500"></i>${o.phone}</div>
        </div>`).join('')}
      </div>

      <div class="bg-white rounded-2xl shadow border border-gray-100 p-6">
        <h3 class="text-lg font-bold text-blue-900 mb-4">Direct Contact</h3>
        <div class="space-y-3 text-sm text-gray-600">
          <div><i class="fas fa-envelope text-blue-500 mr-2"></i><a href="mailto:info@aquamodel.consulting" class="hover:text-blue-700">info@aquamodel.consulting</a></div>
          <div><i class="fas fa-briefcase text-teal-500 mr-2"></i><a href="mailto:projects@aquamodel.consulting" class="hover:text-blue-700">projects@aquamodel.consulting</a></div>
          <div><i class="fas fa-graduation-cap text-purple-500 mr-2"></i><a href="mailto:training@aquamodel.consulting" class="hover:text-blue-700">training@aquamodel.consulting</a></div>
        </div>
        <div class="flex gap-4 mt-5">
          ${[['fa-linkedin','#'],['fa-twitter','#'],['fa-researchgate','#']].map(([i,h])=>`
          <a href="${h}" class="w-9 h-9 bg-gray-100 hover:bg-blue-600 hover:text-white rounded-lg flex items-center justify-center text-gray-600 transition"><i class="fab ${i}"></i></a>`).join('')}
        </div>
      </div>

      <div class="bg-blue-50 border border-blue-200 rounded-2xl p-6 text-sm text-blue-800">
        <i class="fas fa-clock text-blue-500 mr-2"></i><strong>Response time:</strong> We aim to respond to all enquiries within 24 business hours.
      </div>
    </div>

    <!-- FORM -->
    <div class="lg:col-span-2 bg-white rounded-2xl shadow border border-gray-100 p-8">
      <h3 class="text-2xl font-bold text-blue-900 mb-6">Request a Proposal / Consultation</h3>
      <div id="formSuccess" class="hidden bg-teal-50 border border-teal-300 text-teal-800 rounded-xl p-4 mb-6 text-sm">
        <i class="fas fa-check-circle text-teal-500 mr-2"></i><strong>Thank you!</strong> Your enquiry has been submitted. We will be in touch within 24 hours.
      </div>
      <form onsubmit="submitForm(event)" class="space-y-5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1">First Name *</label>
            <input type="text" required placeholder="John" class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1">Last Name *</label>
            <input type="text" required placeholder="Smith" class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1">Email Address *</label>
            <input type="email" required placeholder="john.smith@org.com" class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1">Phone</label>
            <input type="tel" placeholder="+1 (555) 000-0000" class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1">Organisation *</label>
            <input type="text" required placeholder="Ministry / Agency / Company" class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1">Country *</label>
            <input type="text" required placeholder="Country" class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Service of Interest *</label>
          <select required class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white">
            <option value="">Select a service…</option>
            <option>Hydrological Modelling</option>
            <option>Hydraulic & Flood Modelling</option>
            <option>Eutrophication & Water Quality Modelling</option>
            <option>Groundwater Modelling</option>
            <option>Climate Scenario Analysis</option>
            <option>Monitoring & HydroPRO</option>
            <option>Remote Sensing & GIS</option>
            <option>WFD River Basin Management Plan</option>
            <option>Capacity Building & Training</option>
            <option>Other / Multiple Services</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Budget Range</label>
          <select class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white">
            <option value="">Select budget range…</option>
            <option>< €50,000</option>
            <option>€50,000 – €150,000</option>
            <option>€150,000 – €500,000</option>
            <option>€500,000 – €1,000,000</option>
            <option>> €1,000,000</option>
            <option>To be discussed</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Project Description *</label>
          <textarea required rows="5" placeholder="Please describe your project objectives, geographic scope, timeline and any specific requirements…" class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"></textarea>
        </div>
        <div class="flex items-start gap-3 text-sm text-gray-600">
          <input type="checkbox" required class="mt-1 accent-blue-600" />
          <span>I agree to AquaModel's <a href="#" class="text-blue-600 underline">Privacy Policy</a> and consent to my data being used to respond to this enquiry.</span>
        </div>
        <button type="submit" class="btn-primary text-white w-full py-4 rounded-xl font-bold text-base hover:opacity-90 transition">
          <i class="fas fa-paper-plane mr-2"></i>Submit Enquiry
        </button>
      </form>
    </div>
  </div>
</section>

${footer()}
<script>
function submitForm(e) {
  e.preventDefault();
  document.getElementById('formSuccess').classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
  e.target.reset();
}
</script>
</body>
</html>`)
})

// ── SHARED NAVBAR & FOOTER ────────────────────────────────────────────────────
function navbar(active: string): string {
  const links = [
    {label:'Home', href:'/'},
    {label:'Services', href:'/services'},
    {label:'Projects', href:'/projects'},
    {label:'Methodology', href:'/methodology'},
    {label:'Tools', href:'/tools'},
    {label:'Team', href:'/team'},
    {label:'Resources', href:'/resources'},
  ]
  return `
<nav class="fixed top-0 w-full z-50 bg-white/95 backdrop-blur shadow-sm">
  <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
    <a href="/" class="flex items-center gap-2">
      <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
        <i class="fas fa-water text-white text-sm"></i>
      </div>
      <span class="font-bold text-xl text-blue-900">AquaModel<span class="text-teal-500">.</span></span>
    </a>
    <div class="hidden md:flex items-center gap-5 text-sm font-medium text-gray-700">
      ${links.map(l=>`<a href="${l.href}" class="hover:text-blue-600 transition ${l.label===active?'text-blue-700 font-semibold':''}">${l.label}</a>`).join('')}
      <a href="/contact" class="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-4 py-2 rounded-lg text-sm font-semibold ${active==='Contact'?'ring-2 ring-blue-400':''}">Contact Us</a>
    </div>
    <button onclick="document.getElementById('mobileMenu').classList.toggle('open')" class="md:hidden text-gray-700 text-xl">
      <i class="fas fa-bars"></i>
    </button>
  </div>
  <div id="mobileMenu" class="mobile-menu md:hidden bg-white border-t px-4 py-3 space-y-2 text-sm font-medium text-gray-700">
    ${links.map(l=>`<a href="${l.href}" class="block py-1 ${l.label===active?'text-blue-700 font-semibold':''}">${l.label}</a>`).join('')}
    <a href="/contact" class="block py-1 text-blue-600 font-semibold">Contact Us</a>
  </div>
</nav>`
}

function footer(): string {
  return `
<footer class="bg-blue-950 text-white pt-16 pb-8">
  <div class="max-w-7xl mx-auto px-4">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
      <div class="md:col-span-1">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center"><i class="fas fa-water text-white text-sm"></i></div>
          <span class="font-bold text-xl">AquaModel<span class="text-teal-400">.</span></span>
        </div>
        <p class="text-blue-200 text-sm leading-relaxed mb-4">Science-driven water resources consultancy delivering WFD-compliant solutions across Europe and beyond.</p>
        <div class="flex gap-3">
          ${[['fa-linkedin','#'],['fa-twitter','#'],['fa-researchgate','#']].map(([i,h])=>`<a href="${h}" class="w-8 h-8 bg-blue-900 hover:bg-teal-600 rounded-lg flex items-center justify-center transition"><i class="fab ${i} text-sm"></i></a>`).join('')}
        </div>
      </div>
      <div>
        <h4 class="font-bold mb-4 text-sm uppercase tracking-widest text-teal-400">Services</h4>
        <ul class="space-y-2 text-sm text-blue-200">
          ${['Hydrological Modelling','Hydraulic & Flood Modelling','Eutrophication Modelling','Groundwater Modelling','Climate Scenarios','WFD Basin Mgmt Plans','Monitoring & HydroPRO'].map(s=>`<li><a href="/services" class="hover:text-white transition">${s}</a></li>`).join('')}
        </ul>
      </div>
      <div>
        <h4 class="font-bold mb-4 text-sm uppercase tracking-widest text-teal-400">Company</h4>
        <ul class="space-y-2 text-sm text-blue-200">
          ${[['/',`Home`],['/team','Our Team'],['/projects','Projects'],['/methodology','Methodology'],['/tools','Tools & Technologies'],['/resources','Resources'],['/contact','Contact']].map(([h,l])=>`<li><a href="${h}" class="hover:text-white transition">${l}</a></li>`).join('')}
        </ul>
      </div>
      <div>
        <h4 class="font-bold mb-4 text-sm uppercase tracking-widest text-teal-400">Contact</h4>
        <div class="space-y-3 text-sm text-blue-200">
          <div><i class="fas fa-map-marker-alt mr-2 text-teal-400"></i>Skopje, North Macedonia</div>
          <div><i class="fas fa-map-marker-alt mr-2 text-teal-400"></i>Vienna, Austria</div>
          <div><i class="fas fa-envelope mr-2 text-teal-400"></i>info@aquamodel.consulting</div>
          <div class="mt-4"><a href="/contact" class="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-4 py-2 rounded-lg text-xs font-bold inline-block">Request a Proposal</a></div>
        </div>
      </div>
    </div>
    <div class="border-t border-blue-900 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-blue-400">
      <div>© ${new Date().getFullYear()} AquaModel Consulting. All rights reserved.</div>
      <div class="flex gap-4">
        <a href="#" class="hover:text-white">Privacy Policy</a>
        <a href="#" class="hover:text-white">Terms of Service</a>
        <a href="#" class="hover:text-white">Cookie Policy</a>
      </div>
    </div>
  </div>
</footer>`
}

export default app
