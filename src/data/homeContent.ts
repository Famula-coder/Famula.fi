import type { LucideIcon } from 'lucide-react';
import {
  Coffee, Footprints, HandHeart, Heart, Music2, ShieldCheck, ShoppingCart,
  Sparkles, Star, Stethoscope, User, UtensilsCrossed,
} from 'lucide-react';

export interface Testimonial {
  text: string;
  author: string;
  city: string;
  regionId: string;
  tag: string;
  icon: LucideIcon;
}

export const testimonials: Testimonial[] = [
  { text: 'Minä aina odotan näitä päiviä, kun sinä tulet. Siitä tulee niin hyvä mieli, että hykerryttää! Sinä et hoida pelkästään minun kotia, vaan myös minun mieltä.', author: 'Omainen', city: 'Kuopio', regionId: 'pohjois-savo', tag: 'Kotipalvelu ja Seura', icon: Heart },
  { text: 'Saatiin niin monta asiaa hoidettua! Nyt on taas vapaampi hengittää.', author: 'Asiakas', city: 'Laukaa', regionId: 'keski-suomi', tag: 'Asiointiapu', icon: Sparkles },
  { text: 'Oot sinä melkoinen epeli, kun vesilukonkin korjasit! Olet minun enkelini.', author: 'Asiakas', city: 'Jyväskylä', regionId: 'keski-suomi', tag: 'Apumiespalvelu', icon: Star },
  { text: 'Pyysin teitä asiointiapuun, mutta sainkin samalla apua ihan kaikkeen, mitä keksinkään!', author: 'Asiakas', city: 'Lappeenranta', regionId: 'etela-karjala', tag: 'Kotihoito', icon: User },
  { text: 'Voi että, huolisin sinut tänne vaikka joka päivä minua piristämään!', author: 'Asiakas', city: 'Oulu', regionId: 'oulu', tag: 'Seura', icon: Coffee },
];

export interface TeamMember {
  name: string;
  img: string;
  region: string;
  regionName: string;
  quote?: string;
  title?: string;
}

/** Aluevetäjät etusivun tiimikorteissa. Uudenmaan (Riina) kortti on piilossa, kuten alue. */
export const team: TeamMember[] = [
  { name: 'Alma', img: '/alma.avif', region: '/oulu/', regionName: 'Oulu', quote: 'Parasta työssäni on se, kun asiakas odottaa käyntiäni hymyssä suin ja iloisin mielin.' },
  { name: 'Ruut', title: 'Toimitusjohtaja', img: '/ruut.avif', region: '/pohjois-savo/', regionName: 'Pohjois-Savo' },
  { name: 'Paula', img: '/paula.avif', region: '/etela-karjala/', regionName: 'Etelä-Karjala', quote: 'Aito läsnäolo on paras lääke, ja sitä annan joka päivä.' },
  { name: 'Leena', img: '/leena.webp', region: '/keski-suomi/', regionName: 'Keski-Suomi', quote: 'Omien läheisteni kautta ymmärrän, kuinka valtavan tärkeää on voida luottaa hoitajaan täysin.' },
];

export interface HomeService {
  icon: LucideIcon;
  title: string;
  short: string;
  color: string;
  colorLight: string;
  borderColor: string;
  image: string;
  imageAlt: string;
  videoId?: string;
}

export const services: HomeService[] = [
  { icon: Coffee, title: 'Seuranpito ja ystäväpalvelu', short: 'Aitoa läsnäoloa ja seuraa arkeen. Teemme asioita yhdessä ja nautimme kiireettömistä hetkistä.', color: 'var(--color-accent)', colorLight: 'rgba(230,190,186,0.18)', borderColor: '#e6beba', image: '/images/katsellaanvalokuvia.webp', imageAlt: 'Hoitaja ja asiakas katselevat yhdessä vanhoja valokuvia ja muistelevat', videoId: 'CXMxx_qO5W8' },
  { icon: Footprints, title: 'Ulkoilu ja seurustelu', short: 'Joskus tärkeintä on vain istahtaa alas kahvikupillisen ääreen ja jutella.', color: 'var(--color-secondary-dark)', colorLight: 'rgba(127,154,131,0.12)', borderColor: '#7F9A83', image: '/images/talvi_ulkoilu.webp', imageAlt: 'Turvallista seuraa vanhukselle ulkoillessa talvisessa maisemassa', videoId: 'PTeeSlVmxf4' },
  { icon: Sparkles, title: 'Kodin siisteys ja vaatehuolto', short: 'Pidämme kotisi raikkaana ja viihtyisänä.', color: 'var(--color-lavender)', colorLight: 'rgba(127,104,144,0.1)', borderColor: '#7F6890', image: '/images/siivous.webp', imageAlt: 'Famulan hoitaja siivoaa kotia huolellisesti ja kiireettömästi', videoId: '2U3Zei7Q7Z4' },
  { icon: HandHeart, title: 'Henkilökohtainen huolenpito', short: 'Avustamme päivittäisissä toimissa hienotunteisesti ja yksityisyyttäsi kunnioittaen.', color: 'var(--color-primary)', colorLight: 'rgba(8,36,52,0.08)', borderColor: '#082434', image: '/images/keskustelu.webp', imageAlt: 'Sairaanhoitaja ja asiakas keskustelevat terveydentilasta' },
  { icon: UtensilsCrossed, title: 'Ruoanlaitto ja ravitsemus', short: 'Valmistamme maistuvaa kotiruokaa yhdessä tai puolestasi.', color: 'var(--color-accent)', colorLight: 'rgba(230,190,186,0.18)', borderColor: '#e6beba', image: '/images/pilkotaanomenia.webp', imageAlt: 'Hoitaja auttaa vanhusta ruoanlaitossa kotona' },
  { icon: Music2, title: 'Iloa harrastuksista', short: 'Autamme sinua osallistumaan sinulle tärkeisiin tapahtumiin ja virkistystoimintaan.', color: 'var(--color-lavender)', colorLight: 'rgba(127,104,144,0.1)', borderColor: '#7F6890', image: '/images/kastellaankukkia.webp', imageAlt: 'Hoitaja auttaa kodin askareissa kastellen kukkia' },
  { icon: ShoppingCart, title: 'Kauppa- ja asiointiapu', short: 'Käymme puolestasi kaupassa tai lähdemme seuraksi ja tueksi asioille.', color: 'var(--color-secondary-dark)', colorLight: 'rgba(127,154,131,0.12)', borderColor: '#7F9A83', image: '/images/kauppa2.webp', imageAlt: 'Hoitaja ja ikäihminen ostoskärryjen kanssa ruokakaupassa' },
  { icon: Stethoscope, title: 'Lääke- ja sairaanhoito', short: 'Kriittinen tuki kotona asumiseen turvallisesti, ammattilaisen toteuttamana.', color: 'var(--color-primary)', colorLight: 'rgba(8,36,52,0.1)', borderColor: '#082434', image: '/images/henkilokohtainen.webp', imageAlt: 'Hoitaja auttaa ystävällisesti ja kunnioittavasti ikäihmistä pukemisessa' },
  { icon: ShieldCheck, title: 'Perushoiva ja arjen tuki', short: 'Takaamme elämänlaadun ja inhimillisen arjen, kun omat voimat alkavat iän myötä vähentyä.', color: 'var(--color-secondary-dark)', colorLight: 'rgba(127,154,131,0.12)', borderColor: '#7F9A83', image: '/images/harrastus.webp', imageAlt: 'Mukavaa yhteistä tekemistä ja harrastamista olohuoneessa' },
];
