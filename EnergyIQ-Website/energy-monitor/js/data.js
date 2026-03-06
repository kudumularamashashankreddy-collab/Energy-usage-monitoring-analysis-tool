// CO3: JavaScript Programming Essentials - Data Layer

const ROOMS_DATA = {
  john: [
    { id:'r1', name:'Living Room',  icon:'🛋️', color:'#00ff88', appliances:[
        {name:'LED TV 55"',    watts:100, hoursPerDay:5},
        {name:'Air Conditioner',watts:1500,hoursPerDay:6},
        {name:'Ceiling Fan',   watts:75,  hoursPerDay:12},
        {name:'LED Lights x4', watts:40,  hoursPerDay:6},
    ]},
    { id:'r2', name:'Bedroom 1',    icon:'🛏️', color:'#0ea5e9', appliances:[
        {name:'Air Conditioner',watts:1200,hoursPerDay:8},
        {name:'Ceiling Fan',   watts:75,  hoursPerDay:10},
        {name:'LED Lights x2', watts:20,  hoursPerDay:5},
        {name:'Phone Charger', watts:10,  hoursPerDay:8},
    ]},
    { id:'r3', name:'Bedroom 2',    icon:'🛏️', color:'#a78bfa', appliances:[
        {name:'Ceiling Fan',   watts:75,  hoursPerDay:8},
        {name:'LED Lights x2', watts:20,  hoursPerDay:4},
        {name:'Study Lamp',    watts:25,  hoursPerDay:3},
        {name:'Laptop',        watts:65,  hoursPerDay:5},
    ]},
    { id:'r4', name:'Kitchen',      icon:'🍳', color:'#f59e0b', appliances:[
        {name:'Refrigerator',  watts:150, hoursPerDay:24},
        {name:'Microwave',     watts:1200,hoursPerDay:0.5},
        {name:'Water Heater',  watts:2000,hoursPerDay:1},
        {name:'Mixer/Grinder', watts:500, hoursPerDay:0.3},
    ]},
    { id:'r5', name:'Bathroom',     icon:'🚿', color:'#06b6d4', appliances:[
        {name:'Geyser',        watts:2000,hoursPerDay:0.5},
        {name:'Exhaust Fan',   watts:30,  hoursPerDay:1},
        {name:'LED Light',     watts:10,  hoursPerDay:2},
    ]},
    { id:'r6', name:'Study Room',   icon:'📚', color:'#f43f5e', appliances:[
        {name:'Desktop PC',    watts:300, hoursPerDay:6},
        {name:'Monitor',       watts:40,  hoursPerDay:6},
        {name:'LED Lights x2', watts:20,  hoursPerDay:5},
        {name:'WiFi Router',   watts:10,  hoursPerDay:24},
    ]},
  ],
  sarah: [
    { id:'r1', name:'Living Room',  icon:'🛋️', color:'#00ff88', appliances:[
        {name:'LED TV 43"',    watts:80,  hoursPerDay:4},
        {name:'Air Conditioner',watts:1200,hoursPerDay:5},
        {name:'Ceiling Fan',   watts:60,  hoursPerDay:10},
        {name:'LED Lights x3', watts:30,  hoursPerDay:5},
    ]},
    { id:'r2', name:'Bedroom',      icon:'🛏️', color:'#0ea5e9', appliances:[
        {name:'Air Conditioner',watts:1000,hoursPerDay:7},
        {name:'Ceiling Fan',   watts:60,  hoursPerDay:9},
        {name:'LED Lights x2', watts:20,  hoursPerDay:4},
    ]},
    { id:'r3', name:'Kitchen',      icon:'🍳', color:'#f59e0b', appliances:[
        {name:'Refrigerator',  watts:130, hoursPerDay:24},
        {name:'Induction Stove',watts:1800,hoursPerDay:1},
        {name:'Microwave',     watts:900, hoursPerDay:0.5},
        {name:'Water Heater',  watts:1500,hoursPerDay:0.8},
    ]},
    { id:'r4', name:'Home Office',  icon:'💼', color:'#a78bfa', appliances:[
        {name:'Laptop',        watts:65,  hoursPerDay:8},
        {name:'Monitor',       watts:35,  hoursPerDay:8},
        {name:'LED Lights x2', watts:20,  hoursPerDay:6},
        {name:'WiFi Router',   watts:10,  hoursPerDay:24},
    ]},
  ],
  rahul: [
    { id:'r1', name:'Hall',         icon:'🛋️', color:'#00ff88', appliances:[
        {name:'LED TV 65"',    watts:130, hoursPerDay:6},
        {name:'Air Conditioner',watts:1800,hoursPerDay:8},
        {name:'Ceiling Fan',   watts:80,  hoursPerDay:12},
    ]},
    { id:'r2', name:'Master Bedroom',icon:'🛏️',color:'#0ea5e9', appliances:[
        {name:'Air Conditioner',watts:1500,hoursPerDay:9},
        {name:'Ceiling Fan',   watts:75,  hoursPerDay:10},
        {name:'LED Lights x3', watts:30,  hoursPerDay:5},
    ]},
    { id:'r3', name:'Kids Room',    icon:'🧸', color:'#f43f5e', appliances:[
        {name:'Ceiling Fan',   watts:60,  hoursPerDay:8},
        {name:'Study Lamp',    watts:25,  hoursPerDay:4},
        {name:'Laptop',        watts:45,  hoursPerDay:3},
    ]},
    { id:'r4', name:'Kitchen',      icon:'🍳', color:'#f59e0b', appliances:[
        {name:'Refrigerator',  watts:180, hoursPerDay:24},
        {name:'Dishwasher',    watts:1800,hoursPerDay:0.5},
        {name:'Microwave',     watts:1000,hoursPerDay:0.5},
        {name:'Water Heater',  watts:2000,hoursPerDay:1},
    ]},
    { id:'r5', name:'Garage',       icon:'🚗', color:'#64748b', appliances:[
        {name:'LED Lights x2', watts:20,  hoursPerDay:2},
        {name:'EV Charger',    watts:7000,hoursPerDay:1},
    ]},
  ],
  admin: [
    { id:'r1', name:'Server Room',  icon:'🖥️', color:'#00ff88', appliances:[
        {name:'Servers x4',    watts:400, hoursPerDay:24},
        {name:'UPS',           watts:200, hoursPerDay:24},
        {name:'AC Unit',       watts:2000,hoursPerDay:24},
    ]},
    { id:'r2', name:'Office Floor 1',icon:'💼',color:'#0ea5e9', appliances:[
        {name:'Workstations x10',watts:2000,hoursPerDay:9},
        {name:'AC Units x2',   watts:4000,hoursPerDay:9},
        {name:'Lighting',      watts:500, hoursPerDay:10},
    ]},
    { id:'r3', name:'Conference Room',icon:'📋',color:'#a78bfa',appliances:[
        {name:'Projector',     watts:300, hoursPerDay:4},
        {name:'AC Unit',       watts:2000,hoursPerDay:6},
        {name:'Lighting',      watts:200, hoursPerDay:8},
    ]},
  ],
};

