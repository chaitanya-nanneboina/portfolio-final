import sys
import re

# 1. Update script.js
with open('script.js', 'r', encoding='utf-8') as f:
    script = f.read()
script = script.replace("'home', 'projects', 'about', 'project-detail'", "'home', 'projects', 'about', 'motherly-detail', 'lead101-detail'")
with open('script.js', 'w', encoding='utf-8') as f:
    f.write(script)

# 2. Update styles.css
with open('styles.css', 'r', encoding='utf-8') as f:
    styles = f.read()
styles = styles.replace('#project-detail-view', '#motherly-detail-view, #lead101-detail-view')
styles = styles.replace('.motherly-', '.project-view-')
with open('styles.css', 'w', encoding='utf-8') as f:
    f.write(styles)

# 3. Update index.html
with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Replace data-section for motherly
html = html.replace('data-section="project-detail">\n                        <div class="project-card-image">\n                            <img src="projects/motherly', 'data-section="motherly-detail">\n                        <div class="project-card-image">\n                            <img src="projects/motherly')
html = html.replace('data-section="project-detail">\n                            <div class="project-card-image">\n                                <img src="projects/motherly', 'data-section="motherly-detail">\n                            <div class="project-card-image">\n                                <img src="projects/motherly')

# Replace data-section for lead 101
html = html.replace('data-section="project-detail">\n                        <div class="project-card-image">\n                            <img src="projects/lead101', 'data-section="lead101-detail">\n                        <div class="project-card-image">\n                            <img src="projects/lead101')
html = html.replace('data-section="project-detail">\n                            <div class="project-card-image">\n                                <img src="projects/lead101', 'data-section="lead101-detail">\n                            <div class="project-card-image">\n                                <img src="projects/lead101')

# Now extract the motherly view and duplicate for lead101
motherly_view = html[html.find('<div id="project-detail-view"'):html.find('</main>')]
# Extract just the view div
motherly_view = motherly_view[:motherly_view.rfind('</div>') + 6]

new_motherly_view = motherly_view.replace('id="project-detail-view"', 'id="motherly-detail-view"')
new_motherly_view = new_motherly_view.replace('motherly-', 'project-view-')

# Create lead101 view based on motherly view
lead101_view = new_motherly_view.replace('id="motherly-detail-view"', 'id="lead101-detail-view"')
lead101_view = lead101_view.replace('Motherly - Maternal Health Platform', 'Lead 101 - Admissions CRM')
lead101_view = lead101_view.replace('>Motherly<', '>Lead 101<')
lead101_view = lead101_view.replace('A Complete Maternal Care Platform for Pregnancy, Parenthood &amp; Early Childcare', 'A modern admissions CRM that streamlines student enquiries, admissions, and team collaboration.')
lead101_view = lead101_view.replace('https://play.google.com/store/apps/details?id=com.mothrly', '#')
lead101_view = lead101_view.replace('projects/motherly/motherly1.jpg', 'projects/lead101/lead1011.avif')
lead101_view = lead101_view.replace('projects/motherly/motherly2.jpg', 'projects/lead101/lead1012.avif')
lead101_view = lead101_view.replace('projects/motherly/motherly3.jpg', 'projects/lead101/lead1013.png')

# Update content texts for Lead 101
lead101_view = lead101_view.replace('Motherly is an all-in-one maternal care platform designed to support parents throughout pregnancy, childbirth, and early parenting.', 'Lead101 is a comprehensive CRM built specifically for educational institutions to manage their admissions process from enquiry to enrollment.')
lead101_view = lead101_view.replace('The platform brings together trusted healthcare services including doctor consultations, nanny hiring, doula support, pediatric care, prenatal yoga, and baby growth tracking into one seamless digital experience.', 'It provides powerful tools for lead tracking, automated follow-ups, team collaboration, and performance analytics, ensuring no student enquiry falls through the cracks.')
lead101_view = lead101_view.replace('Rather than switching between multiple apps and providers, parents can discover, book, and manage essential care services from a single intuitive interface.', 'With an intuitive dashboard and customizable workflows, admissions teams can work more efficiently and improve their conversion rates significantly.')

lead101_view = lead101_view.replace('Built Around Everyday Care', 'Streamlining Admissions Workflows')
lead101_view = lead101_view.replace('Motherly was designed with the belief that quality maternal care should be simple, connected, and always within reach.', 'Lead101 was designed with the understanding that admissions teams need a fast, reliable, and organized way to manage prospective students.')
lead101_view = lead101_view.replace('Every feature is thoughtfully organized to reduce stress, streamline decision-making, and help parents focus on what truly matters.', 'By automating routine tasks and centralizing communication, the platform empowers counselors to focus on building relationships with students.')

# Chips for Lead 101
chips_replacement = '''<span class="project-view-chip">Lead Tracking</span>
                                <span class="project-view-chip">Automated Follow-ups</span>
                                <span class="project-view-chip">Team Collaboration</span>
                                <span class="project-view-chip">Analytics Dashboard</span>
                                <span class="project-view-chip">Custom Workflows</span>
                                <span class="project-view-chip">Role Management</span>'''
lead101_view = re.sub(r'<span class="project-view-chip">Doctor Consultations</span>.*?<span class="project-view-chip">Baby Growth Tracking</span>', chips_replacement, lead101_view, flags=re.DOTALL)

# Replace the original motherly view with both views
html = html.replace(motherly_view, new_motherly_view + '\n\n' + lead101_view)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print('Done!')
