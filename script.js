/* =========================================================
 * shuffle-letters - i18n (vi/en/ja)
 * Từ điển mặc định được nhúng trực tiếp (không cần lang.json)
 * ========================================================= */

/* ---------- TỪ ĐIỂN MẶC ĐỊNH (thay cho lang.json) ---------- */
const DEFAULT_TRANSLATIONS = {
  vi: {
    page_title: "Trộn chữ cái trong từ",
    heading: "Trộn chữ cái",
    lang_label: "Ngôn ngữ",
    button_home: "Về trang chủ",
    placeholder_input: "Nhập từ cần trộn...",
    button_shuffle: "Trộn",
    heading_result: "Kết quả:",
    button_copy_random: "Sao chép dòng ngẫu nhiên",
    alert_empty: "Vui lòng trộn chữ cái trước!",
    alert_copied: "Đã sao chép: {line}",
    alert_copy_error: "Lỗi khi sao chép: {err}"
  },
  en: {
    page_title: "Word Letter Shuffler",
    heading: "Letter Shuffler",
    lang_label: "Language",
    button_home: "Back to Home",
    placeholder_input: "Enter a word to shuffle...",
    button_shuffle: "Shuffle",
    heading_result: "Result:",
    button_copy_random: "Copy Random Line",
    alert_empty: "Please shuffle the letters first!",
    alert_copied: "Copied: {line}",
    alert_copy_error: "Copy failed: {err}"
  },
  ja: {
    page_title: "文字シャッフル",
    heading: "文字シャッフル",
    lang_label: "言語",
    button_home: "ホームに戻る",
    placeholder_input: "シャッフルする単語を入力...",
    button_shuffle: "シャッフル",
    heading_result: "結果:",
    button_copy_random: "ランダム行をコピー",
    alert_empty: "先に文字をシャッフルしてください！",
    alert_copied: "コピーしました: {line}",
    alert_copy_error: "コピーに失敗しました: {err}"
  }
};

/* ---------- STATE ---------- */
let translations = {};
let currentLang = localStorage.getItem('lang') || 'vi';
let results = []; // Lưu kết quả hoán vị

/* Lấy chuỗi + thay tham số {x} */
function t(key, params = {}) {
    if (!translations[currentLang]) return key;
    let str = translations[currentLang][key];
    if (str == null) return key;
    return str.replace(/\{(\w+)\}/g, (_, k) => (params[k] != null ? params[k] : `{${k}}`));
}

/* Nạp từ điển mặc định (thay cho fetch lang.json) */
function loadLang() {
    translations = JSON.parse(JSON.stringify(DEFAULT_TRANSLATIONS));
    if (!translations[currentLang]) currentLang = 'vi';
}

/* Áp dụng ngôn ngữ cho UI */
function applyLanguage(lang) {
    if (!translations[lang]) lang = 'vi';
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    document.title = t('page_title');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;
}

/* ====================== LOGIC ====================== */

function shuffleLetters() {
    const input = document.getElementById('inputText').value;
    const cleanedInput = input.replace(/\s+/g, ''); // Bỏ khoảng trắng

    if (!cleanedInput) {
        document.getElementById('output').value = '';
        results = [];
        return;
    }

    // Sinh hoán vị + loại bỏ trùng (tránh lặp khi từ có chữ giống nhau)
    const allPermutations = Array.from(
        new Set(getPermutations(cleanedInput.split('')))
    );

    // Chèn "/" giữa các chữ cái
    results = allPermutations.map(r => r.split('').join('/'));

    document.getElementById('output').value = results.join('\n');
}

function getPermutations(array) {
    if (array.length === 1) return [array.join('')];
    const out = [];
    for (let i = 0; i < array.length; i++) {
        const remaining = array.slice(0, i).concat(array.slice(i + 1));
        const perms = getPermutations(remaining);
        for (const perm of perms) {
            out.push(array[i] + perm);
        }
    }
    return out;
}

function copyRandomLine() {
    if (results.length === 0) {
        alert(t('alert_empty'));
        return;
    }

    const randomIndex = Math.floor(Math.random() * results.length);
    const randomLine = results[randomIndex];

    const onSuccess = () => alert(t('alert_copied', { line: randomLine }));
    const onError   = (err) => alert(t('alert_copy_error', { err }));

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(randomLine).then(onSuccess).catch(onError);
    } else {
        // Fallback cho file:// hoặc trình duyệt cũ
        const tmp = document.createElement('textarea');
        tmp.value = randomLine;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        try {
            document.execCommand('copy');
            onSuccess();
        } catch (err) {
            onError(err);
        } finally {
            document.body.removeChild(tmp);
        }
    }
}

/* ====================== KHỞI TẠO ====================== */
function init() {
    loadLang(); // đồng bộ, không cần await

    document.getElementById('shuffleBtn').addEventListener('click', shuffleLetters);
    document.getElementById('copyRandomBtn').addEventListener('click', copyRandomLine);
    document.getElementById('langSelect')
        .addEventListener('change', e => applyLanguage(e.target.value));

    // Enter trong ô input cũng trộn
    document.getElementById('inputText')
        .addEventListener('keydown', e => {
            if (e.key === 'Enter') { e.preventDefault(); shuffleLetters(); }
        });

    applyLanguage(currentLang);
}

init();