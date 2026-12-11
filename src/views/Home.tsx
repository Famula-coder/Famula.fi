import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import HomeCaring from '../components/home/HomeCaring';
import HomeServices from '../components/home/HomeServices';
import HomeExamples from '../components/home/HomeExamples';
import './Home.css';

/**
 * Etusivu. Piirretään palvelimella (staattinen HTML); selaimessa ajetaan vain
 * karuselli, videot ja alueen valinta.
 */
const Home = () => (
  <>
    <Hero />
    <TrustBar />
    <HomeCaring />
    <HomeServices />
    <HomeExamples />
  </>
);

export default Home;
