import SectorPage from "@/components/SectorPage";

export const metadata = {
  title: "Biodiversity and Environment Sector — Lets Respond Toolkit",
  description: "Biomes, ecoregions, threatened ecosystems and conservation climate impacts for South African municipalities.",
};

export default function Biodiversity() {
  return (
    <SectorPage
      title="Biodiversity and Ecosystems"
       color="var(--clr-olive)"
      overview={
        <div className="space-y-4 text-gray-700">
          <p>
            South Africa is one of the world&apos;s most biodiverse countries, with unique ecosystems that provide essential services including water purification, carbon storage, and food production. Climate change threatens these ecosystems and the services they provide.
          </p>
          <p>
            Changes in temperature and rainfall patterns will shift biomes, affect species distributions, and increase the vulnerability of already threatened ecosystems.
          </p>
        </div>
      }
      impacts={[
        "Shifts in biome boundaries and vegetation types",
        "Changes in species distribution and migration patterns",
        "Increased pressure on threatened ecosystems",
        "Loss of biodiversity and ecosystem services",
        "Changes in fire regimes affecting vegetation",
        "Impacts on pollination and other ecological processes",
      ]}
      exposureTable={[
        { indicator: "Biome Shifts", description: "Projected movement of biomes as temperature and rainfall patterns change" },
        { indicator: "Ecoregion Changes", description: "Shifts in ecoregion boundaries affecting biodiversity" },
        { indicator: "Threatened Ecosystems", description: "Additional pressure on already threatened ecosystems" },
        { indicator: "Species Migration", description: "Changes in species distribution ranges" },
        { indicator: "Fire Regime Changes", description: "Altered fire patterns affecting vegetation communities" },
        { indicator: "Ecosystem Services", description: "Impacts on water purification, carbon storage, and other services" },
      ]}
      responses={[
        {
          role: "National Government",
          items: [
            "Expand protected area networks",
            "Develop biodiversity adaptation strategies",
            "Support ecosystem restoration programmes",
          ],
        },
        {
          role: "Municipal Administration",
          items: [
            "Protect biodiversity corridors in planning",
            "Manage invasive alien species",
            "Implement fire management strategies",
            "Support local conservation initiatives",
            "Integrate ecosystem services into development",
          ],
        },
        {
          role: "Communities",
          items: [
            "Participate in conservation programmes",
            "Support indigenous knowledge systems",
            "Engage in alien clearing initiatives",
          ],
        },
      ]}
      maps={[
        { name: "Biomes Maps", href: "/resources/maps/biomes" },
        { name: "Ecoregions Maps", href: "/resources/maps/ecoregions" },
        { name: "Threatened Ecosystems Maps", href: "/resources/maps/threatened-ecosystems" },
      ]}
    />
  );
}
