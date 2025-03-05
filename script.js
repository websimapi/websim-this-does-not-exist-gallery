document.addEventListener('DOMContentLoaded', function() {
    const gallery = document.getElementById('gallery');
    const overlay = document.getElementById('overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalImage = document.getElementById('modal-image');
    const modalDescription = document.getElementById('modal-description');
    const modalLink = document.getElementById('modal-link');
    const closeBtn = document.querySelector('.close-btn');

    // Fetch user projects
    async function fetchDoesNotExistProjects() {
        try {
            const response = await fetch('/api/v1/users/api/projects?first=100');
            const data = await response.json();
            
            // Clear loading indicator
            gallery.innerHTML = '';
            
            // Filter projects that match "this-*-does-not-exist" pattern and have only one prompt
            const doesNotExistProjects = data.projects.data.filter(item => {
                const slug = item.project.slug;
                return slug && slug.match(/^this-.*-does-not-exist$/) && 
                       item.site && item.site.prompt !== null;
            });
            
            if (doesNotExistProjects.length === 0) {
                gallery.innerHTML = '<p class="no-results">No "This ____ Does Not Exist" projects found.</p>';
                return;
            }
            
            // Render projects
            doesNotExistProjects.forEach(item => {
                const project = item.project;
                const site = item.site;
                
                // Extract the name from the slug (e.g., "this-cat-does-not-exist" -> "Cat")
                const nameMatch = project.slug.match(/^this-(.*)-does-not-exist$/);
                const name = nameMatch ? nameMatch[1].replace(/-/g, ' ') : '';
                const formattedName = name.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
                
                const element = document.createElement('div');
                element.className = 'gallery-item';
                element.innerHTML = `
                    <img class="gallery-image" src="https://images.websim.ai/v1/site/${site.id}/600" alt="This ${formattedName} Does Not Exist">
                    <div class="gallery-info">
                        <h3 class="gallery-title">This ${formattedName} Does Not Exist</h3>
                        <p class="gallery-description">${project.description || 'AI-generated content that doesn\'t exist in reality'}</p>
                    </div>
                `;
                
                element.addEventListener('click', () => {
                    showModal(
                        `This ${formattedName} Does Not Exist`, 
                        `https://images.websim.ai/v1/site/${site.id}/800`,
                        project.description || `AI-generated ${formattedName.toLowerCase()} images that don't exist in reality.`,
                        `https://websim.ai/c/${site.id}`
                    );
                });
                
                gallery.appendChild(element);
            });
        } catch (error) {
            console.error('Error fetching projects:', error);
            gallery.innerHTML = '<p class="error">Failed to load projects. Please try again later.</p>';
        }
    }

    function showModal(title, imageUrl, description, linkUrl) {
        modalTitle.textContent = title;
        modalImage.innerHTML = `<img src="${imageUrl}" alt="${title}">`;
        modalDescription.textContent = description;
        modalLink.href = linkUrl;
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    closeBtn.addEventListener('click', () => {
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.add('hidden');
            document.body.style.overflow = '';
        }
    });

    // Initialize the gallery
    fetchDoesNotExistProjects();
});

