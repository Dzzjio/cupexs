// Problem texts are the official CupExS 2027 set. Keep them word for word.
// `topic` is a short navigation label written for this website, not part of the official text.
export type Problem = { id: string; number: number; topic: string; paragraphs: string[] };

export const SCIENCE_BATTLE: Problem[] = [
  {
    "id": "battle-1",
    "number": 1,
    "topic": "Downforce and drag",
    "paragraphs": [
      "In motorsports, engineers design cars to maximize downforce, enhancing tire grip and cornering performance. In contrast, manufacturers of road vehicles aim to minimize aerodynamic drag to improve energy efficiency and reduce fuel consumption. Investigate how different aerodynamic components - such as wings, ground-effect diffusers, and wheel covers - affect a vehicle’s aerodynamic characteristics, particularly the balance between downforce and drag."
    ]
  },
  {
    "id": "battle-2",
    "number": 2,
    "topic": "Fresh water from sunlight",
    "paragraphs": [
      "Sunlight can heat seawater and cause water to evaporate, leaving the salt behind. The water vapor can then condense and be collected as fresh water. Build a device that uses sunlight as its only energy source. Investigate how its design affects evaporation and the collection of fresh water, and how salt buildup affects its output over time. For a fixed device area and the same exposure to sunlight, determine which design collects the greatest mass of water with a salt concentration below a given limit."
    ]
  },
  {
    "id": "battle-3",
    "number": 3,
    "topic": "Traffic lights",
    "paragraphs": [
      "Giving one road a longer green light can shorten a queue at one junction while causing congestion at the next. Choose a road with several connected junctions in any city you know well. Develop an AI system that uses live traffic data to control the lights at selected junctions in a simulated road network. Investigate how changes in vehicle flow, bus arrivals, and pedestrian demand affect your system's performance. Compare your system with a fixed signal schedule and determine which strategy moves traffic through the network most quickly while allowing pedestrians enough time to cross and preventing conflicting movements."
    ]
  },
  {
    "id": "battle-4",
    "number": 4,
    "topic": "Nanomotors",
    "paragraphs": [
      "Nanomotors, particles thousands of times smaller than a grain of sand, swim without an engine: a nanocatalyst splits hydrogen peroxide into water and oxygen, and the escaping gas pushes the particle forward. Such catalysts work better as nanoparticles, because a sugar-cube-sized piece split into 10-nanometer particles exposes more than two tennis courts of surface. Investigate how the reagent concentrations, the base and the oxidizing agent, the number of coating cycles, and the temperature affect the formation and activity of nanoparticles on paper, and determine the preparation that propels a standard boat the farthest."
    ]
  },
  {
    "id": "battle-5",
    "number": 5,
    "topic": "Oscillating reactions",
    "paragraphs": [
      "Some chemical reactions do not proceed smoothly to completion. Instead, the concentrations of intermediates rise and fall periodically, producing repeated color changes. Such oscillating reactions serve as models for biological rhythms like heartbeats and cell signaling. Investigate how temperature, reactant concentrations, and stirring influence the period, number, and total duration of oscillations, and determine the conditions that produce the largest number of clearly distinguishable oscillations within a fixed time."
    ]
  },
  {
    "id": "battle-6",
    "number": 6,
    "topic": "Self-heating systems",
    "paragraphs": [
      "Hand warmers and self-heating food packages provide portable heat without electricity, relying on exothermic reactions or phase changes that release energy at a controlled rate. Investigate how composition, proportions, particle size, and the presence of a catalyst or electrolyte influence the maximum temperature and the duration of heating of an exothermic system, and determine the design that keeps a fixed mass of water above a given temperature for the longest time."
    ]
  }
];

export const EXPERIMENTAL_RACE: Problem[] = [
  {
    "id": "race-1",
    "number": 1,
    "topic": "Gear ratios",
    "paragraphs": [
      "Electric vehicles are becoming an increasingly popular mode of transportation, gradually replacing conventional combustion-engine vehicles. This shift is driven not only by their efficiency but also by their ability to deliver high torque without the need for complex transmission systems. Unlike conventional combustion engines, which typically produce peak torque within a specific range of rotational speeds (RPM), electric motors can deliver maximum torque almost instantly, even at very low rotational speeds. This allows electric vehicles to accelerate rapidly from a standstill. You are provided with a scale model of an electric vehicle, and your task is to investigate how different fixed gear ratios affect its performance and determine the optimal gear ratio that enables the vehicle to cover a given distance in the shortest possible time.",
      "All necessary materials and equipment will be provided to participants during the tournament. Teams will conduct the experiment on-site, test different fixed gear ratios, and optimize their model vehicles to achieve the best possible performance. After the experimental phase, teams will compete against each other in a race using their modified vehicles, with the goal of covering the given distance in the shortest possible time."
    ]
  },
  {
    "id": "race-2",
    "number": 2,
    "topic": "Reaction-propelled cars",
    "paragraphs": [
      "Reaction-propelled model cars move forward by expelling hot gases produced in a combustion reaction, where fuel quantity and air-mixing efficiency dictate how much chemical energy is converted into kinetic motion. Investigate how the type of alcohol-water mixture, its concentration, and its volume influence the distance travelled by a standard vehicle along a guide rope, and determine the optimal fuel composition and amount that propel the vehicle as far as possible.",
      "All necessary materials and equipment will be provided to participants during the tournament. Teams will conduct the experiment on-site, build and optimize their own model cars, and investigate which fuel composition and quantity produce the best results. After the experimental phase, teams will compete in a race using their self-built vehicles, challenging each other to achieve the greatest possible travel distance."
    ]
  }
];
