export const places = [
  { id: 'mind', name: 'The Mind', brief: 'The person behind the ideas', x: 8, y: 53 },
  { id: 'workshop', name: 'The Workshop', brief: 'Ideas become experiments', x: 22, y: 30 },
  { id: 'toolkit', name: 'The Toolkit', brief: 'Tools behind the thinking', x: 36, y: 61 },
  { id: 'journey', name: 'The Journey', brief: 'Learning through exploration', x: 50, y: 37 },
  { id: 'achievements', name: 'The Achievements', brief: 'Recognition and milestones', x: 64, y: 60 },
  { id: 'horizon', name: 'The Horizon', brief: 'From exploring to building', x: 78, y: 26 },
  { id: 'connect', name: 'Connect', brief: 'Continue the exploration', x: 92, y: 49 },
] as const

export type Exhibit = {
  title: string
  category: string
  tag: string
  summary: string
  facts: string[]
  image?: string
  caption?: string
  evidence?: [file: string, label: string][]
  caseNotes: { challenge: string; thinking: string; process: string; experiment: string; takeaway: string }
  query?: string
  links?: [string, string][]
  /** Presentation priority only; does not change the status of a project. */
  featured?: boolean
  /** Rendered only when filled in by the owner. Never auto-generate these. */
  role?: string
  contribution?: string
  /** Optional tabbed gallery shown in the case study instead of the single image. */
  gallery?: [file: string, label: string][]
}

