// 游戏数据库
const gamesDatabase = [
    {
        id: 1,
        title: "地铁跑酷",
        description: "在地铁轨道上狂奔，躲避障碍物收集金币！",
        category: "action",
        image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=300&fit=crop",
        rating: 4.8,
        plays: 15420000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 2,
        title: "数独大师",
        description: "经典的数字逻辑游戏，挑战你的智力极限！",
        category: "puzzle",
        image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400&h=300&fit=crop",
        rating: 4.6,
        plays: 8930000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 3,
        title: "极速赛车",
        description: "体验刺激的高速驾驶，成为赛道之王！",
        category: "racing",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
        rating: 4.7,
        plays: 12650000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 4,
        title: "宝藏猎人",
        description: "探索神秘的古代遗迹，寻找失落的宝藏！",
        category: "adventure",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
        rating: 4.5,
        plays: 7890000,
        featured: false,
        gameUrl: "#"
    },
    {
        id: 5,
        title: "足球传奇",
        description: "成为足球明星，带领你的球队走向胜利！",
        category: "sports",
        image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=300&fit=crop",
        rating: 4.4,
        plays: 6540000,
        featured: false,
        gameUrl: "#"
    },
    {
        id: 6,
        title: "太空射击",
        description: "驾驶战舰在太空中战斗，保卫地球家园！",
        category: "shooter",
        image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=300&fit=crop",
        rating: 4.3,
        plays: 9870000,
        featured: false,
        gameUrl: "#"
    },
    {
        id: 7,
        title: "城市建造",
        description: "建设你的梦想城市，管理资源和人口！",
        category: "strategy",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
        rating: 4.2,
        plays: 5670000,
        featured: false,
        gameUrl: "#"
    },
    {
        id: 8,
        title: "消消乐",
        description: "经典的三消游戏，简单易上手，停不下来！",
        category: "puzzle",
        image: "https://images.unsplash.com/photo-1611996575749-79a3a250f79e?w=400&h=300&fit=crop",
        rating: 4.9,
        plays: 22340000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 9,
        title: "跳跃英雄",
        description: "在平台间跳跃，收集道具，完成冒险！",
        category: "action",
        image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=300&fit=crop",
        rating: 4.1,
        plays: 4560000,
        featured: false,
        gameUrl: "#"
    },
    {
        id: 10,
        title: "漂移王者",
        description: "掌握漂移技巧，在弯道中展现完美车技！",
        category: "racing",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
        rating: 4.6,
        plays: 8930000,
        featured: false,
        gameUrl: "#"
    },
    {
        id: 11,
        title: "魔法学院",
        description: "学习神奇的魔法，在魔法世界中冒险！",
        category: "adventure",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
        rating: 4.7,
        plays: 11230000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 12,
        title: "篮球大师",
        description: "展现你的篮球技巧，成为球场上的王者！",
        category: "sports",
        image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop",
        rating: 4.5,
        plays: 9650000,
        featured: false,
        gameUrl: "#"
    },
    {
        id: 13,
        title: "星际争霸",
        description: "指挥你的舰队，征服整个银河系！",
        category: "strategy",
        image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=300&fit=crop",
        rating: 4.8,
        plays: 13450000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 14,
        title: "忍者刺客",
        description: "成为暗夜中的刺客，完成秘密任务！",
        category: "action",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
        rating: 4.4,
        plays: 7890000,
        featured: false,
        gameUrl: "#"
    },
    {
        id: 15,
        title: "烹饪天才",
        description: "经营你的餐厅，制作美味的料理！",
        category: "strategy",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
        rating: 4.3,
        plays: 6780000,
        featured: false,
        gameUrl: "#"
    },
    {
        id: 16,
        title: "俄罗斯方块",
        description: "经典的益智类电子游戏！控制从顶部掉落的七种不同形状方块（I、O、T、S、Z、J、L），通过旋转和水平移动将它们拼成完整的行来消除。当一整行被填满时会自动消除，上方方块下落。挑战你的空间思维和反应速度，创造最高分记录！",
        category: "puzzle",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop",
        rating: 4.9,
        plays: 45680000,
        featured: true,
        gameUrl: "#"
    }
];

// 应用状态
let currentCategory = 'all';
let currentSort = 'popular';
let currentPage = 1;
let gamesPerPage = 8;
let searchQuery = '';
let filteredGames = [...gamesDatabase];

