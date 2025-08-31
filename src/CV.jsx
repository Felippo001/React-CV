import React from "react";


import CV from "./CV-Elements";
import jsIcon from "./icons/javascript.png"; // Beispielpfade!
import pyIcon from "./icons/python.png";
import tsIcon from "./icons/typescript.png";
import reactIcon from "./icons/react.png";
// import unityIcon from "./icons/unity.png";
import unityIcon from "./icons/javascript.png";
// import aiIcon from "./icons/ai.png";
import aiIcon from "./icons/javascript.png";

// Beispiel-Icon-Imports (ersetzen durch eigene Pfade/Bilder/SVGs)
// import jsIcon from "./icons/js.png";
// import pyIcon from "./icons/python.png";
// import tsIcon from "./icons/ts.png";
// import reactIcon from "./icons/react.png";
// import unityIcon from "./icons/unity.png";
// import aiIcon from "./icons/ai.png";
// import dbIcon from "./icons/database.png";
import dbIcon from "./icons/javascript.png";
// import blockchainIcon from "./icons/blockchain.png";
import blockchainIcon from "./icons/javascript.png";
// import seleniumIcon from "./icons/selenium.png";

export default function Lebenslauf() {
  return (
    <CV>
      {/* ======================== LINKE SPALTE ======================== */}
      <CV.LeftCol>
        <CV.Header>FELIPPO KONRAD</CV.Header>
        <CV.Subtitle>Softwareentwickler</CV.Subtitle>

        <CV.SectionTitle>PERSÖNLICHES</CV.SectionTitle>
        <CV.PersonalBox>
          <CV.PersonalLine>
            <CV.Icon>📅</CV.Icon>25.08.2002, München
          </CV.PersonalLine>
          <CV.PersonalLine>
            <CV.Icon>🏠</CV.Icon>Wendelsteinstr. 2{"\n"}85579 Neubiberg
          </CV.PersonalLine>
          <CV.PersonalLine>
            <CV.Icon>✉️</CV.Icon>felippo.konrad@gmail.com
          </CV.PersonalLine>
          <CV.PersonalLine>
            <CV.Icon>📞</CV.Icon>+49 179 4167228
          </CV.PersonalLine>
          <CV.PersonalLine>
            <CV.Icon>🌐</CV.Icon>
            <CV.Link href="https://github.com/Felippo001" target="_blank" rel="noopener noreferrer">
              Felippo001
            </CV.Link>
          </CV.PersonalLine>
        </CV.PersonalBox>
<CV.Separator />
        <CV.SectionTitle>SPRACHEN</CV.SectionTitle>
        <CV.SkillRow>
          <CV.IconSkill src={jsIcon} alt="JavaScript" />
          <CV.IconSkill src={pyIcon} alt="Python" />
          <CV.IconSkill src={tsIcon} alt="TypeScript" />
        </CV.SkillRow>
        <CV.SkillRow>
          <CV.SkillLabel>Deutsch</CV.SkillLabel>
          <CV.SkillLabel>Englisch</CV.SkillLabel>
        </CV.SkillRow>

        <CV.SectionTitle>FACHGEBIETE</CV.SectionTitle>
        <CV.SkillRow>
          <CV.IconSkill src={reactIcon} alt="React" />
          <CV.IconSkill src={unityIcon} alt="Unity" />
          <CV.IconSkill src={aiIcon} alt="AI" />
          <CV.IconSkill src={blockchainIcon} alt="Blockchain" />
          <CV.IconSkill src={dbIcon} alt="Database" />
        </CV.SkillRow>
      </CV.LeftCol>

      {/* ======================== RECHTE SPALTE ======================== */}
      <CV.RightCol>
        <CV.SectionTitle>ERFAHRUNG</CV.SectionTitle>

        {/* Aktuelle Selbstständigkeit */}
        <CV.ExpBlock>
          <CV.ExpTitle>Selbstständig - Boardnight.games</CV.ExpTitle>
          <CV.ExpSubTitle>Mai 2025 - present</CV.ExpSubTitle>
          <CV.ExpList>
            <li>Plattform für Brettspiele mit Wettkampfeinsätzen</li>
            <li>Schach mit Solana Einsätzen und Phantom Wallet Interaktionen</li>
          </CV.ExpList>
        </CV.ExpBlock>

        {/* Werkstudent CS */}
        <CV.ExpBlock>
          <CV.ExpTitle>Werkstudent - Softwareentwicklung</CV.ExpTitle>
          <CV.ExpSubTitle>April 2024 - April 2025 | Comsysto Reply (CS)</CV.ExpSubTitle>
          <CV.ExpList>
            <li>Generative AI mit OpenAI und Ollama</li>
            <li>Individuelle AI-Lösungen</li>
            <li>AWS Bedrock, ECS, CDK</li>
            <li>Migration Vercel zu AWS</li>
            <li>Vektordatenbanken</li>
            <li>Server side rendering mit NextJS</li>
          </CV.ExpList>
        </CV.ExpBlock>

        {/* Werkstudent BCXP */}
        <CV.ExpBlock>
          <CV.ExpTitle>Werkstudent - Softwareentwicklung</CV.ExpTitle>
          <CV.ExpSubTitle>Dez 2023 - März 2024 | Better Call Paul (BCXP)</CV.ExpSubTitle>
          <CV.ExpList>
            <li>Überwiegend React, Tailwind Frontend Entwicklung</li>
            <li>Android Studio App Development</li>
          </CV.ExpList>
        </CV.ExpBlock>

        {/* Anderes */}
        <CV.ExpBlock>
          <CV.ExpTitle>Anderes</CV.ExpTitle>
          <CV.ExpSubTitle>2023</CV.ExpSubTitle>
          <CV.ExpList>
            <li>Konzipierung eines Game-Launcher für Web3 Spiele</li>
            <li>Visualisierung von AI - Straßenverkehrsdaten in 3D</li>
          </CV.ExpList>
        </CV.ExpBlock>

        {/* Praktikum LMU */}
        <CV.ExpBlock>
          <CV.ExpTitle>Praktikum - LMU</CV.ExpTitle>
          <CV.ExpSubTitle>März - Aug 2023</CV.ExpSubTitle>
          <CV.ExpList>
            <li>Softwareentwicklungspraktikum - Java</li>
            <li>Multiplayer-Implementierung 'Robo Rally' im Team aus 5</li>
            <li>
              Tätigkeit bestehend aus Netzwerk, Logic und Performance, sowie
              Projektführung, Koordination und Kommunikation
            </li>
          </CV.ExpList>
        </CV.ExpBlock>

        {/* Selbstständig CRS */}
        <CV.ExpBlock>
          <CV.ExpTitle>Selbstständig, CRS</CV.ExpTitle>
          <CV.ExpSubTitle>2022 - 2023</CV.ExpSubTitle>
          <CV.ExpList>
            <li>Konzept für eine fully decentralized NFT collection</li>
            <li>Allgemeiner Standard für Runtime-Import von 3D Models</li>
          </CV.ExpList>
        </CV.ExpBlock>

        {/* ---- ZWEITE SEITE: BLOCKCHAIN ETC. ---- */}

        {/* Blockchainparty */}
        <CV.ExpBlock>
          <CV.ExpTitle>Selbstständig, Blockchainparty</CV.ExpTitle>
          <CV.ExpSubTitle>2021 - 2023</CV.ExpSubTitle>
          <CV.ExpList>
            <li>Dezentralisierung von Spielinhalten mittels Blockchain</li>
            <li>3D Gaming mit Kryptospace verbinden</li>
            <li>Vorgezeigebeispiel für Vorteile von Blockchain Integration in Spielen</li>
            <li>Skalierbare Multiplayer Server Architektur</li>
            <li>Möglichkeit für Trading von dezentralen Spielinhalten auf externen Marktplätzen</li>
            <li>Integration externer Marktplätze in virtueller 3D Spielwelt</li>
          </CV.ExpList>
        </CV.ExpBlock>

        {/* Blockchain Services */}
        <CV.ExpBlock>
          <CV.ExpTitle>Freelancer, Blockchain Services</CV.ExpTitle>
          <CV.ExpSubTitle>2020 - 2022</CV.ExpSubTitle>
          <CV.ExpList>
            <li>Extremes Community-Wachstum in 2 Monaten durch automatisierte Auktionen für NFT Handel</li>
            <li>Wallet Integration</li>
            <li>Proof-of-Ownership für Webseiten und Chatbots</li>
            <li>Sichere Trading-Plattformen durch Multi-Signature</li>
            <li>Vending machines</li>
            <li>Automatisierungsskripte für Software Blender</li>
          </CV.ExpList>
        </CV.ExpBlock>

        {/* Developer */}
        <CV.ExpBlock>
          <CV.ExpTitle>Freelancer, Developer</CV.ExpTitle>
          <CV.ExpSubTitle>2019 - 2021</CV.ExpSubTitle>
          <CV.ExpList>
            <li>Entwicklung von Chat Bots für Discord, Twitch und WhatsApp</li>
            <li>Web Scraping mit Selenium</li>
            <li>Chrome Extension Tools</li>
          </CV.ExpList>
        </CV.ExpBlock>

        {/* ====== BILDUNG ====== */}
        <CV.SectionTitle>BILDUNG</CV.SectionTitle>

        {/* Informatik Studium */}
        <CV.ExpBlock>
          <CV.ExpTitle>
            <span style={{ color: "#5A73FF", fontStyle: "italic", fontWeight: 700 }}>Informatik Studium</span>
          </CV.ExpTitle>
          <CV.ExpSubTitle>2021 - present</CV.ExpSubTitle>
          <CV.ExpList>
            <li>Informatik + Computerlinguistik Bachelor - LMU</li>
            <li>Informatik Master - LMU</li>
          </CV.ExpList>
        </CV.ExpBlock>

        {/* Abitur */}
        <CV.ExpBlock>
          <CV.ExpTitle>
            <span style={{ color: "#5A73FF", fontStyle: "italic", fontWeight: 700 }}>Abitur, München</span>
          </CV.ExpTitle>
          <CV.ExpSubTitle>2013 - 2021</CV.ExpSubTitle>
          <CV.ExpList>
            <li>Lise-Meitner-Gymnasium Unterhaching</li>
          </CV.ExpList>
        </CV.ExpBlock>
      </CV.RightCol>
    </CV>
  );
}
