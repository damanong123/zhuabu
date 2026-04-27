const API_BASE = '';
let currentUserId = localStorage.getItem('userId');
let currentUsername = localStorage.getItem('username');

console.log('=== 应用初始化 ===');
console.log('当前路径:', window.location.pathname);
console.log('当前用户ID:', currentUserId);
console.log('当前用户名:', currentUsername);

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOMContentLoaded 事件触发');
    
    try {
        const hasLogoutBtn = document.getElementById('logout-btn') !== null;
        const hasCurrentUser = document.getElementById('current-user') !== null;
        const hasLoginTab = document.getElementById('login-tab') !== null;
        const hasRegisterTab = document.getElementById('register-tab') !== null;
        
        console.log('页面元素检测:');
        console.log('  - 退出按钮:', hasLogoutBtn);
        console.log('  - 当前用户:', hasCurrentUser);
        console.log('  - 登录标签:', hasLoginTab);
        console.log('  - 注册标签:', hasRegisterTab);
        
        const isMainPage = hasLogoutBtn || hasCurrentUser;
        const isLoginPage = hasLoginTab || hasRegisterTab;
        
        console.log('判断结果:');
        console.log('  - 是否主页:', isMainPage);
        console.log('  - 是否登录页面:', isLoginPage);
        
        if (isMainPage) {
            console.log('检测到主页元素，正在初始化主页...');
            if (!currentUserId) {
                console.log('未登录，跳转到登录页面');
                window.location.href = 'login.html';
                return;
            }
            initMainPage();
        } else if (isLoginPage) {
            console.log('检测到登录页面元素，正在初始化登录页面...');
            initLoginPage();
        } else {
            console.log('无法确定页面类型，尝试根据URL判断...');
            const path = window.location.pathname;
            const pathIsLoginPage = path.includes('login.html') || path === '/' || path === '';
            const pathIsIndexPage = path.includes('index.html');
            
            if (pathIsIndexPage) {
                console.log('URL判断为主页，正在初始化主页...');
                if (!currentUserId) {
                    console.log('未登录，跳转到登录页面');
                    window.location.href = 'login.html';
                    return;
                }
                initMainPage();
            } else {
                console.log('URL判断为登录页面，正在初始化登录页面...');
                initLoginPage();
            }
        }
    } catch (error) {
        console.error('初始化过程中发生错误:', error);
    }
});