// DOM 元素
const gamesGrid = document.getElementById('gamesGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.querySelector('.search-btn');
const categoryBtns = document.querySelectorAll('.category-btn');
const sortSelect = document.getElementById('sortSelect');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const gameModal = document.getElementById('gameModal');
const closeModal = document.getElementById('closeModal');
const loadingOverlay = document.getElementById('loadingOverlay');

// 高性能烟雾背景效果
class SmokeEffect {
    constructor() {
        this.canvas = document.getElementById('smokeCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particlePool = [];
        this.mousePos = { x: 0, y: 0 };
        this.mouseSmoke = document.getElementById('mouseSmoke');
        this.lastTime = 0;
        this.animationId = null;
        this.isVisible = true;
        
        // 性能优化设置 - 增加粒子数量
        this.maxParticles = Math.min(150, Math.floor(window.innerWidth * window.innerHeight / 12000));
        this.frameSkip = 0;
        this.targetFPS = 60;
        this.frameInterval = 1000 / this.targetFPS;
        
        this.init();
        this.bindEvents();
        this.animate();
        
        // 启动环境烟雾生成器
        this.startAmbientSmoke();
    }
    
    init() {
        this.resizeCanvas();
        this.createParticlePool();
        this.createParticles();
        this.setupPerformanceMonitoring();
        
        // 优化Canvas上下文
        this.ctx.imageSmoothingEnabled = false;
        
        this.resizeHandler = this.throttle(() => this.resizeCanvas(), 250);
        window.addEventListener('resize', this.resizeHandler);
        
        // 页面可见性优化
        this.visibilityHandler = () => {
            this.isVisible = !document.hidden;
            if (this.isVisible && !this.animationId) {
                this.animate();
            }
        };
        document.addEventListener('visibilitychange', this.visibilityHandler);
    }
    
    // 节流函数
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
    
    resizeCanvas() {
        const dpr = window.devicePixelRatio || 1;
        const rect = this.canvas.getBoundingClientRect();
        
        this.canvas.width = rect.width * dpr;
        this.canvas.height = rect.height * dpr;
        this.canvas.style.width = rect.width + 'px';
        this.canvas.style.height = rect.height + 'px';
        
        this.ctx.scale(dpr, dpr);
        this.ctx.imageSmoothingEnabled = false;
    }
    
    // 对象池优化
    createParticlePool() {
        this.particlePool = [];
        for (let i = 0; i < this.maxParticles * 2; i++) {
            this.particlePool.push(this.createParticleObject());
        }
    }
    
    createParticleObject() {
        return {
            x: 0,
            y: 0,
            size: 0,
            speedX: 0,
            speedY: 0,
            opacity: 0,
            life: 0,
            maxLife: 0,
            isActive: false,
            isMouseTrail: false,
            isClickEffect: false,
            isAmbientSmoke: false
        };
    }
    
    getParticle() {
        let particle = this.particlePool.pop();
        if (!particle) {
            particle = this.createParticleObject();
        }
        particle.isActive = true;
        return particle;
    }
    
    returnParticle(particle) {
        particle.isActive = false;
        particle.isMouseTrail = false;
        particle.isClickEffect = false;
        particle.isAmbientSmoke = false;
        this.particlePool.push(particle);
    }
    
    createParticles() {
        this.particles = [];
        
        for (let i = 0; i < this.maxParticles; i++) {
            const particle = this.getParticle();
            this.resetParticle(particle);
            this.particles.push(particle);
        }
    }
    
    resetParticle(particle) {
        particle.x = Math.random() * this.canvas.width;
        particle.y = Math.random() * this.canvas.height;
        particle.size = Math.random() * 3.5 + 1.5; // 增加粒子大小
        particle.speedX = (Math.random() - 0.5) * 0.5;
        particle.speedY = (Math.random() - 0.5) * 0.5;
        particle.opacity = Math.random() * 0.4 + 0.1; // 增加基础透明度
        particle.life = particle.maxLife = Math.random() * 1200 + 600; // 增加生命周期
        particle.isActive = true;
    }
    
    bindEvents() {
        let mouseMoveTimer;
        let isMouseMoving = false;
        
        // 防抖鼠标移动事件
        const debouncedMouseMove = this.debounce((e) => {
            this.mousePos.x = e.clientX;
            this.mousePos.y = e.clientY;
            
                         // 使用 transform3d 代替 left/top 进行更好的性能
             this.mouseSmoke.style.transform = `translate3d(${e.clientX - 100}px, ${e.clientY - 100}px, 0)`;
            
            // 增加鼠标轨迹粒子生成频率
            if (Math.random() < 0.7) {
                this.addMouseTrailParticle(e.clientX, e.clientY);
            }
            
            if (!isMouseMoving) {
                this.mouseSmoke.classList.add('active');
                isMouseMoving = true;
            }
            
            clearTimeout(mouseMoveTimer);
            mouseMoveTimer = setTimeout(() => {
                this.mouseSmoke.classList.remove('active');
                isMouseMoving = false;
            }, 100);
        }, 16); // 约60FPS
        
        document.addEventListener('mousemove', debouncedMouseMove);
        
        document.addEventListener('click', (e) => {
            this.createClickEffect(e.clientX, e.clientY);
        });
    }
    
    // 防抖函数
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    addMouseTrailParticle(x, y) {
        // 增加鼠标轨迹粒子数量
        for (let i = 0; i < 5; i++) {
            if (this.particles.length < this.maxParticles * 2) {
                const particle = this.getParticle();
                particle.x = x + (Math.random() - 0.5) * 50;
                particle.y = y + (Math.random() - 0.5) * 50;
                particle.size = Math.random() * 2.5 + 1;
                particle.speedX = (Math.random() - 0.5) * 2;
                particle.speedY = (Math.random() - 0.5) * 2;
                particle.opacity = Math.random() * 0.6 + 0.3;
                particle.life = particle.maxLife = Math.random() * 300 + 100;
                particle.isMouseTrail = true;
                this.particles.push(particle);
            }
        }
    }
    
    createClickEffect(x, y) {
        // 增加点击爆炸粒子数量
        for (let i = 0; i < 24; i++) {
            if (this.particles.length < this.maxParticles * 2) {
                const angle = (Math.PI * 2 * i) / 24;
                const particle = this.getParticle();
                particle.x = x;
                particle.y = y;
                particle.size = Math.random() * 3 + 1.5;
                particle.speedX = Math.cos(angle) * (Math.random() * 3 + 2);
                particle.speedY = Math.sin(angle) * (Math.random() * 3 + 2);
                particle.opacity = Math.random() * 0.8 + 0.4;
                particle.life = particle.maxLife = Math.random() * 400 + 200;
                particle.isClickEffect = true;
                this.particles.push(particle);
            }
        }
    }
    
    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            
            // 更新位置
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // 生命周期管理
            particle.life--;
            
            // 渐变消失
            if (particle.isMouseTrail || particle.isClickEffect) {
                particle.opacity *= 0.96;
            } else if (particle.isAmbientSmoke) {
                particle.opacity *= 0.9992; // 环境烟雾消失更慢
            } else {
                particle.opacity *= 0.9990; // 基础粒子消失更慢
            }
            
            // 边界检查和循环
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // 移除死亡的粒子
            if (particle.life <= 0 || particle.opacity <= 0.01) {
                if (particle.isMouseTrail || particle.isClickEffect) {
                    this.returnParticle(particle);
                    this.particles.splice(i, 1);
                } else {
                    // 重生常规粒子
                    this.resetParticle(particle);
                }
            }
        }
    }
    
    drawParticles() {
        // 使用更高效的清空方式
        this.ctx.globalCompositeOperation = 'source-over';
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.03)'; // 减少清空强度，让烟雾累积
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 批量绘制粒子以减少状态切换
        this.ctx.globalCompositeOperation = 'lighter';
        this.ctx.fillStyle = '#ffffff';
        
        // 过滤可见粒子以减少绘制调用
        const visibleParticles = this.particles.filter(p => p.opacity >= 0.003);
        
        // 批量绘制
        for (let i = 0; i < visibleParticles.length; i++) {
            const particle = visibleParticles[i];
            
            this.ctx.globalAlpha = particle.opacity;
            
            // 添加模糊效果让粒子看起来更像烟雾
            this.ctx.shadowBlur = particle.size * 2;
            this.ctx.shadowColor = 'rgba(255, 255, 255, ' + (particle.opacity * 0.5) + ')';
            
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, 6.28318530718); // 使用常量代替Math.PI * 2
            this.ctx.fill();
        }
        
        // 重置阴影
        this.ctx.shadowBlur = 0;
        this.ctx.globalAlpha = 1;
    }
    
    // 启动环境烟雾效果
    startAmbientSmoke() {
        // 定期创建环境烟雾粒子
        this.ambientSmokeTimer = setInterval(() => {
            this.createAmbientSmokeParticles();
        }, 200); // 每200ms创建一批环境烟雾
    }
    
    // 创建环境烟雾粒子
    createAmbientSmokeParticles() {
        // 随机在画布边缘创建烟雾粒子
        for (let i = 0; i < 3; i++) {
            if (this.particles.length < this.maxParticles * 2) {
                const particle = this.getParticle();
                
                // 随机选择从哪个边缘生成
                const edge = Math.floor(Math.random() * 4);
                switch(edge) {
                    case 0: // 顶部
                        particle.x = Math.random() * this.canvas.width;
                        particle.y = -10;
                        particle.speedY = Math.random() * 0.8 + 0.2;
                        break;
                    case 1: // 底部
                        particle.x = Math.random() * this.canvas.width;
                        particle.y = this.canvas.height + 10;
                        particle.speedY = -(Math.random() * 0.8 + 0.2);
                        break;
                    case 2: // 左侧
                        particle.x = -10;
                        particle.y = Math.random() * this.canvas.height;
                        particle.speedX = Math.random() * 0.8 + 0.2;
                        break;
                    case 3: // 右侧
                        particle.x = this.canvas.width + 10;
                        particle.y = Math.random() * this.canvas.height;
                        particle.speedX = -(Math.random() * 0.8 + 0.2);
                        break;
                }
                
                particle.size = Math.random() * 2 + 1;
                particle.speedX = particle.speedX || (Math.random() - 0.5) * 0.3;
                particle.speedY = particle.speedY || (Math.random() - 0.5) * 0.3;
                particle.opacity = Math.random() * 0.3 + 0.1;
                particle.life = particle.maxLife = Math.random() * 2000 + 1000;
                particle.isAmbientSmoke = true;
                this.particles.push(particle);
            }
        }
    }
    
    setupPerformanceMonitoring() {
        this.frameCount = 0;
        let lastFPSTime = performance.now();
        
        // 创建性能信息显示元素（仅在开发环境中）
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            this.createPerformanceDisplay();
        }
        
        // 性能监控
        this.performanceTimer = setInterval(() => {
            const now = performance.now();
            const fps = this.frameCount / ((now - lastFPSTime) / 1000);
            
            // 更新性能显示
            if (this.performanceDisplay) {
                this.performanceDisplay.textContent = `FPS: ${Math.round(fps)} | 粒子: ${this.particles.length}`;
            }
            
            // 动态调整粒子数量基于FPS
            if (fps < 25 && this.maxParticles > 50) {
                this.maxParticles = Math.max(50, this.maxParticles - 10);
                // 移除多余的粒子
                while (this.particles.length > this.maxParticles) {
                    const removedParticle = this.particles.pop();
                    if (removedParticle) {
                        this.returnParticle(removedParticle);
                    }
                }
            } else if (fps > 50 && this.maxParticles < 150) {
                this.maxParticles = Math.min(150, this.maxParticles + 5);
            }
            
            this.frameCount = 0;
            lastFPSTime = now;
        }, 1000);
    }
    
    createPerformanceDisplay() {
        this.performanceDisplay = document.createElement('div');
        this.performanceDisplay.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 5px 10px;
            border-radius: 5px;
            font-family: monospace;
            font-size: 12px;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(this.performanceDisplay);
    }
    
    animate(currentTime = 0) {
        if (!this.isVisible) {
            this.animationId = null;
            return;
        }
        
        const deltaTime = currentTime - this.lastTime;
        
        // 帧率控制
        if (deltaTime >= this.frameInterval) {
            this.updateParticles();
            this.drawParticles();
            this.lastTime = currentTime;
            
            // 更新FPS计数器
            if (fpsCounter) {
                fpsCounter.update();
            }
            
            // 性能监控帧数统计
            if (this.frameCount !== undefined) {
                this.frameCount++;
            }
        }
        
        this.animationId = requestAnimationFrame((time) => this.animate(time));
    }
    
    // 清理方法
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.performanceTimer) {
            clearInterval(this.performanceTimer);
        }
        if (this.ambientSmokeTimer) {
            clearInterval(this.ambientSmokeTimer);
        }
        
        // 清理性能显示元素
        if (this.performanceDisplay && this.performanceDisplay.parentNode) {
            this.performanceDisplay.parentNode.removeChild(this.performanceDisplay);
        }
        
        // 清理所有粒子
        this.particles.forEach(particle => {
            if (particle.isActive) {
                this.returnParticle(particle);
            }
        });
        
        this.particles = [];
        this.particlePool = [];
        
        // 移除事件监听器
        document.removeEventListener('visibilitychange', this.visibilityHandler);
        window.removeEventListener('resize', this.resizeHandler);
    }
}

// 模态框烟雾效果类
class ModalSmokeEffect extends SmokeEffect {
    constructor() {
        super();
        this.canvas = document.getElementById('smokeCanvasModal');
        this.ctx = this.canvas?.getContext('2d');
        this.mouseSmoke = document.getElementById('mouseSmokeModal');
        
        if (!this.canvas || !this.ctx) {
            console.warn('模态框烟雾画布未找到');
            return;
        }
        
        this.init();
        this.bindEvents();
        this.animate();
    }
    
    bindEvents() {
        let mouseMoveTimer;
        let isMouseMoving = false;
        
        // 仅在模态框中生效的鼠标事件
        const gameModal = document.getElementById('gameModal');
        
        // 防抖鼠标移动事件
        const debouncedMouseMove = this.debounce((e) => {
            // 检查是否在模态框中
            if (!gameModal || gameModal.style.display === 'none') {
                return;
            }
            
            this.mousePos.x = e.clientX;
            this.mousePos.y = e.clientY;
            
            // 使用 transform3d 代替 left/top 进行更好的性能
            if (this.mouseSmoke) {
                this.mouseSmoke.style.transform = `translate3d(${e.clientX - 100}px, ${e.clientY - 100}px, 0)`;
            }
            
            // 增加鼠标轨迹粒子生成频率
            if (Math.random() < 0.7) {
                this.addMouseTrailParticle(e.clientX, e.clientY);
            }
            
            if (!isMouseMoving && this.mouseSmoke) {
                this.mouseSmoke.classList.add('active');
                isMouseMoving = true;
            }
            
            clearTimeout(mouseMoveTimer);
            mouseMoveTimer = setTimeout(() => {
                if (this.mouseSmoke) {
                    this.mouseSmoke.classList.remove('active');
                }
                isMouseMoving = false;
            }, 100);
        }, 16); // 约60FPS
        
        // 存储事件处理器引用以便后续清理
        this.mouseMoveHandler = debouncedMouseMove;
        this.clickHandler = (e) => {
            // 检查是否在模态框中
            if (!gameModal || gameModal.style.display === 'none') {
                return;
            }
            this.createClickEffect(e.clientX, e.clientY);
        };
        
        document.addEventListener('mousemove', this.mouseMoveHandler);
        document.addEventListener('click', this.clickHandler);
    }
    
