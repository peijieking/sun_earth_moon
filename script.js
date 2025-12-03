// 天体数据
const celestialBodies = {
    sun: {
        name: '太阳',
        radius: 50,
        color: '#ffd700',
        glowColor: '#ff8c00',
        description: '太阳系的中心天体，质量占太阳系总质量的99.86%',
        temp: '表面温度约5500°C',
        position: { x: 0, y: 0 }
    },
    earth: {
        name: '地球',
        radius: 20,
        color: '#1e90ff',
        glowColor: '#87ceeb',
        description: '太阳系八大行星之一，是人类的家园',
        temp: '平均温度约15°C',
        distance: 200,
        angle: 0,
        speed: 0.01
    },
    moon: {
        name: '月球',
        radius: 10,
        color: '#c0c0c0',
        glowColor: '#e0e0e0',
        description: '地球的天然卫星，距离地球约38万公里',
        temp: '表面温度-183°C到127°C',
        distance: 60,
        angle: 0,
        speed: 0.05
    }
};

// 固定星星数据
let stars = [];

// 初始化星星位置
function initStars() {
    stars = [];
    for (let i = 0; i < 200; i++) {
        stars.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            radius: Math.random() * 1.5,
            twinkleSpeed: 0.02 + Math.random() * 0.03,
            twinklePhase: Math.random() * Math.PI * 2
        });
    }
}

// 画布和上下文
let canvas, ctx;
let speed = 0.5; // 默认速度
let animationId;

// 初始化
function init() {
    canvas = document.getElementById('universeCanvas');
    ctx = canvas.getContext('2d');
    
    // 设置画布大小
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // 初始化星星
    initStars();
    
    // 速度滑块控制
    const speedSlider = document.getElementById('speedSlider');
    const speedValue = document.getElementById('speedValue');
    
    speedSlider.addEventListener('input', (e) => {
        speed = e.target.value / 100;
        speedValue.textContent = `${e.target.value}%`;
    });
    
    // 鼠标移动事件
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    
    // 开始动画
    animate();
}

// 调整画布大小
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    celestialBodies.sun.position.x = canvas.width / 2;
    celestialBodies.sun.position.y = canvas.height / 2;
    
    // 重新初始化星星位置
    initStars();
}

// 绘制星星
function drawStars() {
    ctx.fillStyle = '#fff';
    for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        
        // 更新闪烁相位
        star.twinklePhase += star.twinkleSpeed;
        
        // 使用正弦波计算透明度，实现平滑闪烁
        const alpha = 0.3 + Math.abs(Math.sin(star.twinklePhase)) * 0.7;
        ctx.globalAlpha = alpha;
        
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.globalAlpha = 1;
    }
}

// 绘制天体
function drawCelestialBody(body, x, y) {
    // 绘制光晕
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, body.radius * 2);
    gradient.addColorStop(0, body.glowColor);
    gradient.addColorStop(0.5, body.glowColor + '80');
    gradient.addColorStop(1, body.glowColor + '00');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, body.radius * 2, 0, Math.PI * 2);
    ctx.fill();
    
    // 绘制天体本体
    ctx.fillStyle = body.color;
    ctx.beginPath();
    ctx.arc(x, y, body.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // 绘制发光效果
    ctx.shadowColor = body.glowColor;
    ctx.shadowBlur = 20;
    ctx.fill();
    ctx.shadowBlur = 0;
}

// 绘制轨道
function drawOrbit(centerX, centerY, radius) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
}

// 动画循环
function animate() {
    // 清空画布
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制星星
    drawStars();
    
    // 更新天体位置
    celestialBodies.earth.angle += celestialBodies.earth.speed * speed;
    celestialBodies.moon.angle += celestialBodies.moon.speed * speed;
    
    // 计算地球位置
    const earthX = celestialBodies.sun.position.x + 
        Math.cos(celestialBodies.earth.angle) * celestialBodies.earth.distance;
    const earthY = celestialBodies.sun.position.y + 
        Math.sin(celestialBodies.earth.angle) * celestialBodies.earth.distance;
    
    // 计算月球位置
    const moonX = earthX + 
        Math.cos(celestialBodies.moon.angle) * celestialBodies.moon.distance;
    const moonY = earthY + 
        Math.sin(celestialBodies.moon.angle) * celestialBodies.moon.distance;
    
    // 绘制地球轨道
    drawOrbit(celestialBodies.sun.position.x, celestialBodies.sun.position.y, 
        celestialBodies.earth.distance);
    
    // 绘制月球轨道
    drawOrbit(earthX, earthY, celestialBodies.moon.distance);
    
    // 绘制天体
    drawCelestialBody(celestialBodies.sun, 
        celestialBodies.sun.position.x, celestialBodies.sun.position.y);
    drawCelestialBody(celestialBodies.earth, earthX, earthY);
    drawCelestialBody(celestialBodies.moon, moonX, moonY);
    
    // 继续动画
    animationId = requestAnimationFrame(animate);
}

// 处理鼠标移动
function handleMouseMove(e) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // 检查是否悬停在天体上
    const sun = celestialBodies.sun;
    const earthX = sun.position.x + Math.cos(celestialBodies.earth.angle) * celestialBodies.earth.distance;
    const earthY = sun.position.y + Math.sin(celestialBodies.earth.angle) * celestialBodies.earth.distance;
    const moonX = earthX + Math.cos(celestialBodies.moon.angle) * celestialBodies.moon.distance;
    const moonY = earthY + Math.sin(celestialBodies.moon.angle) * celestialBodies.moon.distance;
    
    // 检查太阳
    const sunDist = Math.sqrt(Math.pow(mouseX - sun.position.x, 2) + Math.pow(mouseY - sun.position.y, 2));
    if (sunDist <= sun.radius) {
        showInfo(sun, e.clientX, e.clientY);
        return;
    }
    
    // 检查地球
    const earthDist = Math.sqrt(Math.pow(mouseX - earthX, 2) + Math.pow(mouseY - earthY, 2));
    if (earthDist <= celestialBodies.earth.radius) {
        showInfo(celestialBodies.earth, e.clientX, e.clientY);
        return;
    }
    
    // 检查月球
    const moonDist = Math.sqrt(Math.pow(mouseX - moonX, 2) + Math.pow(mouseY - moonY, 2));
    if (moonDist <= celestialBodies.moon.radius) {
        showInfo(celestialBodies.moon, e.clientX, e.clientY);
        return;
    }
    
    // 没有悬停在任何天体上
    hideInfo();
}

// 处理鼠标离开
function handleMouseLeave() {
    hideInfo();
}

// 显示信息框
function showInfo(body, x, y) {
    const infoBox = document.getElementById('infoBox');
    infoBox.innerHTML = `
        <h3>${body.name}</h3>
        <p>${body.description}</p>
        <p>${body.temp}</p>
    `;
    
    // 设置位置
    infoBox.style.left = `${x + 15}px`;
    infoBox.style.top = `${y + 15}px`;
    
    // 确保信息框不会超出屏幕
    const rect = infoBox.getBoundingClientRect();
    if (rect.right > window.innerWidth) {
        infoBox.style.left = `${x - rect.width - 15}px`;
    }
    if (rect.bottom > window.innerHeight) {
        infoBox.style.top = `${y - rect.height - 15}px`;
    }
    
    infoBox.classList.add('show');
}

// 隐藏信息框
function hideInfo() {
    const infoBox = document.getElementById('infoBox');
    infoBox.classList.remove('show');
}

// 页面加载完成后初始化
window.addEventListener('load', init);