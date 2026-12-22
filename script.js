// 1. Language dictionary (title is Ethiopian Calendar across all languages)
const ethMonthsEn = ["Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yekatit", "Megabit", "Miyazya", "Ginbot", "Sene", "Hamle", "Nehase", "Pagume"];

const i18n = {
    am: {
        appTitle: "Ethiopian Calendar",
        lblShowGeez: "፩፪፫ ግዕዝ",
        lblShowHijri: "☪️ ሂጅሪ አሳይ",
        months: ["መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት", "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜ"],
        hijriMonths: ["ሙሐረም", "ሰፈር", "ረቢዕ አል-አወል", "ረቢዕ አል-ሳኒ", "ጁማዳ አል-ኡላ", "ጁማዳ አል-ሳኒያ", "ረጀብ", "ሻዕባን", "ረመዳን", "ሸዋል", "ዙልቂዕዳ", "ዙልሒጃ"],
        weekdays: ["እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"],
        movableHolidays: {
            nineveh: "ጾመ ነነዌ",
            lent: "ዐቢይ ጾም",
            palmSunday: "ሆሣዕና",
            goodFriday: "ስቅለት",
            easter: "ፋሲካ / ትንሣኤ"
        },
        hijriHolidays: {
            hijriNewYear: "☪️ የሂጅሪ አዲስ ዓመት",
            ashura: "☪️ ዓሹራ",
            mawlid: "☪️ መውሊድ",
            ramadanStart: "☪️ የረመዳን ጾም መጀመሪያ",
            laylatAlQadr: "☪️ ለይለቱል ቀድር",
            eidAlFitr: "☪️ ዒድ አል-ፈጥር",
            arafahDay: "☪️ የዐረፋ ቀን",
            eidAlAdha: "☪️ ዒድ አል-አድሐ / አረፋ"
        },
        todayPrefix: "ዛሬ፡",
        todayBtn: "ወደ ዛሬ ተመለስ",
        lblToday: "ዛሬ",
        lblNat: "ብሔራዊ/ሃይማኖታዊ",
        lblCult: "ባህላዊ/ክልላዊ",
        lblNote: "ማስታወሻ",
        noteLabel: "📝 የግል ማስታወሻ (Note)",
        lockBtn: "🔒 ቆልፍ",
        pinNewPrompt: "ለማስታወሻዎ አዲስ ባለ 4-አሃዝ PIN ያስቀምጡ",
        pinUnlockPrompt: "ማስታወሻ ለማየት/ለመጻፍ ባለ 4-አሃዝ PIN ያስገቡ",
        pinSetBtn: "PIN አስቀምጥ",
        pinOpenBtn: "ክፈት",
        pinInvalid: "❌ እባክዎ 4 ቁጥሮችን (ለምሳሌ 1234) ያስገቡ",
        pinWrong: "❌ የተሳሳተ PIN Code!",
        notePlaceholder: "ለዚህ ቀን ማስታወሻ እዚህ ይጻፉ...",
        saveBtn: "አስቀምጥ",
        delBtn: "አጥፋ",
        savedMsg: "✅ ማስታወሻው ተቀምጧል!",
        deletedMsg: "🗑️ ማስታወሻው ጠፍቷል።",
        monthHolidaysTitle: "የዚህ ወር በዓላት",
        noHolidays: "በዚህ ወር የተመዘገበ በዓል የለም",
        convTitle: "🔄 ቀን መቀየሪያ (የኢትዮጵያ ↔ ፈረንጆች ↔ ሂጅሪ)",
        ethToGregTitle: "ከኢትዮጵያ ወደ ፈረንጆች እና ሂጅሪ",
        gregToEthTitle: "ከፈረንጆች ወደ ኢትዮጵያ እና ሂጅሪ",
        convertBtn: "ቀይር",
        diffTitle: "⏳ የቀናት ልዩነት ማስያ (በኢትዮጵያ ካሌንደር)",
        startDateLbl: "መነሻ ቀን (Start Date)",
        endDateLbl: "መድረሻ ቀን (End Date)",
        calcBtn: "አስላ",
        diffLabels: { years: "ዓመት", months: "ወር", days: "ቀን", totalDays: "ጠቅላላ ቀናት", weeks: "ሳምንታት" }
    },
    om: {
        appTitle: "Ethiopian Calendar",
        lblShowGeez: "፩፪፫ Gi'iz",
        lblShowHijri: "☪️ Hijraa Agarsiisi",
        months: ["Fulbaana", "Onkololeessa", "Sadaasa", "Muddee", "Amajjii", "Guraandhala", "Bitooteessa", "Elba", "Caamsaa", "Waxabajjii", "Adooleessa", "Hagayya", "Qaammee"],
        hijriMonths: ["Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani", "Jumada al-Ula", "Jumada al-Akhirah", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qi'dah", "Dhu al-Hijjah"],
        weekdays: ["Dilbata", "Wiixata", "Kibxata", "Roobii", "Kamisa", "Jimaata", "Sanbata"],
        movableHolidays: {
            nineveh: "Sooma Ninivee",
            lent: "Sooma Guddaa",
            palmSunday: "Hoosaa'ina",
            goodFriday: "Jimaata Fannoo",
            easter: "Faasikaa"
        },
        hijriHolidays: {
            hijriNewYear: "☪️ Bara Haaraa Hijraa",
            ashura: "☪️ Aashuuraa",
            mawlid: "☪️ Mawlid",
            ramadanStart: "☪️ Jalqaba Sooma Ramadaanaa",
            laylatAlQadr: "☪️ Laylat al-Qadr",
            eidAlFitr: "☪️ Iid Al-Fixri",
            arafahDay: "☪️ Guyyaa Arafaa",
            eidAlAdha: "☪️ Iid Al-Adhaa"
        },
        todayPrefix: "Har'a:",
        todayBtn: "Gara Har'aatti Deebi'i",
        lblToday: "Har'a",
        lblNat: "Biyyoolessaa/Amantii",
        lblCult: "Aadaa/Naannoo",
        lblNote: "Yaadannoo",
        noteLabel: "📝 Yaadannoo Dhuunfaa",
        lockBtn: "🔒 Cufi",
        pinNewPrompt: "Yaadannoo keetiif PIN lakkoofsa 4 qopheessi",
        pinUnlockPrompt: "Yaadannoo banuuf PIN lakkoofsa 4 galchi",
        pinSetBtn: "Olkaa'i",
        pinOpenBtn: "Bani",
        pinInvalid: "❌ Lakkoofsa 4 qofa galchi",
        pinWrong: "❌ PIN dogoggoraa!",
        notePlaceholder: "Guyyaa kanaaf yaadannoo barreessi...",
        saveBtn: "Olkaa'i",
        delBtn: "Haqi",
        savedMsg: "✅ Yaadannoon olkaa'ameera!",
        deletedMsg: "🗑️ Yaadannoon haqameera.",
        monthHolidaysTitle: "Ayyaanota Ji'a Kanaa",
        noHolidays: "Ji'a kana keessa ayyaanni galmaa'e hin jiru",
        convTitle: "🔄 Jijjiirraa Guyyaa (Itoophiyaa ↔ Gregorian ↔ Hijri)",
        ethToGregTitle: "Itoophiyaa gara Gregorian fi Hijri",
        gregToEthTitle: "Gregorian gara Itoophiyaa fi Hijri",
        convertBtn: "Jijjiiri",
        diffTitle: "⏳ Garaagarummaa Guyyootaa (Kaaleendarii Itoophiyaa)",
        startDateLbl: "Guyyaa Jalqabaa (Start Date)",
        endDateLbl: "Guyyaa Xumuraa (End Date)",
        calcBtn: "Herregi",
        diffLabels: { years: "Waggaa", months: "Ji'a", days: "Guyyaa", totalDays: "Guyyoota Waliigalaa", weeks: "Torbanoota" }
    },
    ti: {
        appTitle: "Ethiopian Calendar",
        lblShowGeez: "፩፪፫ ግእዝ",
        lblShowHijri: "☪️ ሂጅሪ ኣርኢ",
        months: ["መስከረም", "ጥቅምቲ", "ሕዳር", "ታሕሳስ", "ጥሪ", "ለካቲት", "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰነ", "ሓምለ", "ነሓሰ", "ጳጉሜን"],
        hijriMonths: ["ሙሓረም", "ሰፈር", "ረቢዕ ኣል-ኣወል", "ረቢዕ ኣል-ሳኒ", "ጁማዳ ኣል-ኡላ", "ጁማዳ ኣል-ሳኒያ", "ረጀብ", "ሻዕባን", "ረመዳን", "ሸዋል", "ዙልቂዕዳ", "ዙልሒጃ"],
        weekdays: ["ሰንበት", "ሰኑይ", "ሰሉስ", "ረቡዕ", "ሓሙስ", "ዓርቢ", "ቀዳም"],
        movableHolidays: {
            nineveh: "ጾመ ነነዌ",
            lent: "ዓቢይ ጾም",
            palmSunday: "ሆሳዕና",
            goodFriday: "ስቕለት",
            easter: "ፋሲካ / ትንሳኤ"
        },
        hijriHolidays: {
            hijriNewYear: "☪️ ሓድሽ ዓመት ሂጅሪ",
            ashura: "☪️ ዓሹራ",
            mawlid: "☪️ መውሊድ",
            ramadanStart: "☪️ መጀመርታ ጾም ረመዳን",
            laylatAlQadr: "☪️ ለይለቱል ቀድር",
            eidAlFitr: "☪️ ዒድ ኣል-ፈጥር",
            arafahDay: "☪️ መዓልቲ ዓረፋ",
            eidAlAdha: "☪️ ዒድ ኣል-ኣድሓ / ዓረፋ"
        },
        todayPrefix: "ሎሚ፡",
        todayBtn: "ናብ ሎሚ ተመለስ",
        lblToday: "ሎሚ",
        lblNat: "ሃገራዊ/ሃይማኖታዊ",
        lblCult: "ባህላዊ/ዞባዊ",
        lblNote: "መዘኻኸሪ",
        noteLabel: "📝 ውልቃዊ መዘኻኸሪ",
        lockBtn: "🔒 ዕጾ",
        pinNewPrompt: "ንመዘኻኸሪኻ ሓዱሽ 4-ኣሃዝ PIN ኣቐምጥ",
        pinUnlockPrompt: "መዘኻኸሪ ንምኽፋት 4-ኣሃዝ PIN ኣእቱ",
        pinSetBtn: "PIN ዓቅብ",
        pinOpenBtn: "ክፈት",
        pinInvalid: "❌ በጃኹም 4 ቁጽርታት ኣእትዉ",
        pinWrong: "❌ ዝተጋገየ PIN Code!",
        notePlaceholder: "ነዛ መዓልቲ መዘኻኸሪ ኣብዚ ጸሓፍ...",
        saveBtn: "ዓቅብ",
        delBtn: "ደምስስ",
        savedMsg: "✅ መዘኻኸሪ ተዓቂቡ ኣሎ!",
        deletedMsg: "🗑️ መዘኻኸሪ ተደምሲሱ።",
        monthHolidaysTitle: "በዓላት እዚ ወርሒ",
        noHolidays: "ኣብዚ ወርሒ ዝተመዝገበ በዓል የለን",
        convTitle: "🔄 መቀየሪ ዕለት (ኢትዮጵያ ↔ ፈረንጂ ↔ ሂጅሪ)",
        ethToGregTitle: "ካብ ኢትዮጵያ ናብ ፈረንጂን ሂጅሪን",
        gregToEthTitle: "ካብ ፈረንጂ ናብ ኢትዮጵያን ሂጅሪን",
        convertBtn: "ቀይር",
        diffTitle: "⏳ ፍልልይ መዓልታት መስሊ (ብኢትዮጵያ ካሌንደር)",
        startDateLbl: "መበገሲ ዕለት (Start Date)",
        endDateLbl: "መወዳእታ ዕለት (End Date)",
        calcBtn: "ጸብጽብ",
        diffLabels: { years: "ዓመት", months: "ወርሒ", days: "መዓልቲ", totalDays: "ጠቕላላ መዓልታት", weeks: "ሰሙናት" }
    },
    en: {
        appTitle: "Gregorian Calendar",
        lblShowGeez: "፩፪፫ Ge'ez",
        lblShowHijri: "☪️ Show Hijri",
        months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        hijriMonths: ["Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani", "Jumada al-Ula", "Jumada al-Akhirah", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qi'dah", "Dhu al-Hijjah"],
        weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        movableHolidays: {
            nineveh: "Nineveh Fast",
            lent: "Great Lent",
            palmSunday: "Palm Sunday",
            goodFriday: "Good Friday",
            easter: "Easter"
        },
        hijriHolidays: {
            hijriNewYear: "☪️ Hijri New Year",
            ashura: "☪️ Ashura",
            mawlid: "☪️ Mawlid",
            ramadanStart: "☪️ Start of Ramadan",
            laylatAlQadr: "☪️ Laylat al-Qadr",
            eidAlFitr: "☪️ Eid al-Fitr",
            arafahDay: "☪️ Day of Arafah",
            eidAlAdha: "☪️ Eid al-Adha"
        },
        todayPrefix: "Today:",
        todayBtn: "Back to Today",
        lblToday: "Today",
        lblNat: "National/Religious",
        lblCult: "Cultural/Regional",
        lblNote: "Note",
        noteLabel: "📝 Personal Note",
        lockBtn: "🔒 Lock Note",
        pinNewPrompt: "Create a 4-digit PIN for your notes",
        pinUnlockPrompt: "Enter your 4-digit PIN to access notes",
        pinSetBtn: "Set PIN",
        pinOpenBtn: "Unlock",
        pinInvalid: "❌ Please enter 4 digits (e.g., 1234)",
        pinWrong: "❌ Incorrect PIN Code!",
        notePlaceholder: "Write your note for this date...",
        saveBtn: "Save Note",
        delBtn: "Delete",
        savedMsg: "✅ Note saved!",
        deletedMsg: "🗑️ Note deleted.",
        monthHolidaysTitle: "Holidays This Month",
        noHolidays: "No listed holidays this month",
        convTitle: "🔄 Date Converter (Gregorian ↔ Ethiopian ↔ Hijri)",
        ethToGregTitle: "Gregorian Date (via Ethiopian) → Gregorian & Hijri",
        gregToEthTitle: "Gregorian Date → Ethiopian & Hijri",
        convertBtn: "Convert",
        diffTitle: "⏳ Date Difference Calculator (Ethiopian Calendar)",
        startDateLbl: "Start Date",
        endDateLbl: "End Date",
        calcBtn: "Calculate",
        diffLabels: { years: "Years", months: "Months", days: "Days", totalDays: "Total Days", weeks: "Weeks" }
    }
};

let currentLang = localStorage.getItem("eth_cal_lang") || "en";
if (!localStorage.getItem("eth_cal_lang")) {
    localStorage.setItem("eth_cal_lang", "en");
}
let showGeez = localStorage.getItem("eth_cal_show_geez") !== "false";
let showHijri = localStorage.getItem("eth_cal_show_hijri") !== "false";
let isNoteUnlocked = false;
let autoLockTimer = null;

function isGregorianMode() {
    return currentLang === "en";
}

function lockNoteNow() {
    isNoteUnlocked = false;
    clearTimeout(autoLockTimer);
    updatePinUI();
}

function resetAutoLockTimer() {
    clearTimeout(autoLockTimer);
    if (isNoteUnlocked) {
        autoLockTimer = setTimeout(() => {
            lockNoteNow();
        }, 60000);
    }
}

// Ge'ez numeral converter
function toGeezNumeral(num) {
    num = Math.floor(Number(num));
    if (num <= 0 || isNaN(num)) return String(num);

    const units = ["", "፩", "፪", "፫", "፬", "፭", "፮", "፯", "፰", "፱"];
    const tens = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፸", "፹", "፺"];

    function convertTwoDigits(n) {
        const t = Math.floor(n / 10);
        const u = n % 10;
        return (tens[t] || "") + (units[u] || "");
    }

    function convertGroup(n) {
        if (n === 0) return "";
        const hundreds = Math.floor(n / 100);
        const rem = n % 100;
        let res = "";
        if (hundreds > 0) {
            res += (hundreds === 1 ? "" : units[hundreds]) + "፻";
        }
        res += convertTwoDigits(rem);
        return res;
    }

    if (num < 100) return convertTwoDigits(num);
    if (num < 10000) {
        const thousands = Math.floor(num / 1000);
        const rem = num % 1000;
        let out = "";
        if (thousands > 0) {
            out += (thousands === 1 ? "" : units[thousands]) + "ሺ";
        }
        out += convertGroup(rem);
        return out;
    }

    let result = "";
    const str = String(num);
    const pairs = [];
    for (let i = str.length; i > 0; i -= 2) {
        pairs.unshift(Number(str.slice(Math.max(0, i - 2), i)));
    }
    pairs.forEach((pair, idx) => {
        if (pair === 0) return;
        const level = pairs.length - 1 - idx;
        const text = convertTwoDigits(pair);
        if (level === 0) {
            result += text;
        } else if (level === 1) {
            result += (pair === 1 ? "" : text) + "፻";
        } else {
            result += (pair === 1 && level % 2 === 0 ? "" : text) + (level % 2 === 0 ? "ሺ" : "፻");
        }
    });
    return result || String(num);
}

function fmtNum(n) {
    return showGeez ? toGeezNumeral(n) : String(n);
}

// 2. Date calculations
function isEthLeapYear(ethYear) {
    return ethYear % 4 === 3;
}

function getEthMonthDays(ethYear, ethMonth) {
    if (ethMonth === 13) return isEthLeapYear(ethYear) ? 6 : 5;
    return 30;
}

function isGregLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function getGregMonthDays(year, month) {
    const daysInMonth = [31, isGregLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return daysInMonth[month - 1];
}

function gregorianToJDN(year, month, day) {
    const a = Math.floor((14 - month) / 12);
    const y = year + 4800 - a;
    const m = month + 12 * a - 3;
    return day + Math.floor((153 * m + 2) / 5) + 365 * y +
           Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

function gregorianToEthiopian(date) {
    const jdn = gregorianToJDN(date.getFullYear(), date.getMonth() + 1, date.getDate());
    const r = (jdn - 1723856) % 1461;
    const n = (r % 365) + 365 * Math.floor(r / 1460);

    const ethYear = 4 * Math.floor((jdn - 1723856) / 1461) +
                    Math.floor(r / 365) - Math.floor(r / 1460);
    const ethMonth = Math.floor(n / 30) + 1;
    const ethDay = (n % 30) + 1;

    return { year: ethYear, month: ethMonth, day: ethDay };
}

function ethiopianToGregorian(ethYear, ethMonth, ethDay) {
    const jdn = 1723856 + 365 + 365 * (ethYear - 1) +
                Math.floor(ethYear / 4) + 30 * ethMonth + ethDay - 31;

    const a = jdn + 32044;
    const b = Math.floor((4 * a + 3) / 146097);
    const c = a - Math.floor((146097 * b) / 4);
    const d = Math.floor((4 * c + 3) / 1461);
    const e = c - Math.floor((1461 * d) / 4);
    const m = Math.floor((5 * e + 2) / 153);

    const day = e - Math.floor((153 * m + 2) / 5) + 1;
    const month = m + 3 - 12 * Math.floor(m / 10);
    const year = 100 * b + d - 4800 + Math.floor(m / 10);

    return new Date(year, month - 1, day);
}

function gregorianToHijri(date) {
    try {
        const fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
            year: "numeric",
            month: "numeric",
            day: "numeric"
        });
        const parts = fmt.formatToParts(date);
        const hYear = Number(parts.find(p => p.type === "year").value);
        const hMonth = Number(parts.find(p => p.type === "month").value);
        const hDay = Number(parts.find(p => p.type === "day").value);

        if (hYear && hMonth && hDay) {
            return { year: hYear, month: hMonth, day: hDay };
        }
    } catch (e) {}

    const jdn = gregorianToJDN(date.getFullYear(), date.getMonth() + 1, date.getDate());
    const i = jdn - 1948440 + 10632;
    const n = Math.floor((i - 1) / 10631);
    const rem1 = i - 10631 * n + 354;
    const j = Math.floor((10985 - rem1) / 5316) * Math.floor((50 * rem1) / 17719) +
              Math.floor(rem1 / 5670) * Math.floor((43 * rem1) / 15238);
    const rem2 = rem1 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
                 Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const hMonth = Math.floor((24 * rem2) / 709);
    const hDay = rem2 - Math.floor((709 * hMonth) / 24);
    const hYear = 30 * n + j - 30;
    return { year: hYear, month: hMonth, day: hDay };
}

// 3. Holiday calculations (movable Christian and Hijri holidays in the selected language)
function addEthDays(month, day, addDays) {
    let total = (month - 1) * 30 + day + addDays;
    let newMonth = Math.floor((total - 1) / 30) + 1;
    let newDay = ((total - 1) % 30) + 1;
    return `${newMonth}-${newDay}`;
}

function getMovableChristianHolidays(ethYear) {
    const mh = i18n[currentLang].movableHolidays;
    const ameteAlem = 5500 + ethYear;
    const wenber = (ameteAlem % 19 === 0) ? 18 : (ameteAlem % 19) - 1;
    const metqi = (wenber * 19) % 30;
    const bealeMetqiMonth = metqi > 14 ? 1 : 2;
    const bealeMetqiDay = metqi;

    const bmGreg = ethiopianToGregorian(ethYear, bealeMetqiMonth, bealeMetqiDay);
    const tewsakMap = [7, 6, 5, 4, 3, 2, 8];
    const tewsak = tewsakMap[bmGreg.getDay()];

    let mebajaHamer = bealeMetqiDay + tewsak;
    let ninevehMonth = bealeMetqiMonth + 4;
    if (mebajaHamer > 30) {
        mebajaHamer -= 30;
        ninevehMonth += 1;
    }

    return {
        [addEthDays(ninevehMonth, mebajaHamer, 0)]: { name: mh.nineveh, type: "national" },
        [addEthDays(ninevehMonth, mebajaHamer, 14)]: { name: mh.lent, type: "national" },
        [addEthDays(ninevehMonth, mebajaHamer, 62)]: { name: mh.palmSunday, type: "national" },
        [addEthDays(ninevehMonth, mebajaHamer, 67)]: { name: mh.goodFriday, type: "national" },
        [addEthDays(ninevehMonth, mebajaHamer, 69)]: { name: mh.easter, type: "national" }
    };
}

function formatHijriHolidayLabel(title, hMonth, hDay) {
    const langData = i18n[currentLang];
    const hMonthName = langData.hijriMonths[hMonth - 1] || "";
    return `${title} (${fmtNum(hDay)} ${hMonthName})`;
}

function getHijriHolidaysForEthYear(ethYear) {
    const hh = i18n[currentLang].hijriHolidays;
    const hijriEvents = {};
    const hijriMilestones = {
        "1-1": { title: hh.hijriNewYear, type: "national" },
        "1-10": { title: hh.ashura, type: "cultural" },
        "3-12": { title: hh.mawlid, type: "national" },
        "9-1": { title: hh.ramadanStart, type: "cultural" },
        "9-27": { title: hh.laylatAlQadr, type: "cultural" },
        "10-1": { title: hh.eidAlFitr, type: "national" },
        "12-9": { title: hh.arafahDay, type: "cultural" },
        "12-10": { title: hh.eidAlAdha, type: "national" }
    };

    for (let m = 1; m <= 13; m++) {
        const days = getEthMonthDays(ethYear, m);
        for (let d = 1; d <= days; d++) {
            const gDate = ethiopianToGregorian(ethYear, m, d);
            const h = gregorianToHijri(gDate);
            const hKey = `${h.month}-${h.day}`;
            if (hijriMilestones[hKey]) {
                hijriEvents[`${m}-${d}`] = {
                    name: formatHijriHolidayLabel(hijriMilestones[hKey].title, h.month, h.day),
                    type: hijriMilestones[hKey].type
                };
            }
        }
    }
    return hijriEvents;
}

function getHolidaysForEthYear(ethYear) {
    const fixed = {
        "1-1": { name: "እንቁጣጣሽ (የኢትዮጵያ አዲስ ዓመት)", type: "national" },
        "1-17": { name: "መስቀል (Finding of the True Cross)", type: "national" },
        "4-29": { name: "ገና / ልደት (Ethiopian Christmas)", type: "national" },
        "5-11": { name: "ጥምቀት (Epiphany)", type: "national" },
        "6-23": { name: "የዓድዋ ድል በዓል (Adwa Victory Day)", type: "national" },
        "8-23": { name: "የሠራተኞች ቀን (Labour Day)", type: "national" },
        "8-27": { name: "የአርበኞች ቀን (Patriots' Victory Day)", type: "national" },
        "1-21": { name: "ኢሬቻ ሆራ ፊንፊኔ (Irreechaa Finfinnee)", type: "cultural" },
        "1-22": { name: "ኢሬቻ ሆራ አርሰዲ (Irreechaa Bishoftu)", type: "cultural" },
        "4-19": { name: "የቁልቢ ገብርኤል ንግሥ", type: "cultural" },
        "8-25": { name: "ፊቼ ጫምባላላ (የሲዳማ አዲስ ዓመት)", type: "cultural" },
        "12-16": { name: "አሸንዳ / ሻደይ / ሶለል (Ashenda / Shadey)", type: "cultural" }
    };

    return {
        ...fixed,
        ...getMovableChristianHolidays(ethYear),
        ...getHijriHolidaysForEthYear(ethYear)
    };
}

function getHolidaysForGregDate(gDate) {
    const eth = gregorianToEthiopian(gDate);
    const ethHolidays = getHolidaysForEthYear(eth.year);
    const hKey = `${eth.month}-${eth.day}`;
    return ethHolidays[hKey] || null;
}

// 4. PIN code for notes
function updatePinUI() {
    const t = i18n[currentLang];
    const savedPin = localStorage.getItem("eth_cal_note_pin");
    const pinLockBox = document.getElementById("pinLockBox");
    const noteEditorBox = document.getElementById("noteEditorBox");
    const toggleBtn = document.getElementById("togglePinLockBtn");

    if (isNoteUnlocked) {
        pinLockBox.style.display = "none";
        noteEditorBox.style.display = "block";
        toggleBtn.textContent = t.lockBtn;
    } else {
        pinLockBox.style.display = "block";
        noteEditorBox.style.display = "none";
        toggleBtn.textContent = "🔒";
        document.getElementById("pinPromptText").textContent = savedPin ? t.pinUnlockPrompt : t.pinNewPrompt;
        document.getElementById("pinSubmitBtn").textContent = savedPin ? t.pinOpenBtn : t.pinSetBtn;
    }
}

document.getElementById("pinSubmitBtn").addEventListener("click", () => {
    const t = i18n[currentLang];
    const pinVal = document.getElementById("pinInput").value.trim();
    const errEl = document.getElementById("pinErrorMsg");

    if (!/^\d{4}$/.test(pinVal)) {
        errEl.textContent = t.pinInvalid;
        return;
    }

    const savedPin = localStorage.getItem("eth_cal_note_pin");
    if (!savedPin) {
        localStorage.setItem("eth_cal_note_pin", pinVal);
        isNoteUnlocked = true;
        errEl.textContent = "";
        document.getElementById("pinInput").value = "";
        resetAutoLockTimer();
        renderAll();
    } else if (pinVal === savedPin) {
        isNoteUnlocked = true;
        errEl.textContent = "";
        document.getElementById("pinInput").value = "";
        resetAutoLockTimer();
        renderAll();
    } else {
        errEl.textContent = t.pinWrong;
    }
});

document.getElementById("pinInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") document.getElementById("pinSubmitBtn").click();
});

