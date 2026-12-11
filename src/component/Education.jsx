
import React from "react";

function Education() {

  const education = [
    {
      qualification: "Bachelor of computer applications",
      stream: "BCA artificial intelligence",
      institution: "s.v.science & arts degree College",
      year: "2023 - 2026",
      score: "CGPA: 8.2"
    },
    {
      qualification: "12th / PUC",
      stream: "c.e.c",
      institution: "sri venkateswara junior college",
      year: "2020 - 2022",
      score: "Percentage: 85%"
    },
    {
      qualification: "10th / SSLC",
      stream: "Secondary Education",
      institution: "sri vidyaranya em School",
      year: "2019 - 2020",
      score: "Percentage: 90%"
    }
  ];

  return (
    <section id="education" className="section">
      <h2 className="section-title">My Education</h2>

      <div className="education-container">

        {education.map((item, index) => (
          <div className="education-card" key={index}>
            <h3>{item.qualification}</h3>
            <h4>{item.stream}</h4>

            <p>{item.institution}</p>
            <p>{item.year}</p>

            <strong>{item.score}</strong>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Education;