    destroy() {
        // 清理模态框特有的事件监听器
        if (this.mouseMoveHandler) {
            document.removeEventListener('mousemove', this.mouseMoveHandler);
        }
        if (this.clickHandler) {
            document.removeEventListener('click', this.clickHandler);
        }
        
        // 调用父类销毁方法
        super.destroy();
    }
}

// 详情页面烟雾效果类
class DetailSmokeEffect extends SmokeEffect {
    constructor() {
        super();
        this.canvas = document.getElementById('smokeCanvasDetail');
        this.ctx = this.canvas?.getContext('2d');
        this.mouseSmoke = document.getElementById('mouseSmokeDetail');
        
        if (!this.canvas || !this.ctx) {
            console.warn('详情页面烟雾画布未找到');
            return;
        }
        
        this.init();
        this.bindEvents();
        this.animate();
    }
    
    bindEvents() {
        let mouseMoveTimer;
        let isMouseMoving = false;
        
        // 仅在全屏详情页面中生效的鼠标事件
        const fullscreenDetail = document.getElementById('fullscreenDetail');
        
        // 防抖鼠标移动事件
        const debouncedMouseMove = this.debounce((e) => {
            // 检查是否在全屏详情页面中
            if (!fullscreenDetail || fullscreenDetail.style.display === 'none') {
                return;
            }
            
            this.mousePos.x = e.clientX;
            this.mousePos.y = e.clientY;
            
            // 使用 transform3d 代替 left/top 进行更好的性能
            if (this.mouseSmoke) {
                this.mouseSmoke.style.transform = `translate3d(${e.clientX - 100}px, ${e.clientY - 100}px, 0)`;
            }
            
            // 增加鼠标轨迹粒子生成频率
            if (Math.random() < 0.7) {
                this.addMouseTrailParticle(e.clientX, e.clientY);
            }
            
            if (!isMouseMoving && this.mouseSmoke) {
                this.mouseSmoke.classList.add('active');
                isMouseMoving = true;
            }
            
            clearTimeout(mouseMoveTimer);
            mouseMoveTimer = setTimeout(() => {
                if (this.mouseSmoke) {
                    this.mouseSmoke.classList.remove('active');
                }
                isMouseMoving = false;
            }, 100);
        }, 16); // 约60FPS
        
        // 存储事件处理器引用以便后续清理
        this.mouseMoveHandler = debouncedMouseMove;
        this.clickHandler = (e) => {
            // 检查是否在全屏详情页面中
            if (!fullscreenDetail || fullscreenDetail.style.display === 'none') {
                return;
            }
            this.createClickEffect(e.clientX, e.clientY);
        };
        
        document.addEventListener('mousemove', this.mouseMoveHandler);
        document.addEventListener('click', this.clickHandler);
    }
    
    destroy() {
        // 清理详情页面特有的事件监听器
        if (this.mouseMoveHandler) {
            document.removeEventListener('mousemove', this.mouseMoveHandler);
        }
        if (this.clickHandler) {
            document.removeEventListener('click', this.clickHandler);
        }
        
        // 调用父类销毁方法
        super.destroy();
    }
}

// 预加载优化：设置初始鼠标位置
document.addEventListener('DOMContentLoaded', function() {
    const mouseSmoke = document.getElementById('mouseSmoke');
    if (mouseSmoke) {
        mouseSmoke.style.transform = `translate3d(${window.innerWidth / 2 - 100}px, ${window.innerHeight / 2 - 100}px, 0)`;
    }
});

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // 初始化烟雾效果
    window.smokeEffect = new SmokeEffect();
    
    // 初始化FPS计数器
    fpsCounter = new FPSCounter();
    
    setupEventListeners();
    filterAndDisplayGames();
    addScrollAnimations();
}

// 设置事件监听器
function setupEventListeners() {
    // 搜索功能
    searchInput.addEventListener('input', debounce(handleSearch, 300));
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // 分类筛选
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            handleCategoryChange(this.dataset.category);
        });
    });

    // 排序功能
    sortSelect.addEventListener('change', function() {
        handleSortChange(this.value);
    });

    // 加载更多按钮
    loadMoreBtn.addEventListener('click', loadMoreGames);

    // 模态框
    closeModal.addEventListener('click', closeGameModal);
    gameModal.addEventListener('click', function(e) {
        if (e.target === gameModal) {
            closeGameModal();
        }
    });

    // 键盘导航
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const fullscreenDetail = document.getElementById('fullscreenDetail');
            if (fullscreenDetail.style.display === 'block') {
                closeFullscreenDetail();
            } else {
                closeGameModal();
            }
        }
    });
}

// 搜索处理
function handleSearch() {
    searchQuery = searchInput.value.trim().toLowerCase();
    currentPage = 1;
    filterAndDisplayGames();
}

// 分类切换处理
function handleCategoryChange(category) {
    currentCategory = category;
    currentPage = 1;
    
    // 更新按钮状态
    categoryBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    filterAndDisplayGames();
}

// 排序切换处理
function handleSortChange(sortBy) {
    currentSort = sortBy;
    currentPage = 1;
    filterAndDisplayGames();
}

// 筛选和显示游戏
function filterAndDisplayGames() {
    showLoading();
    
    // 模拟加载延迟
    setTimeout(() => {
        // 筛选游戏
        filteredGames = gamesDatabase.filter(game => {
            const matchesCategory = currentCategory === 'all' || game.category === currentCategory;
            const matchesSearch = game.title.toLowerCase().includes(searchQuery) || 
                                game.description.toLowerCase().includes(searchQuery);
            return matchesCategory && matchesSearch;
        });

        // 排序游戏
        sortGames(filteredGames);

        // 显示游戏
        displayGames();
        hideLoading();
    }, 500);
}

// 排序游戏
function sortGames(games) {
    games.sort((a, b) => {
        switch (currentSort) {
            case 'popular':
                return b.plays - a.plays;
            case 'newest':
                return b.id - a.id;
            case 'rating':
                return b.rating - a.rating;
            case 'name':
                return a.title.localeCompare(b.title);
            default:
                return 0;
        }
    });
}

// 显示游戏
function displayGames(append = false) {
    const startIndex = append ? (currentPage - 1) * gamesPerPage : 0;
    const endIndex = currentPage * gamesPerPage;
    const gamesToShow = filteredGames.slice(startIndex, endIndex);

    if (!append) {
        gamesGrid.innerHTML = '';
    }

    if (gamesToShow.length === 0 && !append) {
        gamesGrid.innerHTML = `
            <div class="no-games-message">
                <i class="fas fa-search fa-3x"></i>
                <h3>没有找到游戏</h3>
                <p>尝试调整您的搜索条件或选择其他分类</p>
            </div>
        `;
        loadMoreBtn.style.display = 'none';
        return;
    }

    gamesToShow.forEach((game, index) => {
        const gameCard = createGameCard(game);
        gameCard.style.animationDelay = `${index * 0.1}s`;
        gameCard.classList.add('fade-in');
        gamesGrid.appendChild(gameCard);
    });

    // 显示/隐藏加载更多按钮
    const hasMoreGames = endIndex < filteredGames.length;
    loadMoreBtn.style.display = hasMoreGames ? 'block' : 'none';
}

// 创建游戏卡片
function createGameCard(game) {
    const gameCard = document.createElement('div');
    gameCard.className = 'game-card';
    gameCard.onclick = () => openGameModal(game);
    
    gameCard.innerHTML = `
        <img src="${game.image}" alt="${game.title}" class="game-image" loading="lazy">
        <div class="game-info">
            <h3 class="game-title">${game.title}</h3>
            <p class="game-description">${game.description}</p>
            <div class="game-meta">
                <span class="game-category">${getCategoryName(game.category)}</span>
                <div class="game-rating">
                    <i class="fas fa-star"></i>
                    <span>${game.rating}</span>
                </div>
            </div>
        </div>
        <button class="play-btn">
            <i class="fas fa-play"></i> 开始游戏
        </button>
    `;
    
    return gameCard;
}

// 获取分类中文名称
function getCategoryName(category) {
    const categoryNames = {
        'action': '动作',
        'puzzle': '益智',
        'racing': '赛车',
        'adventure': '冒险',
        'sports': '体育',
        'shooter': '射击',
        'strategy': '策略'
    };
    return categoryNames[category] || category;
}

// 加载更多游戏
function loadMoreGames() {
    currentPage++;
    displayGames(true);
}

