const fs = require('fs');
const path = require('path');

// 分类配置
const categories = [
    { key: 'health', name: '健康祈福' },
    { key: 'career', name: '事业祈福' },
    { key: 'education', name: '学业祈福' },
    { key: 'family', name: '家庭祈福' },
    { key: 'love', name: '爱情祈福' }
];

// 为每个分类生成HTML页面
categories.forEach(category => {
    const htmlContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>祈福格子 - ${category.name}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/font-awesome@4.7.0/css/font-awesome.min.css" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#8A2BE2',
                        secondary: '#9370DB',
                        accent: '#FFA500',
                        light: '#F8F8FF',
                        dark: '#4B0082'
                    },
                    fontFamily: {
                        sans: ['Inter', 'system-ui', 'sans-serif'],
                    }
                }
            }
        }
    </script>
    <style type="text/tailwindcss">
        @layer utilities {
            .content-auto {
                content-visibility: auto;
            }
            .grid-item {
                @apply bg-white border-2 border-accent rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105;
            }
            .grid-item-image {
                @apply w-full h-32 object-cover;
            }
            .grid-item-text {
                @apply p-3 text-center font-medium text-dark;
            }
            .nav-link {
                @apply px-4 py-2 text-white hover:bg-secondary rounded transition-colors duration-300;
            }
            .nav-link.active {
                @apply bg-accent;
            }
        }
    </style>
