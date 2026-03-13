let projects = [
  {
    title: "Swiggy Delivery Time Prediction",
    description:
      "An end-to-end ML project that predicts food delivery time (in minutes) using a Stacking Regressor, with a DVC pipeline.",
    category: "machine learning",
    image_link: "./assets/projects/swiggy-delivery-time-prediction.png",
    github_link: "https://github.com/pxxthik/Swiggy-Delivery-Time-Prediction",
    video_link: "./assets/projects/Swiggy-Project.webm",
    website_link: "https://fooddeliverytimeprediction.pythonanywhere.com",
    date: "11 March 2025",
  },
  {
    title: "Athletes Performance Analysis",
    description:
      "Interactive Dashboard for Analyzing Olympic Athlete Performance Trends",
    category: "analysis",
    image_link: "./assets/projects/athlete-analysis.jpg",
    github_link: "https://github.com/pxxthik/Olympics-Athletes-Performance",
    video_link: "./assets/projects/OlympicAthleteThumbnailVideo.webm",
    website_link: "https://pxxthik-olympics-athletes-performance.hf.space/",
    date: "17 December 2024",
  },
  {
    title: "Real Estate Data Science Application",
    description:
      "Get instant price estimates using our AI-powered valuation tool 🤖",
    category: "machine learning",
    image_link: "./assets/projects/house-with-garden.jpg",
    video_link: "./assets/projects/Real Estate Data Science Application.webm",
    github_link: "https://github.com/pxxthik/Real-Estate-Data-Science",
    website_link: "https://pxxthik-capstone-real-estate.hf.space/",
    date: "20 April 2024",
  },
  {
    title: "TV Shows Analysis",
    description:
      "Analyzing TV shows, revealing viewer insights and market trends.",
    category: "analysis",
    image_link: "./assets/projects/tvshowsproj.jpg",
    github_link: "https://github.com/pxxthik/TV-Shows-Analysis",
    website_link: "https://tvshows.streamlit.app/",
    date: "12 Nov 2023",
  },
  {
    title: "Book Recommender System",
    description:
      "Book recommender with Collaborative Filtering & Nearest Neighbors.",
    category: "recommender",
    image_link: "./assets/projects/bookrecproj.jpg",
    github_link: "https://github.com/pxxthik/Book-Recommender-System",
    website_link: "https://book-recommender-cf.streamlit.app/",
    date: "4 Oct 2023",
  },
];

let project_container = document.getElementById("project_container");
let currentVideoIndex = 0;

// Function to play the next video in sequence
function playNextVideo() {
  // Find the next project with a video
  while (currentVideoIndex < projects.length && !projects[currentVideoIndex].video_link) {
    currentVideoIndex++;
  }
  
  if (currentVideoIndex < projects.length) {
    const videoElement = document.querySelector(`#video-${currentVideoIndex}`);
    if (videoElement) {
      videoElement.play();
    }
  }
}

// Generate the HTML for all projects
for (let i = 0; i < projects.length; i++) {
  project_container.innerHTML += `
  <div class="proj-card-v2">
      <div class="proj-header-v2">
          <h3 class="proj-title-v2">${projects[i].title}</h3>
      </div>
      <div class="proj-image-container">
        ${
          projects[i].video_link
            ? `
        <video class="proj-image-v2" 
               id="video-${i}"
               src="${projects[i].video_link}" 
               poster="${projects[i].image_link}"
               muted 
               onended="this.style.display='none'; this.nextElementSibling.style.display='block'; currentVideoIndex++; playNextVideo();">
        </video>
        <img src="${projects[i].image_link}" 
             alt="${projects[i].title}" 
             class="proj-image-v2" 
             style="display:none;">`
            : `<img src="${projects[i].image_link}" alt="${projects[i].title}" class="proj-image-v2">`
        }
      </div>
      <div class="proj-body-v2">
          <p class="proj-desc-v2">${projects[i].description}</p>
          <div class="proj-footer-v2">
              <div class="proj-meta">
                  <span><i class="uil uil-calendar-alt"></i> ${
                    projects[i].date
                  }</span>
              </div>
              <div class="proj-links-v2">
                  <a href="${projects[i].github_link}" class="proj-link-v2">
                      <i class="uil uil-code-branch"></i>
                  </a>
                  <a href="${
                    projects[i].website_link
                  }" target="_blank" class="proj-link-v2">
                      <i class="uil uil-external-link-alt"></i>
                  </a>
              </div>
          </div>
      </div>
  </div>`;
}

// Start playing the first video
playNextVideo();
