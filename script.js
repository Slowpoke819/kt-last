
        
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            
            updateActiveMenuItem();
        });

        
        function scrollToSection(sectionId) {
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
               
                document.getElementById('mobileMenu').classList.remove('active');
            }
        }

       
        function toggleMobileMenu() {
            const mobileMenu = document.getElementById('mobileMenu');
            mobileMenu.classList.toggle('active');
        }

        
        function updateActiveMenuItem() {
            const sections = ['hero', 'about', 'services', 'portfolio', 'contact'];
            const scrollPosition = window.scrollY + window.innerHeight / 2;

            sections.forEach(sectionId => {
                const section = document.getElementById(sectionId);
                if (section) {
                    const { offsetTop, offsetHeight } = section;
                    const menuLinks = document.querySelectorAll(`.nav-menu a[href="#${sectionId}"], .mobile-menu a[href="#${sectionId}"]`);
                    
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        menuLinks.forEach(link => link.classList.add('active'));
                    } else {
                        menuLinks.forEach(link => link.classList.remove('active'));
                    }
                }
            });
        }

        
        function filterPortfolio(category) {
            const items = document.querySelectorAll('.portfolio-item');
            const buttons = document.querySelectorAll('.filter-btn');

            
            buttons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');

            
            items.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        }

        
        function handleFormSubmit(event) {
            event.preventDefault();
            alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
            event.target.reset();
        }

        
        updateActiveMenuItem();
