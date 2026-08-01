const fs = require('fs');

// 1. Update script.js
let script = fs.readFileSync('script.js', 'utf8');
script = script.replace("'home', 'projects', 'about', 'project-detail'", "'home', 'projects', 'about', 'motherly-detail', 'lead101-detail'");
fs.writeFileSync('script.js', script);

// 2. Update styles.css
let styles = fs.readFileSync('styles.css', 'utf8');
styles = styles.replace(/#project-detail-view/g, '#motherly-detail-view, #lead101-detail-view');
styles = styles.replace(/\.motherly-/g, '.project-view-');
fs.writeFileSync('styles.css', styles);

// 3. Update index.html
let html = fs.readFileSync('index.html', 'utf8');

// Replace data-section for motherly
html = html.replace('data-section="project-detail">\n                        <div class="project-card-image">\n                            <img src="projects/motherly', 'data-section="motherly-detail">\n                        <div class="project-card-image">\n                            <img src="projects/motherly');
html = html.replace('data-section="project-detail">\n                            <div class="project-card-image">\n                                <img src="projects/motherly', 'data-section="motherly-detail">\n                            <div class="project-card-image">\n                                <img src="projects/motherly');

// Replace data-section for lead 101
html = html.replace('data-section="project-detail">\n                        <div class="project-card-image">\n                            <img src="projects/lead101', 'data-section="lead101-detail">\n                        <div class="project-card-image">\n                            <img src="projects/lead101');
html = html.replace('data-section="project-detail">\n                            <div class="project-card-image">\n                                <img src="projects/lead101', 'data-section="lead101-detail">\n                            <div class="project-card-image">\n                                <img src="projects/lead101');

// Now extract the motherly view and duplicate for lead101
const startIdx = html.indexOf('<div id="project-detail-view"');
const endIdx = html.indexOf('</main>');
let motherlyView = html.substring(startIdx, endIdx);
const closeDivIdx = motherlyView.lastIndexOf('</div>');
motherlyView = motherlyView.substring(0, closeDivIdx + 6);

let newMotherlyView = motherlyView.replace('id="project-detail-view"', 'id="motherly-detail-view"');
newMotherlyView = newMotherlyView.replace(/motherly-/g, 'project-view-');

let lead101View = newMotherlyView.replace('id="motherly-detail-view"', 'id="lead101-detail-view"');
lead101View = lead101View.replace('Motherly - Maternal Health Platform', 'Lead 101 - Admissions CRM');
lead101View = lead101View.replace(/>Motherly</g, '>Lead 101<');
lead101View = lead101View.replace('A Complete Maternal Care Platform for Pregnancy, Parenthood &amp; Early Childcare', 'A modern admissions CRM that streamlines student enquiries, admissions, and team collaboration.');
lead101View = lead101View.replace('https://play.google.com/store/apps/details?id=com.mothrly', '#');
lead101View = lead101View.replace('projects/motherly/motherly1.jpg', 'projects/lead101/lead1011.avif');
lead101View = lead101View.replace('projects/motherly/motherly2.jpg', 'projects/lead101/lead1012.avif');
lead101View = lead101View.replace('projects/motherly/motherly3.jpg', 'projects/lead101/lead1013.png');

lead101View = lead101View.replace('Motherly is an all-in-one maternal care platform designed to support parents throughout pregnancy, childbirth, and early parenting.', 'Lead101 is a comprehensive CRM built specifically for educational institutions to manage their admissions process from enquiry to enrollment.');
lead101View = lead101View.replace('The platform brings together trusted healthcare services including doctor consultations, nanny hiring, doula support, pediatric care, prenatal yoga, and baby growth tracking into one seamless digital experience.', 'It provides powerful tools for lead tracking, automated follow-ups, team collaboration, and performance analytics, ensuring no student enquiry falls through the cracks.');
lead101View = lead101View.replace('Rather than switching between multiple apps and providers, parents can discover, book, and manage essential care services from a single intuitive interface.', 'With an intuitive dashboard and customizable workflows, admissions teams can work more efficiently and improve their conversion rates significantly.');

lead101View = lead101View.replace('Built Around Everyday Care', 'Streamlining Admissions Workflows');
lead101View = lead101View.replace('Motherly was designed with the belief that quality maternal care should be simple, connected, and always within reach.', 'Lead101 was designed with the understanding that admissions teams need a fast, reliable, and organized way to manage prospective students.');
lead101View = lead101View.replace('Every feature is thoughtfully organized to reduce stress, streamline decision-making, and help parents focus on what truly matters.', 'By automating routine tasks and centralizing communication, the platform empowers counselors to focus on building relationships with students.');

const chipsReplacement = `<span class="project-view-chip">Lead Tracking</span>
                                <span class="project-view-chip">Automated Follow-ups</span>
                                <span class="project-view-chip">Team Collaboration</span>
                                <span class="project-view-chip">Analytics Dashboard</span>
                                <span class="project-view-chip">Custom Workflows</span>
                                <span class="project-view-chip">Role Management</span>`;
lead101View = lead101View.replace(/<span class="project-view-chip">Doctor Consultations<\/span>[\s\S]*?<span class="project-view-chip">Baby Growth Tracking<\/span>/, chipsReplacement);

html = html.replace(motherlyView, newMotherlyView + '\n\n' + lead101View);

fs.writeFileSync('index.html', html);
console.log('Done!');