// 打开游戏模态框
function openGameModal(game) {
    const gameDetails = document.getElementById('gameDetails');
    gameDetails.innerHTML = `
        <div class="game-modal-content">
            <div class="game-modal-header">
                <img src="${game.image}" alt="${game.title}" class="game-modal-image">
                <div class="game-modal-info">
                    <h2 class="game-modal-title">${game.title}</h2>
                    <p class="game-modal-description">${game.description}</p>
                    <div class="game-modal-meta">
                        <div class="meta-item">
                            <i class="fas fa-star"></i>
                            <span>评分: ${game.rating}/5</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-play"></i>
                            <span>游玩次数: ${formatPlays(game.plays)}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-tag"></i>
                            <span>分类: ${getCategoryName(game.category)}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="game-modal-actions">
                <button class="play-game-btn" onclick="playGame(${game.id})">
                    <i class="fas fa-play"></i> 开始游戏
                </button>
                <button class="favorite-btn" onclick="toggleFavorite(${game.id})">
                    <i class="far fa-heart"></i> 添加收藏
                </button>
                <button class="share-btn" onclick="shareGame(${game.id})">
                    <i class="fas fa-share"></i> 分享游戏
                </button>
                <button class="detail-btn" onclick="showGameDetail(${game.id})">
                    <i class="fas fa-info-circle"></i> 详细信息
                </button>
            </div>
            <div class="game-modal-iframe">
                <div class="game-play-placeholder">
                    <i class="fas fa-gamepad fa-3x"></i>
                    <h3>点击"开始游戏"开始体验</h3>
                    <p>游戏将在此区域加载</p>
                </div>
            </div>
        </div>
    `;
    
    gameModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // 为模态框添加烟雾效果
    if (!gameModal.querySelector('.smoke-background')) {
        const smokeBackground = document.createElement('div');
        smokeBackground.className = 'smoke-background';
        smokeBackground.innerHTML = '<canvas class="smoke-canvas" id="smokeCanvasModal"></canvas>';
        gameModal.appendChild(smokeBackground);
        
        const mouseSmoke = document.createElement('div');
        mouseSmoke.className = 'mouse-smoke';
        mouseSmoke.id = 'mouseSmokeModal';
        gameModal.appendChild(mouseSmoke);
    }
    
    // 为模态框初始化烟雾效果
    setTimeout(() => {
        if (!window.modalSmokeEffect && document.getElementById('smokeCanvasModal')) {
            window.modalSmokeEffect = new ModalSmokeEffect();
        }
    }, 100);
}

// 关闭游戏模态框
function closeGameModal() {
    gameModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // 销毁模态框的烟雾效果
    if (window.modalSmokeEffect) {
        window.modalSmokeEffect.destroy();
        window.modalSmokeEffect = null;
    }
    
    // 清理模态框烟雾效果的DOM元素
    const modalSmokeBackground = gameModal.querySelector('.smoke-background');
    const modalMouseSmoke = gameModal.querySelector('.mouse-smoke');
    if (modalSmokeBackground) {
        modalSmokeBackground.remove();
    }
    if (modalMouseSmoke) {
        modalMouseSmoke.remove();
    }
}

// 开始游戏
function playGame(gameId) {
    const game = gamesDatabase.find(g => g.id === gameId);
    if (game) {
        // 如果是俄罗斯方块，创建可玩的游戏
        if (gameId === 16) {
            createTetrisGame();
        } else {
            // 其他游戏显示模拟界面
            alert(`正在加载游戏: ${game.title}\n\n在实际应用中，这里会加载游戏内容。`);
        }
        
        // 增加游玩次数（模拟）
        game.plays += 1;
    }
}

