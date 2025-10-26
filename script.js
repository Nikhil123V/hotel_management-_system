// Hotel Management System JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const targetSection = this.getAttribute('href').substring(1);
            const section = document.getElementById(targetSection);
            if (section) {
                section.classList.add('active');
            }
        });
    });

    // Room filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const roomCards = document.querySelectorAll('.room-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all filter buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filter = this.textContent.toLowerCase();
            
            roomCards.forEach(card => {
                if (filter === 'all rooms') {
                    card.style.display = 'block';
                } else if (filter === 'available') {
                    card.style.display = card.classList.contains('available') ? 'block' : 'none';
                } else if (filter === 'occupied') {
                    card.style.display = card.classList.contains('occupied') ? 'block' : 'none';
                } else if (filter === 'maintenance') {
                    card.style.display = card.classList.contains('maintenance') ? 'block' : 'none';
                }
            });
        });
    });

    // Add hover effects to cards
    const cards = document.querySelectorAll('.stat-card, .room-card, .staff-card, .report-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Animate stats numbers
    function animateNumbers() {
        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(number => {
            const target = parseInt(number.textContent);
            let current = 0;
            const increment = target / 50;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    number.textContent = target;
                    clearInterval(timer);
                } else {
                    number.textContent = Math.floor(current);
                }
            }, 30);
        });
    }

    // Initialize animations when dashboard is shown
    const dashboardSection = document.getElementById('dashboard');
    if (dashboardSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumbers();
                }
            });
        });
        observer.observe(dashboardSection);
    }

    // Add loading states to buttons
    const actionBtns = document.querySelectorAll('.action-btn, .add-guest-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<span class="loading"></span> Loading...';
            this.disabled = true;
            
            // Simulate loading
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 2000);
        });
    });

    // Add smooth scrolling for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add real-time clock
    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        const dateString = now.toLocaleDateString();
        
        // Update any clock elements if they exist
        const clockElements = document.querySelectorAll('.clock');
        clockElements.forEach(element => {
            element.textContent = `${dateString} ${timeString}`;
        });
    }

    // Update clock every second
    setInterval(updateClock, 1000);
    updateClock(); // Initial call

    // Add notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#667eea'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Add CSS animations for notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // Simulate real-time updates
    function simulateRealTimeUpdates() {
        const activities = [
            'New guest checked in',
            'Room service order completed',
            'Guest checked out',
            'Maintenance request resolved',
            'New booking received',
            'Staff shift started'
        ];
        
        const randomActivity = activities[Math.floor(Math.random() * activities.length)];
        showNotification(randomActivity, 'info');
    }

    // Simulate updates every 30 seconds
    setInterval(simulateRealTimeUpdates, 30000);

    // Add search functionality
    function addSearchFunctionality() {
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Search...';
        searchInput.className = 'search-input';
        searchInput.style.cssText = `
            padding: 0.75rem 1rem;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-radius: 25px;
            background: rgba(255, 255, 255, 0.1);
            color: white;
            font-size: 1rem;
            width: 300px;
            max-width: 100%;
            margin: 1rem auto;
            display: block;
        `;
        
        // Add search to each section
        sections.forEach(section => {
            const header = section.querySelector('.section-header');
            if (header) {
                header.appendChild(searchInput.cloneNode(true));
            }
        });
    }

    // Initialize search
    addSearchFunctionality();

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl + 1-5 for navigation
        if (e.ctrlKey) {
            switch(e.key) {
                case '1':
                    e.preventDefault();
                    document.querySelector('[href="#dashboard"]').click();
                    break;
                case '2':
                    e.preventDefault();
                    document.querySelector('[href="#rooms"]').click();
                    break;
                case '3':
                    e.preventDefault();
                    document.querySelector('[href="#guests"]').click();
                    break;
                case '4':
                    e.preventDefault();
                    document.querySelector('[href="#staff"]').click();
                    break;
                case '5':
                    e.preventDefault();
                    document.querySelector('[href="#reports"]').click();
                    break;
            }
        }
    });

    // Add responsive menu toggle for mobile
    function addMobileMenu() {
        const navContainer = document.querySelector('.nav-container');
        const menuToggle = document.createElement('button');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        menuToggle.className = 'menu-toggle';
        menuToggle.style.cssText = `
            display: none;
            background: none;
            border: none;
            color: #667eea;
            font-size: 1.5rem;
            cursor: pointer;
        `;
        
        navContainer.insertBefore(menuToggle, navContainer.firstChild);
        
        const navMenu = document.querySelector('.nav-menu');
        
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
        
        // Add mobile styles
        const mobileStyle = document.createElement('style');
        mobileStyle.textContent = `
            @media (max-width: 768px) {
                .menu-toggle {
                    display: block !important;
                }
                .nav-menu {
                    display: none;
                    position: absolute;
                    top: 100%;
                    left: 0;
                    right: 0;
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    flex-direction: column;
                    padding: 1rem;
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
                }
                .nav-menu.active {
                    display: flex;
                }
            }
        `;
        document.head.appendChild(mobileStyle);
    }

    // Initialize mobile menu
    addMobileMenu();

    // Add data export functionality
    function addExportButtons() {
        const exportBtn = document.createElement('button');
        exportBtn.innerHTML = '<i class="fas fa-download"></i> Export Data';
        exportBtn.className = 'export-btn';
        exportBtn.style.cssText = `
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 12px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-left: 1rem;
        `;
        
        exportBtn.addEventListener('click', function() {
            showNotification('Data exported successfully!', 'success');
        });
        
        // Add to table headers
        const tableHeaders = document.querySelectorAll('.table-header');
        tableHeaders.forEach(header => {
            if (header.querySelector('.add-guest-btn')) {
                header.appendChild(exportBtn.cloneNode(true));
            }
        });
    }

    // Initialize export functionality
    addExportButtons();

    console.log('Hotel Management System initialized successfully!');
});
