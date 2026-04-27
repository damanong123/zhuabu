const API_BASE = '';
let currentUserId = localStorage.getItem('userId');
let currentUsername = localStorage.getItem('username');

document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    
    if (path.includes('login.html') || path === '/' || path === '') {
        initLoginPage();
    } else if (path.includes('index.html')) {
        if (!currentUserId) {
            window.location.href = 'login.html';
            return;
        }
        initMainPage();
    }
});

function initLoginPage() {
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const messageEl = document.getElementById('message');
    
    if (loginTab && registerTab) {
        loginTab.addEventListener('click', function() {
            switchTab('login');
        });
        
        registerTab.addEventListener('click', function() {
            switchTab('register');
        });
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const username = document.getElementById('login-username').value.trim();
            const password = document.getElementById('login-password').value;
            
            if (!username || !password) {
                showMessage(messageEl, '请输入用户名和密码', 'error');
                return;
            }
            
            try {
                const response = await fetch(`${API_BASE}/api/login`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ username, password })
                });
                
                const data = await response.json();
                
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
                showMessage(messageEl, '网络错误，请稍后重试', 'error');
                console.error('Login error:', error);
            }
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const username = document.getElementById('register-username').value.trim();
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;
            
            if (!username || !password || !confirmPassword) {
                showMessage(messageEl, '请填写所有字段', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showMessage(messageEl, '两次输入的密码不一致', 'error');
                return;
            }
            
            try {
                const response = await fetch(`${API_BASE}/api/register`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ username, password })
                });
                
                const data = await response.json();
                
                if (data.success) {
                    showMessage(messageEl, '注册成功！请使用新账号登录', 'success');
                    switchTab('login');
                    document.getElementById('login-username').value = username;
                } else {
                    showMessage(messageEl, data.message, 'error');
                }
            } catch (error) {
                showMessage(messageEl, '网络错误，请稍后重试', 'error');
                console.error('Register error:', error);
            }
        });
    }
}

function switchTab(tab) {
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (tab === 'login') {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    } else {
        loginTab.classList.remove('active');
        registerTab.classList.add('active');
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
    }
}

function showMessage(element, text, type) {
    if (!element) return;
    element.textContent = text;
    element.className = `message ${type}`;
    element.style.display = 'block';
    
    setTimeout(() => {
        element.style.display = 'none';
    }, 5000);
}

function initMainPage() {
    document.getElementById('current-user').textContent = `欢迎，${currentUsername || '用户'}`;
    
    document.getElementById('logout-btn').addEventListener('click', function() {
        localStorage.removeItem('userId');
        localStorage.removeItem('username');
        window.location.href = 'login.html';
    });
    
    initNavigation();
    loadDashboardData();
    initUtilitiesModule();
    initMealsModule();
    initPlansModule();
    initWorkoutModule();
    initBusesModule();
    initDatesModule();
}

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const module = this.dataset.module;
            if (module) {
                navigateToModule(module);
            }
        });
    });
}

function navigateToModule(moduleName) {
    const navItems = document.querySelectorAll('.nav-item');
    const modules = document.querySelectorAll('.module');
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.module === moduleName) {
            item.classList.add('active');
        }
    });
    
    modules.forEach(module => {
        module.classList.remove('active');
        if (module.id === `module-${moduleName}`) {
            module.classList.add('active');
        }
    });
    
    if (moduleName === 'dashboard') {
        loadDashboardData();
    }
}

async function loadDashboardData() {
    try {
        const response = await fetch(`${API_BASE}/api/dates/today`);
        const data = await response.json();
        
        if (data.success) {
            renderTodayDates(data.today);
            renderUpcomingDates(data.upcoming);
        }
    } catch (error) {
        console.error('Load dashboard data error:', error);
    }
}

