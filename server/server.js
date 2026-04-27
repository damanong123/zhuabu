const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../public')));

let users = [
  { id: 'admin', username: 'admin', password: 'admin' }
];

let userLocations = {};
let mealPreferences = {};
let dailyPlans = {};
let workoutPlans = {};
let favoriteBuses = {};
let importantDates = {};

const mockBusData = {
  '101路': ['06:30', '06:45', '07:00', '07:15', '07:30', '07:45', '08:00', '08:15', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:15', '17:30', '17:45', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'],
  '202路': ['06:15', '06:30', '06:45', '07:00', '07:15', '07:30', '07:45', '08:00', '08:15', '08:45', '09:15', '09:45', '10:15', '10:45', '11:15', '11:45', '12:15', '12:45', '13:15', '13:45', '14:15', '14:45', '15:15', '15:45', '16:15', '16:45', '17:00', '17:15', '17:30', '17:45', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'],
  '303路': ['06:00', '06:20', '06:40', '07:00', '07:20', '07:40', '08:00', '08:20', '08:40', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:20', '17:40', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'],
  '404路': ['06:10', '06:30', '06:50', '07:10', '07:30', '07:50', '08:10', '08:30', '08:50', '09:20', '09:50', '10:20', '10:50', '11:20', '11:50', '12:20', '12:50', '13:20', '13:50', '14:20', '14:50', '15:20', '15:50', '16:20', '16:50', '17:10', '17:30', '17:50', '18:10', '18:40', '19:10', '19:40', '20:10', '20:40', '21:10']
};

const mockFoodData = [
  { name: '红烧肉', type: '肉类', description: '经典中式红烧肉，肥而不腻' },
  { name: '宫保鸡丁', type: '肉类', description: '花生脆嫩，鸡肉滑嫩的川菜经典' },
  { name: '鱼香肉丝', type: '肉类', description: '酸甜微辣，口感丰富' },
  { name: '麻婆豆腐', type: '豆类', description: '麻辣鲜香，豆腐嫩滑' },
  { name: '清炒时蔬', type: '蔬菜', description: '新鲜时令蔬菜，清淡爽口' },
  { name: '蒜蓉西兰花', type: '蔬菜', description: '蒜香浓郁，西兰花翠绿爽口' },
  { name: '番茄炒蛋', type: '蔬菜', description: '家常经典，酸甜可口' },
  { name: '糖醋排骨', type: '肉类', description: '外酥里嫩，酸甜适中' },
  { name: '清蒸鲈鱼', type: '海鲜', description: '鱼肉鲜嫩，原汁原味' },
  { name: '酸辣土豆丝', type: '蔬菜', description: '酸辣开胃，脆爽可口' },
  { name: '可乐鸡翅', type: '肉类', description: '甜香可口，鸡翅嫩滑' },
  { name: '香菇炖鸡', type: '肉类', description: '汤鲜味美，鸡肉软烂' }
];

const mockImportantDates = [
  { id: 1, date: '06-15', name: '父亲节', type: '节日', description: '每年6月的第三个星期日' },
  { id: 2, date: '05-11', name: '母亲节', type: '节日', description: '每年5月的第二个星期日' },
  { id: 3, date: '02-14', name: '情人节', type: '节日', description: '西方情人节' },
  { id: 4, date: '10-26', name: '父母结婚纪念日', type: '纪念日', description: '父母的结婚纪念日' },
  { id: 5, date: '08-15', name: '父亲生日', type: '生日', description: '父亲的生日' },
  { id: 6, date: '03-20', name: '母亲生日', type: '生日', description: '母亲的生日' },
  { id: 7, date: '12-25', name: '圣诞节', type: '节日', description: '西方圣诞节' },
  { id: 8, date: '01-01', name: '元旦', type: '节日', description: '新年第一天' }
];

const mockWorkoutPlan = {
  '星期一': [
    { id: 1, name: '深蹲', sets: 4, reps: 12, completed: false },
    { id: 2, name: '卧推', sets: 4, reps: 10, completed: false },
    { id: 3, name: '硬拉', sets: 3, reps: 8, completed: false },
    { id: 4, name: '划船', sets: 3, reps: 12, completed: false }
  ],
  '星期二': [
    { id: 1, name: '跑步', sets: 1, reps: 5, completed: false, unit: '公里' },
    { id: 2, name: '俯卧撑', sets: 4, reps: 15, completed: false },
    { id: 3, name: '平板支撑', sets: 3, reps: 60, completed: false, unit: '秒' }
  ],
  '星期三': [
    { id: 1, name: '引体向上', sets: 4, reps: 10, completed: false },
    { id: 2, name: '杠铃划船', sets: 4, reps: 10, completed: false },
    { id: 3, name: '二头弯举', sets: 3, reps: 12, completed: false },
    { id: 4, name: '三头下压', sets: 3, reps: 12, completed: false }
  ],
  '星期四': [
    { id: 1, name: '跑步', sets: 1, reps: 8, completed: false, unit: '公里' },
    { id: 2, name: '深蹲跳', sets: 3, reps: 15, completed: false },
    { id: 3, name: '开合跳', sets: 3, reps: 30, completed: false }
  ],
  '星期五': [
    { id: 1, name: '腿举', sets: 4, reps: 15, completed: false },
    { id: 2, name: '腿弯举', sets: 3, reps: 12, completed: false },
    { id: 3, name: '提踵', sets: 4, reps: 20, completed: false },
    { id: 4, name: '卷腹', sets: 4, reps: 20, completed: false }
  ],
  '星期六': [
    { id: 1, name: '游泳', sets: 1, reps: 1000, completed: false, unit: '米' },
    { id: 2, name: '平板支撑', sets: 4, reps: 90, completed: false, unit: '秒' }
  ],
  '星期日': [
    { id: 1, name: '休息', description: '让身体得到充分的恢复和休息' }
  ]
};

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/login.html'));
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.json({ success: false, message: '用户名和密码不能为空' });
  }
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    return res.json({ success: true, message: '登录成功', userId: user.id });
  } else {
    return res.json({ success: false, message: '用户名或密码错误' });
  }
});