export const exhibits: Exhibit[] = [
  {
    title: 'Online Auction Database System', category: 'Database Design | SQL Server', tag: 'Academic project',
    summary: 'An academic database project focused on designing and implementing an online auction database system.',
    facts: ['Microsoft SQL Server & SSMS', 'Relational schema and ERD', 'Primary and foreign keys', 'CHECK, UNIQUE and DEFAULT constraints', 'SQL JOINs and views', 'Aggregation and grouping'],
    caseNotes: { challenge: 'Model sellers, bidders, listings, auctions, bids, and payment records without losing the relationships between them.', thinking: 'Treat data integrity as part of the design: use keys to express relationships and constraints to enforce rules.', process: 'Map six tables in the ERD and relational schema, create them in SQL Server, then write queries and views for auction activity.', experiment: 'The SQL scripts cover schema creation and reporting, including a summary of bid counts and highest bids per auction.', takeaway: 'The same relationships that keep records consistent also make useful reporting queries possible.' },
    image: 'auction.webp', caption: 'Original entity–relationship diagram', evidence: [['auction-mapping.webp', 'Original relational schema mapping']],
    featured: true, role: 'Individual project: designed and built independently.', contribution: 'Designed the six-table schema and ERD, created the tables with keys and constraints in SQL Server, and wrote the reporting queries and views. Beyond the course material, I used AI tools to discover improvements in usability and performance, and applied them to the project.', gallery: [['auction.webp', 'Entity–relationship diagram'], ['auction-mapping.webp', 'Relational schema mapping'], ['auction-constraints.webp', 'Constraints in SQL Server'], ['auction-sample-people.webp', 'Sample data: sellers and bidders (contact details hidden)'], ['auction-sample-data.webp', 'Sample data: auctions and bids'], ['auction-row-counts.webp', 'Sample data: payments and row counts']],
    query: 'SELECT AuctionID,\n       COUNT(*)       AS NumberOfBids,\n       MAX(BidAmount) AS HighestBid\nFROM Bids\nGROUP BY AuctionID\nORDER BY AuctionID;',
    links: [['View on GitHub', 'https://github.com/ismai1sa1a7/Online-Auction-Database-System']],
  },
  {
    title: 'Amelì — Dessert E-commerce Website', category: 'Web Development | Frontend | E-commerce', tag: 'Frontend project',
    summary: 'A dessert e-commerce website exploring the presentation of premium sweets through a branded digital shopping experience.',
    facts: ['HTML, CSS & JavaScript', 'Product pages and navigation', 'Wishlist', 'Shopping cart', 'Session Storage', 'Turkish Touch, Italian Sweets, Oriental Sweets, Mini European'],
    caseNotes: { challenge: 'Present sweets from different traditions as one coherent brand without making the catalog hard to browse.', thinking: 'Let categories guide discovery, while product imagery and typography carry the visual identity.', process: 'Organize the catalog around four collections and connect product pages to wishlist and cart interactions.', experiment: 'A frontend shopping experience with session-scoped state, rather than a claim of a live storefront.', takeaway: 'Brand presentation and straightforward navigation both matter when translating a product into a shopping experience.' },
    image: 'ameli.webp', caption: 'Dessert artwork from the original portfolio exhibit', featured: true, role: 'Individual frontend project.', contribution: 'Built the product pages, navigation, wishlist and shopping cart with HTML, CSS and JavaScript, using session-scoped state. Beyond the course material, I used AI tools to discover improvements in usability and performance, and applied them to the project.',
  },
  {
    title: 'Superstore Sales Analysis Dashboard', category: 'Data Analysis | Business Intelligence | Visualization', tag: 'Learning project · Sample dataset',
    summary: 'A learning project exploring sales data, business insights, and interactive visualization using a sample dataset.',
    facts: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Streamlit', 'Exploratory data analysis'],
    caseNotes: { challenge: 'Turn sample transaction data into views that answer business questions about sales, profit, and seasonality.', thinking: 'Compare sales and profit separately, and use a time series when the question is about change rather than ranking.', process: 'Explore the sample dataset in a notebook, aggregate sales by category and month, and present the analysis in charts and a Streamlit dashboard.', experiment: 'An interactive learning dashboard and notebook with separate views of category performance and time trends.', takeaway: 'A category ranking and a monthly trend answer different questions; the chart should match the decision at hand.' },
    image: 'superstore-monthly.webp', caption: 'Original monthly sales chart from the project notebook', featured: true, role: 'Individual learning project.', contribution: 'Analyzed a dataset of 9,994 records and 21 columns with Python and Pandas, including data quality checks (missing values, duplicates) and date conversion. Visualized sales, profit and orders by category with Matplotlib and Seaborn, wrote a Jupyter notebook with insights, and built and deployed an interactive Streamlit dashboard. Beyond the course material, I used AI tools to discover improvements in usability and performance, and applied them to the project.',
    links: [['Live Dashboard', 'https://superstore-sales-ana1ysis.streamlit.app/'], ['Project Website', 'https://ismai1sa1a7.github.io/superstore-sales-analysis/']],
  },
  {
    title: 'Data Visualization with Python', category: 'Data Visualization | Python', tag: 'Chart experiments',
    summary: 'A collection of data visualization experiments exploring how to communicate information through charts.',
    facts: ['Python', 'Matplotlib', 'Seaborn', 'Line plots', 'Histograms', 'Scatter plots'],
    caseNotes: { challenge: 'Choose charts that make trends, distributions, and relationships easy to distinguish.', thinking: 'Use a line to show progression, bins to show a distribution, and points to show the relationship between variables.', process: 'Build and publish an example of each visualization alongside the other experiments.', experiment: 'A collection of line, histogram, and scatter plots, shown here using the original published charts.', takeaway: 'The same plotting tools can answer very different questions depending on how the data is encoded.' },
    image: 'python-line.webp', caption: 'Original line plot',
    evidence: [['python-histogram.webp', 'Original histogram'], ['python-scatter.webp', 'Original scatter plot']],
    links: [['View Project', 'https://ismai1sa1a7.github.io/Pyton-data-visualization']],
  },
  {
    title: 'Excel Data Analysis Project', category: 'Data Analysis | Excel | Business Intelligence', tag: 'Academic assignment',
    summary: 'An Excel assignment focused on preparing, analyzing, and presenting structured data.',
    facts: ['Microsoft Excel', 'Data cleaning', 'XLOOKUP / VLOOKUP', 'IFERROR', 'Pivot Tables', 'Pivot Charts'],
    caseNotes: { challenge: 'Prepare structured data so that lookups and summaries can be interpreted reliably.', thinking: 'Separate preparation from presentation: resolve inconsistent records and handle lookup errors before charting.', process: 'Clean the data, apply lookup and error-handling functions, and summarize it with pivot tables.', experiment: 'An assignment workbook using pivot charts to present the resulting summaries.', takeaway: 'The quality of a summary depends on the structure and consistency of its source data.' },
  },
  {
    title: 'OOTD — Online Fashion Store', category: 'Team Project | Online Fashion Store | E-commerce Prototype', tag: 'Team prototype',
    summary: 'A team-based online fashion store prototype exploring product presentation, shopping interactions, and outfit inspiration. Not a launched commercial product.',
    facts: ['HTML, CSS & JavaScript', 'Local Storage and cookies', 'Homepage, products and offers', 'Cart, login and sign-up prototype', 'Outfit Inspiration', 'FAQ and contact', 'Theme switching'],
    caseNotes: { challenge: 'Help visitors browse both individual products and outfit ideas in the same prototype.', thinking: 'Keep product discovery distinct from outfit inspiration, but connect both to the same store experience.', process: 'As a team, explore storefront pages, offers, cart interactions, theme switching, and client-side browser storage.', experiment: 'A frontend prototype covering shopping and account interactions, not a launched store or production account system.', takeaway: 'A storefront is more than a catalog: navigation, saved state, and how products are grouped all shape the experience.' },
    image: 'ootd-summer.webp', caption: 'Original OOTD outfit and product imagery', role: 'Team project.', // TODO(owner): add your own contribution to OOTD in `contribution` (only what you personally built).
    evidence: [['ootd-layers.webp', 'Original OOTD layered outfit'], ['ootd-product.webp', 'Original OOTD jeans product image']],
  },
  {
    title: 'Code Spark', category: 'Educational Website | Web Development', tag: 'Website concept',
    summary: 'A concept for a programming education website presenting learning paths and programming languages in an accessible digital environment.',
    facts: ['Languages presented: HTML, CSS, Java, C++, and Python'],
    caseNotes: { challenge: 'Make the starting point for exploring several programming languages easier to find.', thinking: 'Organize the experience around learning paths rather than presenting every topic at once.', process: 'Outline introductory routes by language, from web fundamentals to general-purpose programming.', experiment: 'A concept for an educational site; no finished application or learner outcomes are claimed.', takeaway: 'Information structure matters when a visitor is deciding where to start.' },
  },
  {
    title: 'BridgeTech', category: 'Entrepreneurship | Product Concept | Market Research', tag: 'Team concept · InnovEgypt · Not launched',
    summary: 'An early-stage concept exploring a platform connecting computer science students with industry opportunities.',
    facts: ['Market research', 'Empathy mapping', '5 Whys', 'Ideation and prototyping', 'Go-to-market thinking'],
    caseNotes: { challenge: 'Explore how students could find practical learning experiences that connect them with industry.', thinking: 'Consider both the learner’s need for practical experience and the role of mentors and industry partners.', process: 'Investigate the problem with market research, empathy mapping and the 5 Whys, then develop a prototype and consider go-to-market options.', experiment: 'A concept combining project-based learning, mentorship, bug bounty challenges, and industry connections.', takeaway: 'A platform idea needs a clear reason for each side to participate. The prototype did not validate that assumption.' },
    image: 'bridgetech.webp', caption: 'Original BridgeTech prototype image', featured: true, role: 'Team project (InnovEgypt program).', contribution: 'Contributed to a platform concept connecting Computer Science and Engineering students with industry through learning roadmaps and mentorship. Used Empathy Mapping and the 5 Whys framework for problem discovery and idea development.',
  },
  {
    title: 'BrightSmile', category: 'Marketing Strategy | SOSTAC Framework', tag: 'Fictional case study',
    summary: 'A fictional dental clinic case study developed using the SOSTAC marketing planning framework. Figures in the plan are hypothetical.',
    facts: ['SOSTAC', 'Situation analysis', 'Objectives', 'Strategy', 'Tactics', 'Action', 'Control'],
    caseNotes: { challenge: 'Plan a marketing approach for a fictional dental clinic without treating hypothetical targets as existing results.', thinking: 'Start with the situation and objectives before deciding which promotional tactics to use.', process: 'Work through the six SOSTAC stages and connect proposed actions to a control plan.', experiment: 'An illustrative marketing strategy document. Any targets, budgets, or performance figures in it are hypothetical.', takeaway: 'An evaluation plan is most useful when it connects back to the objectives, rather than simply listing activities.' },
    image: 'brightsmile-sostac.webp', caption: 'Original SOSTAC presentation artwork', links: [['Read the case study (PDF)', '/frontier/brightsmile-plan.pdf']],
  },
  {
    title: 'Automatic Light Fence', category: 'Electronics | Educational Experiment | Proteus', tag: 'Educational experiment',
    summary: 'An educational electronics experiment designed to explore an LDR-based light detection and alarm circuit using Proteus.',
    facts: ['Proteus', 'LDR', 'LM741', '555 Timer', 'Buzzer', 'LED', 'Resistors', 'Potentiometer'],
    caseNotes: { challenge: 'Explore how a change in light can become an observable alarm signal.', thinking: 'Break the circuit into sensing, comparison, timing, and output stages.', process: 'Explore the LDR and comparator with a threshold adjustment, then consider timer and indicator behavior in Proteus.', experiment: 'A simulated light detection and alarm circuit, not a commercial or deployed system.', takeaway: 'Thinking about each signal stage separately makes it easier to understand which component affects the output.' },
  },
]