function initLoginPage() {
    console.log('initLoginPage() 开始执行');
    
    try {
        const loginTab = document.getElementById('login-tab');
        const registerTab = document.getElementById('register-tab');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const messageEl = document.getElementById('message');
        
        console.log('登录标签:', loginTab ? '存在' : '不存在');
        console.log('注册标签:', registerTab ? '存在' : '不存在');
        console.log('登录表单:', loginForm ? '存在' : '不存在');
        console.log('注册表单:', registerForm ? '存在' : '不存在');
        
        if (loginTab && registerTab) {
            loginTab.addEventListener('click', function(e) {
                console.log('登录标签被点击');
                e.preventDefault();
                switchTab('login');
            });
            
            registerTab.addEventListener('click', function(e) {
                console.log('注册标签被点击');
                e.preventDefault();
                switchTab('register');
            });
        }
        
        if (loginForm) {
            loginForm.addEventListener('submit', async function(e) {
                console.log('登录表单提交');
                e.preventDefault();
                
                const usernameInput = document.getElementById('login-username');
                const passwordInput = document.getElementById('login-password');
                
                if (!usernameInput || !passwordInput) {
                    showMessage(messageEl, '表单元素缺失', 'error');
                    return;
                }
                
                const username = usernameInput.value.trim();
                const password = passwordInput.value;
                
                console.log('登录尝试 - 用户名:', username);
                
                if (!username || !password) {
                    showMessage(messageEl, '请输入用户名和密码', 'error');
                    return;
                }
                
                try {
                    console.log('正在发送登录请求...');
                    const response = await fetch(`${API_BASE}/api/login`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ username, password })
                    });
                    
                    console.log('登录响应状态:', response.status);
                    const data = await response.json();
                    console.log('登录响应数据:', data);
                    
                    if (data.success) {
                        localStorage.setItem('userId', data.userId);
                        localStorage.setItem('username', username);
                        showMessage(messageEl, '登录成功，正在跳转...', 'success');
                        setTimeout(() => {
                            window.location.href = 'index.html';
                        }, 1000);
                    } else {
                        showMessage(messageEl, data.message, 'error');
                    }
                } catch (error) {
                    console.error('登录请求错误:', error);
                    showMessage(messageEl, '网络错误，请稍后重试', 'error');
                }
            });
        }
        
        if (registerForm) {
            registerForm.addEventListener('submit', async function(e) {
                console.log('注册表单提交');
                e.preventDefault();
                
                const usernameInput = document.getElementById('register-username');
                const passwordInput = document.getElementById('register-password');
                const confirmPasswordInput = document.getElementById('register-confirm-password');
                
                if (!usernameInput || !passwordInput || !confirmPasswordInput) {
                    showMessage(messageEl, '表单元素缺失', 'error');
                    return;
                }
                
                const username = usernameInput.value.trim();
                const password = passwordInput.value;
                const confirmPassword = confirmPasswordInput.value;
                
                console.log('注册尝试 - 用户名:', username);
                
                if (!username || !password || !confirmPassword) {
                    showMessage(messageEl, '请填写所有字段', 'error');
                    return;
                }
                
                if (password !== confirmPassword) {
                    showMessage(messageEl, '两次输入的密码不一致', 'error');
                    return;
                }
                
                try {
                    console.log('正在发送注册请求...');
                    const response = await fetch(`${API_BASE}/api/register`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ username, password })
                    });
                    
                    console.log('注册响应状态:', response.status);
                    const data = await response.json();
                    console.log('注册响应数据:', data);
                    
                    if (data.success) {
                        showMessage(messageEl, '注册成功！请使用新账号登录', 'success');
                        switchTab('login');
                        if (document.getElementById('login-username')) {
                            document.getElementById('login-username').value = username;
                        }
                    } else {
                        showMessage(messageEl, data.message, 'error');
                    }
                } catch (error) {
                    console.error('注册请求错误:', error);
                    showMessage(messageEl, '网络错误，请稍后重试', 'error');
                }
            });
        }
        
        console.log('initLoginPage() 执行完成');
    } catch (error) {
        console.error('initLoginPage() 执行过程中发生错误:', error);
    }
}

function switchTab(tab) {
    console.log('switchTab() 被调用，目标:', tab);
    
    try {
        const loginTab = document.getElementById('login-tab');
        const registerTab = document.getElementById('register-tab');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        
        if (tab === 'login') {
            if (loginTab) loginTab.classList.add('active');
            if (registerTab) registerTab.classList.remove('active');
            if (loginForm) loginForm.classList.add('active');
            if (registerForm) registerForm.classList.remove('active');
        } else {
            if (loginTab) loginTab.classList.remove('active');
            if (registerTab) registerTab.classList.add('active');
            if (loginForm) loginForm.classList.remove('active');
            if (registerForm) registerForm.classList.add('active');
        }
    } catch (error) {
        console.error('switchTab() 执行过程中发生错误:', error);
    }
}

function showMessage(element, text, type) {
    if (!element) {
        console.log('showMessage() - 元素不存在');
        return;
    }
    
    console.log('showMessage() - 类型:', type, '消息:', text);
    
    element.textContent = text;
    element.className = `message ${type}`;
    element.style.display = 'block';
    
    setTimeout(() => {
        element.style.display = 'none';
    }, 5000);
}

