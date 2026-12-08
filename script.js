
// DATE AND YEAR

const now = new Date();

const dateElement = document.getElementById("today");

if (dateElement) {
  dateElement.textContent = now.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).toUpperCase();
}

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = now.getFullYear();
}


// MAIN LEADERSHIP STORIES

const stories = {

  leadership: {
    kicker: "FEATURE 001 / RESIDENTIAL LEADERSHIP",

    title: "More Than a Resident Advisor",

    body: "During my time as a Resident Advisor at the University of Washington, I supported a community of 115 residents, coordinated programs, and helped students navigate academic and interpersonal challenges. The role taught me to listen carefully, build trust, and balance empathy with responsibility."
  },

  winfo: {
    kicker: "FEATURE 002 / WOMEN IN INFORMATICS",

    title: "Creating Space for Women in Tech",

    body: "As Officer of Finance for Women in Informatics, I helped organize networking events, industry panels, and a hackathon that engaged more than 105 students. Working with fellow student leaders and corporate sponsors taught me how much planning and teamwork goes into creating meaningful opportunities for others."
  }

};


// LEADERSHIP PHOTOGRAPHS AND CAPTIONS

const storyPhotos = {

  // RESIDENT ADVISOR PHOTOS

  leadership: [

    {
      src: "assets/Alder_Team.jpeg",
      title: "My Alder Team",
      caption: "Write about your experience working with the Alder team here."
    },

    {
      src: "assets/Elm_Team_1.JPG",
      title: "My Elm Team",
      caption: "Write about your favorite memories with the Elm team here."
    },

    {
      src: "assets/Elm_Team_2.JPG",
      title: "Residential Life",
      caption: "Write about teamwork and your experience as a Resident Advisor here."
    },

    {
      src: "assets/RA_Theme.jpeg",
      title: "Building a Welcoming Community",
      caption: "Write about your creative door decorations and community-building efforts here."
    },

    {
      src: "assets/RA_Theme.JPG",
      title: "Getting to Know My Residents",
      caption: "Write about your RA introduction board and connecting with residents here."
    }

  ],


  // WOMEN IN INFORMATICS PHOTOS

  winfo: [

    {
      src: "assets/Winfo_Officer_Team.JPG",
      title: "Our WINFO Officer Team",
      caption: "Write about your experience working with the WINFO officer team here."
    },

    {
      src: "assets/Hackathon_Photo.JPG",
      title: "Annual WINFO Hackathon",
      caption: "Write about organizing the hackathon, coordinating logistics, and supporting participants here."
    },

    {
      src: "assets/Hackthon_Photo_2.jpeg",
      title: "Bringing Students Together",
      caption: "Write about bringing together 105+ students for the annual hackathon here."
    },

    {
      src: "assets/Hero_Cosmetics_Sponsored_Event.JPG",
      title: "Hero Cosmetics Sponsorship",
      caption: "Write about securing corporate sponsorships and coordinating sponsored events here."
    },

    {
      src: "assets/Hero_Sponsored_Social_Event.JPG",
      title: "Sponsored Social Event",
      caption: "Write about creating opportunities for students to connect here."
    },

    {
      src: "assets/IMG_6606.JPG",
      title: "Community and Collaboration",
      caption: "Write about this experience and the people you worked with here."
    },

    {
      src: "assets/Industry_Panel.jpeg",
      title: "Industry Networking",
      caption: "Write about connecting students with industry professionals here."
    },

    {
      src: "assets/Toasted_Small_Business_Live_Podcast.jpeg",
      title: "Decoding with WINFO",
      caption: "Write about the Toasted small business live podcast event here."
    },

    {
      src: "assets/WINFO_Industry_Panel.jpeg",
      title: "WINFO Industry Panel",
      caption: "Write about organizing industry panels and professional development opportunities here."
    }

  ]

};


// INTERACTIVE STORY WINDOW AND PHOTO GALLERY

const dialog = document.getElementById("story-dialog");
const gallery = document.getElementById("story-gallery");
const closeButton = document.getElementById("close-story");

if (dialog) {

  document.querySelectorAll("[data-story]").forEach(button => {

    button.addEventListener("click", () => {

      const storyKey = button.dataset.story;
      const story = stories[storyKey];
      const photos = storyPhotos[storyKey] || [];

      if (!story) return;


      // LOAD MAIN STORY TEXT

      document.getElementById("story-kicker").textContent =
        story.kicker;

      document.getElementById("story-title").textContent =
        story.title;

      document.getElementById("story-body").textContent =
        story.body;


      // LOAD PHOTO GALLERY

      if (gallery) {

        // Remove photos from the previous story

        gallery.replaceChildren();

        photos.forEach(photo => {

          // Create photograph container

          const figure = document.createElement("figure");
          figure.className = "gallery-item";


          // Create photograph

          const image = document.createElement("img");

          image.src = photo.src;
          image.alt = photo.title;
          image.loading = "lazy";


          // Handle missing photographs

          image.addEventListener("error", () => {
            image.hidden = true;
          });


          // Create caption container

          const caption = document.createElement("figcaption");


          // Create photograph title

          const title = document.createElement("h3");
          title.textContent = photo.title;


          // Create photograph description

          const paragraph = document.createElement("p");
          paragraph.textContent = photo.caption;


          // Assemble photograph and caption

          caption.append(title, paragraph);
          figure.append(image, caption);
          gallery.appendChild(figure);

        });

      }


      // OPEN STORY WINDOW

      if (!dialog.open) {
        dialog.showModal();
      }

      // Start at the top of each story

      dialog.scrollTop = 0;

    });

  });


  // CLOSE STORY USING THE X BUTTON

  if (closeButton) {

    closeButton.addEventListener("click", () => {
      dialog.close();
    });

  }


  // CLOSE STORY WHEN CLICKING OUTSIDE

  dialog.addEventListener("click", event => {

    if (event.target === dialog) {

      const rect = dialog.getBoundingClientRect();

      const clickedOutside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (clickedOutside) {
        dialog.close();
      }

    }

  });

}
