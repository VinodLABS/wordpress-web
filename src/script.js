 
        // WordPress-like CMS Data (localStorage database)
        const cmsData = {
            services: JSON.parse(localStorage.getItem('services')) || [
                { title: 'Custom Web Development', desc: 'Professional HTML/CSS/JS websites with modern features', icon: '💻' },
                { title: 'Digital Marketing', desc: 'SEO, social media, and PPC campaigns that deliver results', icon: '📈' },
                { title: 'UI/UX Design', desc: 'Beautiful, user-centered designs that convert visitors', icon: '🎨' }
            ],
            blog: JSON.parse(localStorage.getItem('blog')) || [],
            testimonials: [
                { name: 'John Smith', role: 'CEO @ TechCorp', text: 'Transformed our business presence!', rating: 5 },
                { name: 'Sarah Lee', role: 'Founder @ StartUpX', text: 'Outstanding service and results!', rating: 5 }
            ],
            seo: JSON.parse(localStorage.getItem('seo')) || {
                title: 'ProBiz Solutions - Professional Business Website',
                description: 'Modern business solutions with professional services, custom development, and digital marketing.'
            }
        };

        // Initialize app
        document.addEventListener('DOMContentLoaded', function() {
            renderServices();
            renderBlogPosts();
            renderTestimonials();
            animateCounters();
            setupEventListeners();
            updateSEOData();
        });

        // Render Services (WordPress Posts equivalent)
        function renderServices() {
            const grid = document.getElementById('servicesGrid');
            grid.innerHTML = cmsData.services.map(service => `
                <div class="service-card">
                    <div class="service-icon">${service.icon}</div>
                    <h3>${service.title}</h3>
                    <p>${service.desc}</p>
                </div>
            `).join('');
        }

        // Add new service from admin
        function addService() {
            const title = document.getElementById('serviceTitle').value;
            const desc = document.getElementById('serviceDesc').value;
            if (title && desc) {
                cmsData.services.unshift({ title, desc, icon: '🚀' });
                localStorage.setItem('services', JSON.stringify(cmsData.services));
                renderServices();
                document.getElementById('serviceTitle').value = '';
                document.getElementById('serviceDesc').value = '';
                showNotification('Service added successfully!');
            }
        }

        // Render Blog Posts
        function renderBlogPosts() {
            const grid = document.getElementById('blogPosts');
            grid.innerHTML = cmsData.blog.slice(0, 6).map(post => `
                <div class="blog-card">
                    <div class="blog-image">${post.title.slice(0, 30)}...</div>
                    <div style="padding: 1.5rem;">
                        <h3>${post.title}</h3>
                        <p>${post.content.slice(0, 100)}...</p>
                        <small>${post.date}</small>
                    </div>
                </div>
            `).join('') || `
                <div class="blog-card" style="text-align:center;padding:3rem;">
                    <h3>No posts yet</h3>
                    <p>Use the admin panel to add your first blog post!</p>
                </div>
            `;
        }

        // Add blog post
        function addBlogPost() {
            const title = document.getElementById('blogTitle').value;
            const content = document.getElementById('blogContent').value;
            if (title && content) {
                cmsData.blog.unshift({
                    title,
                    content,
                    date: new Date().toLocaleDateString()
                });
                localStorage.setItem('blog', JSON.stringify(cmsData.blog));
                renderBlogPosts();
                document.getElementById('blogTitle').value = '';
                document.getElementById('blogContent').value = '';
                showNotification('Blog post published!');
            }
        }

        // Render Testimonials
        function renderTestimonials() {
            const grid = document.querySelector('.testimonial-grid');
            grid.innerHTML = cmsData.testimonials.map(t => `
                <div class="testimonial">
                    <div style="display:flex;align-items:center;gap:1rem;">
                        <div class="testimonial-avatar" style="background:linear-gradient(135deg,var(--primary),var(--secondary));"></div>
                        <div>
                            <h4>${t.name}</h4>
                            <small>${t.role}</small>
                        </div>
                    </div>
                    <p>"${t.text}"</p>
                    <div style="color:var(--accent);">⭐⭐⭐⭐⭐</div>
                </div>
            `).join('');
        }

        // SEO Management (WordPress Yoast style)
        function updateSEOData() {
            document.title = cmsData.seo.title;
            document.querySelector('meta[name="description"]').setAttribute('content', cmsData.seo.description);
        }

        function updateSEO() {
            cmsData.seo.title = document.getElementById('seoTitle').value;
            cmsData.seo.description = document.getElementById('seoDesc').value;
            localStorage.setItem('seo', JSON.stringify(cmsData.seo));
            updateSEOData();
            showNotification('SEO updated successfully!');
        }

        // Contact Form Handler
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulate form submission
            showNotification('Message sent successfully! We\'ll reply within 24 hours.');
            this.reset();
        });

        // Animated Counters
        function animateCounters() {
            const counters = document.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const increment = target / 100;
                let current = 0;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 30);
            });
        }

        // Admin Panel Toggle
        function toggleAdmin() {
            const panel = document.getElementById('adminPanel');
            panel.classList.toggle('active');
        }

        // Admin Navigation
        document.querySelectorAll('.admin-nav button').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.admin-nav button').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
                document.getElementById(this.dataset.section + '-section').classList.add('active');
            });
        });

        // Mobile Navigation
        function setupEventListeners() {
            document.querySelector('.hamburger').addEventListener('click', function() {
                document.querySelector('.nav-menu').classList.toggle('active');
            });

            // Smooth scrolling
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    document.querySelector(this.getAttribute('href')).scrollIntoView({
                        behavior: 'smooth'
                    });
                });
            });
        }

        // Scroll to Contact
        function scrollToContact() {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        }

        // Notification System
        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: var(--accent);
                color: white;
                padding: 1rem 2rem;
                border-radius: 12px;
                box-shadow: var(--shadow-lg);
                z-index: 10000;
                transform: translateX(400px);
                transition: transform 0.3s ease;
            `;
            notification.textContent = message;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);
            
            setTimeout(() => {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => notification.remove(), 300);
            }, 3000);
        }

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255,255,255,0.98)';
                navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            } else {
                navbar.style.background = 'rgba(255,255,255,0.95)';
                navbar.style.boxShadow = '0 20px 25px -5px rgba(0,0,0,0.1)';
            }
        });
    