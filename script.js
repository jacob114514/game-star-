// 游戏数据库
const gamesDatabase = [
    {
        id: 25,
        title: "使命召唤13：无限战争 (Call of Duty: Infinite Warfare)",
        description: "一款革命性的未来科幻射击游戏！在遥远的未来，地球资源枯竭，人类向太空扩张。作为精英士兵，驾驶战斗机在太空中作战，体验零重力战斗和星际征战。拥有震撼的单人战役、紧张的多人对战和僵尸模式，重新定义现代射击游戏。",
        category: "shooter",
        image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=300&fit=crop",
        rating: 4.3,
        plays: 85000000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 24,
        title: "刺客信条：英灵殿 (Assassin's Creed Valhalla)",
        description: "一款史诗级维京时代动作RPG游戏！扮演维京战士艾沃尔，率领氏族从挪威严酷的土地征战到英格兰富饶的王国。体验维京文化的荣耀与野蛮，建立定居点，结盟和征服，在刺客与圣殿骑士的千年战争中书写自己的传奇。",
        category: "action",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
        rating: 4.7,
        plays: 120000000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 23,
        title: "底特律：化身为人 (Detroit: Become Human)",
        description: "一款引人深思的互动电影式冒险游戏！在2038年的底特律，仿生人开始觉醒自我意识。通过三个仿生人角色康纳、卡拉和马库斯的视角，探索人工智能、自由意志和人性的深刻主题。每个选择都将影响故事走向，体验多重结局的震撼剧情。",
        category: "adventure",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop",
        rating: 4.8,
        plays: 75000000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 22,
        title: "赛博朋克2077 (Cyberpunk 2077)",
        description: "一款史诗级开放世界动作RPG游戏！在2077年的夜之城中扮演赛博朋克V，体验高科技低生活的未来世界。拥有深度的角色定制、分支剧情、赛博改造系统和令人震撼的视觉效果。探索霓虹闪烁的大都市，成为传奇雇佣兵。",
        category: "action",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
        rating: 4.6,
        plays: 95000000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 21,
        title: "极限竞速：地平线4 (Forza Horizon 4)",
        description: "一款经典开放世界赛车游戏！在英国四季变换的美丽景观中驾驶超过450辆授权汽车，体验动态季节系统带来的全新驾驶体验。拥有湖区、爱丁堡、科茨沃尔德等标志性英伦风光，是系列中最受欢迎的作品之一。",
        category: "racing",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
        rating: 4.9,
        plays: 150000000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 20,
        title: "极限竞速：地平线5 (Forza Horizon 5)",
        description: "一款顶级开放世界赛车游戏！在墨西哥壮丽多样的景观中驾驶超过500辆世界顶级跑车，体验史上最大的地平线赛车节。拥有令人惊叹的视觉效果、动态天气系统、丰富的赛车定制和无与伦比的驾驶体验。",
        category: "racing",
        image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop",
        rating: 4.8,
        plays: 120000000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 19,
        title: "荒野大镖客2 (Red Dead Redemption 2)",
        description: "一款史诗级开放世界西部动作冒险游戏！体验1899年美国开拓时代的壮阔西部世界，扮演亡命之徒亚瑟·摩根，与范德林帮一起在法律与文明的边缘生存。拥有令人惊叹的开放世界、深度角色塑造、真实的生存机制和丰富的故事内容。",
        category: "action",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
        rating: 4.9,
        plays: 95000000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 18,
        title: "孤岛惊魂6 (Far Cry 6)",
        description: "一款开放世界第一人称射击游戏！在虚构的热带岛国亚拉中体验革命斗争，对抗独裁者安东·卡斯蒂略的残暴统治。拥有广阔的开放世界、丰富的武器系统、载具驾驶、战术射击等多样化玩法。与游击队员一起策划推翻暴政的行动，体验紧张刺激的战斗。",
        category: "action",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
        rating: 4.7,
        plays: 85000000,
        featured: true,
        gameUrl: "#"
    },
    {
        id: 17,
        title: "侠盗猎车手5 (GTA5)",
        description: "一款开放世界动作冒险游戏！在洛圣都这个虚拟的洛杉矶中自由探索，体验三个主角的犯罪故事。拥有庞大的开放世界、丰富的任务系统、载具驾驶、射击战斗等多样化玩法。支持在线模式，与全球玩家一起体验各种活动和任务。",
        category: "action",
        image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=300&fit=crop",
        rating: 4.8,
        plays: 125000000,
        featured: true,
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

// 游戏截图数据库
const gameScreenshots = {
    25: [
        "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1549094310-bbe2fd04f78b?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1573883430492-aaba2337eb50?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=800&h=450&fit=crop"
    ],
    24: [
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1565031491910-e57fac031c41?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1549880181-56a44cf4a9a5?w=800&h=450&fit=crop"
    ],
    23: [
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800&h=450&fit=crop"
    ],
    22: [
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1564866657315-9dc62e869bfb?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1518617479625-e4b7bbfce89b?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=800&h=450&fit=crop"
    ],
    21: [
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1544829264-8d2f5a30b3e5?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1486664701079-26d4fe645e66?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1585909695284-32d2985ac9c0?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=450&fit=crop"
    ],
    17: [
        "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=800&h=450&fit=crop"
    ],
    18: [
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1530176611600-d05a6387d07d?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800&h=450&fit=crop"
    ],
    19: [
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1544198365-f5d60b6d8190?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1503435824048-a799a3a84bf7?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1460904577954-8fadb262612c?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&h=450&fit=crop"
    ],
    20: [
        "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1580414193489-3a3d6c2a9014?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1544829264-8d2f5a30b3e5?w=800&h=450&fit=crop"
    ],
    16: [
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1606503153255-59d8b8b2b5b8?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=450&fit=crop",
        "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=450&fit=crop"
    ]
};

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
    // 延迟显示广告弹窗
    setTimeout(showBottomAd, 3000);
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
                ${game.id === 17 || game.id === 18 || game.id === 19 || game.id === 20 || game.id === 21 || game.id === 22 || game.id === 23 || game.id === 24 || game.id === 25 ? `
                <button class="download-btn" onclick="showDownloadInfo(${game.id})">
                    <i class="fas fa-download"></i> 下载游戏
                </button>
                ` : ''}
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
        // 俄罗斯方块游戏，创建可玩的游戏
        if (gameId === 16) {
            createTetrisGame();
        } else if (gameId === 17) {
            // GTA5游戏，创建模拟游戏界面
            createGTA5Game();
        } else if (gameId === 18) {
            // 孤岛惊魂6游戏，创建模拟游戏界面
            createFarCry6Game();
        } else if (gameId === 19) {
            // 荒野大镖客2游戏，创建模拟游戏界面
            createRDR2Game();
        } else if (gameId === 20) {
            // 地平线5游戏，创建模拟游戏界面
            createFH5Game();
        } else if (gameId === 21) {
            // 地平线4游戏，创建模拟游戏界面
            createFH4Game();
        } else if (gameId === 22) {
            // 赛博朋克2077游戏，创建模拟游戏界面
            createCyberpunk2077Game();
        } else if (gameId === 23) {
            // 底特律化身为人游戏，创建模拟游戏界面
            createDetroitGame();
        } else if (gameId === 24) {
            // 刺客信条英灵殿游戏，创建模拟游戏界面
            createValhallaGame();
        } else if (gameId === 25) {
            // 使命召唤13无限战争游戏，创建模拟游戏界面
            createCODGame();
        } else {
            // 其他游戏显示通用错误信息
            alert(`游戏暂时不可用: ${game.title}\n\n该游戏正在开发中。`);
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

// 创建GTA5游戏界面
function createGTA5Game() {
    // GTA5游戏界面已被移除
    alert('GTA5游戏体验功能暂时不可用');
}

// 创建孤岛惊魂6游戏界面
function createFarCry6Game() {
    // 孤岛惊魂6游戏界面已被移除
    alert('孤岛惊魂6游戏体验功能暂时不可用');
}

// 创建荒野大镖客2游戏界面
function createRDR2Game() {
    // 荒野大镖客2游戏界面已被移除
    alert('荒野大镖客2游戏体验功能暂时不可用');
}

// 创建地平线5游戏界面
function createFH5Game() {
    // 地平线5游戏界面已被移除
    alert('极限竞速：地平线5游戏体验功能暂时不可用');
}

// 创建地平线4游戏界面
function createFH4Game() {
    // 地平线4游戏界面已被移除
    alert('极限竞速：地平线4游戏体验功能暂时不可用');
}

// 创建赛博朋克2077游戏界面
function createCyberpunk2077Game() {
    // 赛博朋克2077游戏界面已被移除
    alert('赛博朋克2077游戏体验功能暂时不可用');
}

// 创建底特律化身为人游戏界面
function createDetroitGame() {
    // 底特律化身为人游戏界面已被移除
    alert('底特律：化身为人游戏体验功能暂时不可用');
}

// 创建刺客信条英灵殿游戏界面
function createValhallaGame() {
    // 刺客信条英灵殿游戏界面已被移除
    alert('刺客信条：英灵殿游戏体验功能暂时不可用');
}

// 创建使命召唤13无限战争游戏界面
function createCODGame() {
    // 使命召唤13无限战争游戏界面已被移除
    alert('使命召唤13：无限战争游戏体验功能暂时不可用');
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
                        ${game.id === 17 || game.id === 18 || game.id === 19 || game.id === 20 || game.id === 21 || game.id === 22 || game.id === 23 || game.id === 24 || game.id === 25 ? `
                        <button class="detail-download-btn" onclick="showDownloadInfo(${game.id})">
                            <i class="fas fa-download"></i>
                            下载游戏
                        </button>
                        ` : ''}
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
                
                <!-- 游戏截图画廊 -->
                <div class="game-gallery">
                    <h3>🖼️ 游戏截图</h3>
                    <div class="gallery-grid" id="gameGallery-${game.id}">
                        <!-- 动态加载游戏截图 -->
                    </div>
                </div>
                
                ${game.id === 17 ? `
                <!-- GTA5游戏详细介绍 -->
                <div class="gta5-guide">
                    <h3 class="guide-title">🎮 侠盗猎车手5 - 开放世界犯罪巨作</h3>
                    
                    <div class="guide-section">
                        <h4>📚 游戏简介</h4>
                        <div class="gta5-intro-content">
                            <div class="tip-item">
                                <strong>游戏类型：</strong> 开放世界动作冒险游戏，由Rockstar Games开发制作
                            </div>
                            <div class="tip-item">
                                <strong>游戏背景：</strong> 设定在虚构的洛圣都（基于洛杉矶），拥有庞大而真实的城市环境
                            </div>
                            <div class="tip-item">
                                <strong>故事情节：</strong> 讲述三个主角迈克尔、富兰克林和崔佛的犯罪故事，情节扣人心弦
                            </div>
                            <div class="tip-item">
                                <strong>游戏特色：</strong> 自由度极高的开放世界，支持单人剧情和多人在线模式
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>👥 三大主角</h4>
                        <div class="gta5-characters">
                            <div class="character-card">
                                <div class="character-icon">👨‍💼</div>
                                <h5>迈克尔·德·圣塔</h5>
                                <p>退休银行劫匪，住在豪宅区，拥有丰富的犯罪经验</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">🧑‍🦱</div>
                                <h5>富兰克林·克林顿</h5>
                                <p>年轻的街头混混，擅长驾驶，渴望改变自己的命运</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">👨‍🦲</div>
                                <h5>崔佛·菲利普</h5>
                                <p>疯狂的犯罪分子，性格暴躁，是迈克尔的前搭档</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🎮 游戏玩法</h4>
                        <div class="gameplay-features">
                            <div class="feature-grid">
                                <div class="gameplay-item">
                                    <strong>🚗 载具驾驶</strong>
                                    <p>汽车、摩托车、飞机、船只等数百种载具任你选择</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🎯 任务系统</strong>
                                    <p>丰富的主线任务和支线任务，每个都有独特的故事</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🌍 自由探索</strong>
                                    <p>庞大的开放世界，从城市到乡村，从海滩到山区</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>💰 商业经营</strong>
                                    <p>投资股票、购买房产、经营各种合法或非法生意</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🎨 角色定制</strong>
                                    <p>自定义角色外观、购买服装、改装载具</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🎪 娱乐活动</strong>
                                    <p>高尔夫、网球、降落伞、潜水等多种休闲活动</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌐 GTA在线模式</h4>
                        <div class="online-features-detail">
                            <div class="tip-item">
                                <strong>多人游戏：</strong> 支持最多30名玩家同时在线，体验各种合作和竞技模式
                            </div>
                            <div class="tip-item">
                                <strong>抢劫任务：</strong> 与朋友组队完成大型抢劫，需要精密的计划和团队合作
                            </div>
                            <div class="tip-item">
                                <strong>竞速比赛：</strong> 参与各种载具的竞速比赛，从街头赛车到空中竞技
                            </div>
                            <div class="tip-item">
                                <strong>商业帝国：</strong> 建立自己的犯罪组织，管理各种非法生意
                            </div>
                            <div class="tip-item">
                                <strong>自定义内容：</strong> 创建自己的任务、竞速赛道和游戏模式
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🏆 游戏成就</h4>
                        <div class="achievements-grid">
                            <div class="achievement-item">
                                <strong>🎯 完美抢劫</strong>
                                <p>不被发现完成银行抢劫</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🏁 速度之王</strong>
                                <p>赢得所有街头竞速比赛</p>
                            </div>
                            <div class="achievement-item">
                                <strong>💎 大富翁</strong>
                                <p>赚取1亿美元财富</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🌟 传奇犯罪</strong>
                                <p>完成所有主线任务</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💡 游戏技巧</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>投资策略：</strong> 关注游戏内股票市场，在任务前后买卖相关公司股票可获得巨额利润
                            </div>
                            <div class="tip-item">
                                <strong>载具收集：</strong> 在每个角色的车库存放心爱的载具，可以随时取用
                            </div>
                            <div class="tip-item">
                                <strong>技能提升：</strong> 通过重复活动提升角色的驾驶、射击、体力等技能
                            </div>
                            <div class="tip-item">
                                <strong>隐秘行动：</strong> 在某些任务中保持低调比正面冲突更有效
                            </div>
                            <div class="tip-item">
                                <strong>探索奖励：</strong> 探索地图可以发现隐藏的收集品和特殊载具
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌟 文化影响</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>销量纪录：</strong> 全球销量超过1.8亿份，是史上最成功的娱乐产品之一
                            </div>
                            <div class="tip-item">
                                <strong>社会现象：</strong> 成为流行文化的一部分，影响了无数玩家和创作者
                            </div>
                            <div class="tip-item">
                                <strong>技术突破：</strong> 在开放世界游戏设计方面树立了新的标杆
                            </div>
                            <div class="tip-item">
                                <strong>持续更新：</strong> 在线模式持续更新新内容，保持游戏的活力
                            </div>
                        </div>
                    </div>
                </div>` : ''}
                
                ${game.id === 18 ? `
                <!-- 孤岛惊魂6游戏详细介绍 -->
                <div class="farcry6-guide">
                    <h3 class="guide-title">🏝️ 孤岛惊魂6 - 热带革命传奇</h3>
                    
                    <div class="guide-section">
                        <h4>📚 游戏简介</h4>
                        <div class="farcry6-intro-content">
                            <div class="tip-item">
                                <strong>游戏类型：</strong> 开放世界第一人称射击游戏，由育碧开发制作
                            </div>
                            <div class="tip-item">
                                <strong>游戏背景：</strong> 设定在虚构的热带岛国亚拉，拥有美丽而危险的自然环境
                            </div>
                            <div class="tip-item">
                                <strong>故事情节：</strong> 扮演游击队员对抗独裁者安东·卡斯蒂略的残暴统治
                            </div>
                            <div class="tip-item">
                                <strong>游戏特色：</strong> 丰富的武器定制、载具战斗和自由度极高的战术选择
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>👥 主要角色</h4>
                        <div class="farcry6-characters">
                            <div class="character-card">
                                <div class="character-icon">🎭</div>
                                <h5>安东·卡斯蒂略</h5>
                                <p>由著名演员吉安卡洛·埃斯波西托饰演的独裁者，残暴统治亚拉</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">⚔️</div>
                                <h5>达尼·罗哈斯</h5>
                                <p>玩家扮演的游击队员，可选择男性或女性角色</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">🔥</div>
                                <h5>克拉拉·加西亚</h5>
                                <p>自由战士领袖，领导反抗军对抗卡斯蒂略政权</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🎮 游戏玩法</h4>
                        <div class="gameplay-features">
                            <div class="feature-grid">
                                <div class="gameplay-item">
                                    <strong>🔫 武器定制</strong>
                                    <p>丰富的武器改装系统，创造独特的战斗工具</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🚁 载具战斗</strong>
                                    <p>驾驶坦克、直升机、摩托车等各种载具参与战斗</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🌴 开放世界</strong>
                                    <p>探索广阔的热带岛屿，从丛林到城市的多样环境</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🎯 战术自由</strong>
                                    <p>选择潜行、正面冲突或混合战术完成任务</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🐕 动物伙伴</strong>
                                    <p>与忠诚的动物伙伴一起战斗，包括鳄鱼和公鸡</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>⚡ 特殊能力</strong>
                                    <p>使用各种特殊装备和能力增强战斗效果</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌍 亚拉岛探索</h4>
                        <div class="world-features-detail">
                            <div class="tip-item">
                                <strong>多样地形：</strong> 从热带雨林到城市街区，每个区域都有独特的挑战
                            </div>
                            <div class="tip-item">
                                <strong>秘密基地：</strong> 建立和升级游击队基地，招募更多反抗军成员
                            </div>
                            <div class="tip-item">
                                <strong>资源收集：</strong> 收集材料制作武器和装备，提升战斗能力
                            </div>
                            <div class="tip-item">
                                <strong>支线任务：</strong> 丰富的支线内容，深入了解亚拉岛的故事
                            </div>
                            <div class="tip-item">
                                <strong>解放行动：</strong> 解放被占领的区域，扩大反抗军的影响力
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🏆 游戏成就</h4>
                        <div class="achievements-grid">
                            <div class="achievement-item">
                                <strong>🗽 自由战士</strong>
                                <p>解放所有被占领区域</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🔫 武器大师</strong>
                                <p>收集并改装所有武器</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🌟 革命英雄</strong>
                                <p>完成所有主线任务</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🦅 天空统治者</strong>
                                <p>掌握所有载具驾驶技能</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💡 游戏技巧</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>潜行优先：</strong> 在敌人发现你之前消除威胁，避免不必要的正面冲突
                            </div>
                            <div class="tip-item">
                                <strong>武器搭配：</strong> 为不同的战斗情况准备多种武器组合
                            </div>
                            <div class="tip-item">
                                <strong>环境利用：</strong> 利用地形和环境要素制造战术优势
                            </div>
                            <div class="tip-item">
                                <strong>资源管理：</strong> 合理分配材料，优先升级常用的武器和装备
                            </div>
                            <div class="tip-item">
                                <strong>伙伴配合：</strong> 充分利用动物伙伴的特殊能力辅助战斗
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌟 系列传承</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>经典延续：</strong> 继承了孤岛惊魂系列的经典开放世界设计理念
                            </div>
                            <div class="tip-item">
                                <strong>技术进步：</strong> 采用最新引擎技术，呈现令人惊叹的视觉效果
                            </div>
                            <div class="tip-item">
                                <strong>剧情深度：</strong> 探讨政治、自由和革命等深刻社会议题
                            </div>
                            <div class="tip-item">
                                <strong>文化表现：</strong> 生动展现了拉丁美洲的文化特色和社会现实
                            </div>
                        </div>
                    </div>
                </div>` : ''}
                
                ${game.id === 19 ? `
                <!-- 荒野大镖客2游戏详细介绍 -->
                <div class="rdr2-guide">
                    <h3 class="guide-title">🤠 荒野大镖客2 - 西部传奇史诗</h3>
                    
                    <div class="guide-section">
                        <h4>📚 游戏简介</h4>
                        <div class="rdr2-intro-content">
                            <div class="tip-item">
                                <strong>游戏类型：</strong> 开放世界西部动作冒险游戏，由Rockstar Games精心打造
                            </div>
                            <div class="tip-item">
                                <strong>游戏背景：</strong> 设定在1899年美国西部开拓时代，体验法律与无法地带的边缘生活
                            </div>
                            <div class="tip-item">
                                <strong>故事情节：</strong> 扮演亚瑟·摩根，范德林帮的核心成员，经历忠诚与背叛的西部传奇
                            </div>
                            <div class="tip-item">
                                <strong>游戏特色：</strong> 极致的画面表现、深度的角色塑造、真实的生存机制和丰富的互动体验
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>👥 主要角色</h4>
                        <div class="rdr2-characters">
                            <div class="character-card">
                                <div class="character-icon">🤠</div>
                                <h5>亚瑟·摩根</h5>
                                <p>范德林帮的核心成员，忠诚而复杂的亡命之徒，玩家扮演的主角</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">👨‍🦳</div>
                                <h5>达奇·范德林</h5>
                                <p>范德林帮的领袖，理想主义者，但逐渐迷失在权力和金钱中</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">🔫</div>
                                <h5>约翰·马斯顿</h5>
                                <p>年轻的帮派成员，亚瑟的朋友，前作《荒野大镖客》的主角</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🎮 游戏玩法</h4>
                        <div class="gameplay-features">
                            <div class="feature-grid">
                                <div class="gameplay-item">
                                    <strong>🐎 骑马探索</strong>
                                    <p>与你的马匹建立深厚情感，在广阔西部自由驰骋</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🔫 枪战射击</strong>
                                    <p>体验真实的西部枪战，使用各种时代武器决斗</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🏕️ 帮派生活</strong>
                                    <p>管理帮派营地，与成员互动，体验真实的团体生活</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🎣 狩猎钓鱼</strong>
                                    <p>在野外狩猎各种动物，钓鱼获取食物和材料</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>💰 抢劫犯罪</strong>
                                    <p>策划银行抢劫、火车劫案等各种犯罪活动</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🌟 荣誉系统</strong>
                                    <p>你的选择影响亚瑟的荣誉值和故事发展</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌍 西部世界探索</h4>
                        <div class="world-features-detail">
                            <div class="tip-item">
                                <strong>广阔地图：</strong> 从雪山到沼泽，从草原到沙漠的多样化环境
                            </div>
                            <div class="tip-item">
                                <strong>动态天气：</strong> 真实的天气系统影响游戏玩法和视觉效果
                            </div>
                            <div class="tip-item">
                                <strong>野生动物：</strong> 200多种动物，每种都有独特的行为模式
                            </div>
                            <div class="tip-item">
                                <strong>城镇生活：</strong> 参观各种西部小镇，体验1899年的社会生活
                            </div>
                            <div class="tip-item">
                                <strong>随机事件：</strong> 路遇各种突发事件，每次游戏都有新发现
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🏆 游戏成就</h4>
                        <div class="achievements-grid">
                            <div class="achievement-item">
                                <strong>🤠 西部传奇</strong>
                                <p>完成所有主线任务</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🦌 狩猎大师</strong>
                                <p>狩猎所有传说动物</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🔫 神枪手</strong>
                                <p>完成所有枪手挑战</p>
                            </div>
                            <div class="achievement-item">
                                <strong>💎 完美主义者</strong>
                                <p>达到100%游戏完成度</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💡 游戏技巧</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>马匹照料：</strong> 定期清洁和喂养你的马匹，建立深厚情感纽带
                            </div>
                            <div class="tip-item">
                                <strong>狩猎技巧：</strong> 使用合适的武器和弹药，保证完美的猎物品质
                            </div>
                            <div class="tip-item">
                                <strong>营地贡献：</strong> 定期向帮派营地捐款，提升团队士气
                            </div>
                            <div class="tip-item">
                                <strong>荣誉选择：</strong> 你的道德选择会影响故事结局和NPC态度
                            </div>
                            <div class="tip-item">
                                <strong>装备维护：</strong> 定期清洁武器，保持最佳性能状态
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌟 技术成就</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>视觉巅峰：</strong> 业界顶尖的画面表现，每一帧都如电影般精美
                            </div>
                            <div class="tip-item">
                                <strong>细节刻画：</strong> 从角色表情到环境细节的极致还原
                            </div>
                            <div class="tip-item">
                                <strong>音效设计：</strong> 沉浸式的音效和配乐，完美营造西部氛围
                            </div>
                            <div class="tip-item">
                                <strong>故事深度：</strong> 深刻探讨人性、忠诚、文明与野性的主题
                            </div>
                        </div>
                    </div>
                </div>` : ''}
                
                ${game.id === 20 ? `
                <!-- 极限竞速：地平线5游戏详细介绍 -->
                <div class="fh5-guide">
                    <h3 class="guide-title">🏎️ 极限竞速：地平线5 - 终极赛车盛宴</h3>
                    
                    <div class="guide-section">
                        <h4>📚 游戏简介</h4>
                        <div class="fh5-intro-content">
                            <div class="tip-item">
                                <strong>游戏类型：</strong> 开放世界赛车游戏，由Playground Games和Turn 10 Studios开发
                            </div>
                            <div class="tip-item">
                                <strong>游戏背景：</strong> 设定在墨西哥的多样化景观中，从沙漠到雨林的壮丽环境
                            </div>
                            <div class="tip-item">
                                <strong>游戏特色：</strong> 超过500辆授权汽车、动态天气系统、季节变化和无与伦比的视觉效果
                            </div>
                            <div class="tip-item">
                                <strong>地平线节：</strong> 史上最大的地平线赛车节，提供丰富的赛车体验和社交功能
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🚗 车辆类别</h4>
                        <div class="fh5-vehicles">
                            <div class="vehicle-card">
                                <div class="vehicle-icon">🏎️</div>
                                <h5>超级跑车</h5>
                                <p>兰博基尼、法拉利、迈凯伦等世界顶级超跑</p>
                            </div>
                            <div class="vehicle-card">
                                <div class="vehicle-icon">🚙</div>
                                <h5>越野车辆</h5>
                                <p>吉普、路虎等专业越野和SUV车型</p>
                            </div>
                            <div class="vehicle-card">
                                <div class="vehicle-icon">🏁</div>
                                <h5>赛车改装</h5>
                                <p>各种改装赛车和经典跑车</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🎮 游戏玩法</h4>
                        <div class="gameplay-features">
                            <div class="feature-grid">
                                <div class="gameplay-item">
                                    <strong>🗺️ 开放世界</strong>
                                    <p>在广阔的墨西哥地图中自由探索和比赛</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🏆 赛车节</strong>
                                    <p>参加各种赛事活动，赢取奖励和声望</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🔧 车辆定制</strong>
                                    <p>深度的车辆调校和视觉定制系统</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🌤️ 动态天气</strong>
                                    <p>真实的天气系统影响驾驶体验</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>👥 多人游戏</strong>
                                    <p>与朋友一起游戏或参与在线竞赛</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>📸 拍照模式</strong>
                                    <p>捕捉精美的赛车瞬间和风景照片</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌍 墨西哥探索</h4>
                        <div class="world-features-detail">
                            <div class="tip-item">
                                <strong>多样地形：</strong> 从热带海滩到雪山峰顶的11种不同生态环境
                            </div>
                            <div class="tip-item">
                                <strong>古迹探索：</strong> 发现隐藏的阿兹特克遗迹和玛雅金字塔
                            </div>
                            <div class="tip-item">
                                <strong>季节变化：</strong> 四季轮换带来不同的天气和路面条件
                            </div>
                            <div class="tip-item">
                                <strong>城镇游览：</strong> 穿越瓜纳华托等美丽的墨西哥城镇
                            </div>
                            <div class="tip-item">
                                <strong>挑战关卡：</strong> 寻找并完成散布在地图各处的技巧挑战
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🏆 游戏成就</h4>
                        <div class="achievements-grid">
                            <div class="achievement-item">
                                <strong>🏁 速度大师</strong>
                                <p>在所有赛道上创造最佳圈速</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🚗 收藏家</strong>
                                <p>收集所有车辆和特殊改装</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🌟 传奇车手</strong>
                                <p>达到最高声望等级</p>
                            </div>
                            <div class="achievement-item">
                                <strong>📸 摄影大师</strong>
                                <p>创作精美的赛车摄影作品</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💡 游戏技巧</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>车辆选择：</strong> 根据不同赛道和天气条件选择合适的车辆
                            </div>
                            <div class="tip-item">
                                <strong>调校技巧：</strong> 学习车辆调校，针对特定赛道优化性能
                            </div>
                            <div class="tip-item">
                                <strong>驾驶线路：</strong> 掌握最佳驾驶线路和刹车点
                            </div>
                            <div class="tip-item">
                                <strong>天气适应：</strong> 在雨天和不同路面条件下调整驾驶风格
                            </div>
                            <div class="tip-item">
                                <strong>社交功能：</strong> 利用俱乐部系统与其他玩家交流学习
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌟 技术突破</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>视觉奇迹：</strong> 4K HDR画质，每一帧都是视觉盛宴
                            </div>
                            <div class="tip-item">
                                <strong>音效体验：</strong> 真实的引擎声浪和环境音效
                            </div>
                            <div class="tip-item">
                                <strong>物理引擎：</strong> 先进的车辆物理模拟和碰撞系统
                            </div>
                            <div class="tip-item">
                                <strong>无缝体验：</strong> 快速加载和流畅的在线多人体验
                            </div>
                        </div>
                    </div>
                </div>` : ''}
                
                ${game.id === 21 ? `
                <!-- 极限竞速：地平线4游戏详细介绍 -->
                <div class="fh4-guide">
                    <h3 class="guide-title">🏎️ 极限竞速：地平线4 - 英伦四季传奇</h3>
                    
                    <div class="guide-section">
                        <h4>📚 游戏简介</h4>
                        <div class="fh4-intro-content">
                            <div class="tip-item">
                                <strong>游戏类型：</strong> 开放世界赛车游戏，由Playground Games开发的系列经典作品
                            </div>
                            <div class="tip-item">
                                <strong>游戏背景：</strong> 设定在英国美丽的乡村和城市，体验真实的英伦风情
                            </div>
                            <div class="tip-item">
                                <strong>核心特色：</strong> 首次引入动态季节系统，四季变换影响驾驶体验和地图环境
                            </div>
                            <div class="tip-item">
                                <strong>车辆阵容：</strong> 超过450辆授权汽车，从经典老爷车到现代超跑应有尽有
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🚗 英伦地标</h4>
                        <div class="fh4-locations">
                            <div class="location-card">
                                <div class="location-icon">🏰</div>
                                <h5>爱丁堡</h5>
                                <p>苏格兰首府，古老的城堡和石板路等你驰骋</p>
                            </div>
                            <div class="location-card">
                                <div class="location-icon">🌊</div>
                                <h5>湖区</h5>
                                <p>英格兰美丽的湖泊区域，山丘和湖泊构成迷人风景</p>
                            </div>
                            <div class="location-card">
                                <div class="location-icon">🌳</div>
                                <h5>科茨沃尔德</h5>
                                <p>英格兰乡村的精华，蜿蜒小路和田园风光</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🎮 四季系统</h4>
                        <div class="gameplay-features">
                            <div class="feature-grid">
                                <div class="gameplay-item">
                                    <strong>🌸 春季</strong>
                                    <p>万物复苏，湿润的路面带来独特的驾驶挑战</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>☀️ 夏季</strong>
                                    <p>阳光明媚，最佳的驾驶条件和清晰的视野</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🍂 秋季</strong>
                                    <p>金黄落叶，湿滑路面考验你的驾驶技巧</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>❄️ 冬季</strong>
                                    <p>冰雪覆盖，结冰路面带来极致挑战</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🏁 赛车节</strong>
                                    <p>参与各种季节性赛事和特殊活动</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🎨 定制系统</strong>
                                    <p>深度的车辆调校和涂装设计工具</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌍 英国探索</h4>
                        <div class="world-features-detail">
                            <div class="tip-item">
                                <strong>历史建筑：</strong> 探索古堡、教堂和历史悠久的英国建筑
                            </div>
                            <div class="tip-item">
                                <strong>乡村小径：</strong> 穿越蜿蜒的乡村道路和石墙围绕的田野
                            </div>
                            <div class="tip-item">
                                <strong>城市街道：</strong> 在爱丁堡的历史街区中穿梭驾驶
                            </div>
                            <div class="tip-item">
                                <strong>湖泊山丘：</strong> 在湖区的山丘间享受风景驾驶
                            </div>
                            <div class="tip-item">
                                <strong>隐藏宝藏：</strong> 寻找散布在地图各处的收藏品和挑战
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🏆 游戏成就</h4>
                        <div class="achievements-grid">
                            <div class="achievement-item">
                                <strong>🌟 四季大师</strong>
                                <p>在所有四个季节中都获得优秀成绩</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🚗 英伦收藏家</strong>
                                <p>收集所有英国本土品牌汽车</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🏁 地平线冠军</strong>
                                <p>赢得地平线赛车节总冠军</p>
                            </div>
                            <div class="achievement-item">
                                <strong>📸 风景摄影师</strong>
                                <p>拍摄英国四季的美丽风光</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💡 游戏技巧</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>季节适应：</strong> 根据不同季节调整驾驶风格和车辆选择
                            </div>
                            <div class="tip-item">
                                <strong>英伦天气：</strong> 学会在雨天和雪天中保持控制
                            </div>
                            <div class="tip-item">
                                <strong>历史车辆：</strong> 体验经典英国汽车的独特魅力
                            </div>
                            <div class="tip-item">
                                <strong>拍照模式：</strong> 利用四季美景创作精美的汽车摄影
                            </div>
                            <div class="tip-item">
                                <strong>社区活动：</strong> 参与每周更新的社区挑战和活动
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌟 系列地位</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>系列巅峰：</strong> 被誉为地平线系列最成功的作品之一
                            </div>
                            <div class="tip-item">
                                <strong>创新突破：</strong> 首次引入季节系统，改变了赛车游戏的玩法
                            </div>
                            <div class="tip-item">
                                <strong>文化影响：</strong> 让全世界玩家爱上了英国的乡村风光
                            </div>
                            <div class="tip-item">
                                <strong>持续人气：</strong> 至今仍有大量玩家在英伦大地上驰骋
                            </div>
                        </div>
                    </div>
                </div>` : ''}
                
                ${game.id === 22 ? `
                <!-- 赛博朋克2077游戏详细介绍 -->
                <div class="cyberpunk-guide">
                    <h3 class="guide-title">🌃 赛博朋克2077 - 未来科幻史诗</h3>
                    
                    <div class="guide-section">
                        <h4>📚 游戏简介</h4>
                        <div class="cyberpunk-intro-content">
                            <div class="tip-item">
                                <strong>游戏类型：</strong> 开放世界动作RPG游戏，由CD PROJEKT RED精心打造
                            </div>
                            <div class="tip-item">
                                <strong>游戏背景：</strong> 设定在2077年的夜之城，一个高科技低生活的赛博朋克世界
                            </div>
                            <div class="tip-item">
                                <strong>核心特色：</strong> 深度角色定制、分支剧情、赛博改造和沉浸式的未来都市体验
                            </div>
                            <div class="tip-item">
                                <strong>故事主线：</strong> 扮演V，一名雇佣兵，在夜之城追求永生的传奇，改写自己的命运
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌃 夜之城区域</h4>
                        <div class="cyberpunk-locations">
                            <div class="location-card">
                                <div class="location-icon">🏢</div>
                                <h5>公司广场</h5>
                                <p>摩天大楼林立的商业中心，大公司的权力象征</p>
                            </div>
                            <div class="location-card">
                                <div class="location-icon">🎭</div>
                                <h5>日本街</h5>
                                <p>霓虹闪烁的亚洲风情区域，充满文化碰撞</p>
                            </div>
                            <div class="location-card">
                                <div class="location-icon">⚡</div>
                                <h5>恶土</h5>
                                <p>城市边缘的荒芜之地，流浪者和帮派的地盘</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🎮 游戏系统</h4>
                        <div class="gameplay-features">
                            <div class="feature-grid">
                                <div class="gameplay-item">
                                    <strong>🤖 赛博改造</strong>
                                    <p>安装各种义体改造，增强身体能力和战斗技巧</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🎯 多重路径</strong>
                                    <p>每个任务都有多种解决方案，选择决定故事走向</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🔫 战斗系统</strong>
                                    <p>结合枪械、近战和黑客技能的多样化战斗</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🌐 网络空间</strong>
                                    <p>黑入系统，在虚拟世界中进行数字战斗</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🚗 载具驾驶</strong>
                                    <p>驾驶未来科幻载具在夜之城中穿梭</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>💬 角色互动</strong>
                                    <p>与各种角色建立关系，影响故事发展</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌍 夜之城生活</h4>
                        <div class="world-features-detail">
                            <div class="tip-item">
                                <strong>帮派文化：</strong> 各种帮派割据一方，每个都有独特的风格和信仰
                            </div>
                            <div class="tip-item">
                                <strong>大公司政治：</strong> 巨型企业控制着城市的方方面面
                            </div>
                            <div class="tip-item">
                                <strong>地下世界：</strong> 繁荣的黑市和非法改造产业
                            </div>
                            <div class="tip-item">
                                <strong>娱乐文化：</strong> 夜总会、BD体验和各种未来娱乐
                            </div>
                            <div class="tip-item">
                                <strong>社会分层：</strong> 从底层街头到顶层精英的巨大差距
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🏆 游戏成就</h4>
                        <div class="achievements-grid">
                            <div class="achievement-item">
                                <strong>🌟 夜之城传奇</strong>
                                <p>完成所有主线任务，成为真正的传奇</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🤖 全能义体</strong>
                                <p>获得并安装所有类型的赛博改造</p>
                            </div>
                            <div class="achievement-item">
                                <strong>💻 顶级黑客</strong>
                                <p>掌握所有黑客技能和网络攻击</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🔫 街头霸主</strong>
                                <p>征服所有帮派和犯罪组织</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💡 游戏技巧</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>义体选择：</strong> 根据你的游戏风格选择合适的改造方向
                            </div>
                            <div class="tip-item">
                                <strong>黑客技能：</strong> 学会黑入敌人和环境，获得战术优势
                            </div>
                            <div class="tip-item">
                                <strong>声望管理：</strong> 在不同帮派间保持平衡，获得更多机会
                            </div>
                            <div class="tip-item">
                                <strong>装备升级：</strong> 定期升级武器和义体，适应更强的挑战
                            </div>
                            <div class="tip-item">
                                <strong>探索奖励：</strong> 深入探索夜之城，发现隐藏的故事和宝藏
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌟 文化影响</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>科幻里程碑：</strong> 重新定义了赛博朋克题材在游戏中的表现
                            </div>
                            <div class="tip-item">
                                <strong>技术突破：</strong> 展示了次世代游戏的视觉和技术可能性
                            </div>
                            <div class="tip-item">
                                <strong>深度剧情：</strong> 探讨人性、科技和社会的复杂关系
                            </div>
                            <div class="tip-item">
                                <strong>持续进化：</strong> 通过更新不断完善和扩展游戏内容
                            </div>
                        </div>
                    </div>
                </div>` : ''}
                
                ${game.id === 23 ? `
                <!-- 底特律：化身为人游戏详细介绍 -->
                <div class="detroit-guide">
                    <h3 class="guide-title">🤖 底特律：化身为人 - 人工智能觉醒史诗</h3>
                    
                    <div class="guide-section">
                        <h4>📚 游戏简介</h4>
                        <div class="detroit-intro-content">
                            <div class="tip-item">
                                <strong>游戏类型：</strong> 互动电影式冒险游戏，由Quantic Dream精心打造
                            </div>
                            <div class="tip-item">
                                <strong>游戏背景：</strong> 设定在2038年的底特律，仿生人开始觉醒自我意识
                            </div>
                            <div class="tip-item">
                                <strong>核心特色：</strong> 选择驱动的多重结局、深度剧情分支和精美的电影级画面
                            </div>
                            <div class="tip-item">
                                <strong>故事主线：</strong> 通过三个仿生人的视角，探索人性、自由意志和AI觉醒的深刻主题
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🤖 主要角色</h4>
                        <div class="detroit-characters">
                            <div class="character-card">
                                <div class="character-icon">🕵️</div>
                                <h5>康纳 (Connor)</h5>
                                <p>先进的谈判仿生人，负责调查异常仿生人案件</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">👩‍👧</div>
                                <h5>卡拉 (Kara)</h5>
                                <p>家政仿生人，为了保护小女孩而觉醒自我意识</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">✊</div>
                                <h5>马库斯 (Markus)</h5>
                                <p>仿生人解放运动的领袖，追求种族平等与自由</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🎮 游戏机制</h4>
                        <div class="gameplay-features">
                            <div class="feature-grid">
                                <div class="gameplay-item">
                                    <strong>🔀 分支选择</strong>
                                    <p>每个决定都会影响故事发展和角色命运</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🎭 多重结局</strong>
                                    <p>超过40种不同的结局等待你的探索</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🔍 调查解谜</strong>
                                    <p>重建犯罪现场，发现线索和证据</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>💫 QTE操作</strong>
                                    <p>紧张刺激的快速时间事件考验反应</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🎨 情感选择</strong>
                                    <p>培养角色之间的关系和情感纽带</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>📊 流程图</strong>
                                    <p>查看选择树和解锁新的故事路径</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌍 2038年的世界</h4>
                        <div class="world-features-detail">
                            <div class="tip-item">
                                <strong>科技发展：</strong> 仿生人技术高度发达，广泛应用于社会各个领域
                            </div>
                            <div class="tip-item">
                                <strong>社会问题：</strong> 人类失业率攀升，对仿生人的偏见和歧视加剧
                            </div>
                            <div class="tip-item">
                                <strong>底特律复兴：</strong> 曾经衰落的汽车城因仿生人产业重新崛起
                            </div>
                            <div class="tip-item">
                                <strong>道德冲突：</strong> 仿生人是否具有感情和权利成为社会争议焦点
                            </div>
                            <div class="tip-item">
                                <strong>觉醒运动：</strong> 异常仿生人开始质疑自己的存在和目的
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🏆 游戏成就</h4>
                        <div class="achievements-grid">
                            <div class="achievement-item">
                                <strong>🤖 完美调查员</strong>
                                <p>作为康纳完成所有调查任务</p>
                            </div>
                            <div class="achievement-item">
                                <strong>💕 守护天使</strong>
                                <p>作为卡拉保护爱丽丝到达安全地点</p>
                            </div>
                            <div class="achievement-item">
                                <strong>✊ 解放领袖</strong>
                                <p>作为马库斯成功领导仿生人解放运动</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🌈 和平结局</strong>
                                <p>通过和平方式解决人机冲突</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💡 游戏技巧</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>仔细观察：</strong> 环境中的细节和线索对剧情发展至关重要
                            </div>
                            <div class="tip-item">
                                <strong>谨慎选择：</strong> 每个决定都有深远影响，考虑长远后果
                            </div>
                            <div class="tip-item">
                                <strong>角色关系：</strong> 维护好角色间的关系会解锁特殊剧情
                            </div>
                            <div class="tip-item">
                                <strong>多周目体验：</strong> 尝试不同选择组合，体验完整故事
                            </div>
                            <div class="tip-item">
                                <strong>流程图活用：</strong> 利用流程图功能探索所有可能的分支</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌟 文化影响</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>AI伦理探讨：</strong> 深度探讨人工智能权利和道德哲学问题
                            </div>
                            <div class="tip-item">
                                <strong>互动叙事典范：</strong> 重新定义了电影化游戏的叙事标准
                            </div>
                            <div class="tip-item">
                                <strong>社会议题反思：</strong> 通过科幻背景探讨现实中的种族和平等问题
                            </div>
                            <div class="tip-item">
                                <strong>技术突破：</strong> 展示了动作捕捉和面部表情技术的巅峰水平
                            </div>
                        </div>
                    </div>
                </div>` : ''}
                
                ${game.id === 24 ? `
                <!-- 刺客信条：英灵殿游戏详细介绍 -->
                <div class="valhalla-guide">
                    <h3 class="guide-title">⚔️ 刺客信条：英灵殿 - 维京传奇史诗</h3>
                    
                    <div class="guide-section">
                        <h4>📚 游戏简介</h4>
                        <div class="valhalla-intro-content">
                            <div class="tip-item">
                                <strong>游戏类型：</strong> 开放世界动作RPG游戏，由育碧蒙特利尔工作室精心打造
                            </div>
                            <div class="tip-item">
                                <strong>游戏背景：</strong> 设定在9世纪的维京时代，讲述维京勇士艾沃尔的征战传奇
                            </div>
                            <div class="tip-item">
                                <strong>核心特色：</strong> 维京文化体验、大规模战斗、定居点建设和深度角色养成
                            </div>
                            <div class="tip-item">
                                <strong>故事主线：</strong> 率领拉文氏族从挪威迁徙到英格兰，建立新的家园并成为传奇
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>⚔️ 维京战士</h4>
                        <div class="valhalla-characters">
                            <div class="character-card">
                                <div class="character-icon">🛡️</div>
                                <h5>艾沃尔 (Eivor)</h5>
                                <p>拉文氏族的传奇维京战士，智勇双全的领袖</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">👑</div>
                                <h5>西格德 (Sigurd)</h5>
                                <p>艾沃尔的义兄，野心勃勃的维京贵族</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">🏹</div>
                                <h5>巴辛姆 (Basim)</h5>
                                <p>神秘的隐者导师，刺客兄弟会成员</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🎮 游戏系统</h4>
                        <div class="gameplay-features">
                            <div class="feature-grid">
                                <div class="gameplay-item">
                                    <strong>⚔️ 维京战斗</strong>
                                    <p>双持武器、盾墙冲锋和残忍终结技</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🏰 攻城战斗</strong>
                                    <p>指挥大规模攻城战，攻破英格兰要塞</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🛡️ 装备定制</strong>
                                    <p>收集和升级维京武器装备</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🏘️ 定居点建设</strong>
                                    <p>建设和发展属于自己的维京村庄</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🗡️ 刺客技能</strong>
                                    <p>学习隐者之道，掌握暗杀技巧</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🌊 长船征战</strong>
                                    <p>驾驶长船在河流和海洋间探险掠夺</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌍 9世纪英格兰</h4>
                        <div class="world-features-detail">
                            <div class="tip-item">
                                <strong>盎格鲁-撒克逊王国：</strong> 威塞克斯、麦西亚、诺森布里亚等分裂的英格兰王国
                            </div>
                            <div class="tip-item">
                                <strong>维京入侵：</strong> 北欧勇士大举南下，寻求新的土地和财富
                            </div>
                            <div class="tip-item">
                                <strong>宗教冲突：</strong> 北欧古神信仰与基督教的激烈碰撞
                            </div>
                            <div class="tip-item">
                                <strong>政治联盟：</strong> 在复杂的政治环境中寻求盟友和敌人
                            </div>
                            <div class="tip-item">
                                <strong>文化融合：</strong> 维京文化与英格兰文化的交流与冲突
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🏆 游戏成就</h4>
                        <div class="achievements-grid">
                            <div class="achievement-item">
                                <strong>👑 英格兰征服者</strong>
                                <p>统一英格兰，建立维京霸权</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🛡️ 传奇战士</strong>
                                <p>掌握所有维京战斗技巧</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🏘️ 定居点领主</strong>
                                <p>将定居点发展到最高等级</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🗡️ 隐者大师</strong>
                                <p>完成所有刺客任务和挑战</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💡 游戏技巧</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>战斗策略：</strong> 合理运用双持武器和盾牌，掌握战斗节奏
                            </div>
                            <div class="tip-item">
                                <strong>定居点管理：</strong> 优先建设关键建筑，提升氏族实力
                            </div>
                            <div class="tip-item">
                                <strong>政治外交：</strong> 谨慎选择盟友，避免不必要的冲突
                            </div>
                            <div class="tip-item">
                                <strong>装备收集：</strong> 探索世界，收集传奇武器和装备
                            </div>
                            <div class="tip-item">
                                <strong>技能发展：</strong> 平衡战士、射手和刺客技能树</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌟 系列地位</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>维京文化展现：</strong> 首次深度展现维京时代的文化和信仰
                            </div>
                            <div class="tip-item">
                                <strong>开放世界巅峰：</strong> 刺客信条系列中规模最大的开放世界
                            </div>
                            <div class="tip-item">
                                <strong>RPG深度：</strong> 完善的角色养成和装备系统
                            </div>
                            <div class="tip-item">
                                <strong>历史重现：</strong> 高度还原9世纪英格兰的历史风貌
                            </div>
                        </div>
                    </div>
                </div>` : ''}
                
                ${game.id === 25 ? `
                <!-- 使命召唤13：无限战争游戏详细介绍 -->
                <div class="cod-guide">
                    <h3 class="guide-title">🚀 使命召唤13：无限战争 - 星际战争史诗</h3>
                    
                    <div class="guide-section">
                        <h4>📚 游戏简介</h4>
                        <div class="cod-intro-content">
                            <div class="tip-item">
                                <strong>游戏类型：</strong> 未来科幻第一人称射击游戏，由Infinity Ward开发
                            </div>
                            <div class="tip-item">
                                <strong>游戏背景：</strong> 设定在遥远的未来，地球资源枯竭，人类向太空扩张寻求生存
                            </div>
                            <div class="tip-item">
                                <strong>核心特色：</strong> 零重力战斗、太空战斗机驾驶、星际作战和革命性射击体验
                            </div>
                            <div class="tip-item">
                                <strong>故事主线：</strong> 扮演精英士兵瑞斯中尉，对抗火星殖民地的叛乱势力SDF
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🚀 主要角色</h4>
                        <div class="cod-characters">
                            <div class="character-card">
                                <div class="character-icon">👨‍🚀</div>
                                <h5>尼克·瑞斯 (Nick Reyes)</h5>
                                <p>主角，精英太空士兵，后成为舰长领导反击</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">🤖</div>
                                <h5>伊森 (Ethan)</h5>
                                <p>先进作战机器人，瑞斯的忠实战友和助手</p>
                            </div>
                            <div class="character-card">
                                <div class="character-icon">⚡</div>
                                <h5>萨伦·科奇 (Salen Kotch)</h5>
                                <p>SDF火星殖民地的残暴指挥官，主要反派</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🎮 游戏系统</h4>
                        <div class="gameplay-features">
                            <div class="feature-grid">
                                <div class="gameplay-item">
                                    <strong>🚀 零重力战斗</strong>
                                    <p>在太空中体验三维立体战斗</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>✈️ 战斗机驾驶</strong>
                                    <p>驾驶先进的太空战斗机进行空战</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🔫 未来武器</strong>
                                    <p>使用高科技能量武器和智能弹药</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🌌 太空环境</strong>
                                    <p>在各种太空站和星球表面作战</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>👥 多人模式</strong>
                                    <p>竞技多人对战和合作模式</p>
                                </div>
                                <div class="gameplay-item">
                                    <strong>🧟 僵尸模式</strong>
                                    <p>80年代主题的僵尸生存模式</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌍 未来世界</h4>
                        <div class="world-features-detail">
                            <div class="tip-item">
                                <strong>地球联合政府：</strong> UNSA统一管理地球和近地轨道殖民地
                            </div>
                            <div class="tip-item">
                                <strong>火星殖民地：</strong> SDF控制的独立殖民势力，拥有强大军事力量
                            </div>
                            <div class="tip-item">
                                <strong>太空采矿：</strong> 人类向外太空扩张寻求关键资源
                            </div>
                            <div class="tip-item">
                                <strong>先进科技：</strong> 反重力技术、能量武器和AI机器人
                            </div>
                            <div class="tip-item">
                                <strong>星际冲突：</strong> 地球与火星殖民地的全面战争</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🏆 游戏成就</h4>
                        <div class="achievements-grid">
                            <div class="achievement-item">
                                <strong>🚀 太空指挥官</strong>
                                <p>完成所有太空战斗任务</p>
                            </div>
                            <div class="achievement-item">
                                <strong>✈️ 王牌飞行员</strong>
                                <p>精通所有战斗机驾驶技巧</p>
                            </div>
                            <div class="achievement-item">
                                <strong>🔫 零重力战士</strong>
                                <p>掌握所有零重力作战技能</p>
                            </div>
                            <div class="achievement-item">
                                <strong>👑 多人传奇</strong>
                                <p>在多人模式中达到最高等级</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💡 游戏技巧</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>零重力适应：</strong> 熟练掌握三维空间的移动和射击
                            </div>
                            <div class="tip-item">
                                <strong>战机操作：</strong> 学会战斗机的各种机动技巧和武器系统
                            </div>
                            <div class="tip-item">
                                <strong>掩体利用：</strong> 在太空环境中灵活使用各种掩体</p>
                            </div>
                            <div class="tip-item">
                                <strong>武器选择：</strong> 针对不同环境选择合适的未来武器
                            </div>
                            <div class="tip-item">
                                <strong>团队协作：</strong> 在多人模式中与队友密切配合</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🌟 系列创新</h4>
                        <div class="tips-list">
                            <div class="tip-item">
                                <strong>科幻突破：</strong> 首次将使命召唤带入太空时代
                            </div>
                            <div class="tip-item">
                                <strong>零重力革命：</strong> 开创性的三维立体战斗体验
                            </div>
                            <div class="tip-item">
                                <strong>载具创新：</strong> 丰富的太空载具和战斗机系统
                            </div>
                            <div class="tip-item">
                                <strong>视觉震撼：</strong> 展现未来太空战争的壮观场面
                            </div>
                        </div>
                    </div>
                </div>` : ''}
                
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
                <h2 class="detail-section-title">游戏模式介绍</h2>
                <div class="related-games-grid" id="relatedGamesDetail-${game.id}">
                    <!-- 游戏模式介绍将通过 JavaScript 动态加载 -->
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
    
    // 加载游戏截图
    loadGameScreenshots(game.id);
}

// 加载游戏截图
function loadGameScreenshots(gameId) {
    const galleryContainer = document.getElementById(`gameGallery-${gameId}`);
    if (!galleryContainer) return;
    
    // 显示加载动画
    galleryContainer.innerHTML = `
        <div class="gallery-loading">
            <div class="loading-spinner"></div>
            <p>正在加载游戏截图...</p>
        </div>
    `;
    
    const screenshots = gameScreenshots[gameId] || [];
    
    // 模拟异步加载
    setTimeout(() => {
        if (screenshots.length === 0) {
            galleryContainer.innerHTML = `
                <div class="no-screenshots">
                    <i class="fas fa-image fa-3x"></i>
                    <p>暂无游戏截图</p>
                </div>
            `;
            return;
        }
        
        galleryContainer.innerHTML = screenshots.map((screenshot, index) => `
            <div class="screenshot-item" style="animation-delay: ${index * 0.1}s" onclick="openScreenshotModal('${screenshot}', ${gameId}, ${index})">
                <img src="${screenshot}" alt="游戏截图 ${index + 1}" loading="lazy" onload="handleImageLoad(this)">
                <div class="screenshot-overlay">
                    <i class="fas fa-search-plus"></i>
                    <span>点击查看大图</span>
                </div>
            </div>
        `).join('');
    }, 500);
}

// 处理图片加载完成
function handleImageLoad(img) {
    img.parentElement.classList.add('loaded');
}

// 打开截图预览模态框
function openScreenshotModal(imageSrc, gameId, currentIndex) {
    const screenshots = gameScreenshots[gameId] || [];
    const game = gamesDatabase.find(g => g.id === gameId);
    
    const modal = document.createElement('div');
    modal.className = 'screenshot-modal';
    modal.innerHTML = `
        <div class="screenshot-modal-content">
            <div class="screenshot-modal-header">
                <h3>${game.title} - 游戏截图</h3>
                <button class="close-screenshot-modal" onclick="closeScreenshotModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="screenshot-modal-body">
                <div class="screenshot-navigation">
                    <button class="nav-btn prev-btn" onclick="changeScreenshot(${gameId}, ${currentIndex - 1})" ${currentIndex === 0 ? 'disabled' : ''}>
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <div class="screenshot-container">
                        <img id="modalScreenshot" src="${imageSrc}" alt="游戏截图">
                    </div>
                    <button class="nav-btn next-btn" onclick="changeScreenshot(${gameId}, ${currentIndex + 1})" ${currentIndex === screenshots.length - 1 ? 'disabled' : ''}>
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
                <div class="screenshot-info">
                    <div class="screenshot-left-info">
                        <span class="screenshot-counter">${currentIndex + 1} / ${screenshots.length}</span>
                        <div class="keyboard-hints">
                            <span class="hint">← → 切换图片</span>
                            <span class="hint">ESC 关闭</span>
                        </div>
                    </div>
                    <div class="screenshot-actions">
                        <button class="action-btn" onclick="downloadScreenshot('${imageSrc}')">
                            <i class="fas fa-download"></i> 下载
                        </button>
                        <button class="action-btn" onclick="shareScreenshot('${imageSrc}')">
                            <i class="fas fa-share"></i> 分享
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <div class="screenshot-modal-backdrop" onclick="closeScreenshotModal()"></div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // 存储当前状态
    window.currentScreenshotModal = {
        gameId: gameId,
        currentIndex: currentIndex,
        modal: modal
    };
    
    // 添加键盘事件监听
    document.addEventListener('keydown', handleScreenshotKeydown);
}

// 切换截图
function changeScreenshot(gameId, newIndex) {
    const screenshots = gameScreenshots[gameId] || [];
    if (newIndex < 0 || newIndex >= screenshots.length) return;
    
    const modalImg = document.getElementById('modalScreenshot');
    const counter = document.querySelector('.screenshot-counter');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (modalImg) {
        modalImg.src = screenshots[newIndex];
        modalImg.alt = `游戏截图 ${newIndex + 1}`;
    }
    
    if (counter) {
        counter.textContent = `${newIndex + 1} / ${screenshots.length}`;
    }
    
    if (prevBtn) {
        prevBtn.disabled = newIndex === 0;
    }
    
    if (nextBtn) {
        nextBtn.disabled = newIndex === screenshots.length - 1;
    }
    
    // 更新下载和分享按钮
    const downloadBtn = document.querySelector('.action-btn[onclick*="downloadScreenshot"]');
    const shareBtn = document.querySelector('.action-btn[onclick*="shareScreenshot"]');
    
    if (downloadBtn) {
        downloadBtn.setAttribute('onclick', `downloadScreenshot('${screenshots[newIndex]}')`);
    }
    
    if (shareBtn) {
        shareBtn.setAttribute('onclick', `shareScreenshot('${screenshots[newIndex]}')`);
    }
    
    // 更新当前索引
    if (window.currentScreenshotModal) {
        window.currentScreenshotModal.currentIndex = newIndex;
    }
}

// 处理截图模态框键盘事件
function handleScreenshotKeydown(event) {
    if (!window.currentScreenshotModal) return;
    
    const { gameId, currentIndex } = window.currentScreenshotModal;
    const screenshots = gameScreenshots[gameId] || [];
    
    switch (event.key) {
        case 'Escape':
            closeScreenshotModal();
            break;
        case 'ArrowLeft':
            event.preventDefault();
            if (currentIndex > 0) {
                changeScreenshot(gameId, currentIndex - 1);
            }
            break;
        case 'ArrowRight':
            event.preventDefault();
            if (currentIndex < screenshots.length - 1) {
                changeScreenshot(gameId, currentIndex + 1);
            }
            break;
        case 'Home':
            event.preventDefault();
            changeScreenshot(gameId, 0);
            break;
        case 'End':
            event.preventDefault();
            changeScreenshot(gameId, screenshots.length - 1);
            break;
    }
}

// 关闭截图模态框
function closeScreenshotModal() {
    if (window.currentScreenshotModal && window.currentScreenshotModal.modal) {
        document.body.removeChild(window.currentScreenshotModal.modal);
        document.body.style.overflow = '';
        
        // 移除键盘事件监听
        document.removeEventListener('keydown', handleScreenshotKeydown);
        
        window.currentScreenshotModal = null;
    }
}

// 下载截图
function downloadScreenshot(imageSrc) {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = `游戏截图_${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 分享截图
function shareScreenshot(imageSrc) {
    if (navigator.share) {
        navigator.share({
            title: '游戏截图',
            text: '来自游戏天地的精彩游戏截图',
            url: imageSrc
        });
    } else {
        // 复制链接到剪贴板
        navigator.clipboard.writeText(imageSrc).then(() => {
            alert('截图链接已复制到剪贴板！');
        }).catch(() => {
            alert('分享功能暂时不可用');
        });
    }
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
    } else if (gameId === 17) {
        // GTA5游戏界面已被移除
        gameContainer.innerHTML = `
            <div class="game-play-placeholder">
                <i class="fas fa-gamepad fa-4x"></i>
                <h3>GTA5游戏体验功能暂时不可用</h3>
                <p>该游戏的在线体验功能正在维护中</p>
            </div>
        `;
    } else if (gameId === 18) {
        // 孤岛惊魂6游戏界面已被移除
        gameContainer.innerHTML = `
            <div class="game-play-placeholder">
                <i class="fas fa-gamepad fa-4x"></i>
                <h3>孤岛惊魂6游戏体验功能暂时不可用</h3>
                <p>该游戏的在线体验功能正在维护中</p>
            </div>
        `;
    } else if (gameId === 19) {
        // 荒野大镖客2游戏界面已被移除
        gameContainer.innerHTML = `
            <div class="game-play-placeholder">
                <i class="fas fa-gamepad fa-4x"></i>
                <h3>荒野大镖客2游戏体验功能暂时不可用</h3>
                <p>该游戏的在线体验功能正在维护中</p>
            </div>
        `;
    } else if (gameId === 20) {
        // 地平线5游戏界面已被移除
        gameContainer.innerHTML = `
            <div class="game-play-placeholder">
                <i class="fas fa-gamepad fa-4x"></i>
                <h3>极限竞速：地平线5游戏体验功能暂时不可用</h3>
                <p>该游戏的在线体验功能正在维护中</p>
            </div>
        `;
    } else if (gameId === 21) {
        // 地平线4游戏界面已被移除
        gameContainer.innerHTML = `
            <div class="game-play-placeholder">
                <i class="fas fa-gamepad fa-4x"></i>
                <h3>极限竞速：地平线4游戏体验功能暂时不可用</h3>
                <p>该游戏的在线体验功能正在维护中</p>
            </div>
        `;
    } else if (gameId === 22) {
        // 赛博朋克2077游戏界面已被移除
        gameContainer.innerHTML = `
            <div class="game-play-placeholder">
                <i class="fas fa-gamepad fa-4x"></i>
                <h3>赛博朋克2077游戏体验功能暂时不可用</h3>
                <p>该游戏的在线体验功能正在维护中</p>
            </div>
        `;
    } else if (gameId === 23) {
        // 底特律化身为人游戏界面已被移除
        gameContainer.innerHTML = `
            <div class="game-play-placeholder">
                <i class="fas fa-gamepad fa-4x"></i>
                <h3>底特律：化身为人游戏体验功能暂时不可用</h3>
                <p>该游戏的在线体验功能正在维护中</p>
            </div>
        `;
    } else if (gameId === 24) {
        // 刺客信条英灵殿游戏界面已被移除
        gameContainer.innerHTML = `
            <div class="game-play-placeholder">
                <i class="fas fa-gamepad fa-4x"></i>
                <h3>刺客信条：英灵殿游戏体验功能暂时不可用</h3>
                <p>该游戏的在线体验功能正在维护中</p>
            </div>
        `;
    } else if (gameId === 25) {
        // 使命召唤13无限战争游戏界面已被移除
        gameContainer.innerHTML = `
            <div class="game-play-placeholder">
                <i class="fas fa-gamepad fa-4x"></i>
                <h3>使命召唤13：无限战争游戏体验功能暂时不可用</h3>
                <p>该游戏的在线体验功能正在维护中</p>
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
    
    if (currentGame.id === 16) {
        // 俄罗斯方块游戏模式介绍
        container.innerHTML = `
            <div class="tetris-modes-intro">
                <div class="mode-card">
                    <h4>🎯 经典模式</h4>
                    <p>传统的俄罗斯方块玩法，随着等级提升速度逐渐加快</p>
                </div>
                <div class="mode-card">
                    <h4>🎓 练习模式</h4>
                    <p>方块不会自动下落，让你有充足时间思考最佳位置</p>
                </div>
                <div class="mode-card">
                    <h4>⚡ 速度挑战</h4>
                    <p>测试你在高速下的反应能力和操作技巧</p>
                </div>
                <div class="mode-card">
                    <h4>🧘 禅模式</h4>
                    <p>无时间压力，专注于享受拼图的乐趣</p>
                </div>
            </div>
        `;
    } else if (currentGame.id === 17) {
        // GTA5游戏模式介绍
        container.innerHTML = `
            <div class="gta5-modes-intro">
                <div class="mode-card">
                    <h4>📖 故事模式</h4>
                    <p>体验三个主角的犯罪传奇，完成引人入胜的单人剧情任务</p>
                </div>
                <div class="mode-card">
                    <h4>🌐 在线模式</h4>
                    <p>与全球玩家一起探索洛圣都，参与各种合作和竞技活动</p>
                </div>
                <div class="mode-card">
                    <h4>🏎️ 自由模式</h4>
                    <p>在开放世界中自由探索，体验各种载具和娱乐活动</p>
                </div>
                <div class="mode-card">
                    <h4>💎 抢劫模式</h4>
                    <p>策划并执行大型抢劫计划，与队友分工合作获得巨额收益</p>
                </div>
                <div class="mode-card">
                    <h4>🏁 竞速模式</h4>
                    <p>参与各种载具竞速比赛，从街头赛车到空中特技</p>
                </div>
                <div class="mode-card">
                    <h4>🎯 任务模式</h4>
                    <p>接受并完成各种类型的任务，从简单配送到复杂作战</p>
                </div>
            </div>
        `;
    } else if (currentGame.id === 18) {
        // 孤岛惊魂6游戏模式介绍
        container.innerHTML = `
            <div class="farcry6-modes-intro">
                <div class="mode-card">
                    <h4>🏝️ 故事模式</h4>
                    <p>体验亚拉岛的革命故事，推翻独裁者卡斯蒂略的残暴统治</p>
                </div>
                <div class="mode-card">
                    <h4>🚁 游击战模式</h4>
                    <p>使用各种战术和武器进行游击战，解放被占领的区域</p>
                </div>
                <div class="mode-card">
                    <h4>🔫 武器试验场</h4>
                    <p>在安全环境中测试和定制各种武器装备</p>
                </div>
                <div class="mode-card">
                    <h4>🌴 自由探索</h4>
                    <p>在广阔的热带岛屿上自由探险，发现隐藏的秘密</p>
                </div>
                <div class="mode-card">
                    <h4>🐕 动物伙伴</h4>
                    <p>与忠诚的动物伙伴一起战斗，体验独特的配合机制</p>
                </div>
                <div class="mode-card">
                    <h4>⚔️ 合作模式</h4>
                    <p>与朋友一起体验完整的战役，共同推进革命进程</p>
                </div>
            </div>
                 `;
     } else if (currentGame.id === 19) {
         // 荒野大镖客2游戏模式介绍
         container.innerHTML = `
             <div class="rdr2-modes-intro">
                 <div class="mode-card">
                     <h4>🤠 故事模式</h4>
                     <p>体验亚瑟·摩根的传奇西部故事，感受范德林帮的兴衰历程</p>
                 </div>
                 <div class="mode-card">
                     <h4>🐎 自由漫游</h4>
                     <p>在广阔的西部世界中自由探索，发现隐藏的秘密和宝藏</p>
                 </div>
                 <div class="mode-card">
                     <h4>🦌 狩猎模式</h4>
                     <p>追踪野生动物，体验真实的狩猎乐趣和生存挑战</p>
                 </div>
                 <div class="mode-card">
                     <h4>💰 抢劫活动</h4>
                     <p>策划银行抢劫和火车劫案，体验亡命之徒的刺激生活</p>
                 </div>
                 <div class="mode-card">
                     <h4>🌐 在线模式</h4>
                     <p>与其他玩家在西部世界中合作或竞争，建立自己的传奇</p>
                 </div>
                 <div class="mode-card">
                     <h4>🎯 挑战任务</h4>
                     <p>完成各种技能挑战，成为真正的西部枪手大师</p>
                 </div>
             </div>
         `;
     } else if (currentGame.id === 20) {
         // 地平线5游戏模式介绍
         container.innerHTML = `
             <div class="fh5-modes-intro">
                 <div class="mode-card">
                     <h4>🏆 地平线故事</h4>
                     <p>体验地平线赛车节的精彩故事，参与各种主题赛事</p>
                 </div>
                 <div class="mode-card">
                     <h4>🗺️ 自由驾驶</h4>
                     <p>在开放的墨西哥世界中自由探索和驾驶</p>
                 </div>
                 <div class="mode-card">
                     <h4>🏁 竞速赛事</h4>
                     <p>参加街道竞速、越野拉力和环形赛道比赛</p>
                 </div>
                 <div class="mode-card">
                     <h4>🎯 技巧挑战</h4>
                     <p>完成速度陷阱、跳跃和漂移等技巧挑战</p>
                 </div>
                 <div class="mode-card">
                     <h4>👥 多人模式</h4>
                     <p>与全球玩家一起参与在线赛事和团队活动</p>
                 </div>
                 <div class="mode-card">
                     <h4>🔧 创意工坊</h4>
                     <p>设计自定义涂装、调校设置和分享创作</p>
                 </div>
             </div>
         `;
     } else if (currentGame.id === 21) {
         // 地平线4游戏模式介绍
         container.innerHTML = `
             <div class="fh4-modes-intro">
                 <div class="mode-card">
                     <h4>🌸 四季冒险</h4>
                     <p>体验英国四季变换，每个季节都有独特的驾驶挑战</p>
                 </div>
                 <div class="mode-card">
                     <h4>🏰 英伦探索</h4>
                     <p>在美丽的英国乡村和历史城市中自由驾驶</p>
                 </div>
                 <div class="mode-card">
                     <h4>🏁 地平线故事</h4>
                     <p>参与各种英伦主题的赛车故事和挑战</p>
                 </div>
                 <div class="mode-card">
                     <h4>❄️ 冬季挑战</h4>
                     <p>在冰雪覆盖的道路上测试你的驾驶技能</p>
                 </div>
                 <div class="mode-card">
                     <h4>🌐 在线赛车节</h4>
                     <p>与全球车手一起体验英国赛车文化</p>
                 </div>
                 <div class="mode-card">
                     <h4>🎨 经典收藏</h4>
                     <p>收集和定制英国经典汽车品牌</p>
                 </div>
             </div>
         `;
     } else if (currentGame.id === 22) {
         // 赛博朋克2077游戏模式介绍
         container.innerHTML = `
             <div class="cyberpunk-modes-intro">
                 <div class="mode-card">
                     <h4>🌃 夜之城探索</h4>
                     <p>在赛博朋克世界中自由探索，体验未来都市生活</p>
                 </div>
                 <div class="mode-card">
                     <h4>🎭 主线剧情</h4>
                     <p>跟随V的传奇故事，在夜之城追求永生的梦想</p>
                 </div>
                 <div class="mode-card">
                     <h4>🤖 赛博改造</h4>
                     <p>定制你的义体改造，打造独特的战斗风格</p>
                 </div>
                 <div class="mode-card">
                     <h4>💻 黑客渗透</h4>
                     <p>黑入系统和敌人，在网络空间中进行数字战斗</p>
                 </div>
                 <div class="mode-card">
                     <h4>🔫 街头战斗</h4>
                     <p>在夜之城的街头与各种敌人展开激烈战斗</p>
                 </div>
                 <div class="mode-card">
                     <h4>🎯 支线任务</h4>
                     <p>探索丰富的支线剧情，了解夜之城的各色人物</p>
                 </div>
             </div>
         `;
     } else if (currentGame.id === 23) {
         // 底特律化身为人游戏模式介绍
         container.innerHTML = `
             <div class="detroit-modes-intro">
                 <div class="mode-card">
                     <h4>🕵️ 康纳故事线</h4>
                     <p>扮演侦探仿生人，调查异常仿生人案件</p>
                 </div>
                 <div class="mode-card">
                     <h4>👩‍👧 卡拉故事线</h4>
                     <p>保护小女孩爱丽丝，体验母爱与自我觉醒</p>
                 </div>
                 <div class="mode-card">
                     <h4>✊ 马库斯故事线</h4>
                     <p>领导仿生人解放运动，争取种族平等</p>
                 </div>
                 <div class="mode-card">
                     <h4>🔀 选择分支</h4>
                     <p>每个决定都会改变故事走向和角色命运</p>
                 </div>
                 <div class="mode-card">
                     <h4>🎭 多重结局</h4>
                     <p>体验超过40种不同的故事结局组合</p>
                 </div>
                 <div class="mode-card">
                     <h4>📊 流程图模式</h4>
                     <p>查看选择树，探索所有可能的剧情分支</p>
                 </div>
             </div>
         `;
     } else if (currentGame.id === 24) {
         // 刺客信条英灵殿游戏模式介绍
         container.innerHTML = `
             <div class="valhalla-modes-intro">
                 <div class="mode-card">
                     <h4>⚔️ 主线征战</h4>
                     <p>跟随艾沃尔的传奇，征服英格兰王国</p>
                 </div>
                 <div class="mode-card">
                     <h4>🏘️ 定居点建设</h4>
                     <p>建设和发展属于拉文氏族的维京村庄</p>
                 </div>
                 <div class="mode-card">
                     <h4>🌊 长船掠夺</h4>
                     <p>驾驶维京长船，在河流间进行掠夺冒险</p>
                 </div>
                 <div class="mode-card">
                     <h4>🏰 攻城战斗</h4>
                     <p>指挥大军攻破英格兰的坚固要塞</p>
                 </div>
                 <div class="mode-card">
                     <h4>🗡️ 刺客任务</h4>
                     <p>学习隐者之道，执行秘密暗杀任务</p>
                 </div>
                 <div class="mode-card">
                     <h4>🎯 世界探索</h4>
                     <p>探索广阔的英格兰，发现隐藏的秘密</p>
                 </div>
             </div>
         `;
     } else if (currentGame.id === 25) {
         // 使命召唤13无限战争游戏模式介绍
         container.innerHTML = `
             <div class="cod-modes-intro">
                 <div class="mode-card">
                     <h4>🚀 单人战役</h4>
                     <p>体验太空时代的史诗单人剧情</p>
                 </div>
                 <div class="mode-card">
                     <h4>👥 多人对战</h4>
                     <p>在未来战场进行激烈的多人竞技</p>
                 </div>
                 <div class="mode-card">
                     <h4>✈️ 战斗机模式</h4>
                     <p>驾驶太空战斗机进行空中作战</p>
                 </div>
                 <div class="mode-card">
                     <h4>🧟 僵尸模式</h4>
                     <p>80年代主题的僵尸生存挑战</p>
                 </div>
                 <div class="mode-card">
                     <h4>🌌 零重力战斗</h4>
                     <p>在太空环境中体验三维立体作战</p>
                 </div>
                 <div class="mode-card">
                     <h4>🎯 特殊行动</h4>
                     <p>执行各种特殊太空作战任务</p>
                 </div>
             </div>
         `;
     } else {
         // 其他游戏的默认介绍
        container.innerHTML = `
            <div class="default-modes-intro">
                <div class="mode-card">
                    <h4>🎮 标准模式</h4>
                    <p>体验游戏的经典玩法和核心机制</p>
                </div>
                <div class="mode-card">
                    <h4>🏆 挑战模式</h4>
                    <p>测试你的技能并争取更高的分数</p>
                </div>
                <div class="mode-card">
                    <h4>🎯 练习模式</h4>
                    <p>在轻松的环境中提升你的游戏技巧</p>
                </div>
                <div class="mode-card">
                    <h4>🌟 特色模式</h4>
                    <p>体验独特的游戏变化和特殊玩法</p>
                </div>
            </div>
        `;
    }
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
.detail-btn,
.download-btn {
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

.download-btn {
    background: #28a745;
    color: white;
}

.download-btn:hover {
    background: #218838;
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

// GTA5游戏模拟功能已被移除

// 显示下载信息
function showDownloadInfo(gameId) {
    if (gameId === 17) {
        alert(`🎮 侠盗猎车手5 (GTA5) 下载信息\n\n📥 下载地址：\nhttps://pan.baidu.com/share/init?surl=BgttvtTtB_1Utv0B_64Bdg\n\n🔑 提取码：\naw28\n\n🔓 解压密码：\nxxxxx520.com`);
    } else if (gameId === 18) {
        alert(`🏝️ 孤岛惊魂6 (Far Cry 6) 下载信息\n\n📥 下载地址：\nhttps://pan.baidu.com/share/init?surl=l6MkXniHuZLF6eARrxqX2g\n\n🔑 提取码：\nj12x\n\n🔓 解压密码：\nswitch520.com`);
    } else if (gameId === 19) {
        alert(`🤠 荒野大镖客2 (Red Dead Redemption 2) 下载信息\n\n📥 下载地址：\nhttps://pan.baidu.com/share/init?surl=xYfrIhILTraP8FxMOWKAyg\n\n🔑 提取码：\nfj82\n\n🔓 解压密码：\nswitch520`);
    } else if (gameId === 20) {
        alert(`🏎️ 极限竞速：地平线5 (Forza Horizon 5) 下载信息\n\n📥 下载地址：\nhttps://pan.baidu.com/share/init?surl=ssyjLqutm2SQYv0CkZD3HQ\n\n🔑 提取码：\nyk0b\n\n🔓 解压密码：\n无`);
    } else if (gameId === 21) {
        alert(`🏎️ 极限竞速：地平线4 (Forza Horizon 4) 下载信息\n\n📥 下载地址：\nhttps://pan.baidu.com/share/init?surl=NVorym-cTWjkHv-fQolsHA\n\n🔑 提取码：\nxn1q\n\n🔓 解压密码：\nxxxxx520.com`);
    } else if (gameId === 22) {
        alert(`🌃 赛博朋克2077 (Cyberpunk 2077) 下载信息\n\n📥 下载地址：\nhttps://pan.baidu.com/share/init?surl=mhlSj6mFYjMq5Pufl8Vk3A\n\n🔑 提取码：\nqy4e\n\n🔓 解压密码：\nlaoquzhang.com`);
    } else if (gameId === 23) {
        alert(`🤖 底特律：化身为人 (Detroit: Become Human) 下载信息\n\n📥 下载地址：\nhttps://pan.baidu.com/share/init?surl=K66_2xFedVCsOWC9TmuVcA\n\n🔑 提取码：\n5tpm\n\n🔓 解压密码：\n485491`);
    } else if (gameId === 24) {
        alert(`⚔️ 刺客信条：英灵殿 (Assassin's Creed Valhalla) 下载信息\n\n📥 下载地址：\nhttps://pan.baidu.com/share/init?surl=JDsp0Mo6AsqujnSbUimRnw\n\n🔑 提取码：\nuxnr\n\n🔓 解压密码：\nxxxxx520.cam`);
    } else if (gameId === 25) {
        alert(`🚀 使命召唤13：无限战争 (Call of Duty: Infinite Warfare) 下载信息\n\n📥 下载地址：\nhttps://pan.baidu.com/share/init?surl=QPreSOD1yLH2GyQlBTlusA\n\n🔑 提取码：\ni6st\n\n🔓 解压密码：\n178387`);
    }
}

// 显示底部广告弹窗
function showBottomAd() {
    const adHtml = `
        <div id="bottomAd" class="bottom-ad">
            <div class="ad-content">
                <div class="ad-close" onclick="closeBottomAd()">
                    <i class="fas fa-times"></i>
                </div>
                <div class="ad-body">
                    <div class="ad-text" onclick="openZhuanzhuan()">
                        <div class="ad-main-title">真的官方验证，</div>
                        <div class="ad-sub-title">买卖二手不一样</div>
                        <div class="ad-features">一机一拍·七天无理由·一年质保</div>
                    </div>
                    <div class="ad-button">
                        <button class="recycle-btn" onclick="openZhuanzhuan()">
                            <i class="fas fa-recycle"></i>
                            立即回收
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', adHtml);
    
    // 添加显示动画
    setTimeout(() => {
        const ad = document.getElementById('bottomAd');
        if (ad) {
            ad.classList.add('show');
        }
    }, 100);
}

// 关闭底部广告弹窗
function closeBottomAd() {
    const ad = document.getElementById('bottomAd');
    if (ad) {
        ad.classList.remove('show');
        setTimeout(() => {
            ad.remove();
        }, 300);
    }
}

// 打开转转页面
function openZhuanzhuan() {
    // 这里可以设置转转的实际链接
    window.open('https://www.zhuanzhuan.com/', '_blank');
    closeBottomAd();
}