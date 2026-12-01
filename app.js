// رابط مخزن البرس
const WAREHOUSE_URL = "https://script.google.com/macros/s/AKfycbxprSD_n4amSjM4daVB7EXLy2JVdld_sIlO5iUHj1Y5TAu575Tam_OUXiGJKXBauzH0tw/exec";

// هيكل بيانات معلومات البرس
const dataTree = {
  // 1- كلاركات كهرباء
  forklifts: {
    title: "كلاركات كهرباء",
    icon: "bi-truck",
    items: {
      omg: {
        title: "كلارك OMG",
        icon: "bi-gear-wide-connected",
        documents: [
          { name: "قطع غيار", url: "https://drive.google.com/file/d/1KSCYVQpswROo185bV9PEbSETJiIt16Pg/view?usp=sharing" },
          { name: "اعطال كاملة", url: "https://drive.google.com/file/d/1l1eYnE-R46dSu-VBcT9RVpu-wvQ3TXfB/view?usp=sharing" }
        ]
      },
      jh: {
        title: "كلارك JH",
        icon: "bi-gear-wide-connected",
        documents: [
          { name: "قطع غيار", url: "https://drive.google.com/file/d/1Bc1NP-mD54n5Bd7QQXCGmTDi3W_tWtne/view?usp=sharing" },
          { name: "مانوال", url: "https://drive.google.com/file/d/1UKdmT4KzekL_J6R8TF21CyPWzRM6X1SA/view?usp=sharing" },
          { name: "اعطال كاملة", url: "https://drive.google.com/file/d/1wdj-masIzI1K4W2uNqnx_3YwB4pqvheY/view?usp=sharing" }
        ]
      },
      still: {
        title: "كلارك STILL",
        icon: "bi-gear-wide-connected",
        documents: [
          { name: "قطع غيار", url: "https://drive.google.com/file/d/10GiE9f_YectRu5S5DFmmQg6Xnwep8C4i/view?usp=sharing" },
          { name: "مانوال", url: "https://drive.google.com/file/d/1xGW053o4zl-C5L8sr6--lxahnVeo3JwK/view?usp=sharing" },
          { name: "اعطال كاملة", url: "https://drive.google.com/file/d/1ApKuQhgW13hcFVw_JhjP3HoQRop3qmfu/view?usp=sharing" }
        ]
      }
    }
  },

  // 2- انفرترات
  inverters: {
    title: "انفرترات",
    icon: "bi-lightning-charge-fill",
    items: {
      v20: {
        title: "سيمنز V20",
        icon: "bi-hdd-network",
        documents: [
          { name: "اعطال بالعربى", url: "https://drive.google.com/drive/folders/YOUR_V20_FAULTS_LINK" },
          { name: "مانوال", url: "https://drive.google.com/drive/folders/YOUR_V20_MANUAL_LINK" },
          { name: "برمجة سريعة", url: "https://drive.google.com/drive/folders/YOUR_V20_QUICKPROG_LINK" }
        ]
      },
      micromaster: {
        title: "سيمنز ميكروماستر",
        icon: "bi-hdd-network",
        documents: [
          { name: "اعطال بالعربى", url: "https://drive.google.com/drive/folders/YOUR_MICRO_FAULTS_LINK" },
          { name: "مانوال", url: "https://drive.google.com/drive/folders/YOUR_MICRO_MANUAL_LINK" },
          { name: "برمجة سريعة", url: "https://drive.google.com/drive/folders/YOUR_MICRO_QUICKPROG_LINK" }
        ]
      },
      ls_m100: {
        title: "LS M100",
        icon: "bi-hdd-network",
        documents: [
          { name: "اعطال بالعربى", url: "https://drive.google.com/drive/folders/YOUR_LSM100_FAULTS_LINK" },
          { name: "مانوال", url: "https://drive.google.com/drive/folders/YOUR_LSM100_MANUAL_LINK" },
          { name: "برمجة سريعة", url: "https://drive.google.com/drive/folders/YOUR_LSM100_QUICKPROG_LINK" }
        ]
      },
      ls_ig5a: {
        title: "LS IG5A",
        icon: "bi-hdd-network",
        documents: [
          { name: "اعطال بالعربى", url: "https://drive.google.com/drive/folders/YOUR_IG5A_FAULTS_LINK" },
          { name: "مانوال", url: "https://drive.google.com/drive/folders/YOUR_IG5A_MANUAL_LINK" },
          { name: "برمجة سريعة", url: "https://drive.google.com/drive/folders/YOUR_IG5A_QUICKPROG_LINK" }
        ]
      },
      lenze: {
        title: "لينز قديم",
        icon: "bi-hdd-network",
        documents: [
          { name: "اعطال بالعربى", url: "https://drive.google.com/drive/folders/YOUR_LENZE_FAULTS_LINK" },
          { name: "مانوال", url: "https://drive.google.com/drive/folders/YOUR_LENZE_MANUAL_LINK" },
          { name: "برمجة سريعة", url: "https://drive.google.com/drive/folders/YOUR_LENZE_QUICKPROG_LINK" }
        ]
      }
    }
  },

  // 3- روبوت
  robot: {
    title: "روبوت",
    icon: "bi-robot",
    items: {
      r1600: {
        title: "1600",
        icon: "bi-motherboard",
        documents: [
          { name: "كيفية عمل RESTART", url: "https://drive.google.com/file/d/1mVBM9xDMJYkWLqVYuckmrp32c5jLzBuU/view?usp=sharing" },
          { name: "كيفية عمل B-START", url: "https://drive.google.com/file/d/1wLNA7_Lfm7_Tuh55GwfqJYVymi4Zmink/view?usp=sharing" },
          { name: "كيفية عمل I-START", url: "https://drive.google.com/file/d/1UPadMIe23u5vhYsWHYxarXzYUsC1JVuv/view?usp=sharing" },
          { name: "كيفية تحميل SYS_PAR بعد I-START", url: "https://drive.google.com/file/d/1JCQAhjskdjPw4H1jtMcG4pHeZbeaJxiN/view?usp=sharing" },
          { name: "كيفية عمل P-START", url: "https://drive.google.com/file/d/1uzowIHRm4F1WBHZUc5B_1wEzyy68QeoY/view?usp=sharing" },
          { name: "  كيفية تحميل IRB_1 بعد P-START", url: "https://drive.google.com/file/d/1gLRHegG7ZeNmh0CypUhQLxU56dh1LdXS/view?usp=sharing" },

          { name: "REVLUOTION COUNTER UPDATE", url: "https://drive.google.com/file/d/12m5CKgynxTeCSt-O9uxsmEWZPnp1AK16/view?usp=sharing" },
          { name: "FINE CALIBRATION", url: "https://drive.google.com/file/d/1sUibvxdGn_VIVvJSPvYq-OwOSj2ZmttI/view?usp=sharing" },
          
          { name: "كيفية عمل CLEAR MEMORY", url: "https://drive.google.com/file/d/1vkw0hBLeMrn9H4RHKSIXhOE_xUpGTILx/view?usp=sharing" },
          { name: "  ROBOT TO SMB", url: "https://drive.google.com/file/d/1HFIGcFcs6DjFuiuqqOpdV1DxF8ENmGiw/view?usp=sharing" },
          
          { name: "BACKUP", url: "https://drive.google.com/file/d/1XZDziqXzWaiFzb552ytkqx2-pRoga80L/view?usp=sharing" },
          { name: "RESTOR", url: "https://drive.google.com/file/d/1U5L84wWBjIplOZOwhcPCSdIAyDITt6pT/view?usp=sharing" }
          { name: "كيفية عمل P-START", url: "https://drive.google.com/drive/folders/YOUR_1600_PSTART_LINK" },
          { name: "كيفية عمل I-START", url: "https://drive.google.com/drive/folders/YOUR_1600_ISTART_LINK" },
          { name: "كيفية عمل معايرة للاكسات", url: "https://drive.google.com/drive/folders/YOUR_1600_CALIB_LINK" },
          { name: "كيفية تحميل IRB_1", url: "https://drive.google.com/drive/folders/YOUR_1600_IRB1_LINK" },
          { name: "كيفية تحميل SYS_PAR بعد I-START", url: "https://drive.google.com/drive/folders/YOUR_1600_SYSPAR_LINK" },
          { name: "كيفية عمل CLEAR MEMORY", url: "https://drive.google.com/drive/folders/YOUR_1600_CLEARMEM_LINK" }
        ]
      },
      r2400: {
        title: "2400",
        icon: "bi-motherboard",
        documents: [
          { name: "كيفية عمل P-START", url: "https://drive.google.com/drive/folders/YOUR_2400_PSTART_LINK" },
          { name: "كيفية عمل I-START", url: "https://drive.google.com/drive/folders/YOUR_2400_ISTART_LINK" },
          { name: "كيفية عمل معايرة للاكسات", url: "https://drive.google.com/drive/folders/YOUR_2400_CALIB_LINK" },
          { name: "كيفية تحميل IRB_1", url: "https://drive.google.com/drive/folders/YOUR_2400_IRB1_LINK" },
          { name: "كيفية تحميل SYS_PAR بعد I-START", url: "https://drive.google.com/drive/folders/YOUR_2400_SYSPAR_LINK" },
          { name: "كيفية عمل CLEAR MEMORY", url: "https://drive.google.com/drive/folders/YOUR_2400_CLEARMEM_LINK" }
        ]
      }
    }
  }
};