document.getElementById("togglePinLockBtn").addEventListener("click", () => {
    if (isNoteUnlocked) {
        lockNoteNow();
    }
});

document.getElementById("noteInput").addEventListener("input", () => {
    resetAutoLockTimer();
});

// 5. Saving notes (canonical key in Ethiopian date so notes stay consistent across modes)
function getNotes() {
    return JSON.parse(localStorage.getItem("eth_cal_notes") || "{}");
}

function getNoteKeyForEth(eth) {
    return `${eth.year}-${eth.month}-${eth.day}`;
}

function saveNoteForEthDate(year, month, day, text) {
    const notes = getNotes();
    const key = `${year}-${month}-${day}`;
    if (text.trim()) {
        notes[key] = text.trim();
    } else {
        delete notes[key];
    }
    localStorage.setItem("eth_cal_notes", JSON.stringify(notes));
}

// 6. Main render function
const todayGreg = new Date();
const todayEth = gregorianToEthiopian(todayGreg);
const todayHijri = gregorianToHijri(todayGreg);

let currentYear = todayEth.year;
let currentMonth = todayEth.month;
let selectedDate = { ...todayEth };

let currentGregYear = todayGreg.getFullYear();
let currentGregMonth = todayGreg.getMonth() + 1;
let selectedGregDate = {
    year: todayGreg.getFullYear(),
    month: todayGreg.getMonth() + 1,
    day: todayGreg.getDate()
};

