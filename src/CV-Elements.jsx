// CV.jsx

import React from "react";
import styled from "styled-components";

// ===== LAYOUT =====

const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  width: 100vw;
  min-height: 100vh;
  font-family: 'Montserrat', Arial, sans-serif;
  background: #fff;
`;

const LeftCol = styled.div`
  width: 32%;
  background: #fff;
  padding: 48px 0 0 48px;
  border-right: 2px solid #eaeaea;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 36px;
`;

const RightCol = styled.div`
  flex: 1;
  padding: 48px 0 0 48px;
  display: flex;
  flex-direction: column;
  gap: 36px;
`;

// ===== HEADER & SECTION TITLES =====

const Header = styled.h1`
  font-size: 2.1rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  margin: 0 0 0.7em 0;
`;

const Subtitle = styled.h2`
  font-size: 1.1rem;
  color: #aaa;
  font-weight: 400;
  letter-spacing: 0.15em;
  margin: 0 0 1.5em 0;
`;

const SectionTitle = styled.h3`
  font-size: 1.15rem;
  font-weight: 600;
  margin-bottom: 0.9em;
  letter-spacing: 0.06em;
`;

// ===== PERSÖNLICHES =====

const PersonalBox = styled.div`
  margin-bottom: 32px;
`;

const PersonalLine = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 1rem;
  color: #777;
  margin-bottom: 0.4em;
  line-height: 1.3;
  white-space: pre-line;
`;

const Icon = styled.span`
  font-size: 1.2em;
  min-width: 1.3em;
  text-align: center;
  line-height: 1.2;
`;

// ===== LINKS & EMAIL =====

const Link = styled.a`
  color: #333;
  text-decoration: underline;
  font-size: 1rem;
`;

// ===== SPRACHEN & FÄCHER =====

const SkillRow = styled.div`
  display: flex;
  gap: 18px;
  align-items: center;
  margin-bottom: 12px;
`;

const SkillLabel = styled.div`
  font-size: 1em;
  color: #bbb;
`;

const IconSkill = styled.img`
  width: 36px;
  height: 36px;
  margin-right: 2px;
  object-fit: contain;
`;

// ===== ERFAHRUNG =====

const ExpBlock = styled.div`
  margin-bottom: 28px;
`;

const ExpTitle = styled.div`
  font-weight: 600;
  color: #ff9900;
  font-size: 1.1em;
  font-style: italic;
`;

const ExpSubTitle = styled.div`
  color: #bbb;
  font-size: 1em;
  font-style: italic;
  margin-bottom: 0.2em;
`;

const ExpList = styled.ul`
  margin: 0.4em 0 0.7em 1.2em;
  font-size: 1em;
  color: #444;
  line-height: 1.55em;
`;

const Separator = styled.hr`
  border: none;
  border-top: 2px solid #222;
  margin: 28px 0 22px 0;
  width: 100%;
`;

// ===== EXPORT KOMPONENTEN =====

const CV = ({ children }) => <Wrapper>{children}</Wrapper>;
CV.LeftCol = LeftCol;
CV.RightCol = RightCol;
CV.Header = Header;
CV.Subtitle = Subtitle;
CV.SectionTitle = SectionTitle;
CV.PersonalBox = PersonalBox;
CV.PersonalLine = PersonalLine;
CV.Icon = Icon;
CV.Link = Link;
CV.SkillRow = SkillRow;
CV.SkillLabel = SkillLabel;
CV.IconSkill = IconSkill;
CV.ExpBlock = ExpBlock;
CV.ExpTitle = ExpTitle;
CV.ExpSubTitle = ExpSubTitle;
CV.ExpList = ExpList;

CV.Separator = Separator;


export default CV;