export const businessIdea: Exhibit = {
  title: 'Digital Platforms for Local Services', category: 'Personal Business Concept', tag: 'Not launched',
  summary: 'A personal business concept exploring how digital platforms could organize informal local services, connect customers with skilled workers, and create more reliable service experiences.',
  facts: ['Independently explored as a business opportunity', 'Separate from BridgeTech', 'No application was built or launched'],
  caseNotes: { challenge: 'Explore how customers could find skilled local workers and know what to expect from a service.', thinking: 'Consider the needs of both customers and workers, especially discovery, expectations, and reliability.', process: 'Frame the opportunity as an independent business exploration rather than as a product build.', experiment: 'A concept only, with no application, launch, or market validation.', takeaway: 'The next questions would concern what builds trust on each side and which problems are worth testing first.' },
}

export const levels = ['Working knowledge', 'Familiar', 'Currently learning']

export type Skill = readonly [name: string, level: 0 | 1 | 2]
export type SkillCluster = { readonly title: string; readonly items: readonly Skill[] }

export const clusters: readonly SkillCluster[] = [
  { title: 'AI & Emerging Technology', items: [['Generative AI', 0], ['Prompt Engineering', 0], ['AI Fundamentals', 0]] },
  { title: 'Data & Analytics', items: [['SQL / SQL Server', 0], ['Python', 1], ['Matplotlib & Seaborn', 1], ['Streamlit', 1], ['Excel', 1], ['Exploratory Data Analysis', 1], ['Pandas', 2]] },
  { title: 'Business & Strategy', items: [['Business Development', 0], ['Design Thinking', 0], ['Digital Marketing', 0], ['SOSTAC', 0], ['Market Research', 1]] },
  { title: 'Digital Creation', items: [['HTML & CSS', 0], ['JavaScript', 2], ['TypeScript', 2]] },
  { title: 'Technical Foundations', items: [['Git & GitHub', 1], ['Database Design', 1], ['Computer Networks', 1], ['Data Modeling', 1]] },
]