function syncViewStateToLanguage(prevLang, nextLang) {
    const wasGreg = prevLang === "en";
    const willBeGreg = nextLang === "en";

    if (!wasGreg && willBeGreg) {
        const gCurr = ethiopianToGregorian(currentYear, currentMonth, 1);
        currentGregYear = gCurr.getFullYear();
        currentGregMonth = gCurr.getMonth() + 1;

        const gSel = ethiopianToGregorian(selectedDate.year, selectedDate.month, selectedDate.day);
        selectedGregDate = {
            year: gSel.getFullYear(),
            month: gSel.getMonth() + 1,
            day: gSel.getDate()
        };
    } else if (wasGreg && !willBeGreg) {
        const eCurr = gregorianToEthiopian(new Date(currentGregYear, currentGregMonth - 1, 15));
        currentYear = eCurr.year;
        currentMonth = eCurr.month;

        const eSel = gregorianToEthiopian(new Date(selectedGregDate.year, selectedGregDate.month - 1, selectedGregDate.day));
        selectedDate = { ...eSel };
    }
}

function populateMonthDropdown(selectEl, monthsArr, defaultMonth) {
    const rawPrev = Number(selectEl.value);
    const prev = (rawPrev >= 1 && rawPrev <= monthsArr.length) ? rawPrev : defaultMonth;
    selectEl.innerHTML = "";
    monthsArr.forEach((mName, idx) => {
        const opt = document.createElement("option");
        opt.value = idx + 1;
        opt.textContent = mName;
        selectEl.appendChild(opt);
    });
    selectEl.value = String(prev);
}

