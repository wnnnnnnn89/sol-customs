// Translations
const translations = {
    ko: {
        nav_about: "소개",
        nav_services: "서비스",
        nav_records: "실적",
        nav_location: "오시는 길",
        nav_contact: "문의",
        nav_blog: "블로그",
        hero_subtitle: "Expert Customs Solution",
        hero_title: "신속하고 정확한<br>통관의 기준을 세우다",
        hero_desc: "솔 관세사무소는 풍부한 경험과 전문성을 바탕으로<br>고객님의 비즈니스에 최적화된 물류 혁신을 제안합니다.",
        hero_cta_consult: "상담 신청하기",
        hero_cta_blog: "공식 블로그",
        about_tag: "About Us",
        about_title: "신뢰를 바탕으로 한<br>최고의 통관 파트너",
        about_p1: "솔 관세사무소는 다년간의 실무 경험을 가진 전문 관세사가 직접 모든 과정을 책임지고 관리합니다.",
        about_p2: "단순한 통관 대행을 넘어, 복잡한 관세법령과 FTA 활용 전략을 분석하여 고객사의 실질적인 비용 절감과 리스크 관리를 지원합니다.",
        about_ceo_name: "이지홍",
        about_ceo_title: "대표 관세사",
        feature_consulting: "1:1 맞춤형 컨설팅",
        feature_realtime: "실시간 통관 진행 공유",
        services_tag: "Our Services",
        services_title: "비즈니스 가치를 높이는 전문 서비스",
        service1_title: "수출입 통관",
        service1_desc: "까다로운 통관 절차를 신속하고 정확하게 처리하여 물류 효율성을 극대화합니다.",
        service2_title: "관세 환급",
        service2_desc: "전문적인 검토를 통해 과다 납부된 세액을 환급받아 기업의 이익을 보호합니다.",
        service3_title: "FTA 컨설팅",
        service3_desc: "원산지 증명 및 FTA 협정 활용 전략을 통해 글로벌 경쟁력을 확보해 드립니다.",
        service4_title: "중고차 수출통관",
        service4_desc: "말소·수출신고부터 컨테이너 적입(쇼링)까지, 중고차 수출 전 과정을 신속하게 처리합니다.",
        service5_title: "수입요건·검역",
        service5_desc: "KC 안전확인신고, 식품·동식물 검역 등 품목별 수입요건을 사전에 확인하고 대응해 드립니다.",
        service6_title: "HS 품목분류",
        service6_desc: "정확한 HS 코드 분류로 적정 세율과 수입요건을 확인하고, 추징·통관 지연 리스크를 줄입니다.",
        other_title: "기타 서비스",
        other1_title: "관세조사·사후심사 대응",
        other1_desc: "관세조사 및 사후심사 시 자료 준비부터 소명까지 전문 관세사가 함께 대응합니다.",
        other2_title: "AEO 인증 컨설팅",
        other2_desc: "수출입 안전관리 우수업체(AEO) 공인 취득과 유지를 위한 체계 구축을 지원합니다.",
        other3_title: "이사물품 통관",
        other3_desc: "해외 이주·귀국 시 이사물품의 면세 요건 검토부터 통관까지 간편하게 도와드립니다.",
        records_tag: "Track Record",
        records_title: "숫자로 증명하는 솔 관세사무소",
        records_stat1: "2025년 수출신고 대행금액",
        records_stat2: "전년 대비 수출신고 대행금액 증가",
        records_stat3: "전년 대비 신고건수 증가",
        records_stat4: "2년 누적 수출신고 대행금액",
        records_chart_title: "월별 수출신고 대행금액 (백만 달러)",
        records_table_toggle: "표로 보기",
        records_note: "* 2024–2025년 솔 관세사무소 수출신고 대행 실적(신고금액) 기준",
        history_tag: "Import Requirements",
        history_title: "수입요건, 직접 신청하고 끝까지 책임집니다",
        history_desc: "식약처 수입식품 신고부터 전기·전파 인증 요건확인, 식물검역까지 유니패스(UNI-PASS)를 통해 직접 신청하고 통관 완료까지 관리합니다.",
        history_agency1: "식품의약품안전처 · 수입식품 신고",
        history_agency2: "국립전파연구원 · 방송통신기자재 적합성평가 확인",
        history_agency3: "한국기계전기전자시험연구원 · 전기용품 요건확인",
        history_agency4: "농림축산검역본부 · 식물검역",
        history_zoom: "클릭하여 크게 보기",
        location_tag: "Location",
        location_title: "찾아오시는 길",
        location_address: "인천 연수구 인천타워대로 301, B동 6층 608호 (송도 센텀하이브)",
        location_desc: "국제업무지구역 1번출구로 나오신 후 센텀하이브 건물 B동 6층 608호로 오시면 됩니다.",
        location_map_btn: "네이버 지도로 보기",
        contact_tag: "Contact",
        contact_title: "빠른 상담 신청",
        contact_desc: "아래 양식을 작성해 주시면 담당 관세사가 직접 확인 후 연락드리겠습니다.",
        contact_tel: "Tel:",
        contact_fax: "Fax:",
        contact_hours: "<strong>영업시간:</strong> 평일 09:00 - 18:00",
        form_name_label: "이름/기업명",
        form_name_placeholder: "성함 또는 업체명을 입력하세요",
        form_contact_label: "연락처/이메일",
        form_contact_placeholder: "답변 받으실 연락처를 입력하세요",
        form_message_label: "문의내용",
        form_message_placeholder: "문의하실 내용을 상세히 적어주세요",
        form_submit: "상담 신청 보내기",
        footer_title: "솔 관세사무소",
        footer_rep: "대표자: 이지홍 | 사업자등록번호: 558-14-02071",
        footer_addr: "주소: 인천 연수구 인천타워대로 301, B동 6층 608호 (송도 센텀하이브)",
        footer_tel_fax: "Tel: 0507-1391-1290 | Fax: 0508-911-1290",
        footer_copy: `&copy; 2021–${new Date().getFullYear()} 솔 관세사무소. All Rights Reserved.`,
        contact_qr_desc: "카카오톡으로 문의하기"
    },
    en: {
        nav_about: "About",
        nav_services: "Services",
        nav_records: "Records",
        nav_location: "Location",
        nav_contact: "Contact",
        nav_blog: "Blog",
        hero_subtitle: "Expert Customs Solution",
        hero_title: "Setting the Standard<br>for Fast and Accurate Customs",
        hero_desc: "Sol Customs offers optimized logistics innovation for your business based on extensive experience and expertise.",
        hero_cta_consult: "Request Consultation",
        hero_cta_blog: "Official Blog",
        about_tag: "About Us",
        about_title: "Your Best Customs Partner<br>Based on Trust",
        about_p1: "At Sol Customs, professional customs attorneys with years of practical experience personally manage all processes.",
        about_p2: "Beyond simple customs brokerage, we support substantial cost reduction and risk management for our clients by analyzing complex customs laws and FTA strategies.",
        about_ceo_name: "Jihong Lee",
        about_ceo_title: "CEO / Customs Attorney",
        feature_consulting: "1:1 Personalized Consulting",
        feature_realtime: "Real-time Customs Progress Sharing",
        services_tag: "Our Services",
        services_title: "Professional Services that Enhance Business Value",
        service1_title: "Import & Export Customs",
        service1_desc: "We maximize logistics efficiency by processing demanding customs procedures quickly and accurately.",
        service2_title: "Duty Drawback",
        service2_desc: "We protect corporate profits by refunding overpaid taxes through professional reviews.",
        service3_title: "FTA Consulting",
        service3_desc: "We help you secure global competitiveness through certificates of origin and FTA agreement strategies.",
        service4_title: "Used Car Export Clearance",
        service4_desc: "From deregistration and export declaration to container loading (shoring), we handle every step of used car exports quickly.",
        service5_title: "Import Requirements & Quarantine",
        service5_desc: "We check and handle product-specific import requirements in advance, including KC safety confirmation and food/plant/animal quarantine.",
        service6_title: "HS Classification",
        service6_desc: "Accurate HS code classification confirms the right duty rate and import requirements, reducing the risk of penalties and clearance delays.",
        other_title: "Other Services",
        other1_title: "Customs Audit Support",
        other1_desc: "Our licensed customs broker supports you through customs audits and post-clearance reviews, from document preparation to explanations.",
        other2_title: "AEO Certification Consulting",
        other2_desc: "We help you build the systems needed to obtain and maintain Authorized Economic Operator (AEO) status.",
        other3_title: "Household Goods Clearance",
        other3_desc: "When moving to or returning to Korea, we review duty-free eligibility and clear your household goods with ease.",
        records_tag: "Track Record",
        records_title: "Sol Customs in Numbers",
        records_stat1: "Export declarations handled in 2025 (value)",
        records_stat2: "Growth in export declarations handled (value) vs. 2024",
        records_stat3: "Growth in declarations vs. 2024",
        records_stat4: "Export declarations handled over 2 years (value)",
        records_chart_title: "Monthly Export Declarations Handled (USD millions)",
        records_table_toggle: "View as table",
        records_note: "* Based on the declared value of export declarations filed by Sol Customs, 2024–2025",
        history_tag: "Import Requirements",
        history_title: "We File Import Requirements Ourselves, Start to Finish",
        history_desc: "From MFDS food import reports to electrical/radio certification checks and plant quarantine, we file directly through UNI-PASS and manage each case until clearance.",
        history_agency1: "MFDS · Imported food report",
        history_agency2: "National Radio Research Agency · Conformity assessment",
        history_agency3: "KTC · Electrical appliance requirement check",
        history_agency4: "Animal and Plant Quarantine Agency · Plant quarantine",
        history_zoom: "Click to enlarge",
        location_tag: "Location",
        location_title: "How to Find Us",
        location_address: "Room 608, 6F, Building B, 301 Incheontower-daero, Yeonsu-gu, Incheon (Songdo Centum Hive)",
        location_desc: "Take Exit 1 at International Business District Station, then come to Room 608 on the 6th floor of Building B, Centum Hive.",
        location_map_btn: "View on Naver Maps",
        contact_tag: "Contact",
        contact_title: "Quick Consultation Request",
        contact_desc: "Please fill out the form below, and our customs attorney will contact you after review.",
        contact_tel: "Tel:",
        contact_fax: "Fax:",
        contact_hours: "<strong>Business Hours:</strong> Weekdays 09:00 - 18:00",
        form_name_label: "Name/Company",
        form_name_placeholder: "Enter your name or company name",
        form_contact_label: "Contact/Email",
        form_contact_placeholder: "Enter your contact information for a response",
        form_message_label: "Message",
        form_message_placeholder: "Please describe your inquiry in detail",
        form_submit: "Send Request",
        footer_title: "SOL CUSTOMS",
        footer_rep: "CEO: Jihong Lee | Business Registration: 558-14-02071",
        footer_addr: "Address: Room 608, 6F, Building B, 301 Incheontower-daero, Yeonsu-gu, Incheon (Songdo Centum Hive)",
        footer_tel_fax: "Tel: +82 507-1391-1290 | Fax: +82 508-911-1290",
        footer_copy: `&copy; 2021–${new Date().getFullYear()} Sol Customs. All Rights Reserved.`,
        contact_qr_desc: "Contact via KakaoTalk"
    }
};

function setLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Update html lang attribute
    document.documentElement.lang = lang;
    
    // Save preference
    localStorage.setItem('preferred-lang', lang);
}

// Language Switcher Event Listeners
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        setLanguage(lang);
    });
});

// Initialize Language
const savedLang = localStorage.getItem('preferred-lang') || 'ko';
setLanguage(savedLang);

// Export Records Chart
const exportData = {
    2024: [2477603, 3573521, 3326623, 3854608, 3884617, 5201258, 6581969, 7682237, 5704610, 7108221, 4885100, 3781506],
    2025: [5203012, 9218092, 5821627, 7910611, 9253645, 5988982, 8341950, 5829170, 10376460, 11267822, 11512809, 3929129]
};

const toMillions = v => `$${(v / 1e6).toFixed(2)}M`;
const growthRate = (prev, cur) => {
    const rate = (cur / prev - 1) * 100;
    return `${rate >= 0 ? '+' : ''}${rate.toFixed(1)}%`;
};

function renderExportChart() {
    const chart = document.getElementById('export-chart');
    const table = document.getElementById('export-table');
    if (!chart || !table) return;

    const max = 12e6;
    const ticks = [0, 3, 6, 9, 12];

    const grid = ticks.map(t =>
        `<div class="grid-line" style="bottom:${t * 1e6 / max * 100}%"><span>${t}</span></div>`
    ).join('');

    const groups = exportData[2024].map((v24, i) => {
        const v25 = exportData[2025][i];
        const month = String(i + 1).padStart(2, '0');
        return `<div class="bar-group">
            <div class="bars">
                <div class="bar y2024" style="height:${v24 / max * 100}%" data-tip="2024.${month} · ${toMillions(v24)}"></div>
                <div class="bar y2025" style="height:${v25 / max * 100}%" data-tip="2025.${month} · ${toMillions(v25)} (${growthRate(v24, v25)})"></div>
            </div>
            <span class="bar-label">${i + 1}</span>
        </div>`;
    }).join('');

    chart.innerHTML = `<div class="plot">${grid}<div class="bar-groups">${groups}</div></div><div class="chart-tooltip"></div>`;

    const tooltip = chart.querySelector('.chart-tooltip');
    chart.querySelectorAll('.bar').forEach(bar => {
        bar.addEventListener('mouseenter', () => {
            tooltip.textContent = bar.dataset.tip;
            const barRect = bar.getBoundingClientRect();
            const chartRect = chart.getBoundingClientRect();
            tooltip.style.left = `${barRect.left - chartRect.left + barRect.width / 2}px`;
            tooltip.style.top = `${barRect.top - chartRect.top}px`;
            tooltip.classList.add('show');
        });
        bar.addEventListener('mouseleave', () => tooltip.classList.remove('show'));
    });

    const rows = exportData[2024].map((v24, i) => {
        const v25 = exportData[2025][i];
        return `<tr><td>${i + 1}</td><td>${toMillions(v24)}</td><td>${toMillions(v25)}</td><td>${growthRate(v24, v25)}</td></tr>`;
    }).join('');
    const sum = arr => arr.reduce((a, b) => a + b, 0);
    const total24 = sum(exportData[2024]);
    const total25 = sum(exportData[2025]);
    table.innerHTML = `<thead><tr><th>월</th><th>2024</th><th>2025</th><th>증감율</th></tr></thead>
        <tbody>${rows}<tr class="total"><td>계</td><td>${toMillions(total24)}</td><td>${toMillions(total25)}</td><td>${growthRate(total24, total25)}</td></tr></tbody>`;
}

renderExportChart();

// Count-up Animation for Stat Tiles
function countUp(el) {
    const target = parseFloat(el.dataset.count);
    const isDecimal = el.dataset.format === 'dec';
    const duration = 1500;
    const start = performance.now();

    function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = isDecimal ? value.toFixed(1) : Math.round(value).toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.stat-value').forEach(countUp);
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.stat-tiles').forEach(el => statObserver.observe(el));

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Fade-in Animation on Scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
