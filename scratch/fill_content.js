
const fs = require('fs');
const path = require('path');

const dbPath = path.join(process.cwd(), 'database.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const uid = () => Math.random().toString(36).substr(2, 9);

// NEWS
db.news = [
  {
    id: 3001,
    title: "Evolvtectonic Wins Global Innovation Award",
    category: "Announcements",
    year: "May 10, 2026",
    image: "https://images.unsplash.com/photo-1561489413-985b06da5bee?auto=format&fit=crop&w=1200&q=80",
    desc: "A milestone achievement for our lab's research in robotic assembly.",
    blocks: [
      { id: uid(), type: "text", content: "<h2>Recognizing Excellence in Design</h2><p>The 2026 Global Innovation Award was presented to Evolvtectonic Lab for our project 'Adaptive Weaving'. The jury cited our 'pioneering use of multi-agent robotic systems to create high-performance structural skins' as a major leap forward for the industry.</p>" },
      { id: uid(), type: "separator", size: "medium" },
      { id: uid(), type: "quote", content: "This award is a testament to the tireless work of our interdisciplinary team of architects, engineers, and coders.", author: "Director Yousif" },
      { id: uid(), type: "split", splitType: "image", imageUrl: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80", content: "<h3>The Winning Project</h3><p>'Adaptive Weaving' utilizes carbon-fiber reinforced filaments that are laid down by a swarm of miniature robots, allowing for the creation of lightweight pavilions that can be deployed in urban environments with zero waste.</p>" }
    ]
  },
  {
    id: 3002,
    title: "New Partnership with ABB Robotics",
    category: "Events",
    year: "April 15, 2026",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80",
    desc: "Collaborating to automate the future of construction.",
    blocks: [
      { id: uid(), type: "text", content: "<h2>Strategic Research Alliance</h2><p>We are thrilled to announce a three-year research partnership with ABB Robotics. This collaboration will focus on developing custom end-effectors for large-scale additive manufacturing and on-site assembly.</p>" },
      { id: uid(), type: "image", content: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1200&q=80" },
      { id: uid(), type: "text", content: "<h3>Technical Objectives</h3><ul><li>Real-time sensor integration for adaptive robotic paths.</li><li>Developing 10-axis coordinated movement systems.</li><li>Testing sustainable material extrusion at architectural scales.</li></ul>" },
      { id: uid(), type: "separator", size: "long" }
    ]
  },
  {
    id: 3003,
    title: "Exhibition: The Digital Organic",
    category: "Exhibitions",
    year: "March 20, 2026",
    image: "https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=1200&q=80",
    desc: "An immersive journey through the intersection of code and nature.",
    blocks: [
      { id: uid(), type: "text", content: "<h2>The Digital Organic</h2><p>Our latest exhibition at the Zurich Design Museum explores how algorithmic processes can mimic organic growth patterns. From mycelium-grown furniture to 3D-printed coral reefs, the show challenges our perception of the 'built' environment.</p>" },
      { id: uid(), type: "gallery", gallery: [
          "https://images.unsplash.com/photo-1518005020250-ee2b9a49fde6?auto=format&fit=crop&w=400&q=80",
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=400&q=80",
          "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=400&q=80"
        ]
      },
      { id: uid(), type: "quote", content: "Nature doesn't design in straight lines, and finally, our technology is catching up.", author: "Lead Curator" }
    ]
  }
];

// COURSES
db.courses = [
  {
    id: 4001,
    title: "Python for Architects",
    category: "Intermediate",
    courseLevel: "Intermediate",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    desc: "Master algorithmic design through code.",
    duration: "6 Weeks",
    nextSession: "June 2026",
    blocks: [
      { id: uid(), type: "text", content: "<h2>Unlock the Power of Computation</h2><p>Move beyond the limitations of standard CAD software. In this course, you will learn the fundamentals of Python and how to apply them directly within Rhino and Grasshopper to solve complex geometric problems.</p>      " },
      { id: uid(), type: "split", splitType: "image", imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80", content: "<h3>What You Will Learn</h3><ul><li>Automating repetitive modeling tasks.</li><li>Generative design and optimization algorithms.</li><li>Interfacing with external APIs for weather and GIS data.</li></ul>" },
      { id: uid(), type: "separator", size: "small" },
      { id: uid(), type: "text", content: "<h3>Requirements</h3><p>Basic knowledge of Rhino/Grasshopper is required. No prior coding experience is necessary, but a logical mindset is a must.</p>" }
    ]
  },
  {
    id: 4002,
    title: "Robotic Assembly Workshop",
    category: "Advanced",
    courseLevel: "Advanced",
    image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1200&q=80",
    desc: "Hands-on precision fabrication.",
    duration: "4 Days",
    nextSession: "July 2026",
    blocks: [
      { id: uid(), type: "text", content: "<h2>From Digital to Physical</h2><p>This intensive 4-day workshop gives you direct access to our 6-axis industrial robots. You will go through the entire process from computational path planning to final physical assembly.</p>" },
      { id: uid(), type: "image", content: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80" },
      { id: uid(), type: "text", content: "<h3>Hardware Access</h3><p>Students will work with ABB and KUKA robotic arms, experimenting with various end-effectors including extruders and grippers.</p>" },
      { id: uid(), type: "quote", content: "The most exciting part of architecture today is not what we draw, but how we build.", author: "Workshop Instructor" }
    ]
  },
  {
    id: 4003,
    title: "Design for Circular Economy",
    category: "Foundations",
    courseLevel: "Foundations",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
    desc: "Designing for the future of the planet.",
    duration: "4 Weeks",
    nextSession: "August 2026",
    blocks: [
      { id: uid(), type: "text", content: "<h2>Ending the Age of Waste</h2><p>The construction industry is responsible for 40% of global waste. This course teaches you how to implement circular economy principles from day one of a project.</p>" },
      { id: uid(), type: "separator", size: "medium" },
      { id: uid(), type: "text", content: "<h3>Key Pillars</h3><ul><li>Material lifecycle assessment (LCA).</li><li>Design for Disassembly (DfD).</li><li>Sourcing sustainable, bio-based alternatives.</li></ul>" },
      { id: uid(), type: "image", content: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80" }
    ]
  }
];

// PUBLICATIONS
db.publications = [
  {
    id: 5001,
    title: "Bio-Logic Structures",
    category: "Journal Articles",
    year: "2026",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1200&q=80",
    publisher: "AD Magazine",
    desc: "Mycelium-based structural research.",
    blocks: [
      { id: uid(), type: "text", content: "<h2>Abstract</h2><p>This paper presents a novel methodology for growing structural architectural components using fungal mycelium as a primary binding agent. By utilizing agricultural waste as a substrate, we demonstrate a carbon-negative fabrication process with properties comparable to lightweight foams.</p>" },
      { id: uid(), type: "separator", size: "long" },
      { id: uid(), type: "text", content: "<h3>Key Findings</h3><ul><li>Optimal growth conditions for Ganoderma lucidum in timber-framed modules.</li><li>Structural performance tests under compressive load.</li><li>Thermal insulation properties of bio-composites.</li></ul>" },
      { id: uid(), type: "quote", content: "We are moving from a world of building to a world of growing.", author: "Research Team" }
    ]
  },
  {
    id: 5002,
    title: "The Robotic Architect",
    category: "Books",
    year: "2025",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
    publisher: "MIT Press",
    desc: "The definitive guide to automated construction.",
    blocks: [
      { id: uid(), type: "text", content: "<h2>About the Book</h2><p>'The Robotic Architect' explores the history and rapid evolution of automation in the construction industry. From the early experiments in the 1960s to the current state-of-the-art on-site 3D printing, the book provides a comprehensive overview for students and professionals alike.</p>" },
      { id: uid(), type: "gallery", gallery: [
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80",
          "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=400&q=80"
        ]
      },
      { id: uid(), type: "text", content: "<h3>Table of Contents</h3><ol><li>Computational Foundations</li><li>Robotic Kinematics in Design</li><li>Adaptive Fabrication Systems</li><li>The Future of the Practice</li></ol>" }
    ]
  },
  {
    id: 5003,
    title: "Computational Aesthetics",
    category: "Essays",
    year: "2026",
    image: "https://images.unsplash.com/photo-1544333346-60427845763f?auto=format&fit=crop&w=1200&q=80",
    publisher: "Evolvtectonic Press",
    desc: "Redefining beauty in the age of algorithms.",
    blocks: [
      { id: uid(), type: "text", content: "<h2>Beyond the Grid</h2><p>In this essay, we argue that the traditional definition of 'beauty' in architecture is being challenged by the complexity made possible through computation. We explore the 'Aesthetics of the Emergent'—where form is not imposed by the designer, but emerges from the interaction of local rules and environmental forces.</p>" },
      { id: uid(), type: "separator", size: "medium" },
      { id: uid(), type: "quote", content: "Complexity is not a lack of order, but a higher form of it.", author: "Author Name" },
      { id: uid(), type: "image", content: "https://images.unsplash.com/photo-1502005075199-69781677ef42?auto=format&fit=crop&w=1200&q=80" }
    ]
  }
];

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log("Successfully updated blocks for News, Courses, and Publications.");
