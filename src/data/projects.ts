export interface ProjectSection {
  type: '3d-model' | 'image-left' | 'image-right';
  title: string;
  content: string;
  modelUrl?: string;
  image?: string;
}

export interface Project {
  id: number | string;
  slug?: string;
  title: string;
  category?: string;
  tag?: string;
  sub?: string;
  thumb?: string;
  image?: string;
  img?: string;
  desc?: string;
  images?: string[];
  sections?: ProjectSection[];
  [key: string]: any;
}

export const projectsData: Project[] = [
  {
    "id": "green-eco-highway",
    "title": "Green Eco Highway",
    "category": "Infrastructure",
    "sub": "Sustainable Infrastructure",
    "thumb": "https://images.unsplash.com/photo-1545229765-6804a62174c8?auto=format&fit=crop&w=1200&q=80",
    "authors": ["Dr. Abed E. Badran", "Anaconda Labs"],
    "date": "2025-05-10",
    "location": "Global",
    "year": "2025",
    "status": "built",
    "labs": ["Anaconda Labs"],
    "summary": "A fully sustainable, energy-generating highway system that uses piezoelectric materials to harness kinetic energy from passing vehicles, powering nearby cities. Designed to withstand heavy traffic loads and extreme weather conditions without structural degradation.",
    "blocks": [
      {
        "id": "geh-b1",
        "type": "text",
        "content": "<h2>Kinetic Power Generation</h2><p>By embedding custom-designed piezoelectric sensors inside the geopolymer concrete layers, the highway generates electrical charges from vehicle wheel pressure. The kinetic energy is gathered and converted into direct current, feeding directly into regional power grids.</p>"
      },
      {
        "id": "geh-b2",
        "type": "image",
        "content": "https://images.unsplash.com/photo-1518241517036-7c980998782a?auto=format&fit=crop&w=1200&q=80"
      }
    ],
    "sections": [
      {
        "type": "image-left",
        "title": "Tension-Cable Support System",
        "content": "The elevated portions of the highway utilize ultra-high performance concrete combined with carbon-fiber post-tensioned cables. This allows for thin, lightweight decks spanning over 100 meters between supporting piers, reducing the carbon footprint of concrete structures.",
        "image": "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    "id": "seismic-isolation-tower",
    "title": "Seismic Isolation Tower",
    "category": "High-Rise",
    "sub": "High-Rise Dynamics",
    "thumb": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    "authors": ["Anaconda Labs Advanced Structures Team"],
    "date": "2024-11-20",
    "location": "Tokyo, Japan",
    "year": "2024",
    "status": "concept",
    "labs": ["Anaconda Labs"],
    "summary": "An innovative high-rise concept utilizing a fully suspended structural core and active fluid viscous dampers to dissipate seismic energy, keeping the primary superstructure completely isolated during severe tectonic events.",
    "blocks": [
      {
        "id": "sit-b1",
        "type": "text",
        "content": "<h2>Base-Decoupled Isolation</h2><p>This structural layout isolates the tower base using thick lead-rubber bearings combined with active hydraulic jacks. When ground tremors are detected, the base jacks counter-act lateral displacements, keeping the high-rise fully vertical.</p>"
      }
    ],
    "sections": [
      {
        "type": "image-right",
        "title": "Tuned Mass Damper",
        "content": "Suspended near the crown of the tower, a 600-metric-ton steel sphere acts as a tuned mass damper. Controlled by electromagnetic actuators, it counter-oscillates in real-time to mitigate sway caused by both earthquakes and high-altitude wind currents.",
        "image": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    "id": "carbon-negative-viaduct",
    "title": "Carbon-Negative Viaduct",
    "category": "Bridges",
    "sub": "Bridge Engineering",
    "thumb": "https://images.unsplash.com/photo-1513828742140-ccaa28f3eda0?auto=format&fit=crop&w=1200&q=80",
    "authors": ["Anaconda Labs"],
    "date": "2023-08-15",
    "location": "Oslo, Norway",
    "year": "2023",
    "status": "built",
    "labs": ["Anaconda Labs"],
    "summary": "A long-span viaduct constructed entirely from carbon-sequestering geopolymer concrete. The parametric truss design minimizes material usage by 40% while exceeding standard load-bearing capacity requirements.",
    "blocks": [
      {
        "id": "cnv-b1",
        "type": "text",
        "content": "<h2>Structural Topology Optimization</h2><p>Using evolutionary algorithms, we designed the support columns to place concrete only where stress is concentrated. The result is a highly organic, tree-like column design that reduces mass while maintaining ultimate bending stiffness.</p>"
      }
    ],
    "sections": [
      {
        "type": "image-left",
        "title": "Geopolymer Concrete",
        "content": "The concrete used in this viaduct utilizes industrial blast-furnace slag and fly ash as a binder instead of Portland cement. During its curing phase, the concrete naturally sequesters carbon dioxide, making it a net-negative carbon structural element.",
        "image": "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    "id": "parametric-diagrid-stadium",
    "title": "Parametric Diagrid Stadium",
    "category": "Large Span",
    "sub": "Large Span Structures",
    "thumb": "https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&w=1200&q=80",
    "authors": ["Dr. Abed E. Badran"],
    "date": "2026-02-10",
    "location": "London, UK",
    "year": "2026",
    "status": "in progress",
    "labs": ["Anaconda Labs"],
    "summary": "A cutting-edge diagrid roof structure for a 60,000-seat stadium. The geometry was optimized using evolutionary solvers to distribute dead loads and wind loads entirely through the exterior steel diagrid envelope.",
    "blocks": [
      {
        "id": "pds-b1",
        "type": "text",
        "content": "<h2>Structural Diagrid Shell</h2><p>By arranging structural steel members in a triangular diagrid geometry, the roof acts as a single cohesive space-frame. This configuration carries shear loads entirely on the outer perimeter, removing the need for internal support columns.</p>"
      }
    ],
    "sections": [
      {
        "type": "image-right",
        "title": "Robotic Welding Assemblies",
        "content": "The diagrid nodes are manufactured using robotic wire-arc additive manufacturing (WAAM). This enables the creation of custom node geometries with varying structural wall thicknesses, tailored exactly to local tension and compression stress maps.",
        "image": "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    "id": "geothermal-substructure",
    "title": "Geothermal Substructure Vault",
    "category": "Geotechnical",
    "sub": "Subsurface Engineering",
    "thumb": "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=1200&q=80",
    "authors": ["Anaconda Labs Geotech Team"],
    "date": "2022-09-05",
    "location": "Reykjavik, Iceland",
    "year": "2022",
    "status": "built",
    "labs": ["Anaconda Labs"],
    "summary": "A deep underground vault engineered to house sensitive equipment while harnessing ambient geothermal energy. Features a specialized retaining wall system that accommodates thermal expansion and high hydrostatic pressures.",
    "blocks": [
      {
        "id": "gsv-b1",
        "type": "text",
        "content": "<h2>Subsurface Retaining Geometries</h2><p>Because the vault resides deep in geothermally active ground, the retaining walls are designed in curved, vault-like arches that direct earth pressure into compression force. This reduces the thickness of concrete required by 50% compared to typical straight retaining systems.</p>"
      }
    ],
    "sections": [
      {
        "type": "image-left",
        "title": "Thermal Stress Analysis",
        "content": "We modeled non-linear thermal expansion stresses in the concrete vault using finite element solvers. High-durability fiber reinforcements prevent cracking under thermal stress cycles ranging from 10°C to 90°C.",
        "image": "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    "id": "adaptive-flood-barrier",
    "title": "Adaptive Flood Barrier",
    "category": "Coastal",
    "sub": "Hydraulic Structures",
    "thumb": "https://images.unsplash.com/photo-1502479261070-5b584d4df012?auto=format&fit=crop&w=1200&q=80",
    "authors": ["Anaconda Labs"],
    "date": "2025-01-30",
    "location": "Venice, Italy",
    "year": "2025",
    "status": "concept",
    "labs": ["Anaconda Labs"],
    "summary": "An automated, pneumatically-actuated coastal barrier designed to protect vulnerable cities from rising sea levels and storm surges. The barrier's structural ribs were modeled to deflect multi-directional wave impacts.",
    "blocks": [
      {
        "id": "afb-b1",
        "type": "text",
        "content": "<h2>Hydrodynamic Wave Deflection</h2><p>The barrier structure consists of modular curved steel hollow boxes. The curvature was computationally shaped to direct the incoming kinetic energy of waves downwards and backwards, reducing base shear forces on the anchor foundations.</p>"
      }
    ],
    "sections": [
      {
        "type": "image-right",
        "title": "Hydraulic Actuator Anchor",
        "content": "Anchored to the seabed using tension-leg micropiles, the barrier floats flat on the ocean floor under normal conditions. During high-tide storms, compressed air is pumped into the hollow boxes, causing them to float upwards and form a wall.",
        "image": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80"
      }
    ]
  }
];