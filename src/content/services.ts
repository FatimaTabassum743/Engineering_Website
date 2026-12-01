export type ServiceFeature = { title: string; text: string }
export type ServiceStep = { title: string; text: string }
export type Faq = { q: string; a: string }

export type Service = {
  slug: string
  path: string
  navLabel: string
  title: string
  cardText: string
  image: string
  imageAlt: string
  heroTitle: string
  lede: string
  paragraphs: string[]
  features: ServiceFeature[]
  applications: string[]
  approach: string
  steps: ServiceStep[]
  amc: string
  faqs: Faq[]
  metaTitle: string
  metaDescription: string
  group: "hvac" | "mep"
}

const note =
  "Equipment capacity and model are confirmed after a site survey and heat-load calculation. This page does not state generic energy savings or performance guarantees."

function steps(subject: string): ServiceStep[] {
  return [
    {
      title: "Site survey",
      text: `We study the building, the available plant space, power, structure and drainage, and how ${subject} has to serve the people using it.`,
    },
    {
      title: "Heat load and selection",
      text: "Cooling requirements are calculated for the spaces. Equipment is then selected against that calculation and the site constraints.",
    },
    {
      title: "Design and planning",
      text: "We prepare the equipment layout, air or water distribution, electrical requirements and a practical installation sequence.",
    },
    {
      title: "Supply and installation",
      text: "Equipment is supplied and installed to the agreed design, coordinated with the other trades on the project.",
    },
    {
      title: "Testing and commissioning",
      text: "The system is inspected, tested and commissioned. The client receives operating guidance at handover.",
    },
    {
      title: "AMC and maintenance",
      text: "After handover we can continue with inspections, servicing and an annual maintenance contract when the client wants ongoing support.",
    },
  ]
}