function renderAll() {
    const t = i18n[currentLang];
    const notes = getNotes();
    const gregMode = isGregorianMode();

    document.title = t.appTitle;
    document.getElementById("appTitle").textContent = t.appTitle;
    const welcomeEl = document.getElementById("welcomeBanner");
    if (welcomeEl) {
        welcomeEl.textContent = "wellcome gebiyanesh yeshwas GUR/00645/17";
    }
    document.getElementById("lblShowGeez").textContent = t.lblShowGeez;
    document.getElementById("lblShowHijri").textContent = t.lblShowHijri;

    const hijriHeaderEl = document.getElementById("hijriMonthYear");

    if (gregMode) {
        document.getElementById("monthYear").textContent = `${t.months[currentGregMonth - 1]} ${currentGregYear}`;

        const totalDays = getGregMonthDays(currentGregYear, currentGregMonth);
        const firstH = gregorianToHijri(new Date(currentGregYear, currentGregMonth - 1, 1));
        const lastH = gregorianToHijri(new Date(currentGregYear, currentGregMonth - 1, totalDays));

        if (showHijri) {
            hijriHeaderEl.style.display = "block";
            hijriHeaderEl.textContent = firstH.month === lastH.month
                ? `☪️ ${(t.hijriMonths[firstH.month - 1] || t.hijriMonths[0])} ${firstH.year} AH`
                : `☪️ ${(t.hijriMonths[firstH.month - 1] || t.hijriMonths[0])} - ${(t.hijriMonths[lastH.month - 1] || t.hijriMonths[0])} ${lastH.year} AH`;
        } else {
            hijriHeaderEl.style.display = "none";
        }

        document.getElementById("todayText").textContent =
            `${t.todayPrefix} ${t.months[todayGreg.getMonth()]} ${todayGreg.getDate()}, ${todayGreg.getFullYear()}` +
            (showHijri ? ` (${(t.hijriMonths[todayHijri.month - 1] || t.hijriMonths[0])} ${todayHijri.day}, ${todayHijri.year} AH)` : "");
    } else {
        document.getElementById("monthYear").textContent = `${t.months[currentMonth - 1]} ${fmtNum(currentYear)}`;

        const totalDays = getEthMonthDays(currentYear, currentMonth);
        const firstH = gregorianToHijri(ethiopianToGregorian(currentYear, currentMonth, 1));
        const lastH = gregorianToHijri(ethiopianToGregorian(currentYear, currentMonth, totalDays));

        if (showHijri) {
            hijriHeaderEl.style.display = "block";
            hijriHeaderEl.textContent = firstH.month === lastH.month
                ? `☪️ ${(t.hijriMonths[firstH.month - 1] || t.hijriMonths[0])} ${fmtNum(firstH.year)} ሂጅራ`
                : `☪️ ${(t.hijriMonths[firstH.month - 1] || t.hijriMonths[0])} - ${(t.hijriMonths[lastH.month - 1] || t.hijriMonths[0])} ${fmtNum(lastH.year)} ሂጅራ`;
        } else {
            hijriHeaderEl.style.display = "none";
        }

        document.getElementById("todayText").textContent =
            `${t.todayPrefix} ${t.months[todayEth.month - 1]} ${fmtNum(todayEth.day)}፣ ${fmtNum(todayEth.year)}` +
            (showHijri ? ` (${(t.hijriMonths[todayHijri.month - 1] || t.hijriMonths[0])} ${fmtNum(todayHijri.day)}፣ ${fmtNum(todayHijri.year)})` : "");
    }

    document.getElementById("todayBtn").textContent = t.todayBtn;
    document.getElementById("lblToday").textContent = t.lblToday;
    document.getElementById("lblNat").textContent = t.lblNat;
    document.getElementById("lblCult").textContent = t.lblCult;
    document.getElementById("lblNote").textContent = t.lblNote;
    document.getElementById("noteLabel").textContent = t.noteLabel;
    document.getElementById("noteInput").placeholder = t.notePlaceholder;
    document.getElementById("saveNoteBtn").textContent = t.saveBtn;
    document.getElementById("deleteNoteBtn").textContent = t.delBtn;
    document.getElementById("monthHolidaysTitle").textContent = t.monthHolidaysTitle;
    document.getElementById("convTitle").textContent = gregMode
        ? "🔄 Date Converter (Gregorian ↔ Ethiopian ↔ Hijri)"
        : t.convTitle;
    document.getElementById("ethToGregTitle").textContent = gregMode
        ? "Gregorian Date (via Ethiopian) → Gregorian & Hijri"
        : t.ethToGregTitle;
    document.getElementById("gregToEthTitle").textContent = gregMode
        ? "Gregorian Date → Ethiopian & Hijri"
        : t.gregToEthTitle;
    document.getElementById("convertToGregBtn").textContent = t.convertBtn;
    document.getElementById("convertToEthBtn").textContent = t.convertBtn;
    document.getElementById("diffTitle").textContent = t.diffTitle;
    document.getElementById("startDateLbl").textContent = t.startDateLbl;
    document.getElementById("endDateLbl").textContent = t.endDateLbl;
    document.getElementById("calcDiffBtn").textContent = t.calcBtn;

    updatePinUI();

    const weekdaysRow = document.getElementById("weekdaysRow");
    weekdaysRow.innerHTML = "";
    t.weekdays.forEach(d => {
        const div = document.createElement("div");
        div.textContent = d;
        weekdaysRow.appendChild(div);
    });

    const daysGrid = document.getElementById("daysGrid");
    daysGrid.innerHTML = "";
    const listEl = document.getElementById("monthHolidaysList");
    listEl.innerHTML = "";
    let holidayCount = 0;

    if (gregMode) {
        const totalDays = getGregMonthDays(currentGregYear, currentGregMonth);
        const firstDayGreg = new Date(currentGregYear, currentGregMonth - 1, 1);
        const startWeekday = firstDayGreg.getDay();

        for (let i = 0; i < startWeekday; i++) {
            const empty = document.createElement("div");
            empty.classList.add("empty");
            daysGrid.appendChild(empty);
        }

        for (let day = 1; day <= totalDays; day++) {
            const dayDiv = document.createElement("div");
            const gDate = new Date(currentGregYear, currentGregMonth - 1, day);
            const hDate = gregorianToHijri(gDate);
            const ethEquiv = gregorianToEthiopian(gDate);

            const mainSpan = document.createElement("span");
            mainSpan.className = "eth-num";
            mainSpan.textContent = String(day);
            dayDiv.appendChild(mainSpan);

            if (showHijri) {
                const hijriSpan = document.createElement("span");
                hijriSpan.className = "hijri-num";
                hijriSpan.textContent = String(hDate.day);
                dayDiv.appendChild(hijriSpan);
            }

            if (
                currentGregYear === todayGreg.getFullYear() &&
                currentGregMonth === todayGreg.getMonth() + 1 &&
                day === todayGreg.getDate()
            ) {
                dayDiv.classList.add("today");
            }

            if (
                selectedGregDate.year === currentGregYear &&
                selectedGregDate.month === currentGregMonth &&
                selectedGregDate.day === day
            ) {
                dayDiv.classList.add("selected");
            }

            const hol = getHolidaysForGregDate(gDate);
            if (hol) {
                dayDiv.classList.add(hol.type === "cultural" ? "cultural-holiday" : "national-holiday");
                dayDiv.title = hol.name;

                holidayCount++;
                const li = document.createElement("li");
                if (hol.type === "cultural") li.classList.add("cult-item");
                li.textContent = `${t.months[currentGregMonth - 1]} ${day} — ${hol.name}`;
                listEl.appendChild(li);
            }

            const nKey = getNoteKeyForEth(ethEquiv);
            if (notes[nKey]) {
                dayDiv.classList.add("has-note");
            }

            dayDiv.addEventListener("click", () => {
                selectedGregDate = { year: currentGregYear, month: currentGregMonth, day };
                selectedDate = { ...ethEquiv };
                lockNoteNow();
                renderAll();
            });

            daysGrid.appendChild(dayDiv);
        }

        const selGDate = new Date(selectedGregDate.year, selectedGregDate.month - 1, selectedGregDate.day);
        const selEth = gregorianToEthiopian(selGDate);
        const selHijri = gregorianToHijri(selGDate);
        const selHol = getHolidaysForGregDate(selGDate);

        document.getElementById("selectedDateTitle").textContent =
            `${t.months[selectedGregDate.month - 1]} ${selectedGregDate.day}, ${selectedGregDate.year}`;
        document.getElementById("selectedHijriDate").textContent =
            `☪️ Hijri: ${(t.hijriMonths[selHijri.month - 1] || t.hijriMonths[0])} ${selHijri.day}, ${selHijri.year} AH`;
        document.getElementById("selectedGregDate").textContent =
            `🇪🇹 Ethiopian: ${(currentLang === "en" ? ethMonthsEn : t.months)[selEth.month - 1]} ${selEth.day}, ${selEth.year} EC`;

        const badge = document.getElementById("holidayBadge");
        if (selHol) {
            badge.style.display = "block";
            badge.textContent = `🎉 ${selHol.name}`;
            badge.className = selHol.type === "cultural" ? "holiday-info cultural" : "holiday-info";
        } else {
            badge.style.display = "none";
        }

        document.getElementById("noteInput").value = notes[getNoteKeyForEth(selEth)] || "";
    } else {
        const holidays = getHolidaysForEthYear(currentYear);
        const totalDays = getEthMonthDays(currentYear, currentMonth);
        const firstDayGreg = ethiopianToGregorian(currentYear, currentMonth, 1);
        const startWeekday = firstDayGreg.getDay();

        for (let i = 0; i < startWeekday; i++) {
            const empty = document.createElement("div");
            empty.classList.add("empty");
            daysGrid.appendChild(empty);
        }

        for (let day = 1; day <= totalDays; day++) {
            const dayDiv = document.createElement("div");
            const gDate = ethiopianToGregorian(currentYear, currentMonth, day);
            const hDate = gregorianToHijri(gDate);

            const ethSpan = document.createElement("span");
            ethSpan.className = "eth-num";
            ethSpan.textContent = fmtNum(day);
            dayDiv.appendChild(ethSpan);

            if (showHijri) {
                const hijriSpan = document.createElement("span");
                hijriSpan.className = "hijri-num";
                hijriSpan.textContent = fmtNum(hDate.day);
                dayDiv.appendChild(hijriSpan);
            }

            if (currentYear === todayEth.year && currentMonth === todayEth.month && day === todayEth.day) {
                dayDiv.classList.add("today");
            }

            if (selectedDate.year === currentYear && selectedDate.month === currentMonth && selectedDate.day === day) {
                dayDiv.classList.add("selected");
            }

            const hKey = `${currentMonth}-${day}`;
            if (holidays[hKey]) {
                dayDiv.classList.add(holidays[hKey].type === "cultural" ? "cultural-holiday" : "national-holiday");
                dayDiv.title = holidays[hKey].name;

                holidayCount++;
                const li = document.createElement("li");
                if (holidays[hKey].type === "cultural") li.classList.add("cult-item");
                li.textContent = `${t.months[currentMonth - 1]} ${fmtNum(day)} — ${holidays[hKey].name}`;
                listEl.appendChild(li);
            }

            const nKey = `${currentYear}-${currentMonth}-${day}`;
            if (notes[nKey]) {
                dayDiv.classList.add("has-note");
            }

            dayDiv.addEventListener("click", () => {
                selectedDate = { year: currentYear, month: currentMonth, day };
                const clickedGreg = ethiopianToGregorian(currentYear, currentMonth, day);
                selectedGregDate = {
                    year: clickedGreg.getFullYear(),
                    month: clickedGreg.getMonth() + 1,
                    day: clickedGreg.getDate()
                };
                lockNoteNow();
                renderAll();
            });

            daysGrid.appendChild(dayDiv);
        }

        const selHolidays = getHolidaysForEthYear(selectedDate.year);
        const selHKey = `${selectedDate.month}-${selectedDate.day}`;
        const selNKey = `${selectedDate.year}-${selectedDate.month}-${selectedDate.day}`;
        const selGreg = ethiopianToGregorian(selectedDate.year, selectedDate.month, selectedDate.day);
        const selHijri = gregorianToHijri(selGreg);

        document.getElementById("selectedDateTitle").textContent =
            `${t.months[selectedDate.month - 1]} ${fmtNum(selectedDate.day)}፣ ${fmtNum(selectedDate.year)}`;
        document.getElementById("selectedHijriDate").textContent =
            `☪️ Hijri: ${(t.hijriMonths[selHijri.month - 1] || t.hijriMonths[0])} ${fmtNum(selHijri.day)}፣ ${fmtNum(selHijri.year)} AH`;
        document.getElementById("selectedGregDate").textContent =
            `🌍 Gregorian: ${selGreg.toDateString()}`;

        const badge = document.getElementById("holidayBadge");
        if (selHolidays[selHKey]) {
            badge.style.display = "block";
            badge.textContent = `🎉 ${selHolidays[selHKey].name}`;
            badge.className = selHolidays[selHKey].type === "cultural" ? "holiday-info cultural" : "holiday-info";
        } else {
            badge.style.display = "none";
        }

        document.getElementById("noteInput").value = notes[selNKey] || "";
    }

    if (holidayCount === 0) {
        const li = document.createElement("li");
        li.textContent = t.noHolidays;
        listEl.appendChild(li);
    }

    const ethMonthNames = currentLang === "en" ? ethMonthsEn : t.months;
    populateMonthDropdown(document.getElementById("ethMonthSelect"), ethMonthNames, todayEth.month);
    populateMonthDropdown(document.getElementById("diffStartMonth"), ethMonthNames, todayEth.month);
    populateMonthDropdown(document.getElementById("diffEndMonth"), ethMonthNames, todayEth.month);
}

