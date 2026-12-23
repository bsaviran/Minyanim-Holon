// ============================================================
//  נתוני המניינים בחולון
// ============================================================
//
//  כל בית כנסת:
//  {
//    name: "שם", address: "רחוב ומספר", area: "שכונה (לא חובה)", notes: "הערה (לא חובה)",
//    weekday: { shacharit:[...], mincha:[...], arvit:[...] },   // שחרית א׳–ו׳, מנחה/ערבית א׳–ה׳
//    friday:  { mincha:[...], arvit:[...] },                     // ערב שבת (שחרית נלקחת מימי חול)
//    shabbat: { shacharit:[...], mincha:[...], arvit:[...] }
//  }
//
//  כל זמן נכתב כך:  T("06:00")  או  T("06:00", "הודו")  או  T("06:00", "הערה", ימים)
//  זמנים מיוחדים (מחושבים אוטומטית כל יום לפי לוח אור החיים):
//    T(NETZ)        – מניין נץ: מוצגת שעת תחילת הקורבנות (45 דק׳ לפני הנץ)
//    T(ALOT)        – בעלות השחר
//    T("plag-25")   – 25 דקות לפני פלג המנחה
//    T("shkia-20")  – 20 דקות לפני השקיעה
//  city: "תל אביב" – למקום שמחוץ לחולון (ברירת מחדל: חולון)
//  מנחה וערבית בימי חול: א׳–ה׳. ערב שבת: בתוך friday
//  ימים: 0=א׳ 1=ב׳ 2=ג׳ 3=ד׳ 4=ה׳ 5=ו׳

const DEMO_DATA = false;
const NETZ = "netz", ALOT = "alot";
const TORAH = [1, 4];          // ימים שקוראים בתורה (ב׳, ה׳)
const NO_TORAH = [0, 2, 3, 5]; // ימים שלא קוראים בתורה (א׳, ג׳, ד׳, ו׳)
const T = (t, note, days) => ({ t, note, days });

const GENERAL_NOTES = {
  netz: "מנייני נץ: קורבנות 45 דקות לפני הנץ",
  shabbat: "זמני שבת יעודכנו בקרוב"
};