function initMainPage() {
    console.log('=== initMainPage() 开始执行 ===');
    
    try {
        const currentUserEl = document.getElementById('current-user');
        const logoutBtn = document.getElementById('logout-btn');
        
        console.log('current-user 元素:', currentUserEl ? '存在' : '不存在');
        console.log('logout-btn 元素:', logoutBtn ? '存在' : '不存在');
        
        if (currentUserEl) {
            currentUserEl.textContent = `欢迎，${currentUsername || '用户'}`;
            console.log('已设置欢迎文字');
        } else {
            console.error('警告：未找到 current-user 元素');
        }
        
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function(e) {
                console.log('退出按钮被点击');
                e.preventDefault();
                localStorage.removeItem('userId');
                localStorage.removeItem('username');
                console.log('已清除本地存储，跳转到登录页面');
                window.location.href = 'login.html';
            });
            console.log('已绑定退出按钮点击事件');
        } else {
            console.error('警告：未找到 logout-btn 元素');
        }
        
        console.log('正在初始化导航...');
        initNavigation();
        
        console.log('正在加载仪表板数据...');
        loadDashboardData();
        
        console.log('正在初始化各个模块...');
        
        try { initUtilitiesModule(); } catch (e) { console.error('初始化生活缴费模块错误:', e); }
        try { initMealsModule(); } catch (e) { console.error('初始化餐食推荐模块错误:', e); }
        try { initPlansModule(); } catch (e) { console.error('初始化今日规划模块错误:', e); }
        try { initWorkoutModule(); } catch (e) { console.error('初始化健身日程模块错误:', e); }
        try { initBusesModule(); } catch (e) { console.error('初始化公交提醒模块错误:', e); }
        try { initDatesModule(); } catch (e) { console.error('初始化日期提醒模块错误:', e); }
        
        console.log('=== initMainPage() 执行完成 ===');
    } catch (error) {
        console.error('initMainPage() 执行过程中发生错误:', error);
    }
}

function initNavigation() {
    console.log('initNavigation() 开始执行');
    
    try {
        const navItems = document.querySelectorAll('.nav-item');
        console.log('找到的导航项数量:', navItems.length);
        
        if (navItems.length === 0) {
            console.error('警告：未找到任何导航项！');
            return;
        }
        
        navItems.forEach((item, index) => {
            const moduleName = item.dataset.module;
            console.log(`导航项 ${index}:`, moduleName);
            
            item.addEventListener('click', function(e) {
                console.log(`导航项被点击: ${moduleName}`);
                e.preventDefault();
                e.stopPropagation();
                
                const module = this.dataset.module;
                if (module) {
                    console.log(`正在导航到模块: ${module}`);
                    navigateToModule(module);
                } else {
                    console.error('导航项没有 data-module 属性');
                }
            });
            
            const icon = item.querySelector('.nav-icon');
            const text = item.querySelector('.nav-text');
            
            if (icon) {
                icon.style.cursor = 'pointer';
            }
            if (text) {
                text.style.cursor = 'pointer';
            }
        });
        
        console.log('initNavigation() 执行完成');
    } catch (error) {
        console.error('initNavigation() 执行过程中发生错误:', error);
    }
}

function navigateToModule(moduleName) {
    console.log('navigateToModule() 被调用，目标:', moduleName);
    
    try {
        const navItems = document.querySelectorAll('.nav-item');
        const modules = document.querySelectorAll('.module');
        
        console.log('导航项数量:', navItems.length);
        console.log('模块数量:', modules.length);
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.module === moduleName) {
                item.classList.add('active');
                console.log('已激活导航项:', moduleName);
            }
        });
        
        modules.forEach(module => {
            module.classList.remove('active');
            if (module.id === `module-${moduleName}`) {
                module.classList.add('active');
                console.log('已显示模块:', module.id);
            }
        });
        
        if (moduleName === 'dashboard') {
            loadDashboardData();
        }
        
        console.log('navigateToModule() 执行完成');
    } catch (error) {
        console.error('navigateToModule() 执行过程中发生错误:', error);
    }
}

async function loadDashboardData() {
    console.log('loadDashboardData() 开始执行');
    
    try {
        const response = await fetch(`${API_BASE}/api/dates/today`);
        const data = await response.json();
        
        console.log('仪表板数据:', data);
        
        if (data.success) {
            renderTodayDates(data.today);
            renderUpcomingDates(data.upcoming);
        }
    } catch (error) {
        console.error('loadDashboardData() 执行过程中发生错误:', error);
    }
}

