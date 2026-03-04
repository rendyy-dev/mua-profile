// components.js
// File untuk mengelola komponen navbar dan footer yang konsisten di semua halaman

document.addEventListener('DOMContentLoaded', function() {
    // Load Navbar
    fetch('components/navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar').innerHTML = data;
            
            // Inisialisasi hamburger menu setelah navbar di-load
            initMobileMenu();
            
            // Set active link berdasarkan halaman saat ini
            setActiveLink();
        })
        .catch(error => {
            console.error('Error loading navbar:', error);
            // Fallback navbar jika fetch gagal
            document.getElementById('navbar').innerHTML = getFallbackNavbar();
            initMobileMenu();
            setActiveLink();
        });

    // Load Footer
    fetch('components/footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer').innerHTML = data;
        })
        .catch(error => {
            console.error('Error loading footer:', error);
            // Fallback footer jika fetch gagal
            document.getElementById('footer').innerHTML = getFallbackFooter();
        });

    // Fungsi untuk inisialisasi mobile menu
    function initMobileMenu() {
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
                
                // Animasi hamburger icon
                const icon = this.querySelector('i');
                if (icon) {
                    icon.classList.toggle('fa-bars');
                    icon.classList.toggle('fa-times');
                }
            });
        }
    }

    // Fungsi untuk set active link berdasarkan halaman
    function setActiveLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('text-[#b76e79]', 'font-semibold');
                link.classList.remove('text-gray-700');
            } else {
                link.classList.remove('text-[#b76e79]', 'font-semibold');
                link.classList.add('text-gray-700');
            }
        });
    }

    // Fallback untuk gambar yang gagal load
    document.addEventListener('DOMContentLoaded', function() {
        // Handle broken images
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.addEventListener('error', function() {
                // Ganti dengan placeholder image
                this.src = 'assets/images/placeholder/placeholder-image.jpg';
                this.alt = 'Image placeholder - Gambar tidak tersedia';
                
                // Atau sembunyikan elemen yang rusak
                // this.style.display = 'none';
                
                console.warn('Gambar gagal dimuat:', this.src);
            });
        });
    });

    // Fungsi fallback navbar jika fetch gagal
    function getFallbackNavbar() {
        return `
            <nav class="glass-nav fixed top-0 left-0 right-0 z-50 py-4">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="flex justify-between items-center">
                        <!-- Logo -->
                        <a href="index.html" class="text-2xl font-bold text-[#b76e79]">Glamour MUA</a>
                        
                        <!-- Desktop Menu -->
                        <div class="hidden md:flex space-x-8">
                            <a href="index.html" class="nav-link text-gray-700 hover:text-[#b76e79] transition-colors">Home</a>
                            <a href="about.html" class="nav-link text-gray-700 hover:text-[#b76e79] transition-colors">Tentang</a>
                            <a href="gallery.html" class="nav-link text-gray-700 hover:text-[#b76e79] transition-colors">Gallery</a>
                            <a href="services.html" class="nav-link text-gray-700 hover:text-[#b76e79] transition-colors">Layanan</a>
                            <a href="contact.html" class="nav-link text-gray-700 hover:text-[#b76e79] transition-colors">Kontak</a>
                        </div>
                        
                        <!-- Mobile Menu Button -->
                        <button id="mobile-menu-button" class="md:hidden text-2xl">
                            <i class="fa-solid fa-bars"></i>
                        </button>
                    </div>
                    
                    <!-- Mobile Menu -->
                    <div id="mobile-menu" class="hidden md:hidden mt-4 pb-4">
                        <div class="flex flex-col space-y-3">
                            <a href="index.html" class="nav-link text-gray-700 hover:text-[#b76e79] py-2">Home</a>
                            <a href="about.html" class="nav-link text-gray-700 hover:text-[#b76e79] py-2">Tentang</a>
                            <a href="gallery.html" class="nav-link text-gray-700 hover:text-[#b76e79] py-2">Gallery</a>
                            <a href="services.html" class="nav-link text-gray-700 hover:text-[#b76e79] py-2">Layanan</a>
                            <a href="contact.html" class="nav-link text-gray-700 hover:text-[#b76e79] py-2">Kontak</a>
                        </div>
                    </div>
                </div>
            </nav>
        `;
    }

    // Fungsi fallback footer jika fetch gagal
    function getFallbackFooter() {
        return `
            <footer class="bg-gray-900 text-white py-12">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <h3 class="text-2xl font-bold text-[#b76e79] mb-4">Glamour MUA</h3>
                            <p class="text-gray-400">Membuat setiap momen spesial Anda semakin berkesan dengan sentuhan makeup profesional.</p>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4">Quick Links</h4>
                            <ul class="space-y-2 text-gray-400">
                                <li><a href="about.html" class="hover:text-[#b76e79]">Tentang</a></li>
                                <li><a href="gallery.html" class="hover:text-[#b76e79]">Gallery</a></li>
                                <li><a href="services.html" class="hover:text-[#b76e79]">Layanan</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4">Kontak</h4>
                            <ul class="space-y-2 text-gray-400">
                                <li><i class="fa-solid fa-phone mr-2"></i> +62 812-3456-7890</li>
                                <li><i class="fa-solid fa-envelope mr-2"></i> info@glamourmua.com</li>
                                <li><i class="fa-solid fa-location-dot mr-2"></i> Jakarta Selatan</li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4">Follow Us</h4>
                            <div class="flex space-x-4">
                                <a href="#" class="text-gray-400 hover:text-[#b76e79] text-2xl"><i class="fa-brands fa-instagram"></i></a>
                                <a href="#" class="text-gray-400 hover:text-[#b76e79] text-2xl"><i class="fa-brands fa-facebook"></i></a>
                                <a href="#" class="text-gray-400 hover:text-[#b76e79] text-2xl"><i class="fa-brands fa-youtube"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                        <p>&copy; 2024 Glamour MUA. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        `;
    }
});