export const services: Service[] = [
  {
    slug: "vrf-vrv",
    path: "/solutions/vrf-vrv",
    navLabel: "VRF / VRV Systems",
    title: "VRF / VRV Systems",
    cardText: "Intelligent climate control for multiple zones and modern buildings.",
    image: "/images/rooftop-ac.jpg",
    imageAlt: "Air-conditioning units installed on a commercial roof.",
    heroTitle: "Multi-zone climate control for modern buildings.",
    lede: "Variable refrigerant flow systems serve many rooms from shared outdoor equipment, with separate control in each zone.",
    paragraphs: [
      "Variable refrigerant flow — described as VRF, or as VRV by some manufacturers — connects multiple indoor units to one or more outdoor units. Each zone can hold its own temperature and operating schedule.",
      "Indoor units are selected for the room. Cassette, ducted, wall-mounted and other forms are all used, depending on the ceiling void, the interior and the drainage path. The outdoor equipment is planned around structure, fresh air, noise and service access.",
      "These systems are used in offices, hotels, residences and mixed-use buildings where spaces are occupied differently through the day. OLOID supports the work from survey and design through supply, installation, commissioning and, when requested, maintenance.",
      note,
    ],
    features: [
      {
        title: "Independent zones",
        text: "Rooms can be controlled separately, so unused spaces need not run on the same schedule as occupied ones.",
      },
      {
        title: "Flexible indoor units",
        text: "The indoor unit type follows the architecture: ceiling, concealed or wall-mounted, where the building allows it.",
      },
      {
        title: "Shared outdoor plant",
        text: "Outdoor units serve many indoors, which keeps plant consolidated when the roof or yard can take it.",
      },
      {
        title: "Planned piping",
        text: "Refrigerant piping, insulation, power and condensate are routed with the structure and the other services.",
      },
    ],
    applications: [
      "Offices and commercial floors with rooms on different schedules",
      "Hotels and serviced apartments",
      "Residences and mixed-use buildings",
      "Retail and showroom floors where zone control is useful",
      "Institutions where a central plant is not the chosen approach",
    ],
    approach:
      "We start with the drawings and a site visit, then calculate the heat load room by room. The proposal sets out the outdoor and indoor arrangement, the pipe routes and the installation sequence. Brands are confirmed for that project. This website does not imply a partnership with any manufacturer.",
    steps: steps("each zone"),
    amc: "VRF and VRV systems benefit from scheduled filter cleaning, coil and drain checks, electrical inspection and a review of how the zones are actually running. An annual maintenance contract can cover those visits. Response arrangements are agreed in the contract — round-the-clock cover is not assumed.",
    faqs: [
      {
        q: "What is the difference between VRF and VRV?",
        a: "VRV is a name used by particular manufacturers for this class of system. VRF is the general term. Both describe variable refrigerant flow. The product used on a project is selected for that building.",
      },
      {
        q: "Can different indoor unit types be mixed?",
        a: "Often yes. Cassette, ducted and other indoor units can share outdoor equipment when the manufacturer’s combination rules and the building conditions allow it. The combination is confirmed in the design, not assumed.",
      },
      {
        q: "Do you publish a standard capacity or saving?",
        a: "No. Capacity comes from the heat-load calculation. Efficiency depends on the selected equipment, the piping and how the building is used. Those figures belong in the proposal.",
      },
      {
        q: "Is maintenance available after handover?",
        a: "Yes. Inspections, servicing and an annual maintenance contract can be arranged. The visit frequency is agreed with the client.",
      },
    ],
    metaTitle: "VRF / VRV Systems — OLOID TECHNO SOLUTIONS",
    metaDescription:
      "Multi-zone VRF and VRV air conditioning for commercial and residential buildings, from survey and design through installation and maintenance.",
    group: "hvac",
  },
  {
    slug: "centralised-air-conditioning",
    path: "/solutions/centralised-air-conditioning",
    navLabel: "Centralised Air Conditioning",
    title: "Centralised Air Conditioning",
    cardText: "Integrated cooling solutions for large commercial and institutional environments.",
    image: "/images/hvac-roof.jpg",
    imageAlt: "Rooftop mechanical equipment on an industrial building.",
    heroTitle: "Central cooling for larger buildings.",
    lede: "A coordinated central system serves many spaces from shared air-handling or chilled-water equipment.",
    paragraphs: [
      "Centralised air conditioning supplies conditioned air, or chilled water to room equipment, from plant that is shared across a floor or a building. It is considered when many spaces should be served together and a plant room or roof can take the equipment.",
      "The arrangement may include air-handling units, ductwork, chilled water, pumps and heat-rejection equipment. Fresh air, filtration and how the building is zoned are part of the design, not an afterthought.",
      "OLOID plans these systems for commercial and institutional buildings, then supplies, installs and commissions them with the other building services.",
      note,
    ],
    features: [
      {
        title: "Shared plant",
        text: "Cooling equipment is concentrated where it can be maintained, instead of scattered as many independent units.",
      },
      {
        title: "Air distribution",
        text: "Ducts, grilles and air-handling equipment are planned around the architecture and the fresh-air requirement.",
      },
      {
        title: "Building coordination",
        text: "Structure, electrical supply, plumbing and fire services are considered while the cooling scheme is drawn.",
      },
      {
        title: "Commissioned handover",
        text: "The system is tested and handed over with operating guidance, ready for a maintenance arrangement.",
      },
    ],
    applications: [
      "Offices and commercial buildings",
      "Institutions and assembly spaces",
      "Hotels and larger hospitality buildings",
      "Retail environments served from common plant",
      "Mixed-use developments with a central plant strategy",
    ],
    approach:
      "The survey records plant space, risers, ceiling voids and how each area is occupied. The design then chooses how air or chilled water should be distributed. We present that scheme before equipment is ordered, so the installation follows an agreed plan.",
    steps: steps("the building"),
    amc: "Central systems need regular attention to filters, belts where fitted, coils, drains, controls and the plant that rejects heat. Maintenance visits and annual contracts are available. Cover hours are stated in the agreement.",
    faqs: [
      {
        q: "When is a central system preferable to many separate units?",
        a: "Usually when a large number of spaces can share plant, and the building has a practical place for that plant and for the ducts or pipes. The survey is what decides it.",
      },
      {
        q: "Does centralised air conditioning always mean a chiller?",
        a: "Not always. Some buildings use central air-handling equipment with direct-expansion cooling. Others use a chiller and chilled water. The proposal states which arrangement is intended.",
      },
      {
        q: "Can you work alongside other trades?",
        a: "Yes. HVAC, electrical, plumbing and the building fabric need to be coordinated. That coordination is part of the planning.",
      },
      {
        q: "Will you state a capacity on this page?",
        a: "No. Capacity is calculated for the project. A generic tonnage would be misleading.",
      },
    ],
    metaTitle: "Centralised Air Conditioning — OLOID TECHNO SOLUTIONS",
    metaDescription:
      "Centralised cooling for large commercial and institutional buildings, planned around plant space, air distribution and commissioning.",
    group: "hvac",
  },
  {
    slug: "cassette-air-conditioning",
    path: "/solutions/cassette-air-conditioning",
    navLabel: "Cassette Air Conditioning",
    title: "Cassette Air Conditioning",
    cardText: "Efficient ceiling-mounted cooling for offices, retail and commercial interiors.",
    image: "/images/ceiling-panels.jpg",
    imageAlt: "Suspended ceiling with panels and ventilation in a commercial interior.",
    heroTitle: "Ceiling-mounted cooling that keeps the floor clear.",
    lede: "Cassette units sit in a suspended ceiling and discharge air across the room from the ceiling face.",
    paragraphs: [
      "A cassette indoor unit is mounted in the ceiling void, with its face sitting in the ceiling grid. Air leaves the unit across the occupied space, commonly in two or four directions, and returns through the centre of the face.",
      "The ceiling must have enough depth for the unit body, the refrigerant piping and a reliable condensate drain. Where that void exists, cassettes leave the floor and walls free — useful in offices, showrooms and retail.",
      "Cassettes are often the indoor side of a VRF system, and they are also used in other split arrangements. The outdoor equipment and the piping are designed with them.",
      note,
    ],
    features: [
      {
        title: "Ceiling installation",
        text: "The unit body is concealed above the grid. Only the fascia is visible in the room.",
      },
      {
        title: "Distributed discharge",
        text: "Air is thrown across the space from the ceiling, which suits open offices and sales floors.",
      },
      {
        title: "Clear floor plate",
        text: "Walls and floors stay available for furniture, displays and circulation.",
      },
      {
        title: "Service access",
        text: "Filters and the fascia are reachable from the room, which makes routine cleaning practical.",
      },
    ],
    applications: [
      "Offices with a suspended ceiling",
      "Showrooms and retail floors",
      "Meeting rooms and commercial interiors",
      "Hospitality spaces where a ceiling unit suits the fit-out",
      "Zones within a larger VRF installation",
    ],
    approach:
      "We check ceiling depth, grid module, structure and the fall available for the drain before a cassette is proposed. The heat load still decides the capacity. If the void is too shallow, a different indoor unit is recommended.",
    steps: steps("the rooms"),
    amc: "Cassette maintenance focuses on filters, the fascia, the drain, coil condition and the controls. Those checks can sit inside an annual maintenance contract.",
    faqs: [
      {
        q: "Does every office ceiling suit a cassette?",
        a: "No. The void has to accept the unit body and a drain with fall. We confirm that on site before specifying cassettes.",
      },
      {
        q: "Are cassettes only for VRF systems?",
        a: "They are widely used on VRF systems and also in other split arrangements. The proposal names the arrangement.",
      },
      {
        q: "Will the unit be noisy?",
        a: "Sound depends on the model, the fan speed and the room. We do not claim a noise level on this page. Product data is shared with the proposal.",
      },
      {
        q: "How is the filter cleaned?",
        a: "The fascia opens from the room so the filter can be removed and cleaned. Frequency depends on the space and is set in the maintenance plan.",
      },
    ],
    metaTitle: "Cassette Air Conditioning — OLOID TECHNO SOLUTIONS",
    metaDescription:
      "Ceiling cassette air conditioning for offices, showrooms and retail, installed where the ceiling void and drainage allow it.",
    group: "hvac",
  },
  {
    slug: "ducted-air-conditioning",
    path: "/solutions/ducted-air-conditioning",
    navLabel: "Ducted Air Conditioning",
    title: "Ducted Air Conditioning",
    cardText: "Concealed air distribution for clean and comfortable interiors.",
    image: "/images/ducts.jpg",
    imageAlt: "Exposed air ducts running along a building ceiling.",
    heroTitle: "Concealed cooling with designed air distribution.",
    lede: "Ducted systems hide the indoor equipment and deliver air through grilles, so the interior stays visually quiet.",
    paragraphs: [
      "In a ducted system the indoor unit sits above a ceiling or in a service space. Supply air travels through ducts to grilles or diffusers. Return air comes back through a grille or a return duct.",
      "That concealment suits premium interiors and commercial rooms where equipment should not be a visual feature. It also lets one indoor unit serve a larger room, or more than one room, when the duct layout and the load allow it.",
      "The ceiling void has to carry both the unit and the ducts, with access for filters and service. OLOID draws those routes before installation so the architecture and the air path agree.",
      note,
    ],
    features: [
      {
        title: "Hidden equipment",
        text: "The indoor unit stays out of the room. Grilles are the visible part of the system.",
      },
      {
        title: "Planned distribution",
        text: "Supply and return positions are chosen so air reaches the occupied zone.",
      },
      {
        title: "Interior flexibility",
        text: "Useful where a clean ceiling and an uncluttered wall are part of the fit-out.",
      },
      {
        title: "Coordinated installation",
        text: "Ducts are routed with lighting, structure and the other services in the void.",
      },
    ],
    applications: [
      "Premium residences and apartments",
      "Hotel rooms and suites",
      "Offices and meeting spaces",
      "Retail and hospitality interiors",
      "Rooms where several spaces can share a planned duct layout",
    ],
    approach:
      "We measure the void, the structure and the furniture layout, then place diffusers with the interior in mind. Noise, access and condensate are reviewed with the air path. The result is a drawing the installer can build to.",
    steps: steps("the interior"),
    amc: "Ducted systems need filter access, drain checks and a look at the indoor unit and grilles. Duct condition is inspected where access exists. This can be included in an annual maintenance contract.",
    faqs: [
      {
        q: "Is a ducted system completely invisible?",
        a: "The indoor unit is concealed. Supply and return grilles remain visible. Their size and position are part of the design.",
      },
      {
        q: "Can one unit serve several rooms?",
        a: "It can, when the load, the duct routes and the way the rooms are used support it. Independent room control may then need a different arrangement, such as separate zones.",
      },
      {
        q: "What if the ceiling void is tight?",
        a: "We say so. A cassette, a tower unit or another form may be more honest for that room.",
      },
      {
        q: "Do you clean the ducts?",
        a: "Inspection and filter service are part of maintenance. Any duct cleaning is scoped to the access that exists and is described in the service visit, not promised as a blanket outcome.",
      },
    ],
    metaTitle: "Ducted Air Conditioning — OLOID TECHNO SOLUTIONS",
    metaDescription:
      "Concealed ducted air conditioning for premium interiors and commercial spaces, with planned supply and return air.",
    group: "hvac",
  },
  {
    slug: "tower-air-conditioning",
    path: "/solutions/tower-air-conditioning",
    navLabel: "Tower Air Conditioning",
    title: "Tower Air Conditioning",
    cardText: "Floor-standing cooling solutions for suitable commercial and large spaces.",
    image: "/images/lobby.jpg",
    imageAlt: "Commercial interior with an open floor, where a floor-standing unit can be considered.",
    heroTitle: "Floor-standing cooling where the ceiling cannot take it.",
    lede: "Tower units stand on the floor and cool spaces that do not have a suitable ceiling void.",
    paragraphs: [
      "A tower, or floor-standing, air conditioner is an indoor unit that sits on the floor rather than in the ceiling. It is considered when the ceiling is too shallow for a cassette or a ducted unit, or when a floor-standing unit simply suits the room.",
      "These units need a clear place on the floor, a path for air to leave and return, and a route for piping and condensate back to the outdoor equipment. They are used in suitable commercial rooms and other large spaces where that placement works.",
      "The capacity still comes from a heat-load calculation. A larger-looking unit is not a substitute for that calculation.",
      note,
    ],
    features: [
      {
        title: "Floor-standing form",
        text: "The indoor unit does not depend on a deep ceiling void.",
      },
      {
        title: "Direct room delivery",
        text: "Conditioned air is delivered in the room, with the throw considered against the layout.",
      },
      {
        title: "Practical placement",
        text: "The unit is located where it can be served and where it does not block the way the room is used.",
      },
      {
        title: "Matched outdoor equipment",
        text: "Piping length, power and the outdoor location are checked before the model is confirmed.",
      },
    ],
    applications: [
      "Commercial rooms without a usable ceiling void",
      "Large single spaces where a floor unit is appropriate",
      "Sites where ceiling installation would disrupt the structure",
      "Interiors that can give the unit a dedicated floor position",
    ],
    approach:
      "We look at the room, the occupancy and the available floor position before recommending a tower unit. If a ceiling system would serve the interior better, we say that. The proposal shows the indoor location, the outdoor location and the pipe route.",
    steps: steps("the room"),
    amc: "Service access is usually from the room: filters, coil, drain and the electrical connections. Those checks can be scheduled under an annual maintenance contract.",
    faqs: [
      {
        q: "Is a tower unit the same as a cassette?",
        a: "No. A cassette is ceiling-mounted. A tower unit stands on the floor. They suit different buildings.",
      },
      {
        q: "Will it take a lot of floor space?",
        a: "It takes a dedicated footprint and clearance for airflow and service. We mark that on the layout so it can be judged before installation.",
      },
      {
        q: "Can it cool a whole commercial floor?",
        a: "Only if the calculated load and the air distribution say so. Many floors are better served by several zones. We will not stretch one unit past the calculation.",
      },
      {
        q: "Which brand do you install?",
        a: "The brand is agreed for the project. This site does not list manufacturer partnerships until the company publishes an approved list.",
      },
    ],
    metaTitle: "Tower Air Conditioning — OLOID TECHNO SOLUTIONS",
    metaDescription:
      "Floor-standing tower air conditioning for commercial and large rooms where a ceiling unit is not the right fit.",
    group: "hvac",
  },
  {
    slug: "chiller-systems",
    path: "/solutions/chiller-systems",
    navLabel: "Chiller Systems",
    title: "Chiller Systems",
    cardText: "Centralised chilled-water solutions for larger cooling requirements.",
    image: "/images/steel-pipes.jpg",
    imageAlt: "Steel pipes and ventilation in an industrial interior.",
    heroTitle: "Chilled-water cooling for larger buildings.",
    lede: "A chiller cools water that is pumped to air-handling units or fan-coil units around the building.",
    paragraphs: [
      "Chiller systems produce chilled water at a central plant. Pumps circulate that water to air-handling units, fan-coil units or other room equipment, which then cool the occupied spaces. Heat from the chiller is rejected at a cooling tower or through air-cooled condensers, depending on the plant.",
      "This approach is used for larger commercial and institutional cooling requirements, where a central chilled-water plant is a better fit than many standalone refrigerant units.",
      "A chiller project includes the machine, the pumps, the piping, the heat rejection, the electrical supply and the controls. OLOID plans those parts together, then installs, tests and commissions them.",
      note,
    ],
    features: [
      {
        title: "Central chilled water",
        text: "One plant produces chilled water for equipment distributed through the building.",
      },
      {
        title: "Heat rejection",
        text: "The design includes how heat leaves the chiller, and the space and water that requires.",
      },
      {
        title: "Pumps and piping",
        text: "Distribution is planned for flow, access and coordination with the rest of the services.",
      },
      {
        title: "Plant that can be maintained",
        text: "Clearances and isolation points are considered so the plant can be serviced after handover.",
      },
    ],
    applications: [
      "Large commercial buildings",
      "Institutions and campuses",
      "Hotels with a central plant",
      "Facilities with a substantial, steady cooling requirement",
      "Projects where air-handling units already expect chilled water",
    ],
    approach:
      "We establish the cooling load, the hours of use and the plant space before talking about a chiller size. The proposal covers the chiller arrangement, pumping, piping and heat rejection. Manufacturer selection is part of that proposal.",
    steps: steps("the plant"),
    amc: "Chiller maintenance covers the machine, the water quality arrangements agreed for the plant, pumps, insulation, electrical connections and the heat-rejection equipment. An annual contract sets the visits. It does not, by itself, promise continuous attendance.",
    faqs: [
      {
        q: "Is a chiller only for very large sites?",
        a: "Chillers are normally chosen when the cooling requirement and the building justify a central water plant. Smaller buildings are often served more simply. The load calculation is the guide.",
      },
      {
        q: "Do you specify air-cooled or water-cooled chillers?",
        a: "Whichever the site can support. Water-cooled plant needs a tower and water treatment. Air-cooled plant needs airflow and space. We state the choice in the design.",
      },
      {
        q: "Can you maintain an existing chiller?",
        a: "Maintenance can be discussed for plant we did not install, after an inspection. We do not quote a scope before seeing the equipment.",
      },
      {
        q: "Are efficiency figures listed here?",
        a: "No. Part-load and full-load performance depend on the selected machine and the conditions. They are taken from the manufacturer’s data in the proposal.",
      },
    ],
    metaTitle: "Chiller Systems — OLOID TECHNO SOLUTIONS",
    metaDescription:
      "Chilled-water chiller systems for large commercial and institutional buildings, from plant design through commissioning and maintenance.",
    group: "hvac",
  },
  {
    slug: "mep",
    path: "/mep",
    navLabel: "MEP Services",
    title: "MEP Services",
    cardText: "Mechanical, electrical and plumbing services coordinated with the building.",
    image: "/images/electrical.jpg",
    imageAlt: "An electrician working on a wiring installation.",
    heroTitle: "Mechanical, electrical and plumbing, coordinated.",
    lede: "HVAC, electrical installations, plumbing and drainage, and firefighting systems planned as one set of building services.",
    paragraphs: [
      "MEP is the services layer of a building: the mechanical systems that condition and move air and water, the electrical installation that feeds them, the plumbing and drainage, and the firefighting systems the project requires.",
      "OLOID carries these with the wider scope of the company — civil works, glass and aluminium, electronics and solar — so the services are not designed in isolation from the building that has to hold them.",
      "The work runs from planning and supply through installation and handover. Capacities, cable sizes and pipe sizes are calculated for the project. They are not generalised here.",
    ],
    features: [
      {
        title: "HVAC systems",
        text: "Cooling and ventilation designed with the rest of the services, not as a late addition.",
      },
      {
        title: "Electrical installations",
        text: "Power distribution for the building and for the mechanical plant it has to run.",
      },
      {
        title: "Plumbing and drainage",
        text: "Water supply, sanitary plumbing and drainage coordinated with structure and interiors.",
      },
      {
        title: "Firefighting systems",
        text: "Firefighting services included where the project requires them, coordinated with the other trades.",
      },
    ],
    applications: [
      "Commercial buildings",
      "Residential projects",
      "Institutional buildings",
      "Fit-outs where services must match a new interior",
      "Projects that also include civil, glazing or solar works",
    ],
    approach:
      "We read the architectural drawings, visit the site and set out how the services will occupy the available routes. HVAC, power, water and firefighting are planned together so installation does not become a sequence of conflicts.",
    steps: [
      {
        title: "Site study",
        text: "We review drawings and the site, including plant space, risers, wet areas and the electrical intake.",
      },
      {
        title: "Services design",
        text: "HVAC, electrical, plumbing and firefighting requirements are set out for the way the building will be used.",
      },
      {
        title: "Coordination",
        text: "Routes are agreed with structure, interiors, glass and aluminium, and any other package on the job.",
      },
      {
        title: "Supply and installation",
        text: "Materials and equipment are supplied and installed to the agreed design.",
      },
      {
        title: "Testing and handover",
        text: "Systems are inspected, tested and handed over with the information the client needs to run them.",
      },
      {
        title: "Support",
        text: "Maintenance of the HVAC side can continue under an AMC. Other attendance is agreed per system.",
      },
    ],
    amc: "HVAC maintenance is described on the AMC page. Electrical, plumbing and firefighting attendance is scoped per system after a look at what is installed. Nothing on this page promises a response time.",
    faqs: [
      {
        q: "What does MEP include for OLOID?",
        a: "HVAC systems, electrical installations, plumbing and drainage, and firefighting systems, coordinated with the company’s building and technology works.",
      },
      {
        q: "Can MEP be appointed without the civil works?",
        a: "Yes. A services package can be discussed on its own. The survey still needs to see the building it has to fit.",
      },
      {
        q: "Do you list licences or certifications here?",
        a: "No. Statutory requirements are handled for the project. This website does not claim licences, awards or registrations that have not been published by the company.",
      },
      {
        q: "How do I start?",
        a: "Call, write, or send the enquiry form with the site location and the services you need. A survey is the usual next step.",
      },
    ],
    metaTitle: "MEP Services — OLOID TECHNO SOLUTIONS",
    metaDescription:
      "MEP services from OLOID TECHNO SOLUTIONS: HVAC, electrical installations, plumbing and drainage, and firefighting systems.",
    group: "mep",
  },
]

