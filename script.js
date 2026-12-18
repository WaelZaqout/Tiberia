/* ===== بيانات المنيو — الأقسام غير النشطة محفوظة ويمكن إعادتها لاحقًا ===== */
const MENU = [
  {
    id: "shawarma", name: "قسم الشاورما", icon: "🌯", groups: [
      {
        title: "الشاورما", items: [
          { n: "شاورما بيتا مندي", d: "شاورما متبّلة بنكهة المندي داخل خبز بيتا.", options: [{ label: "فراخ", p: 85 }, { label: "لحمة", p: 140 }] },
          { n: "شاورما فرشوحة مندي", d: "شاورما بنكهة المندي داخل خبز فرشوحة.", options: [{ label: "فراخ", p: 120 }, { label: "لحمة", p: 210 }] },
          { n: "وجبة الحريف", d: "وجبة شاورما مميزة بطعم غني ومُرضٍ.", options: [{ label: "فراخ", p: 160 }, { label: "لحمة", p: 250 }] },
          { n: "كايزر", d: "ساندويتش شاورما يُقدّم في خبز كايزر.", options: [{ label: "فراخ", p: 65 }, { label: "لحمة", p: 90 }] },
          { n: "فتة شاورما", d: "طبقات من الأرز والخبز المقلي، مغطاة بصوص الثومية وقطع الشاورما.", options: [{ label: "L", p: 140 }] }]
      },
      {
        title: "شاورما وزن", items: [
          { n: "ربع كيلو", d: "شاورما فراخ بوزن ربع كيلو، تُحضّر طازجة عند الطلب.", options: [{ label: "فراخ", p: 200 }, { label: "لحمة", p: 350 }] },
          { n: "نصف كيلو", d: "شاورما فراخ بوزن نصف كيلو، مناسبة للمشاركة.", options: [{ label: "فراخ", p: 400 }, { label: "لحمة", p: 700 }] },
          { n: "كيلو", d: "كيلو كامل من شاورما الفراخ.", options: [{ label: "فراخ", p: 800 }, { label: "لحمة", p: 1400 }] }]
      },
      {
        title: "شاورما مكس", items: [
          { n: "مكس فرشوحة", d: "مزيج شاورما يُقدّم في خبز فرشوحة.", options: [{ p: 150 }] },
          { n: "مكس فرشوحة دبل", d: "حصة دبل من مكس الشاورما داخل خبز فرشوحة.", options: [{ p: 180 }] },
          { n: "مكس سوري", d: "مزيج شاورما بتقديم على الطريقة السورية.", options: [{ p: 200 }] },
          { n: "مكس عربي بالجبنة", d: "مكس شاورما عربي مع الجبنة.", options: [{ p: 220 }] },
          { n: "مكس عربي عادي", d: "مكس شاورما بتقديم عربي كلاسيكي.", options: [{ p: 200 }] },
          { n: "مكس بيتا", d: "مكس شاورما يُقدّم داخل خبز بيتا.", options: [{ p: 95 }] },
          { n: "فتة مكس", d: "فتة تجمع بين الخبز ومكس الشاورما.", options: [{ p: 200 }] }]
      },
      {
        title: "الوجبات", items: [
          { n: "فرشوحة شاورما", d: "ساندوتش شاورما بخبز الطابون، يُقدّم مع اختيارك من صوص الطحينة أو الثومية.", options: [{ label: "L", p: 135 }, { label: "XL", p: 165 }] },
          { n: "صاج جبنة وزيتون", d: "شاورما ملفوفة بخبز الصاج مع الجبنة والزيتون.", options: [{ label: "فراخ", p: 160 }, { label: "لحمة", p: 250 }] },
          { n: "وجبة سوري", d: "وجبة شاورما بتقديم سوري.", options: [{ label: "فراخ", p: 150 }, { label: "لحمة", p: 250 }] },
          { n: "وجبة العربي", d: "وجبة شاورما عربي مكوّنة من 6 أو 12 قطعة.", options: [{ label: "6 قطع", p: 165 }, { label: "12 قطعة", p: 225 }] },
          { n: "وجبة عربي ملوكي", d: "وجبة عربي بتقديم ملوكي مميز.", options: [{ label: "فراخ", p: 170 }, { label: "لحمة", p: 260 }] },
          { n: "وجبة الأناناس", d: "وجبة شاورما مع لمسة أناناس لمذاق مميز.", options: [{ label: "فراخ", p: 175 }, { label: "لحمة", p: 230 }] },
          { n: "فرنسـاوي", d: "ساندويتش شاورما فرنسـاوي بطعم غني.", options: [{ label: "فراخ", p: 95 }, { label: "لحمة", p: 200 }] },
          { n: "شاورما بيتا", d: "شاورما تُقدّم في خبز بيتا.", p: 75 },
          { n: "بيتا الناشف", d: "شاورما داخل خبز بيتا بتحضير ناشف ومقرمش.", options: [{ label: "فراخ", p: 85 }, { label: "لحمة", p: 140 }] },
          { n: "شاورما دجاج سنجل", d: "شاورما دجاج بحجم سنجل.", p: 80 },
          { n: "شاورما دجاج دبل", d: "شاورما دجاج بحجم دبل.", p: 120 },
          { n: "صفيحة شاورما", d: "ساندوتش محشو بالشاورما، مع جبنة الموزاريلا والزيتون.", p: 200 },
          { n: "شاورما سوري", d: "ساندوتش شاورما بخبز الصاج السوري، يُقدّم مع صوص الثومية.", p: 130 },
          { n: "شاورما عربي (6 قطع)", d: "شاورما عربي مكوّنة من 6 قطع.", p: 150 },
          { n: "شاورما عربي (12 قطعة)", d: "شاورما عربي مكوّنة من 12 قطعة.", p: 230 },
          { n: "شاورما عربي", d: "شاورما عربي باختيار 6 أو 12 قطعة.", options: [{ label: "6 قطع", p: 150 }, { label: "12 قطعة", p: 230 }] },
          { n: "شاورما بيتزا", d: "بيتزا بنكهة الشاورما.", p: 180 }]
      }]
  },
  {
    id: "western", name: "قسم الغربي والشواية", icon: "🍕", groups: [{
      items: [
        { n: "زِتّي بالدجاج", en: "Chicken Ziti", d: "معكرونة زِتّي بالدجاج والصلصة الكريمية والجبن.", p: 130 },
        { n: "تشيكن بيتزا (فرنسي)", en: "Chicken Pizza", d: "عجينة طازجة، دجاج متبّل وجبنة موتزاريلا.", p: 140 },
        { n: "تشيكن جبنة بالذرة", en: "Chicken Cheese & Corn", d: "دجاج مقرمش مع جبنة ذائبة وذرة حلوة.", p: 125 },
        { n: "تشيكن باستا", en: "Chicken Pasta", d: "باستا بصوص الكريمة مع قطع الدجاج.", p: 120 },
        { n: "تشيكن ميكس", en: "Chicken Mix", d: "تشكيلة دجاج مشوي ومقرمش مع إضافات.", p: 135 },
        { n: "غربي + شرقي", d: "تشكيلة تجمع بين الأكلات الغربية والشرقية.", p: 180 },
        { n: "فاهيتا", d: "فاهيتا بخبز سوري.", options: [{ label: "سوري", p: 120 }] },
        { n: "تشكيلة بيتزا (فرن)", d: "تشكيلة بيتزا محضّرة في الفرن.", p: 250 },
        { n: "فطائر (فرن)", d: "فطائر محضّرة في الفرن.", p: 120 },
        { n: "ملكية", d: "طبق مالكية يُحضّر طازجًا عند الطلب.", p: 180 },
        { n: "كلزوني", d: "كالزوني محضّر طازجًا عند الطلب.", p: 200 }]
    }]
  },
  {
    id: "grill", name: "الفراخ المشوية", icon: "🍗", groups: [{
      items: [
        { n: "فراخ مشوية", en: "Grilled Chicken", d: "دجاجة كاملة متبّلة مشوية على الفحم.", p: 260 },
        { n: "نصف دجاجة مشوية", en: "Half Grilled Chicken", d: "نصف دجاجة بتتبيلة الشام الخاصة.", p: 140 },
        { n: "ربع دجاجة مشوية", en: "Quarter Grilled Chicken", d: "ربع دجاجة ذهبية مع ثومية.", p: 80 },
        { n: "وجبة فراخ مشوية", en: "Grilled Chicken Meal", d: "مع أرز أو بطاطا وسلطة وخبز.", p: 150 },
        { n: "ربع فرخة ورك", d: "تُقدّم مع أرز مبهر وبطاطس ومخلل وتومية.", p: 170 },
        { n: "ربع فرخة صدر", d: "تُقدّم مع أرز مبهر وبطاطس ومخلل وتومية.", p: 195 },
        { n: "نصف فرخة", d: "تُقدّم مع أرز مبهر وبطاطس ومخلل وتومية.", p: 290 }]
    }]
  },
  {
    id: "rice", name: "قسم الشرقي", icon: "🍚", groups: [{
      items: [
        { n: "كبسة دجاج", en: "Chicken Kabsa", d: "أرز بهارات الكبسة مع دجاج طري ومكسرات.", p: 135 },
        { n: "قدرة", en: "Chicken Qidreh", d: "أرز بالحمص والسمن البلدي مع الدجاج.", p: 140, badge: "تراثي", options: [{ label: "نصف فرخة", p: 280 }, { label: "ربع فرخة ورك", p: 170 }, { label: "ربع فرخة صدر", p: 190 }] },
        { n: "مقلوبة", en: "Chicken Maqluba", d: "أرز وخضار مقلوبة مع دجاج وبهارات شامية.", p: 140, options: [{ label: "نصف فرخة", p: 290 }, { label: "ربع فرخة ورك", p: 175 }, { label: "ربع فرخة صدر", p: 195 }] },
        { n: "كبسة", d: "كبسة تُحضّر طازجة عند الطلب.", p: 180, options: [{ label: "نصف فرخة", p: 275 }, { label: "ربع فرخة ورك", p: 165 }, { label: "ربع فرخة صدر", p: 185 }] },
        { n: "مندي", d: "مندي يُحضّر طازجًا عند الطلب.", p: 200, options: [{ label: "نصف فرخة", p: 275 }, { label: "ربع فرخة ورك", p: 165 }, { label: "ربع فرخة صدر", p: 185 }] },
        { n: "فريكة", d: "فريكة تُحضّر طازجة عند الطلب.", p: 170 },
        { n: "مقلية", d: "طبق مقلية يُحضّر طازجًا عند الطلب.", p: 150 },
        { n: "مشكل", d: "طبق مشكل يُحضّر طازجًا عند الطلب.", p: 220 },
        { n: "منسف", d: "منسف يُحضّر طازجًا عند الطلب.", p: 220 },
        { n: "أوزي", d: "أوزي يُحضّر طازجًا عند الطلب.", p: 220 }]
    }]
  },
  {
    id: "starters", name: "المقبلات", icon: "🥙", groups: [{
      items: [
        { n: "حمص", en: "Hummus", d: "حمص بالطحينة وزيت الزيتون.", p: 40 },
        { n: "متبل", en: "Mutabal", d: "باذنجان مشوي بالطحينة والثوم.", p: 45 },
        { n: "فتة", en: "Fatteh", d: "خبز مقرمش وحمص ولبن وسمن.", p: 60 },
        { n: "فلافل", en: "Falafel", d: "أقراص فلافل مقرمشة مع طحينة.", p: 35 },
        { n: "فول", en: "Foul", d: "فول مدمّس بزيت الزيتون والليمون.", p: 30 },
        { n: "سلطة عربية", en: "Arabic Salad", d: "خيار وطماطم وبقدونس بالليمون.", p: 30 },
        { n: "سلطة تركي سبايسي", d: "سلطة تركية بنكهة سبايسي.", options: [{ label: "كبير", p: 30 }, { label: "وسط", p: 20 }] },
        { n: "ملفوف بالمايونيز", d: "ملفوف بالمايونيز.", options: [{ label: "كبير", p: 40 }, { label: "وسط", p: 20 }] },
        { n: "خيار باللبن", d: "خيار باللبن.", options: [{ label: "كبير", p: 45 }, { label: "وسط", p: 30 }] },
        { n: "سلطة خضار", d: "سلطة خضار طازجة.", options: [{ label: "كبير", p: 40 }, { label: "وسط", p: 20 }] },
        { n: "زبادي", d: "زبادي.", p: 20 },
        { n: "حمص مسبحة", d: "حمص مسبحة.", p: 60 },
        { n: "سلطة فتوش", d: "سلطة فتوش.", p: 50 },
        { n: "كبة باللحم بالقطعة", d: "كبة باللحم، السعر للقطعة.", p: 35 },
        { n: "سمبوسك باللحم بالقطعة", d: "سمبوسك باللحم، السعر للقطعة.", p: 20 },
        { n: "شوربة خضار", d: "شوربة خضار.", p: 60 },
        { n: "بطاطس", d: "بطاطس.", p: 25 },
        { n: "ورق عنب بالقطعة", d: "ورق عنب، السعر للقطعة.", p: 8 },
        { n: "مسخن رول", d: "رول مسخن.", p: 25 },
        { n: "حمص باللحمة", d: "حمص باللحمة.", p: 160 }]
    }]
  },
  {
    id: "sides", name: "إضافات جانبية", icon: "🥗", groups: [{
      items: [
        { n: "سلطة كول سلو", d: "سلطة كول سلو طازجة.", p: 30 },
        { n: "سلطة ذرة مايونيز", d: "سلطة ذرة بالمايونيز.", p: 35 },
        { n: "سلطة خضراء", d: "سلطة خضراء طازجة.", p: 30 },
      ]
    }]
  },
  {
    id: "extras", name: "الإضافات", icon: "🍟", groups: [{
      items: [
        { n: "بطاطا", en: "Fries", d: "بطاطا مقلية مقرمشة.", p: 35 },
        { n: "تومية", en: "Garlic Sauce", d: "صوص الثوم الشامي.", options: [{ label: "M - صغيرة", p: 15 }, { label: "L - كبيرة", p: 30 }] },
        { n: "طحينة", d: "طحينة.", p: 15 },
        { n: "مخلل", en: "Pickles", d: "تشكيلة مخللات.", p: 10 },
        { n: "صوص حار", en: "Hot Sauce", d: "صوص حار بنكهة الفلفل.", p: 10 },
        { n: "خبز", en: "Bread", d: "خبز عربي ساخن.", p: 8 },
        { n: "طبق أرز", d: "طبق أرز.", p: 50 },
        { n: "موتزاريلا", d: "جبنة موتزاريلا.", p: 15 },
        { n: "دقوس", d: "صوص دقوس.", p: 25 },
        { n: "مكسرات", d: "مكسرات.", p: 25 },
        { n: "عيش", d: "عيش عربي ساخن.", p: 15 },
        { n: "زبادي", d: "زبادي.", p: 20 }]
    }]
  },
  {
    id: "drinks", name: "مشروبات", icon: "🥤", groups: [{
      items: [
        { n: "مشروبات غازية", en: "Soft Drinks", d: "مشروبات غازية باردة.", p: 20 },
        { n: "مياه", en: "Water", d: "مياه معدنية.", p: 15 },
        { n: "عصائر", en: "Juices", d: "عصائر طازجة حسب الموسم.", p: 40 },
        { n: "ماء صغير", d: "ماء صغير.", p: 10 },
        { n: "لبن عيران", d: "لبن عيران.", p: 30 },
        { n: "لبن رايب", d: "لبن رايب.", p: 25 },
        { n: "V Cola", d: "مشروب V Cola.", p: 25 },
        { n: "قهوة فلسطينية", d: "قهوة فلسطينية.", p: 45 },
        { n: "شاي", d: "شاي.", p: 20 }]
    }]
  }
];
/* ===== الإعدادات ===== */
const WA_NUMBER = "+201043840081";
const RESTAURANT_PHONE_DISPLAY = "0104 3840081";
const CART_STORAGE_KEY = "tabaria-order-v5";
const RESTAURANT_ADDRESS = "كامب شيزار، 44 عمر لطفي على الترام";
const RESTAURANT_MAP_URL = "https://maps.app.goo.gl/5hCUPjZ3pWWwyEV86";
const RESTAURANT_HOURS = "من 8:00 صباحًا إلى 2:00 بعد منتصف الليل";
const RESTAURANT_PHONE = WA_NUMBER.replace(/\D/g, "");
const waLink = message => `https://wa.me/${WA_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
/* ===== الواجهة ===== */
const MEAT_AVAILABLE = false;
const ACTIVE_ITEMS = {
  shawarma: ["فرشوحة شاورما", "صفيحة شاورما", "فتة شاورما", "شاورما سوري", "وجبة العربي"],
  grill: ["ربع فرخة ورك", "ربع فرخة صدر", "نصف فرخة"],
  rice: ["كبسة", "مندي", "قدرة", "مقلوبة"],
  western: ["فاهيتا"],
  sides: ["سلطة كول سلو", "سلطة ذرة مايونيز", "سلطة خضراء"],
  drinks: ["V Cola", "مياه", "لبن عيران"],
  extras: ["تومية", "طحينة", "طبق أرز", "موتزاريلا", "دقوس", "مكسرات", "عيش", "زبادي"]
};
const ACTIVE_MENU = Object.entries(ACTIVE_ITEMS).map(([id, names]) => {
  const category = MENU.find(item => item.id === id);
  const itemsByName = new Map(category.groups.flatMap(group => group.items).map(item => [item.n, item]));
  const items = names.map(name => itemsByName.get(name));
  if (items.some(item => !item)) throw new Error(`Missing active menu item for ${id}`);
  return { ...category, groups: [{ items }] };
});
const $ = s => document.querySelector(s), flat = [], cart = {};
const fmt = p => p + " EGP";
let mode = "", tbl = "", tableNumber = "", note = "", orderType = "delivery";
$("#visitAddress").textContent = RESTAURANT_ADDRESS;
$("#visitHours").textContent = RESTAURANT_HOURS;
$("#visitMap").href = RESTAURANT_MAP_URL;
$("#visitPhone").href = `tel:+${RESTAURANT_PHONE}`;
$("#visitPhoneNumber").textContent = RESTAURANT_PHONE_DISPLAY;
$("#visitWhatsapp").href = waLink("مرحبًا، أود الاستفسار عن مطعم طبريا.");
const ICONS = { "shawarma": "<svg class=\"i\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M16 3v26M9 8h14l-2 15h-10zM11 13h10M11.5 18h9\"/></svg>", "western": "<svg class=\"i\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M4 8q12-6 24 0L16 28z\"/><circle cx=\"13\" cy=\"12\" r=\"1.4\"/><circle cx=\"19\" cy=\"13\" r=\"1.4\"/><circle cx=\"16\" cy=\"19\" r=\"1.4\"/></svg>", "grill": "<svg class=\"i\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M20 5c5 0 8 4 6 8s-6 5-9 4l-8 8-3-3 8-8c-1-3 0-9 6-9z\"/><circle cx=\"6\" cy=\"26\" r=\"2\"/></svg>", "rice": "<svg class=\"i\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M5 17h22l-2 9H7zM9 17q7-12 14 0M16 5v3\"/></svg>", "starters": "<svg class=\"i\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M4 15h24q0 10-12 10T4 15zM10 13q2-6 6-6M16 13q1-5 7-6\"/></svg>", "extras": "<svg class=\"i\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M8 12l2 16h12l2-16zM11 12V5M16 12V3M21 12V6\"/></svg>", "drinks": "<svg class=\"i\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M8 10h16l-2 18H10zM18 10l3-7h4M8 16h16\"/></svg>" };
ICONS.sides = ICONS.starters;
const ic = c => ICONS[c.id];
$("#quick").innerHTML = ACTIVE_MENU.map(c => `<button class="qc" data-cat="${c.id}"><i>${ic(c)}</i>${c.name}</button>`).join("");
$("#pills").innerHTML = ACTIVE_MENU.map((c, i) => `<button class="pill${i ? "" : " on"}" data-cat="${c.id}">${c.name}</button>`).join("");
const qtyHtml = k => cart[k] ? `<button class="q" data-sub="${k}" aria-label="إنقاص">−</button><b>${cart[k]}</b><button class="q" data-add="${k}" aria-label="زيادة">+</button>` : `<button class="q add" data-add="${k}">+ أضف</button>`;
$("#menu").innerHTML = ACTIVE_MENU.map(c => {
  const total = c.groups.reduce((a, g) => a + g.items.length, 0);
  return `<section class="cat" id="${c.id}"><div class="in"><div class="ch"><span class="ic">${ic(c)}</span><h2>${c.name}</h2><div class="orn">${total} صنف</div></div>` +
    c.groups.map(g => (g.title ? `<div class="grp">${g.title}</div>` : "") + `<div class="list">` + g.items.map(it => {
      const options = (it.options || [{ p: it.p }]).filter(option => MEAT_AVAILABLE || !option.label?.includes("لحمة")).map(option => {
        const itemName = option.label ? `${it.n} - ${option.label}` : it.n;
        const price = option.add === undefined ? option.p : it.p + option.add;
        const k = flat.push({ n: itemName, p: price, icon: ic(c) }) - 1;
        return `<div class="option"><span class="option-label">${option.label || "الوجبة"}</span><strong class="price">${fmt(price)}</strong><div class="qty" data-q="${k}">${qtyHtml(k)}</div></div>`;
      }).join("");
      return `<div class="it"><div class="l1"><strong>${it.n}</strong></div><p class="item-description">${it.d}</p><div class="options">${options}</div></div>`
    }).join("") + `</div>`).join("") + `</div></section>`
}).join("");
const go = id => document.getElementById(id).scrollIntoView({ behavior: "smooth" });
const ov = $("#ov"), sh = $("#sheet");
const closeSheet = () => {
  ov.classList.remove("show");
  if (mode === "cats") { $("#cats").classList.remove("active"); $("#cats").setAttribute("aria-pressed", "false") }
  mode = "";
};
/* ===== الطلب ===== */
const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
const sum = () => Object.entries(cart).reduce((a, [k, q]) => a + flat[k].p * q, 0);
const total = () => count() ? sum() : 0;
function persistOrder() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ cart, orderType, tbl, tableNumber, note }));
  } catch { }
}
function restoreOrder() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "null");
  } catch { return }
  if (!saved || typeof saved !== "object") return;
  orderType = saved.orderType === "pickup" ? "pickup" : "delivery";
  tbl = typeof saved.tbl === "string" ? saved.tbl : "";
  tableNumber = typeof saved.tableNumber === "string" ? saved.tableNumber : "";
  note = typeof saved.note === "string" ? saved.note : "";
  if (saved.cart && typeof saved.cart === "object" && !Array.isArray(saved.cart)) {
    Object.entries(saved.cart).forEach(([key, quantity]) => {
      const index = Number(key);
      if (Number.isInteger(index) && index >= 0 && index < flat.length && Number.isSafeInteger(quantity) && quantity > 0) cart[index] = quantity;
    });
  }
  Object.keys(cart).forEach(key => {
    const item = document.querySelector(`[data-q="${key}"]`);
    if (item) item.innerHTML = qtyHtml(key);
  });
  $("#cn").textContent = `🛒 ${count()} وجبة`;
  $("#ct").textContent = fmt(total());
  $("#cartbar").classList.toggle("show", count() > 0);
}
restoreOrder();
function update(k, d) {
  cart[k] = (cart[k] || 0) + d; if (cart[k] <= 0) delete cart[k];
  persistOrder();
  const el = document.querySelector(`[data-q="${k}"]`); el.innerHTML = qtyHtml(k);
  const b = el.querySelector("b"); if (b) b.classList.add("bump");
  const bar = $("#cartbar"); bar.classList.toggle("show", count() > 0);
  $("#cn").textContent = `🛒 ${count()} وجبة`; $("#ct").textContent = fmt(total());
  bar.classList.remove("pulse"); void bar.offsetWidth; bar.classList.add("pulse");
  if (mode === "cart") openCart();
}
function openCart() {
  mode = "cart";
  const ks = Object.keys(cart);
  if (!ks.length) { closeSheet(); return }
  const deliveryMessage = orderType === "delivery"
    ? "الفاتورة غير شاملة التوصيل"
    : "لا توجد رسوم توصيل على الاستلام.";
  sh.innerHTML = `<div class="grab"></div><h3>طلبك</h3>` + ks.map(k => `<div class="ln"><span>${flat[k].n}</span><div class="qty"><button class="q" data-sub="${k}" aria-label="إنقاص">−</button><b>${cart[k]}</b><button class="q" data-add="${k}" aria-label="زيادة">+</button></div><em>${fmt(flat[k].p * cart[k])}</em></div>`).join("") +
    `<fieldset class="order-type"><legend>نوع الطلب</legend><label class="type-option${orderType === "delivery" ? " active" : ""}"><input type="radio" name="orderType" value="delivery"${orderType === "delivery" ? " checked" : ""}>توصيل</label><label class="type-option${orderType === "pickup" ? " active" : ""}"><input type="radio" name="orderType" value="pickup"${orderType === "pickup" ? " checked" : ""}>استلام من المطعم</label></fieldset>` +
    `<div class="address-field" id="addressField"${orderType === "pickup" ? " hidden" : ""}><label for="tbl">عنوان التوصيل <span>*</span></label><input class="fld" id="tbl" placeholder="الحي – الشارع – رقم المنزل" value="${escapeHTML(tbl)}" required></div>` +
    `<div class="address-field" id="tableField"${orderType === "delivery" ? " hidden" : ""}><label for="tableNumber">رقم الطاولة <small>(اختياري)</small></label><input class="fld" id="tableNumber" type="number" inputmode="numeric" min="1" placeholder="أدخل رقم الطاولة" value="${escapeHTML(tableNumber)}"></div>` +
    `<textarea class="fld" id="note" rows="2" placeholder="ملاحظات (اختياري)">${escapeHTML(note)}</textarea><div class="order-summary"><p id="deliveryNote">${deliveryMessage}</p><div class="tot final-total"><span>الإجمالي</span><b id="grandTotal">${fmt(total())}</b></div></div><button class="btn wa" id="send">إرسال الطلب عبر واتساب</button><button class="btn" id="close">متابعة التسوق</button>`;
  ov.classList.add("show");
}
function send() {
  tbl = $("#tbl")?.value || ""; tableNumber = $("#tableNumber")?.value || ""; note = $("#note").value;
  if (orderType === "delivery" && !tbl.trim()) { $("#tbl").reportValidity(); return }
  let t = "طلب جديد من منيو طبريا 🌿\n";
  t += `نوع الطلب: ${orderType === "delivery" ? "توصيل" : "استلام من المطعم"}\n`;
  if (orderType === "delivery") t += `عنوان التوصيل: ${tbl.trim()}\nفاتورة غير شاملة التوصيل\n`;
  else if (tableNumber.trim()) t += `رقم الطاولة: ${tableNumber.trim()}\n`;
  t += "\n" + Object.entries(cart).map(([k, q]) => `• ${q} × ${flat[k].n} — ${fmt(flat[k].p * q)}`).join("\n") + `\n\nالإجمالي: ${fmt(total())}`;
  if (note.trim()) t += `\nملاحظات: ${note.trim()}`;
  window.open(waLink(t), "_blank");
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-cat],[data-go],[data-det],[data-add],[data-sub],#send,#close,#cartbar"); if (!t) return;
  if (t.id === "send") return send();
  if (t.id === "close") return closeSheet();
  if (t.id === "cartbar") return openCart();
  if (t.dataset.add) return update(+t.dataset.add, 1);
  if (t.dataset.sub) return update(+t.dataset.sub, -1);
  if (t.dataset.cat) { closeSheet(); go(t.dataset.cat) }
  else if (t.dataset.go) go(t.dataset.go);
  else {
    const k = +t.dataset.det, it = flat[k]; mode = "det";
    sh.innerHTML = `<div class="grab"></div><div class="emo">${it.icon}</div><h3>${it.n}</h3><div class="e">${it.en}</div>${it.badge ? `<span class="bd">${it.badge}</span>` : ""}<p>${it.d}</p><span class="price">${fmt(it.p)}</span><button class="btn wa" data-add="${k}" id="dadd">أضف إلى الطلب</button><button class="btn" id="close">متابعة التسوق</button>`;
    ov.classList.add("show")
  }
});
document.addEventListener("input", e => {
  if (e.target.id === "tbl") tbl = e.target.value;
  if (e.target.id === "tableNumber") tableNumber = e.target.value;
  if (e.target.id === "note") note = e.target.value;
  if (e.target.id === "tbl" || e.target.id === "tableNumber" || e.target.id === "note") persistOrder();
});
document.addEventListener("change", e => {
  if (e.target.name !== "orderType") return;
  orderType = e.target.value;
  $("#addressField").hidden = orderType === "pickup";
  $("#tableField").hidden = orderType === "delivery";
  $("#tbl").required = orderType === "delivery";
  $("#deliveryNote").textContent = orderType === "delivery"
    ? "الفاتورة غير شاملة التوصيل"
    : "لا توجد رسوم توصيل على الاستلام.";
  $("#grandTotal").textContent = fmt(total());
  $("#ct").textContent = fmt(total());
  document.querySelectorAll(".type-option").forEach(label => label.classList.toggle("active", label.contains(e.target)));
  persistOrder();
});
$("#cats").onclick = () => { mode = "cats"; $("#cats").classList.add("active"); $("#cats").setAttribute("aria-pressed", "true"); sh.innerHTML = `<div class="grab"></div><h3>الأقسام</h3><div class="cl">${ACTIVE_MENU.map(c => `<button data-cat="${c.id}"><i>${ic(c)}</i>${c.name}</button>`).join("")}</div>`; ov.classList.add("show") };
ov.addEventListener("click", e => { if (e.target === ov) closeSheet() });
addEventListener("keydown", e => { if (e.key === "Escape") closeSheet() });
/* ===== حركات التمرير ===== */
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("v"); io.unobserve(x.target) } }), { threshold: .12 });
document.querySelectorAll(".it").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el) });
document.querySelectorAll(".ch").forEach(el => io.observe(el));
/* تمرير: شريط التقدم + بارالاكس + القسم النشط */
const secs = [...document.querySelectorAll(".cat")], pills = [...document.querySelectorAll(".pill")], box = $("#pills"), dockHome = $(".dock [data-go='home']"), dockMenu = $(".dock [data-go='menu']");
let last = -1;
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  $("#prog").style.width = (h > 0 ? y / h * 100 : 0) + "%";
  const homeActive = y < $("#home").offsetHeight * .75;
  dockHome.classList.toggle("active", homeActive);
  dockMenu.classList.toggle("active", !homeActive);
  dockHome.setAttribute("aria-pressed", String(homeActive));
  dockMenu.setAttribute("aria-pressed", String(!homeActive));
  let cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * .35) cur = i });
  if (cur === last) return; last = cur;
  pills.forEach((p, i) => p.classList.toggle("on", i === cur));
  const a = pills[cur]; box.scrollTo({ left: a.offsetLeft - box.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
