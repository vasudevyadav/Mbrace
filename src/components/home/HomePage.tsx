import Header from "./Header";
import Hero from "./Hero";
import Commitment from "./Commitment";
import About from "./About";
import Services from "./Services";
import WhyChooseUs from "./WhyChooseUs";
import Doctors from "./Doctors";
import Locations from "./Locations";
import Reviews from "./Reviews";
import Articles from "./Articles";
import Questions from "./Questions";
import DownloadApp from "./DownloadApp";
import QuickActions from "./QuickActions";
import Footer from "./Footer";
import BookingProvider from "./BookingProvider";
import "./home.css";
export default function HomePage() {
  return (
    <div className="pg-home text-[var(--navy)] leading-[1.65] max-[761px]:pb-[calc(68px_+_env(safe-area-inset-bottom))]">
      <BookingProvider>
        <Header />
        <div className="home-content">
          <Hero />
          <Commitment />
          <About />
          <Services />
          <WhyChooseUs />
          <Doctors />
          <Locations />
          <Reviews />
          <Articles />
          <Questions />
          <DownloadApp />
        </div>
        <QuickActions />
        <Footer />
      </BookingProvider>
    </div>
  );
}