export const journey = [
  { type: 'Education', title: 'Helwan University', detail: 'Faculty of Computer Science & AI · B.Sc. in Computer Science & AI · Expected graduation: 2028', notes: 'Coursework: Databases (SQL Server), Computer Networks, Computer Ethics, and Business Development.' },
  { type: 'Training program', title: 'InnovEgypt', detail: 'ITIDA / TIEC · 45-hour program', notes: 'Innovation & Technology Management, idea design, entrepreneurship, and a final project.' },
  { type: 'Training program', title: 'Business Development Track — Build X Camp', detail: 'GDG on Campus Al-Azhar' },
  { type: 'Training program', title: 'Cybersecurity Academy — Undergraduate Level', detail: 'National Telecommunication Institute (NTI)', notes: '60 technical training hours + 12 freelancing hours.' },
  { type: 'Event participation', title: 'AI for [X] — 2nd Edition', detail: 'OIS / CREATIVA Giza' },
  { type: 'Event participation', title: 'Build With AI — MASR Edition', detail: 'Google for Developers / ITI' },
  { type: 'Workshop participation', title: 'Cloud Computing Workshop', detail: 'GDG' },
]

/** url = real verification link. Leave undefined until the owner supplies a genuine one. */
export type Credential = { title: string; provider: string; group: number; image?: string; date?: string; url?: string }
export const archiveGroups = ['Certifications & courses', 'Programs & training', 'Events & participation']
export const archive: Credential[] = [
  { title: 'Full Stack Digital Marketing', provider: 'Link / Eyouth', group: 0, image: 'marketing.webp' },
  { title: 'AI Boost Bites: TL;DR with Gemini in Docs & Drive', provider: 'Google', group: 0 },
  { title: 'Introduction to Artificial Intelligence and Generative AI', provider: 'Edraak', group: 0, image: 'intro-ai.webp', date: '10 July 2026' },
  { title: 'Prompt Engineering, Ethics, and Bias in AI', provider: 'Edraak', group: 0, image: 'prompt.webp', date: '24 July 2026' },
  { title: 'Artificial Intelligence for Employment Specialization', provider: 'Edraak', group: 0, image: 'employment.webp' },
  { title: 'Generative AI in Action: Case Studies and Future Outlook', provider: 'Manara', group: 0, image: 'genai.webp', date: '9 October 2026' },
  { title: 'Data Visualization with Python: From Insight to Impact', provider: 'Manara', group: 0, image: 'dataviz.webp', date: '12 October 2026' },
  { title: 'Digital Marketing for Healthcare Professionals', provider: 'MedSpark', group: 0, image: 'healthcare.webp' },
  { title: 'Cybersecurity Academy', provider: 'National Telecommunication Institute (NTI)', group: 1, image: 'academy.webp' },
  { title: 'InnovEgypt', provider: 'ITIDA / TIEC', group: 1, image: 'innovation.webp' },
  { title: 'Business Development Track — Build X Camp', provider: 'GDG on Campus Al-Azhar', group: 1, image: 'buildx.webp' },
  { title: 'AI for [X] — 2nd Edition', provider: 'OIS / CREATIVA Giza', group: 2, image: 'aiforx.webp' },
  { title: 'Build With AI — MASR Edition', provider: 'Google for Developers / ITI', group: 2, image: 'buildai.webp' },
  { title: 'Cloud Computing Workshop', provider: 'GDG', group: 2 },
]