// حالة التطبيق
let isPressInfoOpen = false;
let currentCategory = null;
let currentMachine = null;

const container = document.getElementById("cardsContainer");
const breadcrumbs = document.getElementById("breadcrumbsNav");
const backBtn = document.getElementById("backBtn");

// إعداد مسار التنقل (Breadcrumbs)
function updateBreadcrumbs() {
  let html = `<li class="breadcrumb-item"><a href="#" onclick="showHome(); return false;">الرئيسية</a></li>`;

  if (isPressInfoOpen) {
    if (currentCategory) {
      html += `<li class="breadcrumb-item"><a href="#" onclick="showPressInfo(); return false;">معلومات البرس</a></li>`;
      const catTitle = dataTree[currentCategory].title;

      if (currentMachine) {
        html += `<li class="breadcrumb-item"><a href="#" onclick="showCategory('${currentCategory}'); return false;">${catTitle}</a></li>`;
        html += `<li class="breadcrumb-item active" aria-current="page">${dataTree[currentCategory].items[currentMachine].title}</li>`;
      } else {
        html += `<li class="breadcrumb-item active" aria-current="page">${catTitle}</li>`;
      }
    } else {
      html += `<li class="breadcrumb-item active" aria-current="page">معلومات البرس</li>`;
    }
    backBtn.classList.remove("d-none");
  } else {
    backBtn.classList.add("d-none");
  }

  breadcrumbs.innerHTML = html;
}

