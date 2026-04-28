import SectorPage from "@/components/SectorPage";

export const metadata = {
  title: "Human Settlements Sector — Lets Respond Toolkit",
  description: "Floods, droughts, infrastructure resilience and settlement planning climate impacts for South African municipalities.",
};

export default function HumanSettlements() {
  return (
    <SectorPage
      title="Disaster, Infrastructure and Human Settlements"
       color="var(--clr-earth-warm)"
      overview={
        <div className="space-y-4 text-gray-700">
          <p>
            Climate change poses significant risks to human settlements, infrastructure, and disaster management in South Africa. Increasing temperatures, changing rainfall patterns, and more frequent extreme weather events threaten buildings, roads, water systems, and communities.
          </p>
          <p>
            Many settlements, particularly informal ones, are located in areas vulnerable to flooding, heat stress, and other climate hazards. Infrastructure planning must account for future climate conditions.
          </p>
        </div>
      }
      impacts={[
        "Increased frequency and intensity of floods and droughts",
        "Heat stress affecting urban populations and outdoor workers",
        "Damage to roads, bridges, and other infrastructure",
        "Increased wildfire risk in vulnerable areas",
        "Pressure on housing from climate migration",
        "Strain on municipal services during extreme events",
      ]}
      exposureTable={[
        { indicator: "Flooding", description: "Increased flood risk in low-lying areas and near rivers" },
        { indicator: "Drought", description: "More frequent and severe droughts affecting water supply and agriculture" },
        { indicator: "Heat Waves", description: "More intense heat events, especially in urban areas" },
        { indicator: "Wildfires", description: "Increased veldfire risk in fire-prone areas" },
        { indicator: "Infrastructure Damage", description: "Extreme weather events causing damage to roads, buildings, and utilities" },
        { indicator: "Informal Settlements", description: "Particularly vulnerable communities at risk from multiple hazards" },
      ]}
      responses={[
        {
          role: "National Government",
          items: [
            "Develop climate-resilient infrastructure standards",
            "Support disaster risk reduction programmes",
            "Provide guidance on climate-proofing settlements",
          ],
        },
        {
          role: "Municipal Administration",
          items: [
            "Integrate climate risk into land use planning",
            "Develop disaster management plans",
            "Climate-proof existing infrastructure",
            "Upgrade informal settlement resilience",
            "Implement early warning systems",
          ],
        },
        {
          role: "Communities",
          items: [
            "Participate in disaster preparedness",
            "Report infrastructure vulnerabilities",
            "Support community-based adaptation",
          ],
        },
      ]}
      maps={[
        { name: "Census Maps", href: "/resources/maps/census" },
      ]}
    />
  );
}