export const mindInterests = [
  ['Artificial Intelligence', 'I’m curious about what AI makes possible when it starts with a real human or business problem.'],
  ['Business Development', 'I enjoy looking for opportunities and understanding where a partnership, a market, or a product might fit.'],
  ['AI Business Strategy', 'I’m interested in how an AI capability becomes something a business can use and evaluate.'],
  ['Entrepreneurship', 'I like exploring which problems might be worth building a venture around and what I’d need to learn first.'],
  ['Marketing & Growth', 'I’m curious about how positioning, the customer journey, and experimentation shape growth.'],
  ['Innovation Management', 'I want to understand how teams move from promising ideas to small, useful experiments.'],
  ['Product Thinking', 'I like starting with what a user needs and asking what the simplest useful version could look like.'],
  ['Data Analysis', 'I enjoy using data and visualization to turn broad questions into more specific ones.'],
  ['Creative Technology', 'I’m drawn to the overlap between digital tools, design, and how an experience makes people feel.'],
  ['Food & Culture', 'I enjoy cooking and exploring different cultures through food. I’m curious about where food, creativity, technology, and business meet.'],
] as const

export const directions = [
  ['AI applications for businesses', 'Explore recurring workflows where AI could remove friction, and ask what evidence would show a real improvement.'],
  ['Business Development', 'Learn how AI companies identify markets, build partnerships, and turn conversations into opportunities.'],
  ['AI Business Strategy', 'Understand when an AI capability is a good fit for a business problem and when a simpler approach is better.'],
  ['Marketing & Growth', 'Explore how technology products find the right audience and how teams learn from growth experiments.'],
  ['Product development', 'Practice taking a user problem from discovery through a small prototype that people can react to.'],
  ['Entrepreneurship and startup building', 'Learn how founders test assumptions early and decide what to build, change, or leave behind.'],
  ['Innovation & Technology Management', 'Explore how teams evaluate emerging technologies and make room for experimentation alongside day-to-day work.'],
] as const

