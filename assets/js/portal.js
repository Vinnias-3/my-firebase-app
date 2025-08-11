document.addEventListener('DOMContentLoaded', function() {
    // User profile dropdown
    const userProfile = document.querySelector('.user-profile');
    if (userProfile) {
        userProfile.addEventListener('click', function() {
            // In a real implementation, this would toggle a dropdown menu
            alert('User menu would open here');
        });
    }
    
    // Course progress animation
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
            bar.style.transition = 'width 1s ease';
        }, 100);
    });
    
    // Active navigation highlighting
    const navLinks = document.querySelectorAll('.portal-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.parentNode.classList.remove('active'));
            this.parentNode.classList.add('active');
        });
    });
    
    // Responsive menu for small screens
    const mobileMenuBtn = document.createElement('div');
    mobileMenuBtn.className = 'mobile-menu-btn portal-menu-btn';
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    
    const portalNav = document.querySelector('.portal-nav .container');
    if (window.innerWidth <= 768) {
        portalNav.prepend(mobileMenuBtn);
        const navList = document.querySelector('.portal-nav ul');
        navList.style.display = 'none';
        
        mobileMenuBtn.addEventListener('click', function() {
            navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
        });
    }
    
    window.addEventListener('resize', function() {
        if (window.innerWidth <= 768) {
            if (!document.querySelector('.portal-menu-btn')) {
                portalNav.prepend(mobileMenuBtn);
                const navList = document.querySelector('.portal-nav ul');
                navList.style.display = 'none';
                
                mobileMenuBtn.addEventListener('click', function() {
                    navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
                });
            }
        } else {
            const btn = document.querySelector('.portal-menu-btn');
            if (btn) {
                btn.remove();
                document.querySelector('.portal-nav ul').style.display = 'flex';
            }
        }
    });
});