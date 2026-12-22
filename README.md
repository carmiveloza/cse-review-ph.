SerbisyoReview PH - Milestone 2
Contents
`index.html`: homepage and examination-level selection
`library.html`: subjects and topics for each level
`lesson.html`: lesson template, driven by URL parameters
`css/styles.css`: mobile-responsive design
`js/app.js`: browser-level selection and safe text display
`js/library.js`: library navigation
`js/lesson.js`: lesson display
`data/lessons.js`: 15 introductory lessons (editable content)
Test before upload
Extract ZIP. Open index.html, then library.html. Select Professional: Analytical appears and Clerical does not. Select Subprofessional: Clerical appears and Analytical does not. Open a lesson, return to library, refresh and verify the level stays selected. Try on a narrow browser window. The site does not require a local server.
Publish
Upload all extracted files and folders to the ROOT of the existing GitHub repository, replacing older index.html, css/styles.css and js/app.js. GitHub Pages is NOT required. Cloudflare Pages will redeploy from main. Keep `index.html` at the root, not inside a second project folder. If GitHub's web uploader will not overwrite a file, use its pencil/Edit control to replace that file's contents, or delete the old file before uploading the replacement. Preserve the correct folder paths.
Boundaries
No quizzes, scoring, user accounts or cross-device syncing yet. The level selection is saved only on the current browser/device. Lessons are original introductory examples, not CSC-issued questions or an authoritative syllabus. Review current CSC examination announcements and relevant laws before expanding the library.
