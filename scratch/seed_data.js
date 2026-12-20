
const fs = require('fs');
const path = require('path');

const dbPath = path.join(process.cwd(), 'database.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const generateId = () => Date.now() + Math.floor(Math.random() * 1000);

const testProjects = [
  {
    id: generateId(),
    title: "Eco-Sky Tower",
    category: "Architecture",
    sub: "Singapore",
    image: "https://images.unsplash.com/photo-1518005020250-ee2b9a49fde6?auto=format&fit=crop&w=1200&q=80",
    desc: "A vertical forest concept that integrates hydroponic systems into the building facade to improve air quality and provide food for residents.",
    blocks: [{ id: "tp1", type: "text", content: "<h2>Vertical Sustainability</h2><p>This project redefines urban living by bringing nature into the skyscrapers.</p>" }]
  },
  {
    id: generateId() + 1,
    title: "Lunar Habitat Prototype",
    category: "Research",
    sub: "SpaceX Testing Grounds",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80",
    desc: "A 3D-printed habitat designed for the lunar surface, utilizing regolith-based concrete to protect against radiation and extreme temperatures.",
    blocks: [{ id: "tp2", type: "text", content: "<h2>Extraterrestrial Architecture</h2><p>Exploring the possibilities of life beyond Earth through advanced fabrication.</p>" }]
  },
  {
    id: generateId() + 2,
    title: "Floating City Module",
    category: "Urban Planning",
    sub: "Maldives",
    image: "https://images.unsplash.com/photo-1493246507139-91e8bef99c1e?auto=format&fit=crop&w=1200&q=80",
    desc: "A modular floating platform system designed to combat rising sea levels, featuring integrated desalination and renewable energy systems.",
    blocks: [{ id: "tp3", type: "text", content: "<h2>Adaptive Urbanism</h2><p>Solving the crisis of rising sea levels with modular floating infrastructure.</p>" }]
  }
];

const testProducts = [
  {
    id: generateId() + 10,
    title: "Lattice Chair V1",
    category: "Furniture",
    price: "$850",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
    desc: "An ergonomically optimized chair featuring a complex 3D-printed lattice structure for maximum comfort and minimum weight.",
    material: "Polymer",
    dimensions: "60x60x85cm",
    leadTime: "3 weeks",
    blocks: [{ id: "pr1", type: "text", content: "<p>The Lattice Chair uses generative design to minimize material usage while maintaining structural integrity.</p>" }]
  },
  {
    id: generateId() + 11,
    title: "Synapse Lamp",
    category: "Lighting",
    price: "$320",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80",
    desc: "A bio-morphic lamp inspired by neural networks, casting intricate shadows through its complex printed geometry.",
    material: "Resin",
    dimensions: "30x30x45cm",
    leadTime: "1 week",
    blocks: [{ id: "pr2", type: "text", content: "<p>Inspired by the beauty of the human brain, the Synapse Lamp brings organic complexity into any space.</p>" }]
  },
  {
    id: generateId() + 12,
    title: "Graphene acoustic panels",
    category: "Materials",
    price: "$120 / unit",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
    desc: "Ultra-thin, graphene-enhanced acoustic panels that offer superior sound absorption with minimal thickness.",
    material: "Graphene Composite",
    dimensions: "50x50x1cm",
    leadTime: "2 weeks",
    blocks: [{ id: "pr3", type: "text", content: "<p>Revolutionary materials for a quieter, more focused environment.</p>" }]
  }
];

const testNews = [
  {
    id: generateId() + 20,
    title: "Evolvtectonic Wins Global Innovation Award",
    category: "Announcements",
    year: "May 10, 2026",
    image: "https://images.unsplash.com/photo-1561489413-985b06da5bee?auto=format&fit=crop&w=1200&q=80",
    desc: "We are proud to announce that our lab has been recognized for its groundbreaking work in robotic fabrication at the 2026 Design Summit.",
    blocks: [{ id: "nw1", type: "text", content: "<h2>A Milestone for the Lab</h2><p>This award validates our commitment to pushing the boundaries of architectural technology.</p>" }]
  },
  {
    id: generateId() + 21,
    title: "New Partnership with ABB Robotics",
    category: "Events",
    year: "April 15, 2026",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80",
    desc: "We are excited to partner with ABB to explore next-generation automated assembly methods for large-scale construction.",
    blocks: [{ id: "nw2", type: "text", content: "<h2>Automating the Future</h2><p>Our collaboration will focus on multi-robot coordination for on-site fabrication.</p>" }]
  },
  {
    id: generateId() + 22,
    title: "Exhibition: The Digital Organic",
    category: "Exhibitions",
    year: "March 20, 2026",
    image: "https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=1200&q=80",
    desc: "Join us at the Zurich Design Museum for an exhibition showcasing our latest research into bio-inspired fabrication.",
    blocks: [{ id: "nw3", type: "text", content: "<h2>The Digital Organic</h2><p>Experience the intersection of code and nature through interactive installations.</p>" }]
  }
];

const testCourses = [
  {
    id: generateId() + 30,
    title: "Python for Architects",
    category: "Intermediate",
    courseLevel: "Intermediate",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    desc: "Learn how to leverage Python scripting within Rhino and Grasshopper to automate complex design workflows.",
    duration: "6 Weeks",
    nextSession: "June 2026",
    blocks: [{ id: "cs1", type: "text", content: "<p>This course bridges the gap between design and programming, giving you the tools to create custom algorithms.</p>" }]
  },
  {
    id: generateId() + 31,
    title: "Robotic Assembly Workshop",
    category: "Advanced",
    courseLevel: "Advanced",
    image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1200&q=80",
    desc: "Hands-on experience with industrial robots for precision assembly and fabrication of architectural components.",
    duration: "4 Days",
    nextSession: "July 2026",
    blocks: [{ id: "cs2", type: "text", content: "<p>Get your hands dirty with real hardware and learn the principles of robotic kinematics.</p>" }]
  },
  {
    id: generateId() + 32,
    title: "Design for Circular Economy",
    category: "Foundations",
    courseLevel: "Foundations",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
    desc: "An introduction to sustainable design principles, focusing on material reuse and life-cycle assessment.",
    duration: "4 Weeks",
    nextSession: "August 2026",
    blocks: [{ id: "cs3", type: "text", content: "<p>Learn how to design buildings and products that can be fully disassembled and recycled.</p>" }]
  }
];

const testPublications = [
  {
    id: generateId() + 40,
    title: "Bio-Logic Structures",
    category: "Journal Articles",
    year: "2026",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1200&q=80",
    publisher: "AD Magazine",
    desc: "A comprehensive study on the structural performance of mycelium-based composites in architectural applications.",
    blocks: [{ id: "pb1", type: "text", content: "<p>This paper explores the load-bearing capacity of fungi-grown materials when combined with timber frames.</p>" }]
  },
  {
    id: generateId() + 41,
    title: "The Robotic Architect",
    category: "Books",
    year: "2025",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
    publisher: "MIT Press",
    desc: "A definitive guide to the history and future of automated construction, featuring case studies from around the world.",
    blocks: [{ id: "pb2", type: "text", content: "<p>Explore how robotics is transforming the role of the architect from a draftsperson to a systems designer.</p>" }]
  },
  {
    id: generateId() + 42,
    title: "Computational Aesthetics",
    category: "Essays",
    year: "2026",
    image: "https://images.unsplash.com/photo-1544333346-60427845763f?auto=format&fit=crop&w=1200&q=80",
    publisher: "Evolvtectonic Press",
    desc: "An essay exploring the new visual language emerging from algorithmic design and machine learning processes.",
    blocks: [{ id: "pb3", type: "text", content: "<p>Does the computer have its own sense of beauty? We dive into the mathematical roots of modern aesthetics.</p>" }]
  }
];

db.projects = [...db.projects, ...testProjects];
db.products = [...db.products, ...testProducts];
db.news = [...db.news, ...testNews];
db.courses = [...db.courses, ...testCourses];
db.publications = [...db.publications, ...testPublications];

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log("Successfully added 15 test items (3 per category).");