function renderTodayDates(dates) {
    const container = document.getElementById('today-dates');
    if (!container) {
        console.log('renderTodayDates() - 容器不存在');
        return;
    }
    
    if (dates.length === 0) {
        container.innerHTML = '<p class="empty-state">今天没有重要日期</p>';
        return;
    }
    
    container.innerHTML = dates.map(date => `
        <div class="date-item today-highlight">
            <div class="date-info">
                <h4>${date.name}</h4>
                <span class="date-type">${date.type}</span>
                <p>${date.description}</p>
            </div>
        </div>
    `).join('');
}

function renderUpcomingDates(dates) {
    const container = document.getElementById('upcoming-dates');
    if (!container) {
        console.log('renderUpcomingDates() - 容器不存在');
        return;
    }
    
    if (dates.length === 0) {
        container.innerHTML = '<p class="empty-state">暂无即将到来的日期</p>';
        return;
    }
    
    container.innerHTML = dates.map(date => `
        <div class="date-item">
            <div class="date-calendar">
                <div class="month">${getMonthName(date.date.split('-')[0])}</div>
                <div class="day">${date.date.split('-')[1]}</div>
            </div>
            <div class="date-info">
                <h4>${date.name}</h4>
                <span class="date-type">${date.type}</span>
                <p>${date.description}</p>
            </div>
        </div>
    `).join('');
}

function getMonthName(monthNum) {
    const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    return months[parseInt(monthNum) - 1] || monthNum;
}

function initUtilitiesModule() {
    console.log('initUtilitiesModule() 开始执行');
    
    try {
        const locationForm = document.getElementById('location-form');
        const messageEl = document.getElementById('utilities-message');
        
        loadSavedLocation();
        
        if (locationForm) {
            console.log('位置表单存在，绑定提交事件');
            locationForm.addEventListener('submit', async function(e) {
                console.log('位置表单提交');
                e.preventDefault();
                
                const provinceInput = document.getElementById('province');
                const cityInput = document.getElementById('city');
                const districtInput = document.getElementById('district');
                const addressInput = document.getElementById('address');
                
                if (!provinceInput || !cityInput || !districtInput || !addressInput) {
                    showMessage(messageEl, '表单元素缺失', 'error');
                    return;
                }
                
                const province = provinceInput.value.trim();
                const city = cityInput.value.trim();
                const district = districtInput.value.trim();
                const address = addressInput.value.trim();
                
                if (!province || !city || !district || !address) {
                    showMessage(messageEl, '请填写所有位置信息', 'error');
                    return;
                }
                
                const location = {
                    province,
                    city,
                    district,
                    address,
                    fullAddress: `${province}${city}${district}${address}`
                };
                
                try {
                    const response = await fetch(`${API_BASE}/api/location`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ userId: currentUserId, location })
                    });
                    
                    const data = await response.json();
                    
                    if (data.success) {
                        showMessage(messageEl, '位置保存成功', 'success');
                        renderUtilities(data.location, data.utilities);
                    } else {
                        showMessage(messageEl, data.message, 'error');
                    }
                } catch (error) {
                    showMessage(messageEl, '网络错误，请稍后重试', 'error');
                    console.error('保存位置错误:', error);
                }
            });
        }
    } catch (error) {
        console.error('initUtilitiesModule() 执行过程中发生错误:', error);
    }
}

async function loadSavedLocation() {
    try {
        const response = await fetch(`${API_BASE}/api/location/${currentUserId}`);
        const data = await response.json();
        
        if (data.success) {
            renderUtilities(data.location, data.utilities);
            
            const provinceInput = document.getElementById('province');
            const cityInput = document.getElementById('city');
            const districtInput = document.getElementById('district');
            const addressInput = document.getElementById('address');
            
            if (provinceInput) provinceInput.value = data.location.province || '';
            if (cityInput) cityInput.value = data.location.city || '';
            if (districtInput) districtInput.value = data.location.district || '';
            if (addressInput) addressInput.value = data.location.address || '';
        }
    } catch (error) {
        console.log('没有找到保存的位置');
    }
}

