import SectorPage from "@/components/SectorPage";

export const metadata = {
  title: "Agriculture Sector — Lets Respond Toolkit",
  description: "Climate change impacts on crops, livestock, forestry and food security in South African municipalities.",
};

export default function Agriculture() {
  return (
    <SectorPage
      title="Agriculture"
       color="var(--clr-forest-light)"
      overview={
        <div className="space-y-4 text-gray-700">
          <p>
            Agriculture is vital to South Africa&apos;s economy, livelihoods, and food security. It is highly vulnerable to climate change, primarily through changes in rainfall and temperature.
          </p>
          <p>
            The South African Long Term Adaptation Scenarios (LTAS) report identifies significant projected impacts including changes in traditional crop-growing areas, increased exposure to agricultural pests, and negative impacts on subsistence farming and food security.
          </p>
        </div>
      }
      impacts={[
        "Changes in traditional crop-growing areas (areas becoming more or less suitable)",
        "Changes in areas suitable for commercial forestry plantations",
        "Increased exposure to agricultural pests",
        "Increased health risks to livestock due to decreased rainfall and herbage",
        "Negative impacts on subsistence farming and food security",
      ]}
      exposureTable={[
        { indicator: "Grain Production", description: "Areas west of RSA likely to become less suitable for maize, wheat & barley" },
        { indicator: "Sorghum Production", description: "Yields may increase in western KZN, inland Eastern Cape, eastern Free State; losses in some northern areas" },
        { indicator: "Soya Bean Production", description: "Suitable areas shift from the east inland towards central/west RSA" },
        { indicator: "Sugarcane Production", description: "Increase of <10% in current areas, up to 30% in new inland areas" },
        { indicator: "Viticulture", description: "Suitable areas could be substantially reduced or shift to higher/cooler locations" },
        { indicator: "Fruit Production", description: "Projected reduction in suitable area (e.g., 28% for apples/pears by 2020)" },
        { indicator: "Commercial Forestry", description: "Suitable area would increase along the eastern seaboard" },
        { indicator: "Pest Exposure", description: "Increased areas for pests like eldana, chilo (sugarcane), and codling moth (apples, pears)" },
        { indicator: "Livestock Risks", description: "Decreased rainfall and herbage yields would negatively impact livestock health" },
        { indicator: "Food Security", description: "Reduced food security, especially for subsistence farmers, leading to increased malnutrition" },
      ]}
      responses={[
        {
          role: "National Departments (e.g., DAFF)",
          items: [
            "Identify sector vulnerabilities and provide guidance/resources",
            "Develop and cascade national climate change adaptation and mitigation plans for agriculture",
          ],
        },
        {
          role: "Councillors",
          items: [
            "Promote sustainable water and land resource management",
            "Ensure climate risks are considered in IDP reviews",
            "Support budget allocation for climate interventions",
          ],
        },
        {
          role: "Municipal Administration",
          items: [
            "Review policies to enable flexible sector plans",
            "Develop climate advisory services and early warning systems",
            "Promote Smart Agriculture and sustainable natural resource management",
            "Support ecosystem restoration and climate-resilient forestry",
          ],
        },
        {
          role: "Individuals",
          items: [
            "Collaborate with municipalities on risk solutions",
            "Practice sustainable water use and management",
            "Consider sustainable farming systems and household rainwater harvesting",
            "Participate in community-based resilience programmes",
          ],
        },
      ]}
      maps={[
        { name: "Agricultural Crops Maps", href: "/resources/maps/agriculture-crops" },
        { name: "Agricultural Pests Maps", href: "/resources/maps/agriculture-pests" },
        { name: "Veldfire Risk Maps", href: "/resources/maps/veldfire-risk" },
      ]}
    />
  );
}
