
import React from "react";

import Lebenslauf from "./CV";
import PDFContainer from "./components/PDFContainer";
import SectionTitle from "./components/SectionTitle";
import { HalfSection, Row, Column} from "./components/Section";
import Name from "./components/Name";


import SkillLevel, { LanguageSkillLevel } from "./components/SkillLevel";

import jsIcon from "./icons/javascript.png";
import tsIcon from "./icons/typescript.png";
import javaIcon from "./icons/java.png";
import csharpIcon from "./icons/c-sharp.png";
import pythonIcon from "./icons/python.png";
import cppIcon from "./icons/c-pp.png";
import cIcon from "./icons/c.png";

import csLogo from './img/comsysto-reply.png'
import bcxpLogo from './img/bcxp-logo.jpeg'

import { Personal, PersonalIcon, PersonalText } from "./components/Personal";


import { FaLocationDot } from "react-icons/fa6";
import { FaHome } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { FaPhone } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa6";
import { Education } from "./components/Education";
import { Expertise, ExpertiseSkillLevel } from "./components/Expertise";

import { FaUnity } from "react-icons/fa";
import { FaGitAlt } from "react-icons/fa";
import { IoLogoFirebase } from "react-icons/io5";
import { GiBreakingChain } from "react-icons/gi";
import { SiOpenai } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { SiCardano } from "react-icons/si";
import { SiSolana } from "react-icons/si";
import { SiPostgresql } from "react-icons/si";
import { SiMysql } from "react-icons/si";
import { GrMysql } from "react-icons/gr";
import { IoExtensionPuzzleOutline } from "react-icons/io5";
import { FaDocker } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { Work } from "./components/Work";
import { Activity } from "./components/Activity";
import { PiCookingPot } from "react-icons/pi";
import { FaVolleyball } from "react-icons/fa6";
import { HiMiniWrenchScrewdriver } from "react-icons/hi2";
import { LuMove3D } from "react-icons/lu";
import { AiOutlineStock } from "react-icons/ai";
import { LuPiano } from "react-icons/lu";
import { IoLogoElectron } from "react-icons/io5";
import { Project } from "./components/Project";


import { MdKeyboardDoubleArrowDown } from "react-icons/md";


import boardnightSrc from './img/boardnight-logo.png'
import blockchainpartySrc from './img/blockchainparty-logo.jpeg'
import crsSrc from './img/crs.png'
import FelippoCV from "./FelippoCV";
import ExampleCV from "./ExampleCV";

export default function App(){
  return (
    <PDFContainer>
		{/* <FelippoCV /> */}
		<ExampleCV />
      
    </PDFContainer>
  )
}



// export default function App() {
//   return (
//     <CVLayout>
//       <div>
//         <Section title="Persönliches">
//           <p>Felippo Konrad</p>
//           <p>25.08.2002, München</p>
//           <p>Wendelsteinstraße 2, 85579 Neubiberg</p>
//           <p>felippo.konrad@gmail.com</p>
//           <p>+49 179 4167228</p>
//         </Section>

//         <Section title="Sprachen">
//           <LanguageBadge name="Deutsch" level="Muttersprache" />
//           <LanguageBadge name="Englisch" level="Fließend" />
//         </Section>

//         <Section title="Fachgebiete">
//           <div className="flex flex-wrap">
//             <SkillBadge>React</SkillBadge>
//             <SkillBadge>Unity</SkillBadge>
//             <SkillBadge>Three.js</SkillBadge>
//             <SkillBadge>Node.js</SkillBadge>
//           </div>
//         </Section>
//       </div>

//       <div>
//         <Section title="Erfahrung">
//           <Entry title="Selbstständig – Boardnight.games" date="Mai 2025 – present">
//             <li>Plattform für Brettspiele mit Wettkampfeinsätzen</li>
//             <li>Schach mit Solana Einsätzen und Phantom Wallet Interaktionen</li>
//           </Entry>
//           <Entry title="Werkstudent – Softwareentwicklung" subtitle="Comsysto Reply (CS)" date="Apr 2024 – Apr 2025">
//             <li>Generative AI mit OpenAI und Ollama</li>
//             <li>Migration Vercel zu AWS, AWS Bedrock, ECS, CDK</li>
//             <li>Vektordatenbanken, Server-side Rendering mit NextJS</li>
//           </Entry>
//           <Entry title="Werkstudent – Softwareentwicklung" subtitle="Better Call Paul (BCXP)" date="Dez 2023 – März 2024">
//             <li>React und Tailwind Frontend Entwicklung</li>
//             <li>Android Studio App Development</li>
//           </Entry>
//           <Entry title="Anderes" date="2023">
//             <li>Game-Launcher für Web3-Spiele</li>
//             <li>Visualisierung von AI-Straßenverkehrsdaten in 3D</li>
//           </Entry>
//           <Entry title="Praktikum – LMU" date="März – Aug 2023">
//             <li>Softwareentwicklungspraktikum mit Java</li>
//             <li>‘Robo Rally’ Multiplayer-Implementierung</li>
//             <li>Netzwerk, Logic, Projektführung, Koordination</li>
//           </Entry>
//         </Section>

//         <Section title="Bildung">
//           <Entry title="Informatik Studium" date="2021 – present">
//             <li>Informatik + Computerlinguistik Bachelor - LMU</li>
//             <li>Informatik Master - LMU</li>
//           </Entry>
//           <Entry title="Abitur, München" date="2013 – 2021">
//             <li>Lise-Meitner-Gymnasium Unterhaching</li>
//           </Entry>
//         </Section>
//       </div>
//     </CVLayout>
//   );
// }
