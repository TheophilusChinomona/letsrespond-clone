import SectorPage from "@/components/SectorPage";

export const metadata = {
  title: "Water Sector — Lets Respond Toolkit",
  description: "Water resources, catchments, hydrology and water security climate impacts for South African municipalities.",
};

export default function Water() {
  return (
    <SectorPage
      title="Water"
       color="var(--clr-teal)"
      overview={
        <div className="space-y-4 text-gray-700">
          <p>
            Water is South Africa&apos;s most constrained natural resource, and climate change is expected to exacerbate existing water stress. The country is already water-scarce, with uneven distribution of rainfall and growing demand from agriculture, industry, and municipalities.
          </p>
          <p>
            Climate change projections indicate reduced rainfall in western regions, more variable rainfall elsewhere, and increased evaporation rates, all of which will impact water availability and quality.
          </p>
        </div>
      }
      impacts={[
        "Reduced rainfall in western parts of South Africa",
        "More variable and intense rainfall events",
        "Increased evaporation reducing dam levels",
        "Changes in river flow patterns",
        "Deterioration of water quality",
        "Increased competition for scarce water resources",
      ]}
      exposureTable={[
        { indicator: "Rainfall Changes", description: "Projected reduction in western areas, more variable elsewhere" },
        { indicator: "River Flow", description: "Changes in catchment runoff affecting water availability" },
        { indicator: "Evaporation", description: "Increased evaporation rates reducing stored water" },
        { indicator: "Groundwater", description: "Changes in aquifer recharge rates" },
        { indicator: "Water Quality", description: "Higher temperatures and altered flows affecting water quality" },
        { indicator: "Drought Frequency", description: "More frequent and severe droughts" },
      ]}
      responses={[
        {
          role: "National Government",
          items: [
            "Develop national water resource strategies",
            "Invest in water infrastructure",
            "Implement water conservation programmes",
          ],
        },
        {
          role: "Municipal Administration",
          items: [
            "Develop water conservation and demand management plans",
            "Invest in water infrastructure maintenance",
            "Implement water restrictions when needed",
            "Promote rainwater harvesting",
            "Protect water sources and catchments",
          ],
        },
        {
          role: "Communities",
          items: [
            "Practice water-wise behaviour",
            "Install rainwater harvesting systems",
            "Report water leaks and wastage",
            "Support water conservation initiatives",
          ],
        },
      ]}
      maps={[
        { name: "Rivers, Catchments and Water Usage", href: "/resources/maps/water" },
        { name: "LTAS Hydrological Zones", href: "/resources/maps/LTAS" },
        { name: "Water Census Maps", href: "/resources/maps/water-census" },
        { name: "Hydro-ecology Maps", href: "/resources/maps/hydro-ecology" },
      ]}
    />
  );
}
