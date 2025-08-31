import React from "react";

import Lebenslauf from "./CV";
import PDFContainer from "./components/PDFContainer";
import SectionTitle from "./components/SectionTitle";
import { HalfSection, Row, Column } from "./components/Section";
import Name from "./components/Name";

import SkillLevel, { LanguageSkillLevel } from "./components/SkillLevel";

import jsIcon from "./icons/javascript.png";
import tsIcon from "./icons/typescript.png";
import javaIcon from "./icons/java.png";
import csharpIcon from "./icons/c-sharp.png";
import pythonIcon from "./icons/python.png";
import cppIcon from "./icons/c-pp.png";
import cIcon from "./icons/c.png";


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

export default function ExampleCV() {
  return (
      <Column>
        <Row>
          <HalfSection>
            <Column>
              <Name
                name={"ALEX BEISPIEL"}
                position={"Softwareentwickler:in"}
                description={
                    "Neugierig, lösungsorientiert, pragmatisch, autodidaktisch, proaktiv, teamfähig, verantwortungsbewusst, anpassungsfähig, qualitätsfokussiert"
                }
            />


              <SectionTitle>PERSÖNLICH</SectionTitle>
              <Column className={"gap-[20px]"}>
                <Personal>
                  <PersonalIcon>
                    <IoIosMail />
                  </PersonalIcon>
                  <PersonalText>
                    <a href="mailto:alex.example@example.com">
                      <u>alex.example@example.com</u>
                    </a>
                  </PersonalText>
                </Personal>
                <Personal>
                  <PersonalIcon>
                    <FaPhone fontSize={"26px"} style={{ translate: "2px 0px" }} />
                  </PersonalIcon>
                  <PersonalText>
                    <a href="tel:+49 170 0000000">+49 170 0000000</a>
                  </PersonalText>
                </Personal>
                <Personal>
                  <PersonalIcon>
                    <FaGithub />
                  </PersonalIcon>
                  <PersonalText>
                    <a target="_blank" href="https://github.com/example-user" rel="noreferrer">
                      <u>example-user</u>
                    </a>
                  </PersonalText>
                </Personal>
                <Personal>
                  <PersonalIcon>
                    <FaLocationDot />
                  </PersonalIcon>
                  <PersonalText>01.01.20XX, Beispielstadt</PersonalText>
                </Personal>
                <Personal>
                  <PersonalIcon>
                    <FaHome />
                  </PersonalIcon>
                  <PersonalText>Musterstraße 1<br />12345 Beispielstadt</PersonalText>
                </Personal>
              </Column>

              <SectionTitle>BILDUNG</SectionTitle>
              <Column className="gap-[20px]">
                <Education
                  title={<>Informatik M. Sc.</>}
                  time={<>20XX–20YY</>}
                  info={
                    <>
                      <div>Masterstudium Informatik</div>
                      <div>Universität Musterstadt</div>
                    </>
                  }
                />
                <Education
                  title={<>Informatik B. Sc.</>}
                  time={<>20WW–20XX</>}
                  info={
                    <>
                      <div>Bachelor Informatik</div>
                      <div>Universität Musterstadt</div>
                    </>
                  }
                />
                <Education
                  title={<>Allgemeine Hochschulreife</>}
                  time={<>20TT–20WW</>}
                  info={<div>Muster-Gymnasium</div>}
                />
              </Column>
            </Column>
          </HalfSection>

          <HalfSection>
            <Column>
              <SectionTitle>SPRACHEN</SectionTitle>
              <Column className="gap-4">
                <Row className={"justify-start"}>
                  <SkillLevel percent={90} icon={<img src={jsIcon} />} />
                  <SkillLevel percent={85} icon={<img src={tsIcon} />} />
                  <SkillLevel percent={60} icon={<img style={{ scale: "1.15" }} src={csharpIcon} />} />
                  <SkillLevel percent={70} icon={<img src={javaIcon} />} />
                </Row>
                <Row className={"justify-start"}>
                  <SkillLevel percent={65} icon={<img src={pythonIcon} />} />
                  <SkillLevel percent={30} icon={<img style={{ scale: "1.1" }} src={cIcon} />} />
                </Row>

                <Row className="justify-center px-5">
                  <LanguageSkillLevel language="Deutsch" percent={100} />
                  <LanguageSkillLevel language="Englisch" percent={85} />
                  <LanguageSkillLevel language="Italienisch" percent={10} />
                </Row>
              </Column>

              <SectionTitle>FACHGEBIETE</SectionTitle>
              <Column className="gap-3 px-4">
                <Expertise icon={<FaReact />} percent={90} description={<>React – Entwicklung in JS / TS</>} />
                <Expertise icon={<IoLogoFirebase />} percent={80} description={<>Firebase – Google Cloud</>} />
                <Expertise icon={<FaAws />} percent={60} description={<>AWS (CDK) – Cloud</>} />
                <Expertise icon={<FaGitAlt />} percent={75} description={<>Git – GitHub – CI/CD</>} />
                <Expertise icon={<SiOpenai />} percent={80} description={<>AI – LLMs – Prompting</>} />
                <Expertise icon={<GiBreakingChain />} percent={70} description={<>Blockchain Technologien</>} />
                <Expertise icon={<FaDocker />} percent={55} description={<>Container – Docker / Podman</>} />
                <Expertise icon={<RiTailwindCssFill />} percent={75} description={<>Tailwind – CSS</>} />
                <Row className="justify-start gap-5">
                  <ExpertiseSkillLevel icon={<IoLogoElectron />} percent={70} />
                  <ExpertiseSkillLevel icon={<FaUnity />} percent={60} />
                  <ExpertiseSkillLevel icon={<GrMysql />} percent={55} />
                  <ExpertiseSkillLevel icon={<SiCardano />} percent={60} />
                  <ExpertiseSkillLevel icon={<SiSolana />} percent={50} />
                </Row>
              </Column>
            </Column>
          </HalfSection>
        </Row>

        <Column>
          <SectionTitle>
            <Row className="justify-around">
              <MdKeyboardDoubleArrowDown />
              <MdKeyboardDoubleArrowDown />
            </Row>
          </SectionTitle>
                  <br/>
          <SectionTitle>Projekte</SectionTitle>
          <Column>
            <Project
              name={"ChatAssist Pro"}
              company={"(Beispiel AG)"}
              timeline={"20XX–20YY"}
              info={
                <>
                  <div>‣ Interner KI-Chat für Dokumente & Suche</div>
                  <div>‣ Individuelle Features zur Prozessautomatisierung</div>
                  <div>‣ Fokus auf Qualität, Stabilität und Datenschutz</div>
                </>
              }
            />
            <Project
              name={"playboard.app"}
              company={"(Selbstständig)"}
              status={"(eingestellt)"}
              timeline={"20YY"}
              info={
                <>
                  <div>‣ Plattform für kompetitive Brettspiele</div>
                  <div>‣ Prototyp in 2 Monaten: React, TypeScript, Firebase</div>
                  <div>‣ Features: Matchmaking, Wallet-Integration, Cloud-Deployment</div>
                  <div>‣ Nach Prototyp-Launch eingestellt – Konzept neu bewertet</div>
                  <div>‣ Learnings: Regulatorik, Marktanalyse, Validierung</div>
                </>
              }
              // logo={<div style={{height: "60px"}} className="rounded-md bg-gray-200" />}
            />
            <Project
              name={"DecentRacers"}
              company={"(Selbstständig)"}
              status={"(beendet)"}
              timeline={"20XX–20YY"}
              info={
                <>
                  <div>‣ Konzept für dezentral verwaltete NFT-Assets</div>
                  <div>‣ Standard für Runtime-Import von 3D-Modellen</div>
                </>
              }
              // logo={<div style={{height: "60px"}} className="rounded-md bg-gray-200" />}
            />
            <Project
              name={"ChainParty.games"}
              company={"(Selbstständig)"}
              status={"(beendet)"}
              timeline={"20XX–20YY"}
              info={
                <>
                  <div>‣ Dezentralisierte Spielinhalte via Tokens</div>
                  <div>‣ Integration externer Marktplätze in Multiplayer-Welten</div>
                  <div>‣ Dynamischer Import von .fbx/.glb inkl. Animation</div>
                  <div>‣ Skalierbare Multiplayer-Architektur</div>
                  <div>‣ Unity WebGL Proof-of-Concept</div>
                </>
              }
              // logo={<div style={{height: "60px"}} className="rounded-md bg-gray-200" />}
            />
            <Project
              name={"TrafficViz"}
              company={"(Startup)"}
              timeline={"20YY"}
              info={
                <>
                  <div>‣ Visualisierung von KI-Straßenverkehrsdaten</div>
                  <div>‣ Unfall-Rekonstruktion & -Analyse</div>
                  <div>‣ Unity WebGL Prototyp</div>
                </>
              }
            />
          </Column>
        </Column>

        <Row>
          <HalfSection className="w-[70%]">
            <SectionTitle>Berufserfahrung</SectionTitle>
            <Column className="mt-[10mm]">
              <Work
                jobType={"Werkstudent"}
                title={"SOFTWAREENTWICKLER"}
                company={"Beispiel AG"}
                time={"20XX–20YY"}
                // logo={<div className="w-16 h-16 bg-gray-200 rounded" />}
                info={
                  <>
                    <div>‣ Weiterentwicklung interner <b>KI-Chat-Lösung</b></div>
                    <div>‣ Entwicklung mit <b>Next.js</b> und <b>LangChain</b></div>
                    <div>‣ Features: Bildbearbeitung, Websuche, Datei-Uploads, Agenten</div>
                    <div>‣ Optimierung von <b>UI/UX</b></div>
                    <div>‣ Migration Hosting von <b>Vercel → AWS ECS</b></div>
                    <div>‣ <b>Infrastructure as Code</b> mit <b>AWS CDK</b></div>
                    <div>‣ Interne Metrik-Analyse mit Dashboarding</div>
                    <div>‣ Evaluierung neuer Cloud-Services</div>
                  </>
                }
              />
              <Work
                title={"SOFTWAREENTWICKLER"}
                jobType={"Werkstudent"}
                company={"Beispiel Labs"}
                time={"20WW–20XX"}
                // logo={<div className="w-16 h-16 bg-gray-200 rounded" />}
                info={
                  <>
                    <div>‣ Entwicklung eines <b>Modulsystems</b> für Robotik-Plattform</div>
                    <div>‣ Redesign & Weiterentwicklung eines internen Tools</div>
                    <div>‣ App-Entwicklung mit <b>Android Studio</b></div>
                    <div>‣ Frontend mit <b>React &amp; Tailwind</b></div>
                  </>
                }
              />
              <Work
                jobType={"Selbstständig"}
                company={"—"}
                title={"SOFTWAREENTWICKLER – WEB3/TOOLS"}
                time={"20TT–20WW"}
                info={
                  <>
                    <div>‣ Konzeption & Entwicklung eigener Projekte End-to-End</div>
                    <div className="italic">→ Details unter „PROJEKTE“</div>
                  </>
                }
              />
            </Column>
          </HalfSection>

          <HalfSection className="w-[30%]">
            <SectionTitle>Freizeit</SectionTitle>
            <Column className="mt-[10mm]">
              <Activity icon={<FaVolleyball />} text={"Sport"} />
              <Activity icon={<LuPiano />} text={"Klavier"} />
              <Activity icon={<PiCookingPot />} text={"Kochen"} />
              <Activity icon={<HiMiniWrenchScrewdriver />} text={"Fahrzeugtechnik"} />
              <Activity icon={<AiOutlineStock />} text={"Investment"} />
              <Activity icon={<LuMove3D />} text={"3D-CAD Design"} />
            </Column>
          </HalfSection>
        </Row>
      </Column>
  );
}

