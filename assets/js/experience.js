let experiences = [
  {
    icon: "uil uil-server",
    expDate: "Jan 2026 - Present",
    expTitle: "Backend Developer",
    expCompany: "SuperShyft (Formerly Fitnastic)",
    expSkills: ["FastAPI", "PostgreSQL", "System Design", "API Development"],
    expLists: [
      "Designed and developed scalable REST APIs using FastAPI for core business workflows.",
      "Architected modular backend structure.",
      "Collaborated with frontend and product teams to translate business requirements into robust backend solutions."
    ],
  },
  {
    icon: "uil uil-processor",
    expDate: "Aug 2025 - Present",
    expTitle: "AI Engineer",
    expCompany: "CodimAi",
    expSkills: ["GenAI", "Communication", "Leadership", "Automation"],
    expLists: [
      "Led AI-driven projects, ensuring alignment with business goals.",
      "Managed cross-functional teams, overseeing project development and execution.",
      "Collaborated with clients to deliver tailored AI solutions and ensure satisfaction.",
    ],
  },
  {
    icon: "uil uil-chart-bar",
    expDate: "Dec 2024 - Jan 2025",
    expTitle: "Data Analytics Internship",
    expCompany: "Tekkybench",
    expSkills: ["Python", "Numpy", "Pandas", "PowerBI"],
    expLists: [
      "Analyzed large datasets to uncover trends and insights.",
      "Performed data cleaning, preprocessing, and visualization using Python and SQL.",
      "Created interactive dashboards and reports to present key metrics and business insights.",
      "Worked with cross-functional teams to interpret data and provide actionable recommendations.",
    ],
  },
  {
    icon: "uil uil-brain",
    expDate: "Jun 2024 - July 2024",
    expTitle: "Machine Learning Internship",
    expCompany: "Codsoft",
    expSkills: ["NLP", "EDA", "Model Building"],
    expLists: [
      "Developed an NLP model for Movie Genre Classification.",
      "Built a machine learning model for Credit Card Fraud Detection.",
      "Implemented a Customer Churn Prediction model.",
      "Created a Spam SMS Detection system using NLP.",
    ],
  },
  {
    icon: "uil uil-award",
    expDate: "Feb 2024",
    expTitle: "Kaggle Competition",
    expCompany: "Kaggle",
    expSkills: ["Machine Learning", "Deep Learning", "MLP"],
    expLists: [
      `Achieved 3rd place in Kaggle's <a target="_blank" href="https://www.kaggle.com/competitions/yamunas-odyssey-a-dream-to-conquer-iit-jammu/leaderboard">Yamuna's Odyssey</a> competition`,
      "Utilizing a Multi-Layer Perceptron (MLP) model to predict student success in competitive exams",
      "Achieved 3rd place with 97.2% Accuracy.",
    ],
  },
];

const expTimeline = document.getElementById("expTimeline");

for (let i = 0; i < experiences.length; i++) {
  expTimeline.innerHTML += `
        <div class="exp-item">
            <div class="exp-icon">
                <i class="${experiences[i].icon}"></i>
            </div>
            <div class="exp-content">
                <span class="exp-date">${experiences[i].expDate}</span>
                <h3>${experiences[i].expTitle}</h3>
                <span class="exp-company">${experiences[i].expCompany}</span>
                <div class="exp-skills">
                    ${experiences[i].expSkills
                      .map((skill) => `<span>${skill}</span>`)
                      .join("")}
                </div>
                <ul class="exp-list">
                    ${experiences[i].expLists
                      .map((list) => `<li>${list}</li>`)
                      .join("")}
                </ul>
            </div>
        </div>
    `;
}