function renderTodayDates(dates) {
    const container = document.getElementById('today-dates');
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

function renderUpcomingDates(dates) {
    const container = document.getElementById('upcoming-dates');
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

function getMonthName(monthNum) {
    const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    return months[parseInt(monthNum) - 1] || monthNum;
}

function initUtilitiesModule() {
    const locationForm = document.getElementById('location-form');
    const messageEl = document.getElementById('utilities-message');
    
    loadSavedLocation();
    
    if (locationForm) {
        locationForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const province = document.getElementById('province').value.trim();
            const city = document.getElementById('city').value.trim();
            const district = document.getElementById('district').value.trim();
            const address = document.getElementById('address').value.trim();
            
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
                console.error('Save location error:', error);
            }
        });
    }
}

async function loadSavedLocation() {
    try {
        const response = await fetch(`${API_BASE}/api/location/${currentUserId}`);
        const data = await response.json();
        
        if (data.success) {
            renderUtilities(data.location, data.utilities);
            
            document.getElementById('province').value = data.location.province || '';
            document.getElementById('city').value = data.location.city || '';
            document.getElementById('district').value = data.location.district || '';
            document.getElementById('address').value = data.location.address || '';
        }
    } catch (error) {
        console.log('No saved location found');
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
        document.getElementById('water-amount').textContent = utilities.water?.amount?.toFixed(2) || '--';
        document.getElementById('water-due').textContent = utilities.water?.dueDate || '--';
        document.getElementById('electricity-amount').textContent = utilities.electricity?.amount?.toFixed(2) || '--';
        document.getElementById('electricity-due').textContent = utilities.electricity?.dueDate || '--';
        document.getElementById('gas-amount').textContent = utilities.gas?.amount?.toFixed(2) || '--';
        document.getElementById('gas-due').textContent = utilities.gas?.dueDate || '--';
    }
}

function initMealsModule() {
    const preferenceForm = document.getElementById('meal-preference-form');
    const messageEl = document.getElementById('meals-message');
    
    loadAllFoods();
    
    if (preferenceForm) {
        preferenceForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const preference = document.getElementById('meal-preference').value.trim();
            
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
                console.error('Get recommendations error:', error);
            }
        });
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
        console.error('Load foods error:', error);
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
    const planForm = document.getElementById('plan-form');
    const messageEl = document.getElementById('plans-message');
    
    loadPlans();
    
    if (planForm) {
        planForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const title = document.getElementById('plan-title').value.trim();
            const priority = document.getElementById('plan-priority').value;
            const description = document.getElementById('plan-description').value.trim();
            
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
                console.error('Add plan error:', error);
            }
        });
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
        console.error('Load plans error:', error);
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
        console.error('Toggle plan error:', error);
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
        console.error('Delete plan error:', error);
    }
}

function initWorkoutModule() {
    const daySelector = document.getElementById('day-selector');
    
    const today = new Date();
    const dayIndex = today.getDay();
    const dayNames = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const todayName = dayNames[dayIndex];
    
    if (daySelector) {
        const dayBtns = daySelector.querySelectorAll('.day-btn');
        dayBtns.forEach(btn => {
            btn.addEventListener('click', function() {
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
}

async function loadWorkout(day) {
    document.getElementById('current-workout-day').textContent = `${day}训练计划`;
    
    try {
        const response = await fetch(`${API_BASE}/api/workout/${day}`);
        const data = await response.json();
        
        if (data.success) {
            renderWorkout(data.workout);
        }
    } catch (error) {
        console.error('Load workout error:', error);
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
    const busForm = document.getElementById('bus-favorite-form');
    const messageEl = document.getElementById('buses-message');
    
    loadAllBuses();
    loadFavorites();
    
    if (busForm) {
        busForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const busName = document.getElementById('bus-select').value;
            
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
                console.error('Add favorite bus error:', error);
            }
        });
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
        console.error('Load buses error:', error);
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
        console.error('Load favorites error:', error);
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
        console.error('Remove favorite error:', error);
    }
}

function initDatesModule() {
    loadAllDates();
    loadModuleDates();
}

async function loadAllDates() {
    try {
        const response = await fetch(`${API_BASE}/api/dates`);
        const data = await response.json();
        
        if (data.success) {
            renderAllDates(data.dates);
        }
    } catch (error) {
        console.error('Load dates error:', error);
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
        console.error('Load module dates error:', error);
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