// 创建俄罗斯方块游戏
function createTetrisGame() {
    const gameDetails = document.getElementById('gameDetails');
    gameDetails.innerHTML = `
        <div class="tetris-game-container">
            <div class="tetris-header">
                <h2>🎮 俄罗斯方块</h2>
                <div class="game-mode-indicators">
                    <span id="practiceIndicator" style="color: #48bb78;">正常模式</span>
                    <span id="speedIndicator">速度: 50%</span>
                </div>
            </div>
            
            <div class="tetris-main">
                <div class="tetris-game-board">
                    <canvas id="tetrisCanvas" width="300" height="600"></canvas>
                    <div class="game-overlay" id="gameOverlay">
                        <div class="game-start-screen">
                            <h3>🎮 俄罗斯方块</h3>
                            <p>控制说明：</p>
                            <div class="controls-help">
                                <div>← → 移动</div>
                                <div>↑ 旋转</div>
                                <div>↓ 加速</div>
                                <div>空格 瞬降</div>
                            </div>
                            <button class="start-game-btn" onclick="startTetris()">
                                <i class="fas fa-play"></i> 开始游戏
                            </button>
                        </div>
                    </div>
                </div>
                
                <div class="tetris-sidebar">
                    <div class="score-panel">
                        <h4>得分</h4>
                        <div class="score-value" id="scoreValue">0</div>
                    </div>
                    
                    <div class="level-panel">
                        <h4>等级</h4>
                        <div class="level-value" id="levelValue">1</div>
                    </div>
                    
                    <div class="lines-panel">
                        <h4>消除行数</h4>
                        <div class="lines-value" id="linesValue">0</div>
                    </div>
                    
                    <div class="next-panel">
                        <h4>下一个</h4>
                        <canvas id="nextCanvas" width="80" height="80"></canvas>
                    </div>
                    
                    <div class="game-controls">
                        <button class="control-btn" onclick="pauseTetris()" id="pauseBtn">
                            <i class="fas fa-pause"></i> 暂停
                        </button>
                        <button class="control-btn" onclick="restartTetris()">
                            <i class="fas fa-redo"></i> 重新开始
                        </button>
                        <button class="control-btn" onclick="tetrisGame.togglePracticeMode()">
                            <i class="fas fa-graduation-cap"></i> 练习模式
                        </button>
                    </div>
                    
                    <div class="speed-controls">
                        <h4>速度控制</h4>
                        <div class="speed-buttons">
                            <button class="speed-btn" onclick="tetrisGame.adjustSpeed(1.2)">
                                <i class="fas fa-minus"></i> 减速
                            </button>
                            <button class="speed-btn" onclick="tetrisGame.adjustSpeed(0.8)">
                                <i class="fas fa-plus"></i> 加速
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 切换收藏状态
function toggleFavorite(gameId) {
    // 这里可以实现收藏功能
    alert('收藏功能已添加！');
}

// 分享游戏
function shareGame(gameId) {
    const game = gamesDatabase.find(g => g.id === gameId);
    if (game && navigator.share) {
        navigator.share({
            title: game.title,
            text: game.description,
            url: window.location.href
        });
    } else {
        // 备用分享方法
        const shareText = `来玩这个有趣的游戏：${game.title} - ${game.description}`;
        navigator.clipboard.writeText(shareText).then(() => {
            alert('游戏信息已复制到剪贴板！');
        });
    }
}

// 显示游戏详情
function showGameDetail(gameId) {
    const game = gamesDatabase.find(g => g.id === gameId);
    if (!game) return;

    // 关闭原有的模态框
    closeGameModal();

    const fullscreenDetail = document.getElementById('fullscreenDetail');
    const gameDetails = document.getElementById('fullscreenDetailContent');
    
    // 为全屏详情页面添加烟雾效果
    if (!fullscreenDetail.querySelector('.smoke-background')) {
        const smokeBackground = document.createElement('div');
        smokeBackground.className = 'smoke-background';
        smokeBackground.innerHTML = '<canvas class="smoke-canvas" id="smokeCanvasDetail"></canvas>';
        fullscreenDetail.appendChild(smokeBackground);
        
        const mouseSmoke = document.createElement('div');
        mouseSmoke.className = 'mouse-smoke';
        mouseSmoke.id = 'mouseSmokeDetail';
        fullscreenDetail.appendChild(mouseSmoke);
    }
    gameDetails.innerHTML = `
        <div class="game-detail-view">
            <!-- 关闭按钮 -->
            <button class="fullscreen-close-btn" onclick="closeFullscreenDetail()">
                <i class="fas fa-times"></i>
            </button>

            <!-- 游戏详情头部 -->
            <div class="game-detail-header">
                <div class="game-detail-image-container">
                    <img src="${game.image}" alt="${game.title}" class="game-detail-image">
                </div>
                
                <div class="game-detail-info">
                    <h1 class="game-detail-title">${game.title}</h1>
                    <p class="game-detail-description">${game.description}</p>
                    
                    <div class="game-detail-stats">
                        <div class="detail-stat-item">
                            <span class="detail-stat-value">${game.rating}</span>
                            <div class="detail-stat-label">用户评分</div>
                        </div>
                        <div class="detail-stat-item">
                            <span class="detail-stat-value">${formatPlays(game.plays)}</span>
                            <div class="detail-stat-label">游玩次数</div>
                        </div>
                        <div class="detail-stat-item">
                            <span class="detail-stat-value">${getCategoryName(game.category)}</span>
                            <div class="detail-stat-label">游戏分类</div>
                        </div>
                        <div class="detail-stat-item">
                            <span class="detail-stat-value">免费</span>
                            <div class="detail-stat-label">游戏价格</div>
                        </div>
                    </div>

                    <div class="game-detail-actions">
                        <button class="detail-play-btn" onclick="startGameInDetail(${game.id})">
                            <i class="fas fa-play"></i>
                            开始游戏
                        </button>
                        <button class="detail-favorite-btn" onclick="toggleFavorite(${game.id})">
                            <i class="far fa-heart"></i>
                            收藏游戏
                        </button>
                        <button class="detail-share-btn" onclick="shareGame(${game.id})">
                            <i class="fas fa-share"></i>
                            分享游戏
                        </button>
                    </div>
                </div>
            </div>

            <!-- 游戏游玩区域 -->
            <div class="game-play-section">
                <h2 class="detail-section-title">游戏区域</h2>
                <div class="game-play-container" id="gamePlayContainer-${game.id}">
                    <div class="game-play-placeholder">
                        <i class="fas fa-gamepad fa-4x"></i>
                        <h3>点击"开始游戏"开始体验</h3>
                        <p>游戏将在此区域加载</p>
                    </div>
                </div>
            </div>

            <!-- 游戏信息 -->
            <div class="game-info-section">
                <h2 class="detail-section-title">游戏信息</h2>
                <div class="game-info-grid">
                    <div class="info-item">
                        <strong>游戏类型：</strong> ${getCategoryName(game.category)}游戏
                    </div>
                    <div class="info-item">
                        <strong>适合年龄：</strong> 全年龄
                    </div>
                    <div class="info-item">
                        <strong>游戏语言：</strong> 中文
                    </div>
                    <div class="info-item">
                        <strong>设备支持：</strong> 电脑、手机、平板
                    </div>
                    <div class="info-item">
                        <strong>是否需要下载：</strong> 无需下载，在线畅玩
                    </div>
                    <div class="info-item">
                        <strong>网络要求：</strong> 需要网络连接
                    </div>
                </div>
                
                ${game.id === 16 ? `
                <!-- 俄罗斯方块游戏简介 -->
                <div class="tetris-guide">
                    <h3 class="guide-title">🏛️ 经典传奇 - 俄罗斯方块</h3>
                    
                    <div class="guide-section">
                        <h4>📚 游戏历史</h4>
                        <div class="history-content">
                            <div class="tip-item">
                                <strong>诞生传奇：</strong> 1984年，苏联程序员阿列克谢·帕基特诺夫（Alexey Pajitnov）在苏联科学院工作时创造了这款传奇游戏
                            </div>
                            <div class="tip-item">
                                <strong>名称起源：</strong> "Tetris"来自希腊语"tetra"（意为"四"）和"tennis"（帕基特诺夫喜欢的运动），体现了四格方块的核心设计
                            </div>
                            <div class="tip-item">
                                <strong>全球传播：</strong> 1989年任天堂通过Game Boy将俄罗斯方块推向全球，成为游戏史上的里程碑
                            </div>
                            <div class="tip-item">
                                <strong>销量奇迹：</strong> 全球销量超过5亿份，是最成功的电子游戏之一，跨越了所有游戏平台
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🔢 七种Tetriminos方块</h4>
                        <div class="tetris-blocks">
                            <div class="block-item"><span class="block-icon">█</span> <strong>I形</strong> - 一字形，最适合消除四行（Tetris）</div>
                            <div class="block-item"><span class="block-icon">██</span> <strong>O形</strong> - 正方形，无法旋转，稳定填充</div>
                            <div class="block-item"><span class="block-icon">⊥</span> <strong>T形</strong> - T形，万能拼接，最实用方块</div>
                            <div class="block-item"><span class="block-icon">⌐⌐</span> <strong>S形</strong> - 左斜形，与Z形互补</div>
                            <div class="block-item"><span class="block-icon">¬¬</span> <strong>Z形</strong> - 右斜形，与S形互补</div>
                            <div class="block-item"><span class="block-icon">⌐</span> <strong>J形</strong> - 反L形，角落填充专家</div>
                            <div class="block-item"><span class="block-icon">¬</span> <strong>L形</strong> - L形，边角利用高手</div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🎯 操作控制</h4>
                        <div class="controls-grid">
                            <div class="control-item">
                                <strong>← →</strong> 左右移动方块
                            </div>
                            <div class="control-item">
                                <strong>↑</strong> 旋转方块
                            </div>
                            <div class="control-item">
                                <strong>↓</strong> 加速下降
                            </div>
                            <div class="control-item">
                                <strong>空格</strong> 瞬间落地
                            </div>
                            <div class="control-item">
                                <strong>P</strong> 暂停/继续游戏
                            </div>
                            <div class="control-item">
                                <strong>M</strong> 切换练习模式
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🎮 游戏机制</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>核心玩法：</strong> 控制四格方块下落，拼接成完整水平线消除得分
                            </div>
                            <div class="tip-item">
                                <strong>难度递增：</strong> 随着游戏进行，方块下落速度逐渐加快，考验反应能力
                            </div>
                            <div class="tip-item">
                                <strong>游戏目标：</strong> 尽可能长时间存活并获得高分，避免方块堆积到顶部
                            </div>
                            <div class="tip-item">
                                <strong>简约魅力：</strong> 规则简单易懂但难以精通，具有高度上瘾性
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💯 得分系统</h4>
                        <div class="score-table">
                            <div class="score-row">
                                <span class="score-lines">消除1行</span>
                                <span class="score-points">100分</span>
                            </div>
                            <div class="score-row">
                                <span class="score-lines">消除2行</span>
                                <span class="score-points">300分</span>
                            </div>
                            <div class="score-row">
                                <span class="score-lines">消除3行</span>
                                <span class="score-points">500分</span>
                            </div>
                            <div class="score-row highlight">
                                <span class="score-lines">消除4行 (Tetris)</span>
                                <span class="score-points">800分</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💡 高手策略</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>Tetris战术：</strong> 保持最右侧空出一列，等待I形方块进行四连消获得最高分
                            </div>
                            <div class="tip-item">
                                <strong>避免空洞：</strong> 尽量不要在下方留下被封住的空隙，这会限制后续操作
                            </div>
                            <div class="tip-item">
                                <strong>预览规划：</strong> 观察下一个方块，提前规划最佳放置位置
                            </div>
                            <div class="tip-item">
                                <strong>顶部管理：</strong> 保持顶部区域空旷，为复杂操作预留空间
                            </div>
                            <div class="tip-item">
                                <strong>T-Spin技巧：</strong> 掌握T形方块的特殊旋转技巧，可以创造更多消除机会
                            </div>
                            <div class="tip-item">
                                <strong>节奏控制：</strong> 合理利用暂停和练习模式，在高速下保持冷静
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌟 文化影响</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>跨平台传奇：</strong> 从最初的苏联计算机到现代所有平台，俄罗斯方块无处不在
                            </div>
                            <div class="tip-item">
                                <strong>经典音乐：</strong> 游戏主题曲改编自俄罗斯民歌《Korobeiniki》，广为传唱
                            </div>
                            <div class="tip-item">
                                <strong>竞技运动：</strong> 发展为正式的电子竞技项目，吸引全球顶尖选手
                            </div>
                            <div class="tip-item">
                                <strong>科学研究：</strong> 被用于人工智能和心理学研究，探索人类认知与算法优化
                            </div>
                            <div class="tip-item">
                                <strong>文化现象：</strong> 出现在电影、音乐和流行文化中，成为游戏史上的永恒经典
                            </div>
                        </div>
                    </div>
                </div>` : ''}
            </div>

            <!-- 相关游戏推荐 -->
            <div class="related-games-section">
                <h2 class="detail-section-title">相关游戏推荐</h2>
                <div class="related-games-grid" id="relatedGamesDetail-${game.id}">
                    <!-- 相关游戏将通过 JavaScript 动态加载 -->
                </div>
            </div>
        </div>
    `;
    
    // 显示全屏详情页面
    fullscreenDetail.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // 为全屏详情页面初始化烟雾效果
    setTimeout(() => {
        if (!window.detailSmokeEffect && document.getElementById('smokeCanvasDetail')) {
            window.detailSmokeEffect = new DetailSmokeEffect();
        }
    }, 100);
    
    // 加载相关游戏
    loadRelatedGamesInDetail(game);
}

// 关闭全屏详情页面
function closeFullscreenDetail() {
    const fullscreenDetail = document.getElementById('fullscreenDetail');
    fullscreenDetail.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // 销毁全屏详情页面的烟雾效果
    if (window.detailSmokeEffect) {
        window.detailSmokeEffect.destroy();
        window.detailSmokeEffect = null;
    }
    
    // 清理全屏详情页面烟雾效果的DOM元素
    const detailSmokeBackground = fullscreenDetail.querySelector('.smoke-background');
    const detailMouseSmoke = fullscreenDetail.querySelector('.mouse-smoke');
    if (detailSmokeBackground) {
        detailSmokeBackground.remove();
    }
    if (detailMouseSmoke) {
        detailMouseSmoke.remove();
    }
}

// 在详情页面开始游戏
function startGameInDetail(gameId) {
    const game = gamesDatabase.find(g => g.id === gameId);
    const gameContainer = document.getElementById(`gamePlayContainer-${gameId}`);
    
    if (!gameContainer) return;
    
    // 如果是俄罗斯方块，创建实际游戏
    if (gameId === 16) {
        gameContainer.innerHTML = `
            <div class="tetris-game-container">
                <div class="tetris-header">
                    <h2>🎮 俄罗斯方块</h2>
                    <div class="game-mode-indicators">
                        <span id="practiceIndicatorDetail" style="color: #48bb78;">正常模式</span>
                        <span id="speedIndicatorDetail">速度: 50%</span>
                    </div>
                </div>
                
                <div class="tetris-main">
                    <div class="tetris-game-board">
                        <canvas id="tetrisCanvasDetail" width="300" height="600"></canvas>
                        <div class="game-overlay" id="gameOverlayDetail">
                            <div class="game-start-screen">
                                <h3>🎮 俄罗斯方块</h3>
                                <p>控制说明：</p>
                                <div class="controls-help">
                                    <div>← → 移动</div>
                                    <div>↑ 旋转</div>
                                    <div>↓ 下降</div>
                                    <div>空格 瞬降</div>
                                    <div>P 暂停</div>
                                    <div>M 切换模式</div>
                                </div>
                                <button class="start-game-btn" onclick="startTetrisInDetail()">
                                    <i class="fas fa-play"></i> 开始游戏
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="tetris-sidebar">
                        <div class="score-panel">
                            <h4>得分</h4>
                            <div class="score-value" id="scoreValueDetail">0</div>
                        </div>
                        
                        <div class="level-panel">
                            <h4>等级</h4>
                            <div class="level-value" id="levelValueDetail">1</div>
                        </div>
                        
                        <div class="lines-panel">
                            <h4>消除行数</h4>
                            <div class="lines-value" id="linesValueDetail">0</div>
                        </div>
                        
                        <div class="next-panel">
                            <h4>下一个</h4>
                            <canvas id="nextCanvasDetail" width="80" height="80"></canvas>
                        </div>
                        
                        <div class="game-controls">
                            <button class="control-btn" onclick="pauseTetrisInDetail()" id="pauseBtnDetail">
                                <i class="fas fa-pause"></i> 暂停
                            </button>
                            <button class="control-btn" onclick="restartTetrisInDetail()">
                                <i class="fas fa-redo"></i> 重新开始
                            </button>
                            <button class="control-btn" onclick="tetrisGame.togglePracticeMode()">
                                <i class="fas fa-graduation-cap"></i> 练习模式
                            </button>
                        </div>
                        
                        <div class="speed-controls">
                            <h4>速度控制</h4>
                            <div class="speed-buttons">
                                <button class="speed-btn" onclick="tetrisGame.adjustSpeed(1.2)">
                                    <i class="fas fa-minus"></i> 减速
                                </button>
                                <button class="speed-btn" onclick="tetrisGame.adjustSpeed(0.8)">
                                    <i class="fas fa-plus"></i> 加速
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        // 其他游戏显示模拟界面
        gameContainer.innerHTML = `
            <div class="game-loading">
                <i class="fas fa-spinner fa-spin fa-3x"></i>
                <h3>游戏加载中...</h3>
                <p>在实际应用中，这里会嵌入游戏内容</p>
                <div style="margin-top: 2rem;">
                    <button class="detail-play-btn" onclick="simulateGameLoadInDetail(${gameId})">
                        <i class="fas fa-gamepad"></i> 模拟游戏加载
                    </button>
                </div>
            </div>
        `;
    }
}

