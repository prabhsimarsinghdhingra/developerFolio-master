import React, {useContext} from "react";
import "./Achievement.scss";
import AchievementCard from "../../components/achievementCard/AchievementCard";
import {achievementSection} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
export default function Achievement() {
  const {isDark} = useContext(StyleContext);
  if (!achievementSection.display) {
    return null;
  }
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="achievements">
        <div className="achievement-main-div">
          <div className="achievement-header">
            <h1
              className={
                isDark
                  ? "dark-mode heading achievement-heading"
                  : "heading achievement-heading"
              }
            >
              {"Achievements"}
            </h1>
            <p
              className={
                isDark
                  ? "dark-mode subTitle achievement-subtitle"
                  : "subTitle achievement-subtitle"
              }
            >
              {"Notable awards, patents, and open source contributions"}
            </p>
          </div>
          <div className="achievement-cards-div">
            {achievementSection.achievementsCards.map((card, i) => (
              <AchievementCard
                key={"achievement-" + i}
                isDark={isDark}
                cardInfo={{
                  title: card.title,
                  description: card.subtitle,
                  image: card.image,
                  imageAlt: card.imageAlt,
                  footer: card.footerLink
                }}
              />
            ))}
          </div>
          {achievementSection.certifications && achievementSection.certifications.length > 0 && (
            <>
              <h2 className={isDark ? "dark-mode heading achievement-heading" : "heading achievement-heading"} style={{marginTop: '2rem', fontSize: '2rem'}}>Certifications</h2>
              <p className={isDark ? "dark-mode subTitle achievement-subtitle" : "subTitle achievement-subtitle"} style={{marginBottom: '2rem', fontSize: '1.1rem'}}>
                Professional Certifications and Academic Achievements that showcase my expertise in technology and research!
              </p>
              <div className="achievement-cards-div">
                {achievementSection.certifications.map((cert, i) => (
                  <AchievementCard
                    key={"certification-" + i}
                    isDark={isDark}
                    cardInfo={{
                      title: cert.title,
                      description: cert.subtitle,
                      image: cert.image,
                      imageAlt: cert.imageAlt,
                      footer: cert.footerLink
                    }}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </Fade>
  );
}