function renderUtilities(location, utilities) {
    const utilitiesSection = document.getElementById('utilities-section');
    const locationText = document.getElementById('current-location-text');
    
    if (utilitiesSection) {
        utilitiesSection.classList.remove('hidden');
    }
    
    if (locationText) {
        locationText.textContent = location.fullAddress || '已设置';
    }
    
    if (utilities) {
        const waterAmount = document.getElementById('water-amount');
        const waterDue = document.getElementById('water-due');
        const electricityAmount = document.getElementById('electricity-amount');
        const electricityDue = document.getElementById('electricity-due');
        const gasAmount = document.getElementById('gas-amount');
        const gasDue = document.getElementById('gas-due');
        
        if (waterAmount) waterAmount.textContent = utilities.water?.amount?.toFixed(2) || '--';
        if (waterDue) waterDue.textContent = utilities.water?.dueDate || '--';
        if (electricityAmount) electricityAmount.textContent = utilities.electricity?.amount?.toFixed(2) || '--';
        if (electricityDue) electricityDue.textContent = utilities.electricity?.dueDate || '--';
        if (gasAmount) gasAmount.textContent = utilities.gas?.amount?.toFixed(2) || '--';
        if (gasDue) gasDue.textContent = utilities.gas?.dueDate || '--';
    }
}

function initMealsModule() {
    console.log('initMealsModule() 开始执行');
    
    try {
        const preferenceForm = document.getElementById('meal-preference-form');
        const messageEl = document.getElementById('meals-message');
        
        loadAllFoods();
        
        if (preferenceForm) {
            preferenceForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                const preferenceInput = document.getElementById('meal-preference');
                if (!preferenceInput) {
                    showMessage(messageEl, '表单元素缺失', 'error');
                    return;
                }
                
                const preference = preferenceInput.value.trim();
                
                if (!preference) {
                    showMessage(messageEl, '请输入您的偏好', 'error');
                    return;
                }
                
                try {
                    const response = await fetch(`${API_BASE}/api/meals/recommend`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ userId: currentUserId, preference })
                    });
                    
                    const data = await response.json();
                    
                    if (data.success) {
                        renderRecommendations(data.recommendations);
                        showMessage(messageEl, data.message, 'success');
                    } else {
                        showMessage(messageEl, data.message, 'error');
                    }
                } catch (error) {
                    showMessage(messageEl, '网络错误，请稍后重试', 'error');
                    console.error('获取推荐错误:', error);
                }
            });
        }
    } catch (error) {
        console.error('initMealsModule() 执行过程中发生错误:', error);
    }
}

async function loadAllFoods() {
    try {
        const response = await fetch(`${API_BASE}/api/meals`);
        const data = await response.json();
        
        if (data.success) {
            renderFoodList(data.meals);
        }
    } catch (error) {
        console.error('加载食物列表错误:', error);
    }
}

function renderFoodList(foods) {
    const container = document.getElementById('all-foods');
    if (!container) return;
    
    container.innerHTML = foods.map(food => `
        <div class="food-item" onclick="addPreference('${food.name}')">
            <h4>${food.name}</h4>
            <span>${food.type}</span>
        </div>
    `).join('');
}

function addPreference(preference) {
    const input = document.getElementById('meal-preference');
    if (input) {
        const currentValue = input.value.trim();
        if (currentValue) {
            input.value = `${currentValue}、${preference}`;
        } else {
            input.value = preference;
        }
    }
}

function renderRecommendations(recommendations) {
    const container = document.getElementById('recommendations-grid');
    const section = document.getElementById('meal-recommendations');
    
    if (!container || !section) return;
    
    section.classList.remove('hidden');
    
    container.innerHTML = recommendations.map(food => `
        <div class="food-card">
            <h4>${food.name}</h4>
            <span class="food-type">${food.type}</span>
            <p>${food.description}</p>
        </div>
    `).join('');
}