// 模拟游戏加载（详情页面）
function simulateGameLoadInDetail(gameId) {
    const game = gamesDatabase.find(g => g.id === gameId);
    const gameContainer = document.getElementById(`gamePlayContainer-${gameId}`);
    
    if (gameContainer) {
        gameContainer.innerHTML = `
            <div class="game-running">
                <div class="game-screen">
                    <i class="fas fa-gamepad fa-4x"></i>
                    <h2>${game.title} 正在运行</h2>
                    <p>在真实环境中，这里会是实际的游戏画面</p>
                    <div class="game-controls">
                        <button class="control-btn" onclick="pauseGame(${gameId})">
                            <i class="fas fa-pause"></i> 暂停
                        </button>
                        <button class="control-btn" onclick="stopGameInDetail(${gameId})">
                            <i class="fas fa-stop"></i> 停止游戏
                        </button>
                        <button class="control-btn" onclick="fullscreenGame(${gameId})">
                            <i class="fas fa-expand"></i> 全屏
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
}

// 停止游戏（详情页面）
function stopGameInDetail(gameId) {
    const gameContainer = document.getElementById(`gamePlayContainer-${gameId}`);
    
    // 如果是俄罗斯方块，停止游戏循环
    if (gameId === 16) {
        tetrisGame.stop();
    }
    
    if (gameContainer) {
        gameContainer.innerHTML = `
            <div class="game-play-placeholder">
                <i class="fas fa-gamepad fa-4x"></i>
                <h3>点击"开始游戏"开始体验</h3>
                <p>游戏将在此区域加载</p>
            </div>
        `;
    }
}

// 暂停游戏
function pauseGame(gameId) {
    alert('游戏已暂停');
}

// 全屏游戏
function fullscreenGame(gameId) {
    const gameContainer = document.getElementById(`gamePlayContainer-${gameId}`);
    if (gameContainer && gameContainer.requestFullscreen) {
        gameContainer.requestFullscreen();
    } else {
        alert('您的浏览器不支持全屏功能');
    }
}

// 加载相关游戏（详情页面）
function loadRelatedGamesInDetail(currentGame) {
    const container = document.getElementById(`relatedGamesDetail-${currentGame.id}`);
    if (!container) return;
    
    // 筛选同类游戏，排除当前游戏
    const relatedGames = gamesDatabase
        .filter(game => game.category === currentGame.category && game.id !== currentGame.id)
        .slice(0, 4); // 只显示4个相关游戏
    
    container.innerHTML = '';
    
    relatedGames.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'related-game-card-detail';
        gameCard.onclick = () => showGameDetail(game.id);
        
        gameCard.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="related-game-image-detail">
            <div class="related-game-info-detail">
                <div class="related-game-title-detail">${game.title}</div>
                <div class="related-game-rating-detail">
                    <i class="fas fa-star"></i>
                    <span>${game.rating}</span>
                </div>
                <span class="related-game-category-detail">${getCategoryName(game.category)}</span>
            </div>
        `;
        
        container.appendChild(gameCard);
    });
}

// 格式化播放次数
function formatPlays(plays) {
    if (plays >= 1000000) {
        return (plays / 1000000).toFixed(1) + 'M';
    } else if (plays >= 1000) {
        return (plays / 1000).toFixed(1) + 'K';
    }
    return plays.toString();
}

// 显示加载动画
function showLoading() {
    loadingOverlay.style.display = 'flex';
}

// 隐藏加载动画
function hideLoading() {
    loadingOverlay.style.display = 'none';
}

// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 滚动动画
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // 观察所有需要动画的元素
    document.querySelectorAll('.category-btn, .game-card').forEach(el => {
        observer.observe(el);
    });
}

// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(255, 255, 255, 0.2), 0 0 50px rgba(255, 255, 255, 0.1)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.8)';
        header.style.boxShadow = '0 2px 20px rgba(255, 255, 255, 0.1), 0 0 50px rgba(255, 255, 255, 0.05)';
    }
});

// 添加模态框样式
const modalStyles = `
<style>
.game-modal-content {
    max-height: 80vh;
    overflow-y: auto;
}

.game-modal-header {
    display: flex;
    gap: 2rem;
    margin-bottom: 2rem;
}

.game-modal-image {
    width: 300px;
    height: 200px;
    object-fit: cover;
    border-radius: 15px;
    flex-shrink: 0;
}

.game-modal-info {
    flex: 1;
}

.game-modal-title {
    font-size: 2rem;
    font-weight: bold;
    color: #333;
    margin-bottom: 1rem;
}

.game-modal-description {
    font-size: 1.1rem;
    color: #666;
    line-height: 1.6;
    margin-bottom: 1.5rem;
}

.game-modal-meta {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.meta-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #555;
}

.meta-item i {
    color: #667eea;
    width: 20px;
}

.game-modal-actions {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
}

.play-game-btn,
.favorite-btn,
.share-btn,
.detail-btn {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 25px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.play-game-btn {
    background: #667eea;
    color: white;
}

.play-game-btn:hover {
    background: #5a67d8;
    transform: translateY(-2px);
}

.favorite-btn {
    background: #f56565;
    color: white;
}

.favorite-btn:hover {
    background: #e53e3e;
    transform: translateY(-2px);
}

.share-btn {
    background: #48bb78;
    color: white;
}

.share-btn:hover {
    background: #38a169;
    transform: translateY(-2px);
}

.detail-btn {
    background: #667eea;
    color: white;
}

.detail-btn:hover {
    background: #5a67d8;
    transform: translateY(-2px);
}

.game-modal-iframe {
    background: #f8f9fa;
    border-radius: 15px;
    padding: 3rem;
    text-align: center;
    color: #666;
}

.game-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
}

.no-games-message {
    grid-column: 1 / -1;
    text-align: center;
    padding: 3rem;
    color: #666;
}

.no-games-message i {
    color: #ccc;
    margin-bottom: 1rem;
}

.no-games-message h3 {
    margin-bottom: 0.5rem;
    color: #333;
}

@media (max-width: 768px) {
    .game-modal-header {
        flex-direction: column;
        text-align: center;
    }
    
    .game-modal-image {
        width: 100%;
        height: 200px;
    }
    
    .game-modal-actions {
        justify-content: center;
    }
}
</style>
`;

// 添加样式到页面
document.head.insertAdjacentHTML('beforeend', modalStyles);

