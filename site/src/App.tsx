import config from "./config.json";
import Hero from "./components/Hero";
import Calculator from "./components/Calculator";
import RateTable from "./components/RateTable";
import PropertyCards from "./components/PropertyCards";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen">
      <Hero agent={config.agent} company={config.company} hero={config.hero} />
      <Calculator agent={config.agent} />
      <RateTable rates={config.rates} />
      {config.properties.length > 0 && (
        <PropertyCards properties={config.properties} />
      )}
      {config.testimonials.length > 0 && (
        <Testimonials testimonials={config.testimonials} />
      )}
      <Footer agent={config.agent} company={config.company} />
    </div>
  );
}

export default App;