</head>
<body class="bg-light min-h-screen flex flex-col">
    <!-- 头部导航 -->
    <header class="bg-primary text-white shadow-md">
        <div class="container mx-auto px-4 py-3 flex justify-between items-center">
            <h1 class="text-2xl font-bold">祈福格子</h1>
            <nav class="hidden md:block">
                <ul class="flex space-x-1">
                    <li><a href="../index.html" class="nav-link">全部</a></li>
                    <li><a href="health.html" class="nav-link ${category.key === 'health' ? 'active' : ''}">健康</a></li>
                    <li><a href="career.html" class="nav-link ${category.key === 'career' ? 'active' : ''}">事业</a></li>
                    <li><a href="education.html" class="nav-link ${category.key === 'education' ? 'active' : ''}">学业</a></li>
                    <li><a href="family.html" class="nav-link ${category.key === 'family' ? 'active' : ''}">家庭</a></li>
                    <li><a href="love.html" class="nav-link ${category.key === 'love' ? 'active' : ''}">爱情</a></li>
                </ul>
            </nav>
            <button id="mobile-menu-button" class="md:hidden text-white focus:outline-none">
                <i class="fa fa-bars text-xl"></i>
            </button>
        </div>
        <!-- 移动端菜单 -->
        <div id="mobile-menu" class="md:hidden hidden bg-primary pb-4">
            <ul class="flex flex-col space-y-2 px-4">
                <li><a href="../index.html" class="nav-link">全部</a></li>
                <li><a href="health.html" class="nav-link ${category.key === 'health' ? 'active' : ''}">健康</a></li>
                <li><a href="career.html" class="nav-link ${category.key === 'career' ? 'active' : ''}">事业</a></li>
                <li><a href="education.html" class="nav-link ${category.key === 'education' ? 'active' : ''}">学业</a></li>
                <li><a href="family.html" class="nav-link ${category.key === 'family' ? 'active' : ''}">家庭</a></li>
                <li><a href="love.html" class="nav-link ${category.key === 'love' ? 'active' : ''}">爱情</a></li>
            </ul>
        </div>
    </header>

    <!-- 主要内容区域 -->
    <main class="flex-grow container mx-auto px-4 py-8">
        <!-- 页面导航 -->
        <div class="flex justify-center mb-8">
            <div class="inline-flex rounded-md shadow-sm" role="group">
                <button type="button" class="page-btn active px-4 py-2 text-sm font-medium bg-primary text-white rounded-l-lg hover:bg-secondary focus:z-10 focus:ring-2 focus:ring-primary" data-page="1">
                    第1页
                </button>
                <button type="button" class="page-btn px-4 py-2 text-sm font-medium bg-primary text-white hover:bg-secondary focus:z-10 focus:ring-2 focus:ring-primary" data-page="2">
                    第2页
                </button>
                <button type="button" class="page-btn px-4 py-2 text-sm font-medium bg-primary text-white hover:bg-secondary focus:z-10 focus:ring-2 focus:ring-primary" data-page="3">
                    第3页
                </button>
                <button type="button" class="page-btn px-4 py-2 text-sm font-medium bg-primary text-white hover:bg-secondary focus:z-10 focus:ring-2 focus:ring-primary" data-page="4">
                    第4页
                </button>
                <button type="button" class="page-btn px-4 py-2 text-sm font-medium bg-primary text-white hover:bg-secondary focus:z-10 focus:ring-2 focus:ring-primary" data-page="5">
                    第5页
                </button>
                <button type="button" class="page-btn px-4 py-2 text-sm font-medium bg-primary text-white hover:bg-secondary focus:z-10 focus:ring-2 focus:ring-primary" data-page="6">
                    第6页
                </button>
                <button type="button" class="page-btn px-4 py-2 text-sm font-medium bg-primary text-white rounded-r-lg hover:bg-secondary focus:z-10 focus:ring-2 focus:ring-primary" data-page="7">
                    第7页
                </button>
            </div>
        </div>

        <!-- 横幅区域 -->
        <div class="mb-8 rounded-lg overflow-hidden shadow-md">
            <img src="https://p9-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/3505ce1306f64600abe6f65ee6950586~tplv-a9rns2rl98-image.image?lk3s=8e244e95&rcl=20260114180915CB42A378D6A0AA15A887&rrcfp=f06b921b&x-expires=1770977369&x-signature=J5bsDuxJclWVyyD%2FVLwZxKmv58U%3D" alt="祈福平安顺遂" class="w-full h-auto">
        </div>

        <!-- 祈福格子区域 -->
        <div id="grid-container" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            <!-- 格子将通过JavaScript动态生成 -->
        </div>
    </main>

    <!-- 底部区域 -->
    <footer class="bg-primary text-white py-4">
        <div class="container mx-auto px-4 text-center">
            <p>祈福格子 - 为您的愿望祈福</p>
            <p class="text-sm mt-2">© 2026 祈福格子. 保留所有权利.</p>
        </div>
    </footer>

    <script>
        // 当前分类
        const currentCategory = '${category.key}';
        const categoryName = '${category.name}';
        
        // 祈福项目数据
        const prayerItems = [];
        
        // 生成祈福项目数据
        function generatePrayerItems() {
            const texts = {
                health: ["平安健康", "身体健康", "心灵平静", "远离疾病", "长寿安康", "康复祈福", "健康生活", "身心平衡", "活力充沛", "健康长寿", "远离病痛", "身心愉悦", "健康快乐", "平安顺遂", "健康幸福"],
                career: ["事业有成", "职场顺利", "升职加薪", "事业发展", "工作顺利", "事业蒸蒸日上", "职场成功", "事业丰收", "工作满意", "事业进步", "职场发展", "事业腾飞", "工作成就", "事业辉煌", "职场幸福"],
                education: ["学业进步", "考试顺利", "学习有成", "智慧增长", "学业有成", "考试成功", "学习进步", "知识丰富", "学业精进", "考试高分", "学习顺利", "学业丰收", "知识增长", "学业辉煌", "学习快乐"],
                family: ["家庭幸福", "家庭和睦", "家人健康", "家庭美满", "家庭团聚", "家庭平安", "家庭快乐", "家庭和谐", "家人团聚", "家庭温暖", "家庭幸福美满", "家人相亲相爱", "家庭吉祥", "家庭安康", "家庭欢乐"],
                love: ["爱情美满", "姻缘美满", "恋爱顺利", "爱情甜蜜", "婚姻幸福", "爱情长久", "恋爱成功", "爱情圆满", "婚姻美满", "爱情幸福", "姻缘天成", "恋爱甜蜜", "爱情和谐", "婚姻和谐", "爱情永恒"]
            };
            
            // 根据分类选择对应的图片URL
            const imagePaths = {
                health: 'https://p9-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/0deb1ff2b2cd481b84de6009db5fd23f~tplv-a9rns2rl98-image.image?lk3s=8e244e95&rcl=20260114173726EB0BBFD47B58DB52FDBE&rrcfp=f06b921b&x-expires=1770975471&x-signature=ml0nYmr3pCMksFZT8OU1s%2BwiM1g%3D',
                career: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/322788e264104191a711eabf2b120f01~tplv-a9rns2rl98-image.image?lk3s=8e244e95&rcl=20260114173726EB0BBFD47B58DB52FDBE&rrcfp=f06b921b&x-expires=1770975471&x-signature=rgRFkm%2B9DWTsoEtuaavf%2Bc7wnlg%3D',
                education: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/b53b9b950f6d410889134d21d882f0e7~tplv-a9rns2rl98-image.image?lk3s=8e244e95&rcl=20260114173726EB0BBFD47B58DB52FDBE&rrcfp=f06b921b&x-expires=1770975471&x-signature=TdXI5yhLQ3JSIz%2FU2n9h1L7TrGQ%3D',
                family: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/73d9efac1b4a491d967b81cb018afc18~tplv-a9rns2rl98-image.image?lk3s=8e244e95&rcl=20260114173726EB0BBFD47B58DB52FDBE&rrcfp=f06b921b&x-expires=1770975471&x-signature=MweMIehx0G9ILwgzqR4ddOvWu7U%3D',
                love: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/78ef26e1096843a9a671626e5d293629~tplv-a9rns2rl98-image.image?lk3s=8e244e95&rcl=20260114173726EB0BBFD47B58DB52FDBE&rrcfp=f06b921b&x-expires=1770975472&x-signature=QHgcxWLZC0OK%2BB8BijLZSKydrZI%3D'
            };
            const imagePath = imagePaths[currentCategory];
            const textArray = texts[currentCategory];
            
            // 为每个页面生成78个格子
            for (let page = 1; page <= 7; page++) {
                for (let i = 1; i <= 78; i++) {
                    const text = textArray[Math.floor(Math.random() * textArray.length)];
                    prayerItems.push({
                        id: (page - 1) * 78 + i,
                        image: imagePath,
                        text: text,
                        category: currentCategory,
                        page: page
                    });
                }
            }
        }
        
        // 生成祈福项目数据
        generatePrayerItems();
        
        // 当前选中的页面
        let currentPage = 1;
        
        // 渲染祈福格子
        function renderGrid() {
            const gridContainer = document.getElementById('grid-container');
            gridContainer.innerHTML = '';
            
            // 筛选当前页面的项目
            const filteredItems = prayerItems.filter(item => item.page === currentPage);
            
            // 创建并添加格子元素
            filteredItems.forEach(item => {
                const gridItem = document.createElement('div');
                gridItem.className = 'grid-item';
                gridItem.innerHTML = '\
                    <img src="' + item.image + '" alt="' + item.text + '" class="grid-item-image">\
                    <div class="grid-item-text">' + item.text + '</div>\
                ';
                
                // 添加点击事件
                gridItem.addEventListener('click', () => {
                    // 显示祈福成功的提示
                    showPrayerSuccess(item.text);
                });
                
                gridContainer.appendChild(gridItem);
            });
        }
        
        // 显示祈福成功的提示
        function showPrayerSuccess(text) {
            // 创建提示元素
            const toast = document.createElement('div');
            toast.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50 transform transition-all duration-300 translate-y-10 opacity-0';
            toast.textContent = \`为"\${text}"祈福成功！\`;
            document.body.appendChild(toast);
            
            // 显示提示
            setTimeout(() => {
                toast.classList.remove('translate-y-10', 'opacity-0');
            }, 10);
            
            // 3秒后隐藏提示
            setTimeout(() => {
                toast.classList.add('translate-y-10', 'opacity-0');
                setTimeout(() => {
                    document.body.removeChild(toast);
                }, 300);
            }, 3000);
        }
        
        // 页面按钮点击事件
        document.querySelectorAll('.page-btn').forEach(button => {
            button.addEventListener('click', () => {
                // 更新按钮状态
                document.querySelectorAll('.page-btn').forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // 更新当前页面并重新渲染
                currentPage = parseInt(button.dataset.page);
                renderGrid();
                
                // 滚动到顶部
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
        
        // 移动端菜单切换
        document.getElementById('mobile-menu-button').addEventListener('click', () => {
            const mobileMenu = document.getElementById('mobile-menu');
            mobileMenu.classList.toggle('hidden');
        });
        
        // 初始化渲染
        renderGrid();
    </script>
</body>
</html>`;

    const outputPath = path.join(__dirname, 'pages', `${category.key}.html`);
    fs.writeFileSync(outputPath, htmlContent, 'utf8');
    console.log(`Generated ${outputPath}`);
});

console.log('All category pages have been generated successfully!');