function getRoomsForUser(username) {
  return ROOMS_DATA[username] || ROOMS_DATA['john'];
}

function calcRoomDaily(room) {
  return room.appliances.reduce((sum, a) => sum + (a.watts * a.hoursPerDay / 1000), 0);
}

function calcRoomMonthly(room) { return calcRoomDaily(room) * 30; }

function calcTotalDailyKWh(username) {
  return getRoomsForUser(username).reduce((s, r) => s + calcRoomDaily(r), 0);
}

// Monthly usage with variance (last 13 months)
function getMonthlyUsage(username) {
  const base = calcTotalDailyKWh(username) * 30;
  const variance = [0.85,0.88,0.92,0.95,1.10,1.25,1.30,1.20,1.05,0.98,0.95,0.90,1.00];
  const months = [];
  const now = new Date();
  for (let i = 12; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      label: d.toLocaleString('default',{month:'short',year:'2-digit'}),
      kwh: +(base * variance[12 - i] + (Math.random()-0.5)*20).toFixed(1),
      month: d.getMonth(),
      year: d.getFullYear()
    });
  }
  return months;
}

// Last 7 days daily usage
function getDailyUsage(username) {
  const base = calcTotalDailyKWh(username);
  const days = [];
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    days.push({
      label: i === 0 ? 'Today' : dayNames[d.getDay()],
      kwh: +(base * (0.8 + Math.random()*0.5)).toFixed(2)
    });
  }
  return days;
}

// Hourly usage today
function getHourlyUsage(username) {
  const base = calcTotalDailyKWh(username) / 24;
  const hours = [];
  for (let h = 0; h < 24; h++) {
    let mult = 0.4;
    if (h >= 6 && h < 9) mult = 1.3;
    else if (h >= 9 && h < 18) mult = 0.9;
    else if (h >= 18 && h < 23) mult = 1.5;
    else if (h >= 23) mult = 0.6;
    hours.push({ label: `${h}:00`, kwh: +(base * mult * (0.9+Math.random()*0.2)).toFixed(3) });
  }
  return hours;
}

// Bill calculation
const RATE_PER_KWH = 8.50; // ₹ per kWh
const FIXED_CHARGES = 120;
const TAX_RATE = 0.18;

function calcBill(kwh) {
  let energy = kwh * RATE_PER_KWH;
  let tax = (energy + FIXED_CHARGES) * TAX_RATE;
  let total = energy + FIXED_CHARGES + tax;
  return { energy: +energy.toFixed(2), fixed: FIXED_CHARGES, tax: +tax.toFixed(2), total: +total.toFixed(2) };
}

function getBillingHistory(username) {
  return getMonthlyUsage(username).map(m => ({ ...m, bill: calcBill(m.kwh) }));
}
