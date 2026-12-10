import NavigationV2 from "@/components/NavigationV2";
import HeroV2 from "@/components/HeroV2";
import BentoOverview from "@/components/BentoOverview";
import EnterpriseImpact from "@/components/EnterpriseImpact";
import ProjectsV2 from "@/components/ProjectsV2";
import ExperienceV2 from "@/components/ExperienceV2";
import TechnicalCapabilitiesV2 from "@/components/TechnicalCapabilitiesV2";
import EducationCertificationsV2 from "@/components/EducationCertificationsV2";
import ContactV2 from "@/components/ContactV2";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen text-[rgb(var(--foreground))] relative">
      <NavigationV2 />
      <main className="relative z-10">
        <div id="home">
          <HeroV2 />
        </div>
        <section className="relative z-20 -mt-10 pb-20 px-4">
          <BentoOverview />
        </section>
        <EnterpriseImpact />
        <ProjectsV2 />
        <ExperienceV2 />
        <TechnicalCapabilitiesV2 />
        <EducationCertificationsV2 />
        <ContactV2 />
      </main>
      <Footer className="relative z-10" />
    </div>
  );
};

export default Index;