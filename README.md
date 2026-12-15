Responsive Portfolio Website

A portfolio website that adapts to desktop, tablet and mobile screens, with a menu button on small screens.

Task Steps
Step	Where it is done
1. Design layout for desktop	style.css, the default styles: sticky header, two-column hero and about sections, 3-column skills grid, 4-column project grid
2. Add media queries for tablets/mobile	style.css: @media (max-width: 900px) for tablets and @media (max-width: 600px) for phones
3. Implement navigation toggle for mobile	index.html has the menu button, style.css shows it on phones, and script.js opens and closes the menu

Layouts
Screen	Width	Hero and About	Skills	Projects	Navigation
Desktop	above 900px	2 columns	3 columns	4 columns	Links in the header
Tablet	601px to 900px	1 column	2 columns	2 columns	Links in the header
Mobile	600px and below	1 column	1 column	1 column	Menu button

How the Mobile Menu Works
On phones, the <button class="nav-toggle"> is shown and the links are hidden.
Pressing the button adds the class open to the menu list, so the links appear. The button text changes between Menu and Close, and the three-line icon turns into an X.
The button keeps aria-expanded set to true or false, so screen readers know whether the menu is open.
The menu closes when you choose a link, press Escape, click outside the header, or make the window wider.
If JavaScript is turned off, the links stay visible, so the site still works.

Features
Responsive layout built with CSS Grid and Flexbox
Sticky header
Accessible menu button (works with the keyboard)
Skip link, focus outlines, and descriptive alt text
All text meets WCAG AA contrast
Pictures are embedded in index.html, so no image files are needed

Project Structure
responsive-portfolio/
-index.html
-style.css
-script.js
-README.md

How to Run
Download or clone this repository.
Keep index.html, style.css and script.js in the same folder.
Open index.html in a browser, and make the window narrower to see the layout change.

Technologies Used
HTML5
CSS3 (CSS Grid, Flexbox, media queries)
JavaScript (only for the mobile menu)