function initPlansModule() {
    console.log('initPlansModule() 开始执行');
    
    try {
        const planForm = document.getElementById('plan-form');
        const messageEl = document.getElementById('plans-message');
        
        loadPlans();
        
        if (planForm) {
            planForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                const titleInput = document.getElementById('plan-title');
                const priorityInput = document.getElementById('plan-priority');
                const descriptionInput = document.getElementById('plan-description');
                
                if (!titleInput || !priorityInput) {
                    showMessage(messageEl, '表单元素缺失', 'error');
                    return;
                }
                
                const title = titleInput.value.trim();
                const priority = priorityInput.value;
                const description = descriptionInput ? descriptionInput.value.trim() : '';
                
                if (!title) {
                    showMessage(messageEl, '请输入计划标题', 'error');
                    return;
                }
                
                const plan = {
                    title,
                    priority,
                    description
                };
                
                try {
                    const response = await fetch(`${API_BASE}/api/plans`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ userId: currentUserId, plan })
                    });
                    
                    const data = await response.json();
                    
                    if (data.success) {
                        showMessage(messageEl, '计划添加成功', 'success');
                        planForm.reset();
                        loadPlans();
                    } else {
                        showMessage(messageEl, data.message, 'error');
                    }
                } catch (error) {
                    showMessage(messageEl, '网络错误，请稍后重试', 'error');
                    console.error('添加计划错误:', error);
                }
            });
        }
    } catch (error) {
        console.error('initPlansModule() 执行过程中发生错误:', error);
    }
}

async function loadPlans() {
    try {
        const response = await fetch(`${API_BASE}/api/plans/${currentUserId}`);
        const data = await response.json();
        
        if (data.success) {
            renderPlans(data.plans);
        }
    } catch (error) {
        console.error('加载计划错误:', error);
    }
}

function renderPlans(plans) {
    const container = document.getElementById('plans-list');
    if (!container) return;
    
    if (plans.length === 0) {
        container.innerHTML = '<p class="empty-state">暂无计划，添加一个吧！</p>';
        return;
    }
    
    plans.sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
    
    container.innerHTML = plans.map(plan => `
        <div class="plan-item ${plan.completed ? 'completed' : ''}" data-id="${plan.id}">
            <div class="plan-content">
                <h4 class="plan-title">${plan.title}</h4>
                ${plan.description ? `<p class="plan-description">${plan.description}</p>` : ''}
                <div class="plan-meta">
                    <span class="priority-badge ${plan.priority}">${getPriorityText(plan.priority)}</span>
                    <span>创建于: ${new Date(plan.createdAt).toLocaleString('zh-CN')}</span>
                </div>
            </div>
            <div class="plan-actions">
                <button class="btn btn-sm ${plan.completed ? 'btn-secondary' : 'btn-success'}" onclick="togglePlan('${plan.id}', ${plan.completed})">
                    ${plan.completed ? '撤销完成' : '标记完成'}
                </button>
                <button class="btn btn-sm btn-danger" onclick="deletePlan('${plan.id}')">删除</button>
            </div>
        </div>
    `).join('');
}

function getPriorityText(priority) {
    const texts = { high: '高优先级', medium: '中优先级', low: '低优先级' };
    return texts[priority] || priority;
}

async function togglePlan(planId, isCompleted) {
    try {
        const response = await fetch(`${API_BASE}/api/plans/${currentUserId}/${planId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ updates: { completed: !isCompleted } })
        });
        
        const data = await response.json();
        
        if (data.success) {
            loadPlans();
        }
    } catch (error) {
        console.error('切换计划状态错误:', error);
    }
}

async function deletePlan(planId) {
    if (!confirm('确定要删除这个计划吗？')) return;
    
    try {
        const response = await fetch(`${API_BASE}/api/plans/${currentUserId}/${planId}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            loadPlans();
        }
    } catch (error) {
        console.error('删除计划错误:', error);
    }
}