// 7. Date converter
document.getElementById("ethDayInput").value = todayEth.day;
document.getElementById("ethYearInput").value = todayEth.year;
document.getElementById("gregDateInput").valueAsDate = new Date();

document.getElementById("convertToGregBtn").addEventListener("click", () => {
    const m = Number(document.getElementById("ethMonthSelect").value);
    const d = Number(document.getElementById("ethDayInput").value);
    const y = Number(document.getElementById("ethYearInput").value);
    const maxD = getEthMonthDays(y, m);
    const t = i18n[currentLang];

    if (!y || d < 1 || d > maxD) {
        document.getElementById("gregResult").textContent = currentLang === "en" ? `❌ Please enter a valid day (1 - ${maxD})` : `❌ ትክክለኛ ቀን (1 - ${maxD}) ያስገቡ`;
        return;
    }
    const gDate = ethiopianToGregorian(y, m, d);
    const hDate = gregorianToHijri(gDate);
    const gregFormatted = currentLang === "en"
        ? `${i18n.en.months[gDate.getMonth()]} ${gDate.getDate()}, ${gDate.getFullYear()}`
        : gDate.toDateString();
    document.getElementById("gregResult").innerHTML =
        `🌍 ${gregFormatted}<br>☪️ ${t.hijriMonths[hDate.month - 1]} ${fmtNum(hDate.day)}፣ ${fmtNum(hDate.year)} AH`;
});

