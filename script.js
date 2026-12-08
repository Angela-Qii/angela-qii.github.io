
// DATE AND YEAR

const now = new Date();

const dateElement = document.getElementById('today');

if (dateElement) {
  dateElement.textContent = now.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).toUpperCase();
}

const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = now.getFullYear();
}


// ========================================
// EDIT YOUR RA STORY HERE
// ========================================

const stories = {

  leadership: {

    kicker: 'FEATURE 001 / RESIDENTIAL LEADERSHIP',

    title: 'More Than a Resident Advisor',

    body: `From September 2022 to June 2025, I worked as a Resident Advisor at the University of Washington, supporting an average of 115 residents and helping build welcoming residential communities.`,

    sections: [

      // RA SECTION 1: MY TEAMS

      {
        title: 'The Communities I Called Home',

        body: `Throughout my three years as a Resident Advisor, I had the opportunity to work within the Alder and Elm Hall residential communities. One of the most rewarding aspects of my experience was working alongside fellow Resident Advisors who brought different perspectives, personalities, and leadership styles to our team.

Together, we organized community programs, collaborated on residential initiatives, and supported one another in navigating the challenges of student leadership. Working with different communities taught me to adapt to different team dynamics, communicate effectively, and work toward a shared goal.`,

        photos: [
          {
            src: 'assets/Alder_Team.jpeg',
            title: 'My Alder Team'
          },
          {
            src: 'assets/Elm_Team_1.JPG',
            title: 'My Elm Team'
          },
          {
            src: 'assets/Elm_Team_2.JPG',
            title: 'Residential Life'
          }
        ]
      },


      // RA SECTION 2: MY RA THEME

      {
        title: 'Making a Community Feel Like Home',

        body: `For many incoming students, moving into a residence hall marks their first experience living away from home. As a Resident Advisor, I wanted to make that transition as welcoming and comfortable as possible.

At the beginning of the academic year, I designed creative floor themes, personalized door decorations, and introductory bulletin boards to bring personality into our shared living spaces. I also organized floor events where residents could create their own door decorations, express their individuality, and get to know their neighbors.

I wanted my residents to feel that their residence hall was more than just a place to sleep, but a community where they felt comfortable, represented, and connected to others.`,

        photos: [
          {
            src: 'assets/RA_Theme.jpeg',
            title: 'My RA Floor Theme'
          },
          {
            src: 'assets/RA_Theme.JPG',
            title: 'Getting to Know My Residents'
          }
        ]
      },


      // RA SECTION 3: WORKING WITH RESIDENTS

      {
        title: 'Supporting Residents Beyond Their Rooms',

        body: `Beyond community programming, a significant part of my role involved developing meaningful relationships with my residents and supporting their personal and academic development.

I facilitated one-on-one meetings to check in with residents, understand their individual needs, and provide guidance as they navigated university life. I helped connect students with campus resources, supported them through interpersonal and academic challenges, and mediated conflicts when necessary.

These conversations taught me the importance of active listening, empathy, confidentiality, and adapting my communication style to different individuals. I learned that effective leadership is also about building trust and ensuring that people feel heard and supported.`,

        photos: [

          // Add photos of your resident events here.

        ]
      },


      // RA SECTION 4: PERSONAL REFLECTION

      {
        title: 'From Residential Leadership to Human Resources',

        body: `My experience as a Resident Advisor played a significant role in shaping my interest in Human Resources. Supporting individuals, navigating interpersonal challenges, fostering community engagement, and balancing organizational policies with individual needs showed me how meaningful people-centered work can be. These are experiences and skills I hope to carry forward into my professional career.`,

        photos: []
      }

    ]

  },


  // ========================================
  // EDIT YOUR WINFO STORY HERE
  // ========================================

  winfo: {

    kicker: 'FEATURE 002 / WOMEN IN INFORMATICS',

    title: 'Creating Space for Women in Tech',

    body: `As Officer of Finance for Women in Informatics, I helped organize networking events, industry panels, and a hackathon that engaged more than 105 students. Working with fellow student leaders and corporate sponsors taught me how much planning and teamwork goes into creating meaningful opportunities for others.`,

    photos: [

      {
        src: 'assets/Winfo_Officer_Team.JPG',
        title: 'Our WINFO Officer Team',
        caption: 'Write about your experience working with the WINFO officer team here.'
      },

      {
        src: 'assets/Hackathon_Photo.JPG',
        title: 'Annual WINFO Hackathon',
        caption: 'Write about organizing the hackathon, coordinating logistics, and supporting participants here.'
      },

      {
        src: 'assets/Hackthon_Photo_2.jpeg',
        title: 'Bringing Students Together',
        caption: 'Write about bringing together 105+ students for the annual hackathon here.'
      },

      {
        src: 'assets/Hero_Cosmetics_Sponsored_Event.JPG',
        title: 'Hero Cosmetics Sponsorship',
        caption: 'Write about securing corporate sponsorships and coordinating sponsored events here.'
      },

      {
        src: 'assets/Hero_Sponsored_Social_Event.JPG',
        title: 'Sponsored Social Event',
        caption: 'Write about creating opportunities for students to connect here.'
      },

      {
        src: 'assets/IMG_6606.JPG',
        title: 'Community and Collaboration',
        caption: 'Write about this experience and the people you worked with here.'
      },

      {
        src: 'assets/Industry_Panel.jpeg',
        title: 'Industry Networking',
        caption: 'Write about connecting students with industry professionals here.'
      },

      {
        src: 'assets/Toasted_Small_Business_Live_Podcast.jpeg',
        title: 'Decoding with WINFO',
        caption: 'Write about the Toasted small business live podcast event here.'
      },

      {
        src: 'assets/WINFO_Industry_Panel.jpeg',
        title: 'WINFO Industry Panel',
        caption: 'Write about organizing industry panels and professional development opportunities here.'
      }

    ]

  }

};


