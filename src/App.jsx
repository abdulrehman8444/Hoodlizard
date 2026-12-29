import "./App.css";
import BlackStrip from "./components/blacKStrip";
import Navbar from "./components/navBar";
import HoodLizardVideo from "./components/videoBanner";
import HoodText from "./components/Links";
import ImageCard from "./components/Galleary";
import Lore from "./components/loar";
import HowToBuy from "./components/Buy";
import HOODLIZ from "./components/HOODLIZ";
import Footer from "./components/footer";
function App() {
  return (
    <>
      <BlackStrip></BlackStrip>
      <Navbar></Navbar>
      <HoodLizardVideo></HoodLizardVideo>
      <HoodText></HoodText>
      <ImageCard></ImageCard>
      <Lore></Lore>
      <HowToBuy></HowToBuy>
      <HOODLIZ></HOODLIZ>
      <Footer></Footer>
    </>
  );
}

export default App;
