"use client"

import { useSearchParams } from "next/navigation"
import ActivityPage from "@/components/activity-page"

const activities = [
  {
    id: 1,
    title: "Tidal Power Plant",
    description: "A Tidal Power Plant is a type of renewable energy facility that converts the kinetic and potential energy from the natural rise and fall of ocean tides into electricity.",
    diagramDescription: "Block Diagram / System Architecture",
    explanation: {
      source: "Tidal energy originates from the gravitational forces of the moon and sun acting on the Earth's oceans, creating a predictable rise and fall of sea levels, known as tides. This generates a massive amount of potential energy due to the difference in water height between high tide and low tide.",
      conversion: "The plant converts this potential energy into electricity. During high tide, sluice gates open, allowing the incoming tide to fill the basin. As the tide recedes, the gates are closed, trapping water at a higher level. This creates a head of water. The water is then released through turbines, causing them to spin. This kinetic energy is converted into mechanical energy in the turbine, which drives a generator to produce electrical energy. Some modern plants can generate power from both incoming and outgoing tides.",
      output: "The primary output is electricity, which is fed into the national grid to power homes and industries.",
      realWorld: "Tidal power is a highly predictable and reliable renewable energy source, unlike solar or wind. Large-scale plants like the La Rance Tidal Power Station in France and the Sihwa Lake Tidal Power Station in South Korea have been successfully operating for years, demonstrating their viability for generating clean, consistent power in coastal regions with significant tidal ranges.",
    },
  },
  {
    id: 2,
    title: "Biomass Biogas",
    description: "A Biomass Biogas System is a facility that processes organic waste (biomass), such as agricultural residue, animal manure, food scraps, and sewage, to produce biogas.",
    diagramDescription: "Block Diagram / System Architecture",
    explanation: {
      source: "The energy source is biomass, which is any organic material such as agricultural waste, animal manure, sewage, food scraps, and plant material. The chemical energy stored within this organic matter is harnessed.",
      conversion: "The core process is anaerobic digestion. Inside the oxygen-free digester, various groups of bacteria and archaea decompose the organic matter in a multi-stage process. This biochemical conversion breaks down complex organic compounds, ultimately producing a mixture of gases, primarily methane (CH₄) and carbon dioxide (CO₂), which is known as biogas.",
      output: "The system has two valuable outputs. The primary output is biogas, a renewable fuel used for cooking, heating, lighting, or to power an engine-generator to produce electricity. The second output is the digestate, a nutrient-rich slurry that is an excellent organic fertilizer, improving soil health and crop yields.",
      realWorld: "Biogas systems are highly relevant for sustainable waste management and decentralized energy production. They are used globally, from small-scale household units in rural areas for cooking fuel to large-scale commercial plants that process municipal or industrial organic waste to generate electricity for the grid. This technology effectively turns waste into a valuable resource, reducing landfill use and greenhouse gas emissions.",
    },
  },
  {
    id: 3,
    title: "Ocean Thermal Energy Conversion (OTEC)",
    description: "An OTEC (Ocean Thermal Energy Conversion) System is a renewable energy technology that generates electricity by harnessing the temperature difference (thermal gradient) between the warm surface waters of the ocean and the cold, deep ocean water.",
    diagramDescription: "Block Diagram / System Architecture",
    explanation: {
      source: "The energy source is the solar energy absorbed by the oceans, which creates a thermal gradient (temperature difference) between the warm surface water (around 25°C) and the cold deep water (around 5°C). OTEC harnesses this thermal energy.",
      conversion: "In a closed-cycle system, warm surface seawater is pumped into the evaporator. This heat causes the working fluid (e.g., ammonia) to boil and turn into a high-pressure vapor. This vapor is then channeled to expand and drive a turbine. The spinning turbine is connected to a generator, which converts the mechanical energy into electricity. The low-pressure vapor then enters the condenser, where the cold, deep seawater cools it, causing it to condense back into a liquid. The liquid working fluid is then pumped back to the evaporator to repeat the cycle.",
      output: "The main output is clean, baseload electricity. A significant byproduct of some OTEC cycles is desalinated freshwater. Additionally, the nutrient-rich cold deep water can be used for aquaculture and cooling applications.",
      realWorld: "OTEC is particularly relevant for tropical and subtropical regions where the required temperature differential exists year-round. It is one of the few renewable sources capable of providing continuous, 24/7 power, unlike intermittent sources like solar and wind. While still largely in the experimental and pilot-plant stage, OTEC holds immense potential for island nations and coastal communities to achieve energy independence and access fresh water.",
    },
  },
]

export default function Activities() {
  const searchParams = useSearchParams()
  const activeActivityId = parseInt(searchParams.get("id") || "1")
  
  const currentActivity = activities.find((a) => a.id === activeActivityId) || activities[0]

  return <ActivityPage activity={currentActivity} />
}