// ========================================
// STORY FUNCTIONALITY
// NO NEED TO EDIT BELOW THIS LINE
// ========================================

const dialog = document.getElementById('story-dialog');
const gallery = document.getElementById('story-gallery');
const closeButton = document.getElementById('close-story');


// Create individual paragraphs

function addParagraphs(parent, body) {

  (body || '')
    .split(/\n\s*\n/)
    .filter(Boolean)
    .forEach(text => {

      const p = document.createElement('p');

      p.textContent = text.trim();

      parent.appendChild(p);

    });

}


// Create photo galleries

function addPhotos(parent, photos, grouped) {

  if (!photos || !photos.length) return;

  const grid = document.createElement('div');

  grid.className = grouped
    ? 'story-photo-grid'
    : 'story-photo-list';

  photos.forEach(photo => {

    const figure = document.createElement('figure');

    figure.className = 'gallery-item';

    const image = document.createElement('img');

    image.alt = photo.title || 'Story photograph';
    image.loading = 'lazy';

    image.addEventListener('error', () => {

      image.replaceWith(
        Object.assign(document.createElement('p'), {
          textContent: 'Photo unavailable: ' + photo.src
        })
      );

    });

    image.src = photo.src;

    const caption = document.createElement('figcaption');

    const title = document.createElement('h3');

    title.textContent = photo.title;

    caption.appendChild(title);

    addParagraphs(caption, photo.caption);

    figure.append(image, caption);

    grid.appendChild(figure);

  });

  parent.appendChild(grid);

}


// Open and populate story window

if (dialog && gallery) {

  document.querySelectorAll('[data-story]').forEach(button => {

    button.addEventListener('click', () => {

      const story = stories[button.dataset.story];

      if (!story) return;

      document.getElementById('story-kicker').textContent =
        story.kicker;

      document.getElementById('story-title').textContent =
        story.title;

      document.getElementById('story-body').textContent =
        story.body;

      gallery.replaceChildren();


      // Load individual story sections

      (story.sections || []).forEach(section => {

        const article = document.createElement('section');

        article.className = 'story-section';

        const heading = document.createElement('h3');

        heading.className = 'story-section-title';

        heading.textContent = section.title;

        article.appendChild(heading);

        addParagraphs(article, section.body);

        addPhotos(article, section.photos, true);

        gallery.appendChild(article);

      });


      // Load standalone photographs

      addPhotos(gallery, story.photos, false);


      // Open the story window

      if (!dialog.open) {
        dialog.showModal();
      }

      dialog.scrollTop = 0;

    });

  });


  // Close button

  if (closeButton) {

    closeButton.addEventListener('click', () => {
      dialog.close();
    });

  }


  // Close when clicking outside the window

  dialog.addEventListener('click', event => {

    if (event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();

    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      dialog.close();
    }

  });

}