// المستوى الأول (الصفحة الرئيسية): خانتين فقط (معلومات البرس + مخزن البرس)
function showHome() {
  isPressInfoOpen = false;
  currentCategory = null;
  currentMachine = null;
  updateBreadcrumbs();

  container.innerHTML = `
    <div class="col-12 col-md-6">
      <div class="nav-box" onclick="showPressInfo()">
        <i class="bi bi-journal-text icon-wrap"></i>
        <h2 class="box-title">معلومات البرس</h2>
      </div>
    </div>

    <div class="col-12 col-md-6">
      <a href="${WAREHOUSE_URL}" target="_blank" rel="noopener noreferrer" class="text-decoration-none">
        <div class="nav-box drive-box">
          <i class="bi bi-box-seam icon-wrap"></i>
          <h2 class="box-title">مخزن البرس</h2>
          <div class="drive-indicator">
            <span>فتح نظام المخزن</span>
            <i class="bi bi-box-arrow-up-right"></i>
          </div>
        </div>
      </a>
    </div>
  `;
}

// المستوى الثاني: أقسام معلومات البرس (كلاركات كهرباء - انفرترات - روبوت)
function showPressInfo() {
  isPressInfoOpen = true;
  currentCategory = null;
  currentMachine = null;
  updateBreadcrumbs();

  container.innerHTML = Object.keys(dataTree).map(key => {
    const item = dataTree[key];
    return `
      <div class="col-12 col-md-4">
        <div class="nav-box" onclick="showCategory('${key}')">
          <i class="bi ${item.icon} icon-wrap"></i>
          <h2 class="box-title">${item.title}</h2>
        </div>
      </div>
    `;
  }).join('');
}

// المستوى الثالث: الماكينات التابعة للقسم
function showCategory(categoryKey) {
  isPressInfoOpen = true;
  currentCategory = categoryKey;
  currentMachine = null;
  updateBreadcrumbs();

  const category = dataTree[categoryKey];
  const items = category.items;

  container.innerHTML = Object.keys(items).map(key => {
    const item = items[key];
    return `
      <div class="col-12 col-md-6 col-lg-4">
        <div class="nav-box" onclick="showDocuments('${key}')">
          <i class="bi ${item.icon} icon-wrap"></i>
          <h3 class="box-title">${item.title}</h3>
        </div>
      </div>
    `;
  }).join('');
}

// المستوى الرابع: ملفات Google Drive التابعة للماكينة
function showDocuments(machineKey) {
  isPressInfoOpen = true;
  currentMachine = machineKey;
  updateBreadcrumbs();

  const docs = dataTree[currentCategory].items[machineKey].documents;

  container.innerHTML = docs.map(doc => {
    return `
      <div class="col-12 col-md-6 col-lg-4">
        <a href="${doc.url}" target="_blank" rel="noopener noreferrer" class="text-decoration-none">
          <div class="nav-box drive-box">
            <i class="bi bi-google icon-wrap"></i>
            <h4 class="box-title">${doc.name}</h4>
            <div class="drive-indicator">
              <span>فتح في Google Drive</span>
              <i class="bi bi-box-arrow-up-right"></i>
            </div>
          </div>
        </a>
      </div>
    `;
  }).join('');
}

// زر الرجوع خطوة للخلف
backBtn.addEventListener("click", () => {
  if (currentMachine) {
    showCategory(currentCategory);
  } else if (currentCategory) {
    showPressInfo();
  } else if (isPressInfoOpen) {
    showHome();
  }
});

// بدء التشغيل
showHome();
