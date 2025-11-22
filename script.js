document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------
    // 1. İNTERAKTİF ARKA PLAN (MOR ÇUBUKLAR VE YILDIZLAR)
    // ----------------------------------------------------------------

    const canvas = document.getElementById('interactive-background');
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const particles = [];
    const maxParticles = 80;
    let mouseX = width / 2;
    let mouseY = height / 2;

    // Boyutlandırma ayarı
    window.addEventListener('resize', () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    });

    // Mouse hareketini yakalama (Kaçma efekti için)
    canvas.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Parçacık (Yıldız/Çubuk) Sınıfı
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.radius = Math.random() * 2 + 0.5;
            this.velocity = {
                x: (Math.random() - 0.5) * 0.2,
                y: (Math.random() - 0.5) * 0.2
            };
            this.color = 'rgba(157, 77, 255, ' + (Math.random() * 0.5 + 0.2) + ')'; // Yarı şeffaf mor
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = 'var(--color-primary)'; // Neon parlama
            ctx.fill();
            ctx.closePath();
        }

        update() {
            // Mouse'dan kaçma mantığı
            const dx = this.x - mouseX;
            const dy = this.y - mouseY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const repelRadius = 100; // Etkileşim yarıçapı
            const force = 1; // Kaçış gücü

            if (distance < repelRadius) {
                const angle = Math.atan2(dy, dx);
                this.x += Math.cos(angle) * force;
                this.y += Math.sin(angle) * force;
            }

            // Normal hareket
            this.x += this.velocity.x;
            this.y += this.velocity.y;

            // Kenarlardan seker
            if (this.x < 0 || this.x > width) this.velocity.x *= -1;
            if (this.y < 0 || this.y > height) this.velocity.y *= -1;
            
            this.draw();
        }
    }

    // Parçacıkları oluştur
    function init() {
        for (let i = 0; i < maxParticles; i++) {
            particles.push(new Particle());
        }
    }

    // Animasyon döngüsü
    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, width, height); // Önceki kareyi temizle

        particles.forEach(p => p.update());
    }

    init();
    animate();


    // ----------------------------------------------------------------
    // 2. NAVİGASYON AKTİF DURUM YÖNETİMİ
    // ----------------------------------------------------------------

    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Navbar yüksekliğini hesaba katmak için 50px offset
            if (window.scrollY >= sectionTop - 100) { 
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });
    
    // Sayfa yüklendiğinde Ana Sayfayı aktif yap
    if (window.scrollY === 0) {
        document.querySelector('.nav-links a[href="#home"]').classList.add('active');
    }
});