document.getElementById("convertToEthBtn").addEventListener("click", () => {
    const val = document.getElementById("gregDateInput").value;
    if (!val) return;
    const [y, m, d] = val.split("-").map(Number);
    const gDate = new Date(y, m - 1, d);
    const eth = gregorianToEthiopian(gDate);
    const hDate = gregorianToHijri(gDate);
    const t = i18n[currentLang];
    const gregFormatted = currentLang === "en"
        ? `🌍 ${i18n.en.months[gDate.getMonth()]} ${gDate.getDate()}, ${gDate.getFullYear()}<br>`
        : "";
    document.getElementById("ethResult").innerHTML =
        `${gregFormatted}🇪🇹 ${(currentLang === "en" ? ethMonthsEn : t.months)[eth.month - 1]} ${fmtNum(eth.day)}፣ ${fmtNum(eth.year)}<br>☪️ ${t.hijriMonths[hDate.month - 1]} ${fmtNum(hDate.day)}፣ ${fmtNum(hDate.year)} AH`;
});

// 8. Date difference calculator
document.getElementById("diffStartDay").value = 1;
document.getElementById("diffStartYear").value = todayEth.year;
document.getElementById("diffEndDay").value = todayEth.day;
document.getElementById("diffEndYear").value = todayEth.year;

