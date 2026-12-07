# Between Here and Home — Project B
Angsar Zhanke · Creative Coding Lab · Fall 2026

## Concept
A digital time capsule addressed to 3026. Home is represented as a constellation of personal memories rather than a fixed geographical point. Visitors can change their home country and current location, create memories, and arrange them into a visual archive.

## Interaction
Select a star to read its story. Use the Star Studio to create or edit its title, narrative, category, color, size and position. Drag stars directly across the sky. Nearby stars form connections. Enable sound to hear notes determined by horizontal position. Export or import a JSON capsule.

## Implementation
HTML, CSS, JavaScript, p5.js 1.11.3 and Web Audio API. The p5.js sketch uses setup(), draw(), a MemoryStar class, normalized coordinates, seeded background particles, animated glow and proximity-based connections. Pointer events support dragging and the HTML memory archive provides keyboard-accessible selection. Browser localStorage preserves the constellation; JSON export provides a portable snapshot, not a guarantee of preservation for 1,000 years.

## Presentation
https://yumzo.github.io/prjA/project-b/

## Reflection prompts
Before submitting the final documentation, add your own account of the design process, user testing, references and what you learned. Disclose AI assistance as required by the course.
