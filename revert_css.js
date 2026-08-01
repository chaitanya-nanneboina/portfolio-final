const fs = require('fs');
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

// Normalize newlines for both css and our strings to avoid replace issues
css = css.replace(/\\r\\n/g, '\\n');
const searchCSS = newCSS.replace(/\\r\\n/g, '\\n');
const replacementCSS = oldCSS.replace(/\\r\\n/g, '\\n');

if (css.includes(searchCSS)) {
    css = css.replace(searchCSS, replacementCSS);
} else {
    console.log("Could not find the block to replace in styles.css");
}

// Revert max-width 480px block
const mobileSearch = \`.project-image-container {
        height: 250px;
    }
    .project-card {
        flex-direction: column !important;
    }
    .project-info {
        padding: 1.5rem;
    }\`.replace(/\\r\\n/g, '\\n');
    
const mobileReplace = \`.project-card-image {
        height: 250px;
    }\`.replace(/\\r\\n/g, '\\n');

if (css.includes(mobileSearch)) {
    css = css.replace(mobileSearch, mobileReplace);
} else {
    console.log("Could not find mobile block");
}

// Revert max-width 900px block
css = css.replace(/@media \\(max-width: 900px\\) {[\\s\\S]*?}/g, '');

fs.writeFileSync('styles.css', css);
console.log('styles.css revert completed');
