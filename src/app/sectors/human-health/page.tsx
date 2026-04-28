import SectorPage from "@/components/SectorPage";

export const metadata = {
  title: "Human Health Sector — Lets Respond Toolkit",
  description: "Heat stress, malaria, air quality and health system impacts of climate change for South African municipalities.",
};

export default function HumanHealth() {
  return (
    <SectorPage
      title="Human Health"
       color="var(--clr-amber-deep)"
      overview={
        <div className="space-y-4 text-gray-700">
          <p>
            Climate change poses significant risks to human health in South Africa through increased heat stress, changes in disease patterns, and impacts on air and water quality. Vulnerable populations, including the elderly, children, and those with limited access to healthcare, are particularly at risk.
          </p>
          <p>
            The health sector must prepare for changing disease patterns, increased demand during extreme weather events, and the need for enhanced surveillance and response systems.
          </p>
        </div>
      }
      impacts={[
        "Increased heat-related illness and mortality",
        "Expansion of malaria risk areas",
        "Increased respiratory diseases from air pollution",
        "Water-borne diseases from flooding and poor water quality",
        "Food security impacts on nutrition",
        "Mental health impacts from climate-related disasters",
      ]}
      exposureTable={[
        { indicator: "Heat Stress", description: "More intense heat waves affecting vulnerable populations" },
        { indicator: "Malaria Risk", description: "Potential expansion of malaria transmission areas" },
        { indicator: "Air Quality", description: "Increased air pollution from fires and other sources" },
        { indicator: "Water-borne Disease", description: "Flooding and poor water quality increasing disease risk" },
        { indicator: "Lightning Storms", description: "Increased frequency and intensity of lightning events" },
        { indicator: "Food Security", description: "Climate impacts on agriculture affecting nutrition" },
      ]}
      responses={[
        {
          role: "National Government",
          items: [
            "Develop climate-resilient health policies",
            "Strengthen disease surveillance systems",
            "Provide guidance on heat health action plans",
          ],
        },
        {
          role: "Municipal Administration",
          items: [
            "Develop heat health action plans",
            "Strengthen emergency medical services",
            "Improve air quality monitoring",
            "Enhance vector control programmes",
            "Ensure health facility resilience",
          ],
        },
        {
          role: "Communities",
          items: [
            "Take precautions during heat waves",
            "Use mosquito prevention measures",
            "Maintain hygiene during floods",
            "Support vulnerable community members",
          ],
        },
      ]}
      maps={[
        { name: "Malaria Risk Maps", href: "/resources/maps/malaria-risk" },
        { name: "SAAQIS Priority Areas", href: "/resources/maps/air-quality-priority-areas" },
        { name: "Lightning Storms Maps", href: "/resources/maps/lightning-storms" },
      ]}
    />
  );
}
