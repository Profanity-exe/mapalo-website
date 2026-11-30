// quests.js: a small script for the Quest Board page.
// It turns the quest type links into filters: click "Hunt" and only the Hunt quests stay visible.
// If JavaScript is turned off, the links still work as normal jump links.

// Collect the pieces of the page we need to work with
const links = document.querySelectorAll('.type-links a');   // the row of type buttons
const sections = document.querySelectorAll('.quest-type');  // the Hunt, Capture, Gather, Investigate sections

// Do the same thing for every button
links.forEach(function (link) {
    link.addEventListener('click', function (event) {
        event.preventDefault(); // stop the browser from jumping down the page

        const type = link.dataset.type; // "hunt", "capture", "gather", "investigate", or "all" (from data-type in the HTML)

        // Show a section only if "all" was clicked or its id matches the clicked type
        sections.forEach(function (section) {
            section.hidden = (type !== 'all' && section.id !== type);
        });

        // Highlight the button that was clicked
        links.forEach(function (other) {
            other.classList.remove('active');
        });
        link.classList.add('active');
    });
});