document.getElementById("calcDiffBtn").addEventListener("click", () => {
    const m1 = Number(document.getElementById("diffStartMonth").value);
    const d1 = Number(document.getElementById("diffStartDay").value);
    const y1 = Number(document.getElementById("diffStartYear").value);

    const m2 = Number(document.getElementById("diffEndMonth").value);
    const d2 = Number(document.getElementById("diffEndDay").value);
    const y2 = Number(document.getElementById("diffEndYear").value);

    const outBox = document.getElementById("diffResult");
    outBox.style.display = "block";

    const max1 = getEthMonthDays(y1, m1);
    const max2 = getEthMonthDays(y2, m2);

    if (!y1 || !y2 || d1 < 1 || d1 > max1 || d2 < 1 || d2 > max2) {
        outBox.innerHTML = currentLang === "en" ? "❌ Please enter valid start and end dates" : "❌ እባክዎ ትክክለኛ መነሻ እና መድረሻ ቀናትን ያስገቡ";
        return;
    }

    const g1 = ethiopianToGregorian(y1, m1, d1);
    const g2 = ethiopianToGregorian(y2, m2, d2);
    const totalDays = Math.round(Math.abs(g2 - g1) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const remWeekDays = totalDays % 7;

    let start = { y: y1, m: m1, d: d1 };
    let end = { y: y2, m: m2, d: d2 };
    if (g1 > g2) [start, end] = [end, start];

    let years = end.y - start.y;
    let months = end.m - start.m;
    let days = end.d - start.d;

    if (days < 0) {
        months--;
        const prevMonth = end.m === 1 ? 13 : end.m - 1;
        const prevYear = end.m === 1 ? end.y - 1 : end.y;
        days += getEthMonthDays(prevYear, prevMonth);
    }
    if (months < 0) {
        years--;
        months += 13;
    }

    const lbl = i18n[currentLang].diffLabels;
    outBox.innerHTML = `
        <strong>📊 ${fmtNum(years)} ${lbl.years}፣ ${fmtNum(months)} ${lbl.months}፣ ${fmtNum(days)} ${lbl.days}</strong><br>
        • ${lbl.totalDays}: <strong>${fmtNum(totalDays)}</strong><br>
        • ${lbl.weeks}: <strong>${fmtNum(totalWeeks)}</strong> (${fmtNum(remWeekDays)} ${lbl.days})
    `;
});

// 9. Palette, Ge'ez, Hijri, Dark/Light Mode, and language
const savedPalette = localStorage.getItem("eth_cal_palette") || "emerald";
document.body.setAttribute("data-palette", savedPalette);

document.querySelectorAll(".swatch").forEach(btn => {
    btn.addEventListener("click", () => {
        const pal = btn.getAttribute("data-theme");
        document.body.setAttribute("data-palette", pal);
        localStorage.setItem("eth_cal_palette", pal);
    });
});

const themeBtn = document.getElementById("themeBtn");
if (localStorage.getItem("eth_cal_theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeBtn.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("eth_cal_theme", isDark ? "dark" : "light");
});

const showGeezCheck = document.getElementById("showGeezCheck");
showGeezCheck.checked = showGeez;
showGeezCheck.addEventListener("change", (e) => {
    showGeez = e.target.checked;
    localStorage.setItem("eth_cal_show_geez", showGeez);
    renderAll();
});

const showHijriCheck = document.getElementById("showHijriCheck");
showHijriCheck.checked = showHijri;
showHijriCheck.addEventListener("change", (e) => {
    showHijri = e.target.checked;
    localStorage.setItem("eth_cal_show_hijri", showHijri);
    renderAll();
});

document.getElementById("prevBtn").addEventListener("click", () => {
    if (isGregorianMode()) {
        currentGregMonth--;
        if (currentGregMonth < 1) {
            currentGregMonth = 12;
            currentGregYear--;
        }
    } else {
        currentMonth--;
        if (currentMonth < 1) {
            currentMonth = 13;
            currentYear--;
        }
    }
    lockNoteNow();
    renderAll();
});

document.getElementById("nextBtn").addEventListener("click", () => {
    if (isGregorianMode()) {
        currentGregMonth++;
        if (currentGregMonth > 12) {
            currentGregMonth = 1;
            currentGregYear++;
        }
    } else {
        currentMonth++;
        if (currentMonth > 13) {
            currentMonth = 1;
            currentYear++;
        }
    }
    lockNoteNow();
    renderAll();
});

document.getElementById("todayBtn").addEventListener("click", () => {
    currentYear = todayEth.year;
    currentMonth = todayEth.month;
    selectedDate = { ...todayEth };

    currentGregYear = todayGreg.getFullYear();
    currentGregMonth = todayGreg.getMonth() + 1;
    selectedGregDate = {
        year: todayGreg.getFullYear(),
        month: todayGreg.getMonth() + 1,
        day: todayGreg.getDate()
    };

    lockNoteNow();
    renderAll();
});

document.getElementById("saveNoteBtn").addEventListener("click", () => {
    const text = document.getElementById("noteInput").value;
    const ethTarget = isGregorianMode()
        ? gregorianToEthiopian(new Date(selectedGregDate.year, selectedGregDate.month - 1, selectedGregDate.day))
        : selectedDate;
    saveNoteForEthDate(ethTarget.year, ethTarget.month, ethTarget.day, text);
    const statusEl = document.getElementById("saveStatus");
    statusEl.textContent = i18n[currentLang].savedMsg;
    setTimeout(() => (statusEl.textContent = ""), 2500);
    renderAll();
});

document.getElementById("deleteNoteBtn").addEventListener("click", () => {
    const ethTarget = isGregorianMode()
        ? gregorianToEthiopian(new Date(selectedGregDate.year, selectedGregDate.month - 1, selectedGregDate.day))
        : selectedDate;
    saveNoteForEthDate(ethTarget.year, ethTarget.month, ethTarget.day, "");
    document.getElementById("noteInput").value = "";
    const statusEl = document.getElementById("saveStatus");
    statusEl.textContent = i18n[currentLang].deletedMsg;
    setTimeout(() => (statusEl.textContent = ""), 2500);
    renderAll();
});

const langSelect = document.getElementById("langSelect");
langSelect.value = currentLang;
langSelect.addEventListener("change", (e) => {
    const prevLang = currentLang;
    const nextLang = i18n[e.target.value] ? e.target.value : "am";
    currentLang = nextLang;
    langSelect.value = nextLang;
    localStorage.setItem("eth_cal_lang", currentLang);
    syncViewStateToLanguage(prevLang, currentLang);
    renderAll();
});

renderAll();

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch((err) => console.error("SW registration failed:", err));
    });
}