app.post('/api/register', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.json({ success: false, message: '用户名和密码不能为空' });
  }
  
  if (username.length < 3 || password.length < 3) {
    return res.json({ success: false, message: '用户名和密码至少需要3个字符' });
  }
  
  const existingUser = users.find(u => u.username === username);
  
  if (existingUser) {
    return res.json({ success: false, message: '用户名已存在' });
  }
  
  const newUser = {
    id: Date.now().toString(),
    username,
    password
  };
  
  users.push(newUser);
  
  return res.json({ success: true, message: '注册成功', userId: newUser.id });
});

app.post('/api/location', (req, res) => {
  const { userId, location } = req.body;
  
  if (!userId || !location) {
    return res.json({ success: false, message: '缺少必要参数' });
  }
  
  userLocations[userId] = location;
  
  return res.json({ 
    success: true, 
    message: '位置保存成功',
    utilities: {
      water: { amount: 45.60, dueDate: '2026-05-10' },
      electricity: { amount: 128.50, dueDate: '2026-05-15' },
      gas: { amount: 35.20, dueDate: '2026-05-20' }
    }
  });
});

app.get('/api/location/:userId', (req, res) => {
  const { userId } = req.params;
  const location = userLocations[userId];
  
  if (!location) {
    return res.json({ success: false, message: '未找到位置信息' });
  }
  
  return res.json({ 
    success: true, 
    location,
    utilities: {
      water: { amount: 45.60, dueDate: '2026-05-10' },
      electricity: { amount: 128.50, dueDate: '2026-05-15' },
      gas: { amount: 35.20, dueDate: '2026-05-20' }
    }
  });
});

app.get('/api/meals', (req, res) => {
  return res.json({ success: true, meals: mockFoodData });
});

app.post('/api/meals/recommend', (req, res) => {
  const { userId, preference } = req.body;
  
  if (!preference) {
    return res.json({ success: false, message: '请输入您的偏好' });
  }
  
  mealPreferences[userId] = preference;
  
  const keywords = preference.toLowerCase().split(/[，,\s]+/);
  
  let recommendations = mockFoodData.filter(meal => {
    const nameMatch = keywords.some(keyword => meal.name.toLowerCase().includes(keyword));
    const typeMatch = keywords.some(keyword => meal.type.toLowerCase().includes(keyword));
    const descMatch = keywords.some(keyword => meal.description.toLowerCase().includes(keyword));
    return nameMatch || typeMatch || descMatch;
  });
  
  if (recommendations.length === 0) {
    recommendations = mockFoodData.slice(0, 3);
  }
  
  if (recommendations.length > 6) {
    recommendations = recommendations.slice(0, 6);
  }
  
  return res.json({ 
    success: true, 
    recommendations,
    message: '根据您的偏好推荐以下菜品'
  });
});

app.get('/api/plans/:userId', (req, res) => {
  const { userId } = req.params;
  const plans = dailyPlans[userId] || [];
  
  return res.json({ success: true, plans });
});

