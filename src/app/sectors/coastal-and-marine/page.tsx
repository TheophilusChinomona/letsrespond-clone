import SectorPage from "@/components/SectorPage";

export const metadata = {
  title: "Coastal and Marine Sector — Lets Respond Toolkit",
  description: "Sea level rise, coastal erosion, estuaries and marine ecosystems climate impacts for South African municipalities.",
};

export default function CoastalAndMarine() {
  return (
    <SectorPage
      title="Coastal and Marine"
       color="var(--clr-teal-muted)"
      overview={
        <div className="space-y-4 text-gray-700">
          <p>
            South Africa&apos;s coastline spans over 3,000 km and supports diverse marine ecosystems, important economic activities, and growing coastal populations. Climate change poses significant threats through sea level rise, ocean warming, and changing storm patterns.
          </p>
          <p>
            Coastal areas are particularly vulnerable to climate impacts, with many communities and infrastructure at risk from erosion, flooding, and storm surges.
          </p>
        </div>
      }
      impacts={[
        "Sea level rise threatening low-lying coastal areas",
        "Increased coastal erosion affecting infrastructure and settlements",
        "Changes in marine ecosystems and fisheries productivity",
        "More frequent and intense coastal storms and flooding",
        "Saltwater intrusion into freshwater aquifers",
        "Damage to estuaries and coastal wetlands",
      ]}
      exposureTable={[
        { indicator: "Sea Level Rise", description: "Low-lying coastal areas below 5m elevation are particularly vulnerable to inundation" },
        { indicator: "Coastal Erosion", description: "Increased erosion rates threatening coastal infrastructure and property" },
        { indicator: "Storm Surge", description: "More intense storms leading to increased flooding in coastal areas" },
        { indicator: "Estuarine Changes", description: "Altered freshwater flow affecting estuary ecosystems and function" },
        { indicator: "Marine Ecosystems", description: "Changes in ocean temperature and chemistry affecting marine biodiversity" },
        { indicator: "Fisheries", description: "Shifts in fish distribution and productivity affecting coastal livelihoods" },
      ]}
      responses={[
        {
          role: "National Government",
          items: [
            "Develop coastal management policies and set-back lines",
            "Implement integrated coastal management legislation",
            "Support coastal monitoring and early warning systems",
          ],
        },
        {
          role: "Municipal Administration",
          items: [
            "Incorporate sea level rise projections into planning",
            "Enforce coastal building set-back requirements",
            "Develop coastal erosion management plans",
            "Protect and restore coastal ecosystems",
          ],
        },
        {
          role: "Coastal Communities",
          items: [
            "Participate in coastal management planning",
            "Support mangrove and dune rehabilitation",
            "Report coastal changes and hazards",
          ],
        },
      ]}
      maps={[
        { name: "National Estuaries Maps", href: "/resources/maps/national-estuaries" },
        { name: "Coastal Areas Below 5m", href: "/resources/maps/coastal-areas-below-5m" },
        { name: "Marine Benthic and Coastal Threat Status", href: "/resources/maps/coastal-threat-status" },
      ]}
    />
  );
}