function initWorkoutModule() {
    console.log('initWorkoutModule() 开始执行');
    
    try {
        const daySelector = document.getElementById('day-selector');
        
        const today = new Date();
        const dayIndex = today.getDay();
        const dayNames = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
        const todayName = dayNames[dayIndex];
        
        if (daySelector) {
            const dayBtns = daySelector.querySelectorAll('.day-btn');
            dayBtns.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    dayBtns.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    loadWorkout(this.dataset.day);
                });
                
                if (btn.dataset.day === todayName) {
                    btn.classList.add('active');
                }
            });
        }
        
        loadWorkout(todayName);
    } catch (error) {
        console.error('initWorkoutModule() 执行过程中发生错误:', error);
    }
}

async function loadWorkout(day) {
    const dayTitle = document.getElementById('current-workout-day');
    if (dayTitle) {
        dayTitle.textContent = `${day}训练计划`;
    }
    
    try {
        const response = await fetch(`${API_BASE}/api/workout/${day}`);
        const data = await response.json();
        
        if (data.success) {
            renderWorkout(data.workout);
        }
    } catch (error) {
        console.error('加载训练计划错误:', error);
    }
}

function renderWorkout(workout) {
    const container = document.getElementById('workout-list');
    if (!container) return;
    
    if (workout.length === 1 && workout[0].name === '休息') {
        container.innerHTML = `
            <div class="workout-item">
                <div class="workout-info">
                    <h4>休息</h4>
                    <p>${workout[0].description}</p>
                </div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = workout.map(item => `
        <div class="workout-item">
            <div class="workout-info">
                <h4>${item.name}</h4>
            </div>
            <div class="workout-details">
                <div class="workout-detail">
                    <div class="label">组数</div>
                    <div class="value">${item.sets}</div>
                </div>
                <div class="workout-detail">
                    <div class="label">${item.unit ? item.unit : '次数'}</div>
                    <div class="value">${item.reps}${item.unit ? '' : '次'}</div>
                </div>
            </div>
        </div>
    `).join('');
}

function initBusesModule() {
    console.log('initBusesModule() 开始执行');
    
    try {
        const busForm = document.getElementById('bus-favorite-form');
        const messageEl = document.getElementById('buses-message');
        
        loadAllBuses();
        loadFavorites();
        
        if (busForm) {
            busForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                const busSelect = document.getElementById('bus-select');
                if (!busSelect) {
                    showMessage(messageEl, '表单元素缺失', 'error');
                    return;
                }
                
                const busName = busSelect.value;
                
                if (!busName) {
                    showMessage(messageEl, '请选择公交线路', 'error');
                    return;
                }
                
                try {
                    const response = await fetch(`${API_BASE}/api/buses/favorites`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ userId: currentUserId, busName })
                    });
                    
                    const data = await response.json();
                    
                    if (data.success) {
                        showMessage(messageEl, '公交收藏成功', 'success');
                        busForm.reset();
                        loadFavorites();
                    } else {
                        showMessage(messageEl, data.message, 'error');
                    }
                } catch (error) {
                    showMessage(messageEl, '网络错误，请稍后重试', 'error');
                    console.error('添加收藏公交错误:', error);
                }
            });
        }
    } catch (error) {
        console.error('initBusesModule() 执行过程中发生错误:', error);
    }
}

async function loadAllBuses() {
    try {
        const response = await fetch(`${API_BASE}/api/buses`);
        const data = await response.json();
        
        if (data.success) {
            renderBusSelect(data.buses);
            renderAllBuses(data.buses);
        }
    } catch (error) {
        console.error('加载公交列表错误:', error);
    }
}

function renderBusSelect(buses) {
    const select = document.getElementById('bus-select');
    if (!select) return;
    
    select.innerHTML = '<option value="">请选择公交线路</option>' + 
        buses.map(bus => `<option value="${bus.name}">${bus.name}</option>`).join('');
}

function renderAllBuses(buses) {
    const container = document.getElementById('all-buses');
    if (!container) return;
    
    container.innerHTML = buses.map(bus => `
        <div class="bus-card">
            <h4>${bus.name}</h4>
            <div class="bus-departures">
                ${bus.nextDepartures.map((time, index) => `
                    <span class="departure-tag ${index === 0 ? 'next' : ''}">${time}</span>
                `).join('')}
            </div>
        </div>
    `).join('');
}

async function loadFavorites() {
    try {
        const response = await fetch(`${API_BASE}/api/buses/favorites/${currentUserId}`);
        const data = await response.json();
        
        if (data.success) {
            renderFavorites(data.favorites);
        }
    } catch (error) {
        console.error('加载收藏公交错误:', error);
    }
}

function renderFavorites(favorites) {
    const container = document.getElementById('favorites-list');
    if (!container) return;
    
    if (favorites.length === 0) {
        container.innerHTML = '<p class="empty-state">暂无收藏的公交线路</p>';
        return;
    }
    
    container.innerHTML = favorites.map(bus => `
        <div class="favorite-item">
            <div class="favorite-info">
                <h4>${bus.name}</h4>
                <div class="favorite-departures">
                    ${bus.nextDepartures.map((time, index) => `
                        <span class="departure-tag ${index === 0 ? 'next' : ''}">${time}</span>
                    `).join('')}
                </div>
            </div>
            <button class="btn btn-sm btn-danger" onclick="removeFavorite('${bus.name}')">取消收藏</button>
        </div>
    `).join('');
}

async function removeFavorite(busName) {
    try {
        const response = await fetch(`${API_BASE}/api/buses/favorites/${currentUserId}/${encodeURIComponent(busName)}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            loadFavorites();
        }
    } catch (error) {
        console.error('取消收藏错误:', error);
    }
}