// components.js
document.addEventListener('DOMContentLoaded', function() {
    // Load Navbar
    fetch('components/navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar').innerHTML = data;
            initMobileMenu();
            setActiveLink();
        })
        .catch(error => {
            console.error('Error loading navbar:', error);
            document.getElementById('navbar').innerHTML = getFallbackNavbar();
            initMobileMenu();
            setActiveLink();
        });

    // Load Footer
    fetch('components/footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer').innerHTML = data;
        })
        .catch(error => {
            console.error('Error loading footer:', error);
            document.getElementById('footer').innerHTML = getFallbackFooter();
        });

    // Fungsi untuk membuat placeholder otomatis jika gambar gagal
    function createImagePlaceholder(img) {
        // Buat elemen placeholder
        const placeholder = document.createElement('div');
        placeholder.className = 'img-placeholder w-full h-full flex flex-col items-center justify-center';
        placeholder.innerHTML = `
            <i class="fa-solid fa-image text-4xl mb-2"></i>
            <span>${img.alt || 'Image not available'}</span>
        `;
        
        // Ganti img dengan placeholder
        img.parentNode.replaceChild(placeholder, img);
    }

    // Handle broken images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Cek apakah gambar sudah di-load
        if (img.complete && img.naturalHeight === 0) {
            // Gambar gagal load dari awal
            createImagePlaceholder(img);
        }
        
        // Listener untuk error
        img.addEventListener('error', function() {
            createImagePlaceholder(this);
        });
    });

    // Fungsi inisialisasi mobile menu
    function initMobileMenu() {
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
                const icon = this.querySelector('i');
                if (icon) {
                    icon.classList.toggle('fa-bars');
                    icon.classList.toggle('fa-times');
                }
            });
        }
    }

    // Fungsi set active link
    function setActiveLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('text-[#b76e79]', 'font-semibold');
                link.classList.remove('text-gray-700');
            } else {
                link.classList.remove('text-[#b76e79]', 'font-semibold');
                link.classList.add('text-gray-700');
            }
        });
    }

    // Fungsi fallback navbar
    function getFallbackNavbar() {
        return `
            <nav class="glass-nav fixed top-0 left-0 right-0 z-50 py-4">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="flex justify-between items-center">
                        <a href="index.html" class="text-2xl font-bold text-[#b76e79]">Glamour MUA</a>
                        <div class="hidden md:flex space-x-8">
                            <a href="index.html" class="nav-link text-gray-700 hover:text-[#b76e79]">Home</a>
                            <a href="about.html" class="nav-link text-gray-700 hover:text-[#b76e79]">Tentang</a>
                            <a href="gallery.html" class="nav-link text-gray-700 hover:text-[#b76e79]">Gallery</a>
                            <a href="services.html" class="nav-link text-gray-700 hover:text-[#b76e79]">Layanan</a>
                            <a href="contact.html" class="nav-link text-gray-700 hover:text-[#b76e79]">Kontak</a>
                        </div>
                        <button id="mobile-menu-button" class="md:hidden text-2xl">
                            <i class="fa-solid fa-bars"></i>
                        </button>
                    </div>
                    <div id="mobile-menu" class="hidden md:hidden mt-4 pb-4">
                        <div class="flex flex-col space-y-3">
                            <a href="index.html" class="nav-link text-gray-700 hover:text-[#b76e79] py-2">Home</a>
                            <a href="about.html" class="nav-link text-gray-700 hover:text-[#b76e79] py-2">Tentang</a>
                            <a href="gallery.html" class="nav-link text-gray-700 hover:text-[#b76e79] py-2">Gallery</a>
                            <a href="services.html" class="nav-link text-gray-700 hover:text-[#b76e79] py-2">Layanan</a>
                            <a href="contact.html" class="nav-link text-gray-700 hover:text-[#b76e79] py-2">Kontak</a>
                        </div>
                    </div>
                </div>
            </nav>
            <div class="h-20"></div>
        `;
    }

    // Fungsi fallback footer
    function getFallbackFooter() {
        return `
            <footer class="bg-gray-900 text-white py-12">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <h3 class="text-2xl font-bold text-[#b76e79] mb-4">Glamour MUA</h3>
                            <p class="text-gray-400">Membuat setiap momen spesial Anda semakin berkesan.</p>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4">Quick Links</h4>
                            <ul class="space-y-2 text-gray-400">
                                <li><a href="about.html" class="hover:text-[#b76e79]">Tentang</a></li>
                                <li><a href="gallery.html" class="hover:text-[#b76e79]">Gallery</a></li>
                                <li><a href="services.html" class="hover:text-[#b76e79]">Layanan</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4">Kontak</h4>
                            <ul class="space-y-2 text-gray-400">
                                <li><i class="fa-solid fa-phone mr-2"></i> +62 812-3456-7890</li>
                                <li><i class="fa-solid fa-envelope mr-2"></i> info@glamourmua.com</li>
                                <li><i class="fa-solid fa-location-dot mr-2"></i> Jakarta Selatan</li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4">Follow Us</h4>
                            <div class="flex space-x-4">
                                <a href="#" class="text-gray-400 hover:text-[#b76e79] text-2xl"><i class="fa-brands fa-instagram"></i></a>
                                <a href="#" class="text-gray-400 hover:text-[#b76e79] text-2xl"><i class="fa-brands fa-facebook"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                        <p>&copy; 2024 Glamour MUA. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        `;
    }
});