export const hvacServices = services.filter((service) => service.group === "hvac")

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}

export const additionalServices = [
  {
    id: "mep",
    title: "MEP Services",
    to: "/mep",
    image: "/images/electrical.jpg",
    imageAlt: "An electrician working on a wiring installation.",
    points: [
      "HVAC systems",
      "Electrical installations",
      "Plumbing and drainage",
      "Firefighting systems",
    ],
  },
  {
    id: "civil",
    title: "Civil, Glass & Aluminium Works",
    to: "/solutions#civil",
    image: "/images/facade.jpg",
    imageAlt: "A contemporary glass and solid facade.",
    points: [
      "Interior and exterior works",
      "Glass partitions, doors, facades and glazing",
      "Aluminium doors, windows and frames",
      "Interior fit-outs and finishing",
    ],
  },
  {
    id: "electronics",
    title: "Electronics, Security & IT",
    to: "/solutions#electronics",
    image: "/images/racks.jpg",
    imageAlt: "Equipment racks in a technical room.",
    points: [
      "CCTV and surveillance",
      "TVs and digital signage",
      "Intercom systems",
      "Interactive panels and display solutions",
      "Laptops and IT products",
    ],
  },
  {
    id: "solar",
    title: "Solar Solutions",
    to: "/solutions#solar",
    image: "/images/solar-roof.jpg",
    imageAlt: "Solar panels installed across a roof.",
    points: [
      "Solar system supply and installation",
      "On-grid, off-grid and hybrid systems",
      "Solar panels and inverters",
      "System planning and project support",
    ],
  },
] as const

export const cutawayPoints = [
  {
    id: "outdoor",
    title: "Outdoor unit",
    text: "Outdoor equipment rejects heat from the refrigerant circuit. Its location depends on structure, airflow, noise and access for service.",
  },
  {
    id: "indoor",
    title: "Indoor unit",
    text: "Indoor units deliver conditioned air to the rooms. The form — cassette, ducted, tower or another type — follows the interior and the ceiling.",
  },
  {
    id: "ducts",
    title: "Air ducts",
    text: "Ductwork carries supply and return air. Routes are planned around the structure, the ceiling void and the other services.",
  },
  {
    id: "chiller",
    title: "Chiller",
    text: "A chiller produces chilled water for larger buildings. Pumps move that water to air-handling or fan-coil equipment.",
  },
  {
    id: "airflow",
    title: "Airflow",
    text: "Supply air is delivered to the occupied space and returned to the system. Direction and volume are set in the design, not guessed on site.",
  },
] as const

export type CutawayId = (typeof cutawayPoints)[number]["id"]
