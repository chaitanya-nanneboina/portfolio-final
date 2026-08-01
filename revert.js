const fs = require('fs');

// Revert index.html
let html = fs.readFileSync('index.html', 'utf8');

html = html.replace(/<div class="project-image-container">\\s*<img src="projects\\/motherly\\/motherly main.png" alt="Motherly Project" class="project-card-img">\\s*<\\/div>\\s*<div class="project-info">\\s*<h3>Motherly - Maternal Health Platform<\\/h3>\\s*<p>Motherly is an all-in-one maternal care platform that simplifies pregnancy, childbirth, and early parenting with trusted healthcare services in one place.<\\/p>\\s*<\\/div>/g, 
`<div class="project-card-image">
                            <img src="projects/motherly/motherly main.png" alt="Motherly Project" class="project-card-img">
                            <div class="project-overlay">
                                <h3>Motherly - Maternal Health Platform</h3>
                                <p>Motherly is an all-in-one maternal care platform that simplifies pregnancy, childbirth, and early parenting with trusted healthcare services in one place.</p>
                            </div>
                        </div>`);

html = html.replace(/<div class="project-image-container">\\s*<img src="projects\\/lead101\\/lead 101 main.png" alt="Lead 101 Project" class="project-card-img">\\s*<\\/div>\\s*<div class="project-info">\\s*<h3>Lead 101 - CRM web application<\\/h3>\\s*<p>Lead101 is a modern admissions CRM that streamlines student enquiries, admissions, and team collaboration through one intuitive platform.<\\/p>\\s*<\\/div>/g,
`<div class="project-card-image">
                            <img src="projects/lead101/lead 101 main.png" alt="Lead 101 Project" class="project-card-img">
                            <div class="project-overlay">
                                <h3>Lead 101 - CRM web application</h3>
                                <p>Lead101 is a modern admissions CRM that streamlines student enquiries, admissions, and team collaboration through one intuitive platform.</p>
                            </div>
                        </div>`);

html = html.replace(/<div class="project-image-container placeholder-project">\\s*<div class="placeholder-text">Project 3<\\/div>\\s*<\\/div>\\s*<div class="project-info">\\s*<h3>Coming Soon<\\/h3>\\s*<p>Details about this project are currently being updated.<\\/p>\\s*<\\/div>/g,
`<div class="project-card-image placeholder-project">
                                <div class="placeholder-text">Project 3</div>
                            </div>`);

html = html.replace(/<div class="project-image-container placeholder-project">\\s*<div class="placeholder-text">Project 4<\\/div>\\s*<\\/div>\\s*<div class="project-info">\\s*<h3>Coming Soon<\\/h3>\\s*<p>Details about this project are currently being updated.<\\/p>\\s*<\\/div>/g,
`<div class="project-card-image placeholder-project">
                                <div class="placeholder-text">Project 4</div>
                            </div>`);

fs.writeFileSync('index.html', html);

// Revert styles.css
let css = fs.readFileSync('styles.css', 'utf8');

const newCSS = `.project-card {
    background-color: var(--card-bg);
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 3.5rem;
    transition: transform 0.6s cubic-bezier(0.2, 1, 0.2, 1), box-shadow 0.6s cubic-bezier(0.2, 1, 0.2, 1), background-color 0.2s;
    cursor: pointer;
    border: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    will-change: transform, box-shadow;
}

.project-card:nth-child(even) {
    flex-direction: row-reverse;
}

.project-card:hover {
    transform: scale(1.02);
    background-color: var(--card-hover);
    box-shadow: 0 15px 35px rgba(0,0,0,0.4);
}

.project-image-container {
    flex: 1.2;
    height: 400px;
    background-color: #383838;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
}

.project-card-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.project-info {
    flex: 1;
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.project-info h3 {
    font-size: 1.8rem;
    margin-bottom: 1rem;
    color: var(--text-color);
}

.project-info p {
    font-size: 1.1rem;
    color: var(--text-secondary);
    line-height: 1.6;
}`;

const oldCSS = `.project-card {
    background-color: var(--card-bg);
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 2.5rem;
    transition: transform 0.6s cubic-bezier(0.2, 1, 0.2, 1), box-shadow 0.6s cubic-bezier(0.2, 1, 0.2, 1), background-color 0.2s;
    cursor: pointer;
    border: 1px solid var(--border-color);
    display: block; /* Make it block for a tags */
    will-change: transform, box-shadow;
}

.project-card:hover {
    transform: scale(1.02);
    background-color: var(--card-hover);
    box-shadow: 0 15px 35px rgba(0,0,0,0.4);
}

.project-card-image {
    width: 100%;
    height: 450px;
    background-color: #383838;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
}

.project-card-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.project-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 4rem 2rem 2rem 2rem;
    background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 60%, transparent 100%);
    color: white;
    transform: translateY(0); /* Always visible now */
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    pointer-events: none; /* Let clicks pass to card */
}

.project-card:hover .project-overlay {
    /* No change on hover */
}

.project-overlay h3 {
    font-size: 1.5rem;
    margin-bottom: 0.8rem;
    color: var(--text-color);
}

.project-overlay p {
    font-size: 1.05rem;
    color: var(--text-secondary);
    line-height: 1.5;
}`;

css = css.replace(newCSS, oldCSS);

// Revert max-width 480px block
css = css.replace(`.project-image-container {
        height: 250px;
    }
    .project-card {
        flex-direction: column !important;
    }
    .project-info {
        padding: 1.5rem;
    }`, `.project-card-image {
        height: 250px;
    }`);

// Revert max-width 900px block
css = css.replace(/@media \(max-width: 900px\) {[\s\S]*?}/g, '');

fs.writeFileSync('styles.css', css);
console.log('Revert completed');