function initDatesModule() {
    console.log('initDatesModule() 开始执行');
    
    try {
        loadAllDates();
        loadModuleDates();
    } catch (error) {
        console.error('initDatesModule() 执行过程中发生错误:', error);
    }
}

async function loadAllDates() {
    try {
        const response = await fetch(`${API_BASE}/api/dates`);
        const data = await response.json();
        
        if (data.success) {
            renderAllDates(data.dates);
        }
    } catch (error) {
        console.error('加载日期列表错误:', error);
    }
}

async function loadModuleDates() {
    try {
        const response = await fetch(`${API_BASE}/api/dates/today`);
        const data = await response.json();
        
        if (data.success) {
            renderModuleTodayDates(data.today);
            renderModuleUpcomingDates(data.upcoming);
        }
    } catch (error) {
        console.error('加载模块日期错误:', error);
    }
}

function renderAllDates(dates) {
    const container = document.getElementById('all-dates');
    if (!container) return;
    
    container.innerHTML = dates.map(date => `
        <div class="date-item">
            <div class="date-calendar">
                <div class="month">${getMonthName(date.date.split('-')[0])}</div>
                <div class="day">${date.date.split('-')[1]}</div>
            </div>
            <div class="date-info">
                <h4>${date.name}</h4>
                <span class="date-type">${date.type}</span>
                <p>${date.description}</p>
            </div>
        </div>
    `).join('');
}

function renderModuleTodayDates(dates) {
    const container = document.getElementById('module-today-dates');
    if (!container) return;
    
    if (dates.length === 0) {
        container.innerHTML = '<p class="empty-state">今天没有重要日期</p>';
        return;
    }
    
    container.innerHTML = dates.map(date => `
        <div class="date-item today-highlight">
            <div class="date-info">
                <h4>${date.name}</h4>
                <span class="date-type">${date.type}</span>
                <p>${date.description}</p>
            </div>
        </div>
    `).join('');
}

function renderModuleUpcomingDates(dates) {
    const container = document.getElementById('module-upcoming-dates');
    if (!container) return;
    
    if (dates.length === 0) {
        container.innerHTML = '<p class="empty-state">暂无即将到来的日期</p>';
        return;
    }
    
    container.innerHTML = dates.map(date => `
        <div class="date-item">
            <div class="date-calendar">
                <div class="month">${getMonthName(date.date.split('-')[0])}</div>
                <div class="day">${date.date.split('-')[1]}</div>
            </div>
            <div class="date-info">
                <h4>${date.name}</h4>
                <span class="date-type">${date.type}</span>
                <p>${date.description}</p>
            </div>
        </div>
    `).join('');
}

console.log('app.js 脚本加载完成');