app.post('/api/plans', (req, res) => {
  const { userId, plan } = req.body;
  
  if (!userId || !plan) {
    return res.json({ success: false, message: '缺少必要参数' });
  }
  
  if (!dailyPlans[userId]) {
    dailyPlans[userId] = [];
  }
  
  const newPlan = {
    id: Date.now().toString(),
    ...plan,
    completed: false,
    createdAt: new Date().toISOString()
  };
  
  dailyPlans[userId].push(newPlan);
  
  return res.json({ success: true, message: '计划添加成功', plan: newPlan });
});

app.put('/api/plans/:userId/:planId', (req, res) => {
  const { userId, planId } = req.params;
  const { updates } = req.body;
  
  if (!dailyPlans[userId]) {
    return res.json({ success: false, message: '未找到用户计划' });
  }
  
  const planIndex = dailyPlans[userId].findIndex(p => p.id === planId);
  
  if (planIndex === -1) {
    return res.json({ success: false, message: '未找到该计划' });
  }
  
  dailyPlans[userId][planIndex] = {
    ...dailyPlans[userId][planIndex],
    ...updates
  };
  
  return res.json({ 
    success: true, 
    message: '计划更新成功', 
    plan: dailyPlans[userId][planIndex] 
  });
});

app.delete('/api/plans/:userId/:planId', (req, res) => {
  const { userId, planId } = req.params;
  
  if (!dailyPlans[userId]) {
    return res.json({ success: false, message: '未找到用户计划' });
  }
  
  const planIndex = dailyPlans[userId].findIndex(p => p.id === planId);
  
  if (planIndex === -1) {
    return res.json({ success: false, message: '未找到该计划' });
  }
  
  dailyPlans[userId].splice(planIndex, 1);
  
  return res.json({ success: true, message: '计划删除成功' });
});

app.get('/api/workout/:day', (req, res) => {
  const { day } = req.params;
  const workout = mockWorkoutPlan[day];
  
  if (!workout) {
    return res.json({ success: false, message: '未找到该日训练计划' });
  }
  
  return res.json({ success: true, day, workout });
});

app.get('/api/buses', (req, res) => {
  const buses = Object.keys(mockBusData).map(bus => ({
    name: bus,
    nextDepartures: getNextDepartures(mockBusData[bus])
  }));
  
  return res.json({ success: true, buses });
});

app.get('/api/buses/favorites/:userId', (req, res) => {
  const { userId } = req.params;
  const favorites = favoriteBuses[userId] || [];
  
  const busesWithInfo = favorites.map(bus => ({
    name: bus,
    nextDepartures: getNextDepartures(mockBusData[bus] || []),
    timetable: mockBusData[bus] || []
  }));
  
  return res.json({ success: true, favorites: busesWithInfo });
});

app.post('/api/buses/favorites', (req, res) => {
  const { userId, busName } = req.body;
  
  if (!userId || !busName) {
    return res.json({ success: false, message: '缺少必要参数' });
  }
  
  if (!mockBusData[busName]) {
    return res.json({ success: false, message: '该公交线路不存在' });
  }
  
  if (!favoriteBuses[userId]) {
    favoriteBuses[userId] = [];
  }
  
  if (favoriteBuses[userId].includes(busName)) {
    return res.json({ success: false, message: '该公交已在收藏列表中' });
  }
  
  favoriteBuses[userId].push(busName);
  
  return res.json({ success: true, message: '公交收藏成功' });
});

app.delete('/api/buses/favorites/:userId/:busName', (req, res) => {
  const { userId, busName } = req.params;
  
  if (!favoriteBuses[userId]) {
    return res.json({ success: false, message: '未找到收藏列表' });
  }
  
  const busIndex = favoriteBuses[userId].indexOf(busName);
  
  if (busIndex === -1) {
    return res.json({ success: false, message: '该公交不在收藏列表中' });
  }
  
  favoriteBuses[userId].splice(busIndex, 1);
  
  return res.json({ success: true, message: '公交已从收藏列表中移除' });
});

app.get('/api/dates', (req, res) => {
  return res.json({ success: true, dates: mockImportantDates });
});

app.get('/api/dates/today', (req, res) => {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  const todayStr = `${month}-${day}`;
  
  const todayDates = mockImportantDates.filter(d => d.date === todayStr);
  
  const upcomingDates = mockImportantDates
    .filter(d => d.date >= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);
  
  return res.json({ 
    success: true, 
    today: todayDates,
    upcoming: upcomingDates
  });
});

function getNextDepartures(timetable) {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const nextDepartures = timetable.filter(time => {
    const [hours, minutes] = time.split(':').map(Number);
    const timeInMinutes = hours * 60 + minutes;
    return timeInMinutes > currentTime;
  }).slice(0, 3);
  
  return nextDepartures;
}

app.listen(PORT, () => {
  console.log(`服务平台已启动: http://localhost:${PORT}`);
});