// 修复模态框按钮样式
const extraModalStyles = `
<style>
.game-modal-actions {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
}

@media (max-width: 480px) {
    .game-modal-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem;
    }
    
    .play-game-btn {
        grid-column: 1 / -1;
        width: 100%;
        justify-content: center;
    }
    
    .favorite-btn,
    .share-btn,
    .detail-btn {
        justify-content: center;
    }
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', extraModalStyles);

// 俄罗斯方块游戏逻辑
let tetrisGame = {
    canvas: null,
    ctx: null,
    nextCanvas: null,
    nextCtx: null,
    board: [],
    currentPiece: null,
    nextPiece: null,
    score: 0,
    level: 1,
    lines: 0,
    dropTime: 0,
    dropInterval: 1000,
    baseDropInterval: 1000,
    isPlaying: false,
    isPaused: false,
    practiceMode: false,
    manualDrop: false,
    
    // 方块定义
    pieces: {
        'I': [
            [[0,0,0,0], [1,1,1,1], [0,0,0,0], [0,0,0,0]]
        ],
        'O': [
            [[1,1], [1,1]]
        ],
        'T': [
            [[0,1,0], [1,1,1], [0,0,0]],
            [[0,1,0], [0,1,1], [0,1,0]],
            [[0,0,0], [1,1,1], [0,1,0]],
            [[0,1,0], [1,1,0], [0,1,0]]
        ],
        'S': [
            [[0,1,1], [1,1,0], [0,0,0]],
            [[0,1,0], [0,1,1], [0,0,1]]
        ],
        'Z': [
            [[1,1,0], [0,1,1], [0,0,0]],
            [[0,0,1], [0,1,1], [0,1,0]]
        ],
        'J': [
            [[1,0,0], [1,1,1], [0,0,0]],
            [[0,1,1], [0,1,0], [0,1,0]],
            [[0,0,0], [1,1,1], [0,0,1]],
            [[0,1,0], [0,1,0], [1,1,0]]
        ],
        'L': [
            [[0,0,1], [1,1,1], [0,0,0]],
            [[0,1,0], [0,1,0], [0,1,1]],
            [[0,0,0], [1,1,1], [1,0,0]],
            [[1,1,0], [0,1,0], [0,1,0]]
        ]
    },
    
    colors: {
        'I': '#00f0f0',
        'O': '#f0f000',
        'T': '#a000f0',
        'S': '#00f000',
        'Z': '#f00000',
        'J': '#0000f0',
        'L': '#f0a000'
    },
    
    init: function() {
        this.canvas = document.getElementById('tetrisCanvas') || document.getElementById('tetrisCanvasDetail');
        this.ctx = this.canvas.getContext('2d');
        this.nextCanvas = document.getElementById('nextCanvas') || document.getElementById('nextCanvasDetail');
        this.nextCtx = this.nextCanvas.getContext('2d');
        
        // 初始化游戏板
        this.board = Array(20).fill().map(() => Array(10).fill(0));
        
        this.bindEvents();
        this.generateNewPiece();
        this.generateNextPiece();
        this.draw();
    },
    
    bindEvents: function() {
        // 防止重复按键的标志
        this.keysPressed = {};
        
        document.addEventListener('keydown', (e) => {
            if (!this.isPlaying || this.isPaused) return;
            if (this.keysPressed[e.key]) return; // 防止重复触发
            
            this.keysPressed[e.key] = true;
            
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.movePiece(-1, 0);
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.movePiece(1, 0);
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    if (this.practiceMode) {
                        this.manualDrop = true; // 在练习模式下标记手动下落
                    } else {
                        this.movePiece(0, 1);
                    }
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    this.rotatePiece();
                    break;
                case ' ':
                    e.preventDefault();
                    this.hardDrop();
                    break;
                case 'p':
                case 'P':
                    e.preventDefault();
                    this.pause();
                    break;
                case 'm':
                case 'M':
                    e.preventDefault();
                    this.togglePracticeMode();
                    break;
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keysPressed[e.key] = false;
        });
    },
    
    generateNewPiece: function() {
        const pieces = Object.keys(this.pieces);
        const randomPiece = pieces[Math.floor(Math.random() * pieces.length)];
        
        this.currentPiece = {
            type: randomPiece,
            x: 4,
            y: 0,
            rotation: 0,
            shape: this.pieces[randomPiece][0]
        };
    },
    
    generateNextPiece: function() {
        const pieces = Object.keys(this.pieces);
        const randomPiece = pieces[Math.floor(Math.random() * pieces.length)];
        
        this.nextPiece = {
            type: randomPiece,
            shape: this.pieces[randomPiece][0]
        };
        
        this.drawNext();
    },
    
    movePiece: function(dx, dy) {
        // 检查新位置是否有效
        if (this.isValidMove(this.currentPiece.x + dx, this.currentPiece.y + dy, this.currentPiece.shape)) {
            this.currentPiece.x += dx;
            this.currentPiece.y += dy;
            this.draw();
            return true;
        } else {
            // 如果是向下移动且无法移动，立即放置方块
            if (dy > 0) {
                this.placePiece();
                return false;
            }
            // 如果是水平移动失败，不执行任何操作
            return false;
        }
    },
    
    rotatePiece: function() {
        const rotations = this.pieces[this.currentPiece.type];
        const nextRotation = (this.currentPiece.rotation + 1) % rotations.length;
        const newShape = rotations[nextRotation];
        
        if (this.isValidMove(this.currentPiece.x, this.currentPiece.y, newShape)) {
            this.currentPiece.rotation = nextRotation;
            this.currentPiece.shape = newShape;
            this.draw();
        }
    },
    
    hardDrop: function() {
        // 持续向下移动直到碰到底部或其他方块
        while (this.isValidMove(this.currentPiece.x, this.currentPiece.y + 1, this.currentPiece.shape)) {
            this.currentPiece.y++;
        }
        // 一旦无法继续下降，立即放置方块
        this.placePiece();
        this.draw();
    },
    
    isValidMove: function(x, y, shape) {
        for (let row = 0; row < shape.length; row++) {
            for (let col = 0; col < shape[row].length; col++) {
                if (shape[row][col]) {
                    const newX = x + col;
                    const newY = y + row;
                    
                    // 检查是否超出左右边界
                    if (newX < 0 || newX >= 10) return false;
                    
                    // 检查是否碰到底部边界
                    if (newY >= 20) return false;
                    
                    // 检查是否与已放置的方块碰撞（只检查在游戏区域内的部分）
                    if (newY >= 0 && this.board[newY][newX]) return false;
                }
            }
        }
        return true;
    },
    
    placePiece: function() {
        // 检查游戏是否结束（方块放置位置是否超出顶部）
        for (let row = 0; row < this.currentPiece.shape.length; row++) {
            for (let col = 0; col < this.currentPiece.shape[row].length; col++) {
                if (this.currentPiece.shape[row][col]) {
                    const x = this.currentPiece.x + col;
                    const y = this.currentPiece.y + row;
                    
                    if (y < 0) {
                        this.gameOver();
                        return;
                    }
                    
                    if (y >= 0 && y < 20 && x >= 0 && x < 10) {
                        this.board[y][x] = this.currentPiece.type;
                    }
                }
            }
        }
        
        this.clearLines();
        
        // 生成新方块
        this.currentPiece = this.nextPiece;
        this.currentPiece.x = 4;
        this.currentPiece.y = 0;
        this.currentPiece.rotation = 0;
        this.generateNextPiece();
        
        // 检查新方块是否能放置（如果不能，游戏结束）
        if (!this.isValidMove(this.currentPiece.x, this.currentPiece.y, this.currentPiece.shape)) {
            this.gameOver();
            return;
        }
        
        this.draw();
    },
    
    clearLines: function() {
        let linesCleared = 0;
        
        for (let row = 19; row >= 0; row--) {
            if (this.board[row].every(cell => cell !== 0)) {
                this.board.splice(row, 1);
                this.board.unshift(Array(10).fill(0));
                linesCleared++;
                row++; // 检查同一行，因为数组已经移动
            }
        }
        
        if (linesCleared > 0) {
            this.updateScore(linesCleared);
            this.lines += linesCleared;
            this.level = Math.floor(this.lines / 10) + 1;
            this.dropInterval = Math.max(100, 1000 - (this.level - 1) * 100);
            this.updateDisplay();
        }
    },
    
    updateScore: function(lines) {
        const scores = [0, 100, 300, 500, 800];
        this.score += scores[lines] * this.level;
    },
    
    updateDisplay: function() {
        const scoreElement = document.getElementById('scoreValue') || document.getElementById('scoreValueDetail');
        const levelElement = document.getElementById('levelValue') || document.getElementById('levelValueDetail');
        const linesElement = document.getElementById('linesValue') || document.getElementById('linesValueDetail');
        
        if (scoreElement) scoreElement.textContent = this.score;
        if (levelElement) levelElement.textContent = this.level;
        if (linesElement) linesElement.textContent = this.lines;
    },
    
    draw: function() {
        // 清空画布
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制网格
        this.drawGrid();
        
        // 绘制已放置的方块
        this.drawBoard();
        
        // 绘制当前方块
        if (this.currentPiece) {
            this.drawPiece(this.currentPiece.x, this.currentPiece.y, this.currentPiece.shape, this.currentPiece.type);
        }
    },
    
    drawGrid: function() {
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 1;
        
        // 垂直线
        for (let x = 0; x <= 10; x++) {
            this.ctx.beginPath();
            this.ctx.moveTo(x * 30, 0);
            this.ctx.lineTo(x * 30, 600);
            this.ctx.stroke();
        }
        
        // 水平线
        for (let y = 0; y <= 20; y++) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y * 30);
            this.ctx.lineTo(300, y * 30);
            this.ctx.stroke();
        }
    },
    
    drawBoard: function() {
        for (let row = 0; row < 20; row++) {
            for (let col = 0; col < 10; col++) {
                if (this.board[row][col]) {
                    this.drawBlock(col * 30, row * 30, this.colors[this.board[row][col]]);
                }
            }
        }
    },
    
    drawPiece: function(x, y, shape, type) {
        for (let row = 0; row < shape.length; row++) {
            for (let col = 0; col < shape[row].length; col++) {
                if (shape[row][col]) {
                    this.drawBlock((x + col) * 30, (y + row) * 30, this.colors[type]);
                }
            }
        }
    },
    
    drawBlock: function(x, y, color) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x + 1, y + 1, 28, 28);
        
        // 添加高光效果
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.fillRect(x + 1, y + 1, 28, 4);
        this.ctx.fillRect(x + 1, y + 1, 4, 28);
    },
    
    drawNext: function() {
        this.nextCtx.fillStyle = '#f8f9fa';
        this.nextCtx.fillRect(0, 0, 80, 80);
        
        if (this.nextPiece) {
            const shape = this.nextPiece.shape;
            const blockSize = 15;
            const offsetX = (80 - shape[0].length * blockSize) / 2;
            const offsetY = (80 - shape.length * blockSize) / 2;
            
            for (let row = 0; row < shape.length; row++) {
                for (let col = 0; col < shape[row].length; col++) {
                    if (shape[row][col]) {
                        this.nextCtx.fillStyle = this.colors[this.nextPiece.type];
                        this.nextCtx.fillRect(
                            offsetX + col * blockSize + 1,
                            offsetY + row * blockSize + 1,
                            blockSize - 2,
                            blockSize - 2
                        );
                    }
                }
            }
        }
    },
    
    gameLoop: function(timestamp) {
        if (!this.isPlaying || this.isPaused) {
            this.animationId = null;
            return;
        }
        
        // 在练习模式下，只有手动下落才会移动方块
        if (!this.practiceMode && timestamp - this.dropTime > this.dropInterval) {
            this.movePiece(0, 1);
            this.dropTime = timestamp;
        } else if (this.practiceMode && this.manualDrop) {
            this.movePiece(0, 1);
            this.manualDrop = false;
        }
        
        this.animationId = requestAnimationFrame((timestamp) => this.gameLoop(timestamp));
    },
    
    start: function() {
        this.isPlaying = true;
        this.isPaused = false;
        const overlay = document.getElementById('gameOverlay') || document.getElementById('gameOverlayDetail');
        const pauseBtn = document.getElementById('pauseBtn') || document.getElementById('pauseBtnDetail');
        
        if (overlay) overlay.style.display = 'none';
        if (pauseBtn) pauseBtn.disabled = false;
        
        this.gameLoop(performance.now());
    },
    
    stop: function() {
        this.isPlaying = false;
        this.isPaused = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    },
    
    pause: function() {
        this.isPaused = !this.isPaused;
        const pauseBtn = document.getElementById('pauseBtn') || document.getElementById('pauseBtnDetail');
        const overlay = document.getElementById('gameOverlay') || document.getElementById('gameOverlayDetail');
        const isDetailPage = document.getElementById('pauseBtnDetail') !== null;
        
        if (this.isPaused) {
            if (pauseBtn) pauseBtn.innerHTML = '<i class="fas fa-play"></i> 继续';
            if (overlay) {
                overlay.style.display = 'flex';
                overlay.innerHTML = `
                    <div class="game-pause-screen">
                        <h3>⏸️ 游戏暂停</h3>
                        <button class="start-game-btn" onclick="${isDetailPage ? 'pauseTetrisInDetail' : 'pauseTetris'}()">
                            <i class="fas fa-play"></i> 继续游戏
                        </button>
                    </div>
                `;
            }
        } else {
            if (pauseBtn) pauseBtn.innerHTML = '<i class="fas fa-pause"></i> 暂停';
            if (overlay) overlay.style.display = 'none';
            this.gameLoop(performance.now());
        }
    },
    
    togglePracticeMode: function() {
        this.practiceMode = !this.practiceMode;
        const practiceIndicator = document.getElementById('practiceIndicator') || document.getElementById('practiceIndicatorDetail');
        if (practiceIndicator) {
            practiceIndicator.textContent = this.practiceMode ? '练习模式' : '正常模式';
            practiceIndicator.style.color = this.practiceMode ? '#f56565' : '#48bb78';
        }
        
        // 显示模式切换提示
        this.showModeChangeMessage();
    },
    
    showModeChangeMessage: function() {
        const overlay = document.getElementById('gameOverlay') || document.getElementById('gameOverlayDetail');
        if (overlay && this.isPlaying) {
            const originalDisplay = overlay.style.display;
            overlay.style.display = 'flex';
            overlay.innerHTML = `
                <div class="mode-change-message">
                    <h3>${this.practiceMode ? '🎯 练习模式' : '⚡ 正常模式'}</h3>
                    <p>${this.practiceMode ? '方块不会自动下落，用↓键手动控制' : '方块会自动下落'}</p>
                    <small>按M键切换模式</small>
                </div>
            `;
            
            setTimeout(() => {
                if (overlay) overlay.style.display = originalDisplay;
            }, 2000);
        }
    },
    
    adjustSpeed: function(factor) {
        this.baseDropInterval = Math.max(100, Math.min(2000, this.baseDropInterval * factor));
        this.dropInterval = Math.max(100, this.baseDropInterval - (this.level - 1) * 100);
        const speedIndicator = document.getElementById('speedIndicator') || document.getElementById('speedIndicatorDetail');
        if (speedIndicator) {
            const speedPercent = Math.round((2000 - this.baseDropInterval) / 1900 * 100);
            speedIndicator.textContent = `速度: ${speedPercent}%`;
        }
    },
    
    restart: function() {
        this.stop(); // 停止游戏循环
        this.score = 0;
        this.level = 1;
        this.lines = 0;
        this.dropInterval = this.baseDropInterval;
        this.isPlaying = false;
        this.isPaused = false;
        this.manualDrop = false;
        this.board = Array(20).fill().map(() => Array(10).fill(0));
        
        this.generateNewPiece();
        this.generateNextPiece();
        this.updateDisplay();
        this.draw();
        
        const overlay = document.getElementById('gameOverlay') || document.getElementById('gameOverlayDetail');
        const pauseBtn = document.getElementById('pauseBtn') || document.getElementById('pauseBtnDetail');
        const isDetailPage = document.getElementById('pauseBtnDetail') !== null;
        
        if (overlay) {
            overlay.style.display = 'flex';
            overlay.innerHTML = `
                <div class="game-start-screen">
                                                <h3>🎮 俄罗斯方块</h3>
                            <p>控制说明：</p>
                            <div class="controls-help">
                                <div>← → 移动</div>
                                <div>↑ 旋转</div>
                                <div>↓ 下降</div>
                                <div>空格 瞬降</div>
                                <div>P 暂停</div>
                                <div>M 切换模式</div>
                            </div>
                    <button class="start-game-btn" onclick="${isDetailPage ? 'startTetrisInDetail' : 'startTetris'}()">
                        <i class="fas fa-play"></i> 开始游戏
                    </button>
                </div>
            `;
        }
        
        if (pauseBtn) {
            pauseBtn.innerHTML = '<i class="fas fa-pause"></i> 暂停';
            pauseBtn.disabled = true;
        }
    },
    
    gameOver: function() {
        this.stop(); // 停止游戏循环
        this.isPlaying = false;
        
        const overlay = document.getElementById('gameOverlay') || document.getElementById('gameOverlayDetail');
        const pauseBtn = document.getElementById('pauseBtn') || document.getElementById('pauseBtnDetail');
        const isDetailPage = document.getElementById('pauseBtnDetail') !== null;
        
        if (overlay) {
            overlay.style.display = 'flex';
            overlay.innerHTML = `
                <div class="game-over-screen">
                    <h3>🎮 游戏结束</h3>
                    <p>最终得分: <strong>${this.score}</strong></p>
                    <p>消除行数: <strong>${this.lines}</strong></p>
                    <p>达到等级: <strong>${this.level}</strong></p>
                    <button class="start-game-btn" onclick="${isDetailPage ? 'restartTetrisInDetail' : 'restartTetris'}()">
                        <i class="fas fa-redo"></i> 重新开始
                    </button>
                </div>
            `;
        }
        
        if (pauseBtn) pauseBtn.disabled = true;
    }
};

// 俄罗斯方块控制函数
function startTetris() {
    tetrisGame.init();
    tetrisGame.start();
}

function pauseTetris() {
    tetrisGame.pause();
}

function restartTetris() {
    tetrisGame.restart();
}

// 详情页面的俄罗斯方块控制函数
function startTetrisInDetail() {
    tetrisGame.stop(); // 确保停止之前的游戏循环
    tetrisGame.init();
    tetrisGame.start();
}

function pauseTetrisInDetail() {
    tetrisGame.pause();
}

function restartTetrisInDetail() {
    tetrisGame.restart();
} 

// FPS计数器类
class FPSCounter {
    constructor() {
        this.fps = 0;
        this.frameCount = 0;
        this.lastTime = performance.now();
        this.updateInterval = 100; // 每100ms更新一次显示
        this.element = null;
        this.init();
    }

    init() {
        // 创建FPS显示元素
        this.element = document.createElement('div');
        this.element.className = 'fps-counter high-fps';
        this.element.textContent = '60';
        document.body.appendChild(this.element);
    }

    update() {
        this.frameCount++;
        const currentTime = performance.now();
        const deltaTime = currentTime - this.lastTime;

        if (deltaTime >= this.updateInterval) {
            // 计算FPS：帧数 / 时间差(秒)
            this.fps = Math.round((this.frameCount * 1000) / deltaTime);
            this.frameCount = 0;
            this.lastTime = currentTime;

            // 更新显示
            if (this.element) {
                this.element.textContent = this.fps.toString();
                this.updateFPSClass();
            }
        }
    }

    updateFPSClass() {
        // 移除所有FPS类
        this.element.classList.remove('low-fps', 'medium-fps', 'high-fps');
        
        // 根据FPS值添加相应的类
        if (this.fps < 30) {
            this.element.classList.add('low-fps');
        } else if (this.fps < 50) {
            this.element.classList.add('medium-fps');
        } else {
            this.element.classList.add('high-fps');
        }
    }

    destroy() {
        if (this.element) {
            this.element.remove();
            this.element = null;
        }
    }
}

// 全局FPS计数器实例
let fpsCounter = null;