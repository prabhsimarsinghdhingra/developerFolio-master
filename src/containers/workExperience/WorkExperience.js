import React, {useContext} from "react";
import "./WorkExperience.scss";
import ExperienceCard from "../../components/experienceCard/ExperienceCard";
import {industrialExperiences, clubExperiences} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function WorkExperience() {
  const {isDark} = useContext(StyleContext);
  
  const renderExperiences = (experiences, title) => {
    if (!experiences || !experiences.display || !experiences.experience || experiences.experience.length === 0) {
      return null;
    }
    
    return (
      <Fade bottom duration={1000} distance="20px">
        <div className="experience-container" id="workExperience">
          <div>
            <h1 className="experience-heading">{title}</h1>
            <div className="experience-cards-div">
              {experiences.experience.map((card, i) => {
                return (
                  <ExperienceCard
                    key={i}
                    isDark={isDark}
                    cardInfo={{
                      company: card.company,
                      desc: card.desc,
                      date: card.date,
                      companylogo: card.companylogo,
                      role: card.role,
                      descBullets: card.descBullets,
                      companyUrl: card.companyUrl
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </Fade>
    );
  };

  const hasIndustrial = industrialExperiences && industrialExperiences.display && industrialExperiences.experience && industrialExperiences.experience.length > 0;
  const hasClub = clubExperiences && clubExperiences.display && clubExperiences.experience && clubExperiences.experience.length > 0;

  if (!hasIndustrial && !hasClub) {
    return null;
  }

  return (
    <div id="experience">
      {hasIndustrial && renderExperiences(industrialExperiences, industrialExperiences.title)}
      {hasClub && renderExperiences(clubExperiences, clubExperiences.title)}
    </div>
  );
}