export const skillNotes: Record<string, [context: string, exhibit?: number]> = {
  'Generative AI': ['Explored through coursework and case studies on generative AI applications.'],
  'Prompt Engineering': ['Studied alongside AI ethics and bias in Edraak coursework.'],
  'AI Fundamentals': ['Studied through the Computer Science & AI program and introductory AI coursework.'],
  'SQL / SQL Server': ['Used to model auction data and write queries for bidding activity.', 0],
  'Python': ['Used to explore sample data and produce charts.', 2],
  'Matplotlib & Seaborn': ['Used in chart experiments to explore lines, distributions, and relationships.', 3],
  'Streamlit': ['Used to present Superstore sales analysis in an interactive dashboard.', 2],
  'Excel': ['Used for cleaning, lookups, pivot tables, and pivot charts.', 4],
  'Exploratory Data Analysis': ['Used to examine sample sales data across categories and time periods.', 2],
  'Pandas': ['Used to group and summarize sample sales data while learning the library.', 2],
  'Business Development': ['Explored in university coursework and the Build X Camp track.'],
  'Design Thinking': ['Used empathy mapping and the 5 Whys to explore an early-stage platform concept.', 7],
  'Digital Marketing': ['Applied marketing planning to a fictional dental clinic case.', 8],
  'SOSTAC': ['Used the six stages to structure the BrightSmile case study.', 8],
  'Market Research': ['Explored during the problem and opportunity research for BridgeTech.', 7],
  'HTML & CSS': ['Used to organize and style product pages and navigation.', 1],
  'JavaScript': ['Used for storefront interactions such as the wishlist and cart; still learning.', 1],
  'TypeScript': ['Currently learning; no separate project example is documented.'],
  'Git & GitHub': ['Used GitHub to publish project files and documentation.', 0],
  'Database Design': ['Used to define the tables, relationships, and integrity rules in the auction system.', 0],
  'Computer Networks': ['Explored through Helwan University coursework.'],
  'Data Modeling': ['Used entity relationships and a relational schema to map the auction domain.', 0],
}

export const identityStatement = 'Exploring the intersection of AI, Business, and Innovation.'
export const openTo = 'Open to entry-level opportunities in AI data work (annotation, response evaluation, Arabic language data), data analysis, and business development.'

/** Real CV in /public. Set to '' to hide the Download CV buttons. */
export const cvUrl = '/Ismail-Salah-CV.pdf'

/** Featured presentation order: Auction, Superstore, Amelì, BridgeTech (indexes into `exhibits`). */
export const featuredExhibits = [0, 2, 1, 7] as const

// Contact details are intentionally public (owner confirmed email; WhatsApp matches the CV phone).
export const contacts: readonly (readonly [label: string, href: string])[] = [
  ['Email', 'mailto:as9818969@gmail.com'],
  ['LinkedIn', 'https://www.linkedin.com/in/ismail-salah-194268366'],
  ['GitHub', 'https://github.com/ismai1sa1a7'],
  ['WhatsApp', 'https://wa.me/201115463678'],
]

/** Illustrative sample data for the "Try the query" panel. NOT real project records. */
export const sampleBids: readonly (readonly [auctionId: number, bidder: string, amount: number])[] = [
  [101, 'Bidder A', 150], [101, 'Bidder B', 175], [101, 'Bidder A', 210],
  [102, 'Bidder C', 80], [102, 'Bidder B', 95],
  [103, 'Bidder D', 300], [103, 'Bidder A', 320], [103, 'Bidder C', 340], [103, 'Bidder D', 360],
]