const SYNAGOGUES = [
  // ---------- א ----------
  { name: "אביר יעקב", address: "נחמיה 7", weekday: { shacharit: [T("07:10", "הודו")] } },
  { name: "אהבה ואחוה", address: "פנחס לבון 1", weekday: { shacharit: [T(NETZ), T("05:45"), T("07:15")], mincha: [T("13:00", "בכולל למעלה"), T("plag-25", "בתוך הגינה")] } },
  { name: "אהבת השם", address: "ברקת 17", weekday: { shacharit: [T(NETZ)] } },
  { name: "אהבת ישראל", address: "אילת 18", weekday: { shacharit: [T("06:10")] } },
  { name: "אוהל בן שלום", address: "בילו 20", weekday: { shacharit: [T("04:50")] } },
  { name: "אור בנימין ומזל", address: "מונטיפיורי 47", weekday: { shacharit: [T("06:10", "קורבנות"), T("06:20", "הודו")], mincha: [T("shkia-15", "מנחה וערבית ברצף")] } },
  { name: "אור דניאל", address: "עוזי נרקיס 4", weekday: { shacharit: [T("08:00", "הודו")] } },
  { name: "אור הרשב״י", address: "בית לחם 7", weekday: { shacharit: [T(NETZ)] } },
  { name: "אור התורה", address: "יפה ירקוני 11", notes: "קומה 1-", weekday: { shacharit: [
      T("06:15", "בימים שקוראים בתורה", TORAH), T("06:30", "בימים שלא קוראים בתורה", NO_TORAH),
      T("07:45", "בימים שקוראים בתורה", TORAH), T("08:00", "בימים שלא קוראים בתורה", NO_TORAH),
      T("08:15", "בימים שקוראים בתורה", TORAH), T("08:30", "בימים שלא קוראים בתורה", NO_TORAH)], mincha: [T("shkia-20", "מנחה וערבית ברצף")], arvit: [T("20:00")] } },
  { name: "אור חדש", address: "ראש פינה 5", notes: "במקלט בגינה", weekday: { shacharit: [T("06:00")] } },
  { name: "אור יוסף", address: "צהלים 26", weekday: { shacharit: [T("08:30", "הודו")], mincha: [T("13:00")], arvit: [T("20:30")] } },
  { name: "אור ציון", address: "התחייה 14", weekday: { shacharit: [T(NETZ), T("06:50", "הודו"), T("08:00")], mincha: [T("13:15")], arvit: [T("20:00", "ימים א׳–ד׳", [0, 1, 2, 3]), T("21:00")] } },
  { name: "אורות הצחצחות", address: "המצודה 26", weekday: { shacharit: [T("08:10", "הודו")] } },
  { name: "אילת 36", address: "אילת 36", weekday: { shacharit: [
      T("05:45", "בימים שקוראים בתורה", TORAH), T("06:00", "בימים שלא קוראים בתורה", NO_TORAH),
      T("06:00", "קורבנות · הרב זרוק")], mincha: [T("13:15", "בפסאז׳ · הרב זרוק")] } },
  { name: "אפיקי מים", address: "חזית חמש 3", weekday: { shacharit: [T("08:45")] } },
  { name: "ארם נהרים", address: "ברנר 9", weekday: { shacharit: [T("05:35")] } },

  // ---------- ב ----------
  { name: "באר האמונה", address: "יטבתה 24", weekday: { shacharit: [T("08:00", "הודו")] } },
  { name: "בית אל", address: "שטרוק 8", weekday: { shacharit: [T("05:55", "הודו"), T("06:30", "הודו")], arvit: [T("21:00")] } },
  { name: "בית הכנסת הגדול", address: "הרב קוק 5", weekday: { shacharit: [T("05:50"), T("09:30"), T("10:00")], arvit: [T("18:45")] } },
  { name: "בית החולים וולפסון", address: "הלוחמים 62", weekday: { shacharit: [T("07:30", "הודו")], mincha: [T("13:20")] } },
  { name: "בית חב״ד סוקולוב", address: "סוקולוב 113", weekday: { shacharit: [T("09:00", "הודו")] } },
  { name: "בית יוסף", address: "מבצע סיני 24", weekday: { shacharit: [T(NETZ)] } },
  { name: "בית יוסף", address: "חזית חמש 10", notes: "קומה 1-", weekday: { shacharit: [T("08:00", "הודו")] } },
  { name: "בית יצחק", address: "ניסנבאום 8", weekday: { shacharit: [T("08:00", "הודו")], mincha: [T("shkia-20", "מנחה וערבית ברצף")] } },
  { name: "בית כורש", address: "המצודה 1", weekday: { shacharit: [T(NETZ)], arvit: [T("21:00"), T("21:15")] } },
  { name: "בית מדרש נפתלי", address: "אילת 36", notes: "קומה ב׳", weekday: { shacharit: [T("08:00")], arvit: [T("20:00")] } },
  { name: "בית רבנו", address: "מפרץ שלמה 100", weekday: { shacharit: [T("08:15", "הודו")] } },
  { name: "בית רבינו", address: "אהרונוביץ 91", weekday: { shacharit: [T("08:30", "ברוך שאמר")], mincha: [T("plag-25")] } },

  // ---------- ג–ד ----------
  { name: "גאולת ישראל", address: "אלופי צה״ל 10", weekday: { shacharit: [T("06:15")] } },
  { name: "גבורת יצחק", address: "עוזי נרקיס 4", weekday: { shacharit: [T(NETZ)], mincha: [T("13:00"), T("plag-25")], arvit: [T("19:00"), T("20:30")] } },
  { name: "דברי שלום ואמת", address: "השומר 19", weekday: { shacharit: [T(NETZ), T("05:20"), T("07:30", "הודו")], arvit: [T("20:00")] } },
  { name: "דרכי נועם", address: "חיים לנדאו 12", weekday: { shacharit: [T(NETZ), T("07:00")] } },

  // ---------- ה–ז ----------
  { name: "היכל אליהו", address: "קוגל 10", weekday: { shacharit: [T("05:45"), T("06:00")] } },
  { name: "היכל משה", address: "שער ציון 25", weekday: { shacharit: [T("05:45"), T("07:15")] } },
  { name: "הליכות עולם", address: "דבורה הנביאה 5", weekday: { shacharit: [T(NETZ)], arvit: [T("21:00")] } },
  { name: "הרמב״ם", address: "הצרעה 3", weekday: { shacharit: [T(NETZ), T("08:15", "הודו")], arvit: [T("19:30")] } },
  { name: "הרמב״ם", address: "השילוח 23", area: "קריית שרת", weekday: { shacharit: [T("05:30"), T("07:00")], mincha: [T("12:45", "אשרי"), T("13:00", "קומה 1- במקלט"), T("13:00", "קומה 2"), T("13:30", "קומה 3")] } },
  { name: "הרמב״ם", address: "הרמב״ם", area: "תל גיבורים", weekday: { shacharit: [T("06:15", "הודו")] } },
  { name: "ואהבת – בית דוד", address: "ברקת 19", weekday: { shacharit: [T(NETZ)], arvit: [T("20:00")] } },
  { name: "זכור לאברהם", address: "ורבורג 7", weekday: { shacharit: [T(NETZ)], mincha: [T("13:15")] }, friday: { mincha: [T("13:15")] } },
  { name: "זכור לאברהם", address: "מפרץ שלמה 100", notes: "קומה 1", weekday: { shacharit: [T(ALOT, "הודו")] } },
  { name: "זכרון קדושים", address: "הצפירה 5", weekday: { shacharit: [T("06:45"), T("07:00", "הודו")] } },

  // ---------- ח ----------
  { name: "חב״ד", address: "שדרות ירושלים 156", weekday: { shacharit: [T("06:30")] } },
  { name: "חב״ד", address: "מבצע סיני 9", weekday: { shacharit: [T("06:30", "הודו")] } },
  { name: "חב״ד", address: "ברדיצ׳בסקי 10", weekday: { shacharit: [T("06:30")] } },
  { name: "חב״ד", address: "פנחס אילון 13", weekday: { shacharit: [T("07:30"), T("08:30")], mincha: [T("13:30")], arvit: [T("20:00"), T("21:30")] } },
  { name: "חללי צה״ל", address: "חשמונאים 51", weekday: { shacharit: [T("06:00")] } },
  { name: "חסדי שמים", address: "קדשי קהיר 14", weekday: { shacharit: [T("05:40", "קורבנות"), T("06:50", "קורבנות")] } },
  { name: "חפץ חיים", address: "עין גדי 20", weekday: { shacharit: [T("06:10")] } },

  // ---------- י–כ ----------
  { name: "ישורון", address: "בן יהודה 12", weekday: { shacharit: [T("06:25")] } },
  { name: "ישועות אליהו", address: "העלייה השנייה 37", weekday: { shacharit: [T("05:50")] } },
  { name: "ישיבת ההסדר", address: "התחייה 14", weekday: { shacharit: [T("07:30")] } },
  { name: "כפוסי", address: "שמריהו לוין 7", weekday: { shacharit: [T("06:15")] } },
  { name: "כתר תורה", address: "הסנהדרין 23", weekday: { shacharit: [T("07:45", "קורבנות")] } },

  // ---------- מ ----------
  { name: "מאור ישראל", address: "מבצע סיני 9", weekday: { shacharit: [T("09:00")] } },
  { name: "מאיר עיניים", address: "משעול הפז 17", weekday: { shacharit: [T(NETZ), T("08:00", "הודו")], mincha: [T("13:00")], arvit: [T("20:00")] } },
  { name: "מגן דוד", address: "הופיין 17", weekday: { shacharit: [T(NETZ), T("06:00"), T("07:30"), T("08:30", "הודו")], mincha: [T("plag-25")], arvit: [T("19:00"), T("21:50")] }, friday: { mincha: [T("12:15")] } },
  { name: "מזמור לדוד", address: "אריק איינשטיין 7", weekday: { shacharit: [T("05:45", "קורבנות"), T("06:00", "הודו")], mincha: [T("13:00"), T("shkia-45", "מנחה וערבית ברצף · בערך")] } },
  { name: "מחנה אפרים", address: "הסנהדרין 21", weekday: { shacharit: [T("07:00")] } },
  { name: "מטה משה", address: "החרצית 5", weekday: { shacharit: [T(NETZ), T("07:45", "הודו")], arvit: [T("21:15")] } },
  { name: "מישרים", address: "שמעיה 8", weekday: { shacharit: [T("06:00")] } },
  { name: "מניין משפחת אליהו", address: "מפרץ שלמה 53", notes: "קומה 1", weekday: { shacharit: [T("06:00", "קורבנות")] } },
  { name: "מעודה", address: "הנביאים 68", weekday: { shacharit: [T("07:30")], mincha: [T("13:00")], arvit: [T("17:30")] }, friday: { mincha: [T("12:15")] } },
  { name: "מעוז יעקב", address: "הגר״א 35", weekday: { shacharit: [T("07:00", "הודו")] } },
  { name: "מקלט אהרונוביץ", address: "אהרונוביץ 93", notes: "במקלט", weekday: { shacharit: [T("08:25", "הודו")] } },
  { name: "מקלט גן הרצל", address: "ההסתדרות 35", notes: "במקלט בגן הרצל", weekday: { shacharit: [T("06:30")] } },
  { name: "משכן אליהו", address: "הדקל 5", weekday: { shacharit: [T(NETZ)] } },
  { name: "משכן מאיר", address: "זרובבל 3", weekday: { shacharit: [T("06:45")] } },

  // ---------- נ–ס ----------
  { name: "נחלת שלום", address: "יהודה הלוי 31", weekday: { shacharit: [T("07:00")], mincha: [T("plag-25"), T("shkia-20", "מנחה וערבית ברצף")], arvit: [T("20:30")] } },
  { name: "נצח ישראל", address: "העצמון 4", weekday: { shacharit: [T("06:10")] } },
  { name: "סודאי", address: "רוטשילד 12", weekday: { shacharit: [T(NETZ), T("07:00", "הודו"), T("07:10", "הודו")], mincha: [T("12:55"), T("13:00", "למעלה")] } },
  { name: "סוכת שלום", address: "ברנר 10", weekday: { shacharit: [T(NETZ)], arvit: [T("21:00")] } },
  { name: "סוכת שלום", address: "קאפח 20", weekday: { shacharit: [T("06:45")] } },
  { name: "סולם יעקב", address: "מקלף 16", weekday: { shacharit: [T(NETZ), T("06:30"), T("07:30", "הודו")], arvit: [T("21:00")] } },

  // ---------- ע ----------
  { name: "עדת ישורון", address: "סביון 7", weekday: { shacharit: [T("06:00", "הודו")] } },
  { name: "עולי בבל", address: "אשתאול 5", weekday: { shacharit: [T("05:20")] } },
  { name: "עטרת אליהו", address: "יבנה 8", weekday: { shacharit: [T(NETZ), T("07:10")], arvit: [T("22:15")] } },
  { name: "עטרת חכמים", address: "החיים 4", weekday: { shacharit: [T(NETZ), T("07:00"), T("08:00", "הודו")], mincha: [T("13:00")], arvit: [T("22:00")] } },
  { name: "עטרת ישועה", address: "זלמן ארן 4", notes: "במקלט", weekday: { shacharit: [T("05:45")] } },
  { name: "עץ חיים", address: "אברבנאל 3", weekday: { shacharit: [T("06:15", "הודו"), T("08:15", "הודו")] } },
  { name: "עץ חיים", address: "הרב קוק 7", weekday: { shacharit: [T("08:15", "הודו")] } },

  // ---------- צ–ת ----------
  { name: "צעירי איראן", address: "אלופי צה״ל 41", weekday: { shacharit: [T(NETZ), T("07:00")], arvit: [T("18:45"), T("20:30"), T("21:45")] } },
  { name: "קדושי צה״ל", address: "הפלמ״ח 4", weekday: { shacharit: [T("05:45"), T("07:30")] } },
  { name: "ר׳ חיים אברהם", address: "אלופי צה״ל 10", weekday: { shacharit: [T("07:50", "הודו")], arvit: [T("22:45", "יום א׳ בלבד", [0])] } },
  { name: "רבי נחמן מברסלב", address: "מונטיפיורי 13", weekday: { shacharit: [
      T(NETZ), T("07:15", "הודו · בניגונים", TORAH), T("07:30", "הודו · בניגונים", NO_TORAH)], mincha: [T("12:50", "מתחילים אשרי")], arvit: [T("20:30", "ימים א׳, ד׳", [0, 3])] } },
  { name: "רבן יוחנן בן זכאי", alias: "ריב״ז ריב\"ז", address: "סעדיה גאון 18", weekday: { shacharit: [T("04:45"), T("06:00")], arvit: [T("21:15")] } },
  { name: "רשב״י", address: "בית לחם 9", weekday: { shacharit: [T(NETZ)], mincha: [T("shkia-20", "מנחה וערבית ברצף")], arvit: [T("21:15", "ימים א׳–ד׳", [0, 1, 2, 3])] } },
  { name: "שח״ל", address: "חומה ומגדל 18", weekday: { shacharit: [T("06:40", "הודו")] } },
  { name: "שער השמיים", address: "עין גדי 18", weekday: { shacharit: [T("06:35", "קורבנות"), T("06:45")] } },
  { name: "שערי ציון", address: "הנביאים 5", weekday: { shacharit: [T(NETZ), T("06:05")] } },
  { name: "שערי רצון", address: "ביאליק 29", weekday: { shacharit: [T("05:50"), T("07:00", "הודו")] } },
  { name: "תורת משה חיים", address: "אבן עזרא 3", weekday: { shacharit: [T(NETZ), T("07:30")], mincha: [T("13:00")], arvit: [T("19:00"), T("20:00"), T("22:15")] } },
  { name: "תפארת בחורים", address: "עין גדי 1", weekday: { shacharit: [T(NETZ)], mincha: [T("12:45", "אשרי")] } },
  { name: "ותתפלל חנה", address: "מולכו 7", weekday: { shacharit: [
      T(NETZ), T("06:50", "ימים ב׳, ה׳", TORAH), T("07:00", "ימים א׳, ג׳, ד׳, ו׳", NO_TORAH)], mincha: [T("plag-25")] } },
  // ============================================================
  //  מנחה וערבית – מקומות נוספים (מקומות עבודה, מקלטים ועוד)
  // ============================================================
  { name: "מבצע סיני 22", address: "מבצע סיני 22", friday: { mincha: [T("12:10")] } },
  { name: "רבנות חולון", address: "הרב קוק 5", friday: { mincha: [T("12:15")] } },
  { name: "מניין מבצע סיני 9", address: "מבצע סיני 9", weekday: { mincha: [T("12:45", "ימים א׳–ו׳")] }, friday: { mincha: [T("12:45")] } },
  { name: "עזריאלי – בניין A", address: "הרוקמים 26", notes: "בניין A, קומה 0", weekday: { mincha: [T("12:30"), T("13:30")] } },
  { name: "עזריאלי – בניין C", address: "הרוקמים 26", notes: "בניין C, קומה 12", weekday: { mincha: [T("14:00")] } },
  { name: "עזריאלי – בניין D", address: "הרוקמים 26", notes: "בניין D, קומה 1", weekday: { mincha: [T("13:30")], arvit: [T("17:15")] } },
  { name: "שלמה סיקסט", address: "תמנע 13", notes: "קומה ג׳, בגג חניון הרכבים", weekday: { mincha: [T("12:30")] } },
  { name: "חללי דקר", address: "עין גדי 17", weekday: { mincha: [T("12:50")] } },
  { name: "היכל חיים", address: "הסנהדרין 23", weekday: { mincha: [T("12:55")], arvit: [T("17:15")] } },
  { name: "המצרים", address: "התותחנים 8", weekday: { mincha: [T("13:00")] } },
  { name: "יד יצחק", address: "חיים לנדאו 12", weekday: { mincha: [T("13:00")] } },
  { name: "מתחם הסיירים", address: "המרכבה 40", notes: "צמוד לנייקי", weekday: { mincha: [T("13:15")] } },
  { name: "המפעל של יהודה", address: "הסתת 6", weekday: { mincha: [T("13:15")] } },
  { name: "בניין צרפתי", address: "הלוחמים 53", notes: "קומה 2, צמוד לדלק מיקה", weekday: { mincha: [T("13:15")] } },
  { name: "הצורף 8", address: "הצורף 8", weekday: { mincha: [T("13:15", "אשרי")] } },
  { name: "פלאפל א.א.", address: "חנקין 67", weekday: { mincha: [T("13:25")] } },
  { name: "אבי הספר", address: "ששת הימים 1", weekday: { mincha: [T("13:30")] } },
  { name: "רמי לוי", address: "תמנע 6", weekday: { mincha: [T("13:30")] } },
  { name: "עיריית חולון", address: "ויצמן 58", weekday: { mincha: [T("13:30")] } },
  { name: "מוסך הכוכב", address: "הפלד 19", weekday: { mincha: [T("13:30")] } },
  { name: "הצורף 2", address: "הצורף 2", notes: "ליד המכולת", weekday: { mincha: [T("13:30")] } },
  { name: "בניין בזק", address: "המנור 7", weekday: { mincha: [T("13:30"), T("14:30")] } },
  { name: "הרוקמים 23", address: "הרוקמים 23", notes: "קומה 5", weekday: { mincha: [T("13:30")] } },
  { name: "יונימרקט", address: "המרכבה 13", weekday: { mincha: [T("13:30")] } },
  { name: "קונדיטוריה רוני", address: "הבנאי 40", weekday: { mincha: [T("13:45")] } },
  { name: "תבליני ידעי", address: "דב הוז 22", weekday: { mincha: [T("14:00")] } },
  { name: "תבליני ידעי", address: "קרואזה 59", weekday: { mincha: [T("14:15")] } },
  { name: "סוקולוב 30", address: "סוקולוב 30", weekday: { mincha: [T("14:00")], arvit: [T("19:00")] } },
  { name: "מרכז סדאב", address: "מרכז סדאב", notes: "בכניסה ליד המוניות", weekday: { mincha: [T("14:00")] } },
  { name: "אוטוגלס", address: "המרכבה 4", weekday: { mincha: [T("14:00")] } },
  { name: "חצי חינם", address: "המרכבה 31", weekday: { mincha: [T("15:00")], arvit: [T("17:05")] } },
  { name: "שדרות ירושלים 155", address: "שדרות ירושלים 155", notes: "בממ״ד בלובי הכניסה", weekday: { mincha: [T("15:00")] } },
  { name: "ישיבת ההסדר", address: "הסיגלון", notes: "צמוד לבית הספר דביר", weekday: { mincha: [T("15:10", "אשרי")] } },
  { name: "מפרץ שלמה 100", address: "מפרץ שלמה 100", weekday: { mincha: [T("15:30")] } },
  { name: "רבי מאיר בעל הנס", address: "התותחנים 8", weekday: {
      mincha: [T("plag-25", "קומה ג׳")],
      arvit: [T("17:00"), T("19:00"), T("21:00"), T("21:15", "ימים ב׳–ג׳ בלבד", [1, 2])] } },
  { name: "אהבת שלום", address: "אריק לביא 2", weekday: { mincha: [T("plag-25"), T("shkia-15", "מנחה וערבית ברצף")] } },
  { name: "תשמישי קדושה", address: "המרכז המסחרי", area: "קריית שרת", weekday: { mincha: [T("plag-25")] } },
  { name: "רבי עקיבא 6", address: "רבי עקיבא 6", weekday: { mincha: [T("shkia-20", "מנחה וערבית ברצף")] } },
  { name: "אחים ורעים", address: "התחייה 14", weekday: { arvit: [T("20:10")] } },
  { name: "חצר בית השם", address: "דגניה 21", weekday: { arvit: [T("20:30")] } },
  { name: "חב״ד חביבה רייך", address: "חביבה רייך", weekday: { arvit: [T("21:05", "ימים א׳–ד׳", [0, 1, 2, 3])] } },
  { name: "אחוה ורעות", address: "הנביאים 5", weekday: { arvit: [T("21:30")] } },
  { name: "המועצה הדתית", address: "הרב קוק 7", weekday: { arvit: [T("22:00")] } },

  // ---------- ערבית מאוחרת מחוץ לחולון ----------
  { name: "פירוב", address: "זלמן שזר", city: "תל אביב", notes: "3 דקות מתל גיבורים", weekday: { arvit: [T("23:00")] } },
  { name: "באבוב", address: "באבוב", city: "בת ים", weekday: { arvit: [T("00:00")] } },
  { name: "ישיבת סורוצקין", address: "נחלת יהודה", city: "ראשון לציון", weekday: { arvit: [T("01:20")] } }
];
