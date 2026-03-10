import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GlobalSourcing from "@/components/GlobalSourcing";
import BlendProfiles from "@/components/BlendProfiles";
import FlavorMetrics from "@/components/FlavorMetrics";
import BrewingGuide from "@/components/BrewingGuide";
import SubscriptionPlans from "@/components/SubscriptionPlans";
import RoasterStory from "@/components/RoasterStory";
import EstateImage from "@/components/EstateImage";
import DeliveryCounters from "@/components/DeliveryCounters";
import CafeBlog from "@/components/CafeBlog";
import FairTrade from "@/components/FairTrade";
import TasteReviews from "@/components/TasteReviews";
import SubscriptionCTA from "@/components/SubscriptionCTA";

const Index = () => {
  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <GlobalSourcing />
      <BlendProfiles />
      <FlavorMetrics />
      <BrewingGuide />
      <SubscriptionPlans />
      <RoasterStory />
      <EstateImage />
      <DeliveryCounters />
      <CafeBlog />
      <FairTrade />
      <TasteReviews />
      <SubscriptionCTA />
    </main>
  );
};

export default Index;
