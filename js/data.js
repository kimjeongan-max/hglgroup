/* ==========================================================================
   사이트 내용은 전부 이 파일에서 수정합니다.
   - 멤버 추가: MEMBERS 배열에 한 줄 추가
   - 논문 추가: PUBS 배열 맨 위에 추가 (홈 화면에는 위에서 3개가 자동으로 표시)
   - 사진: images/ 폴더에 파일을 넣고 경로를 적으면 됩니다.
     사진이 없거나 못 불러오면 이니셜/저널 약어가 대신 표시됩니다.
   ========================================================================== */

const LAB = {
  name: "HGL Group",
  ko: "이홍근 교수 연구실",
  sub: "Synthetic Organic Chemistry",
  dept: "Department of Chemistry, Seoul National University",
  address: ["Department of Chemistry 503-620", "Seoul National University", "1 Gwanak-ro, Gwanak-gu, Seoul 08826", "Republic of Korea"],
  email: "hgleee@snu.ac.kr",
  office: "02-880-6651",
  labPhone: "02-880-6815",
  labRoom: "503-606, 629",
  mapUrl: "https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%EB%8C%80%ED%95%99%EA%B5%90%20503%EB%8F%99"
};

const PI = {
  name: "Hong Geun Lee",
  ko: "이홍근",
  title: "Assistant Professor of Chemistry",
  photo: "images/prof_img.png",
  focus: "Using the controlled reactivity of high-energy species to mediate covalent bond formation at sp3-hybridized reaction centers.",
  education: [
    ["2012", "Ph.D., Harvard University, Cambridge, MA (Prof. Matthew Shair)"],
    ["2006", "M.S., Seoul National University"],
    ["2002", "B.S., Seoul National University"]
  ],
  career: [
    ["2017–", "Assistant Professor, Department of Chemistry, Seoul National University"],
    ["2016–2017", "Research Investigator, Bristol-Myers Squibb, New Brunswick, NJ"],
    ["2012–2016", "Postdoctoral Researcher, Massachusetts Institute of Technology (Prof. Stephen L. Buchwald)"]
  ]
};

/* 연구 분야
   - img : 연구 페이지(research.html)에 크게 나오는 그림
   - home: 홈 화면 Research 칸에 작게 나오는 그림 (없으면 img를 그대로 씀)
   그림을 바꾸려면 images/ 폴더에 새 파일(예: research01-new.png)을 넣고 경로만 바꾸면 됩니다.
   가로로 긴 그림(가로:세로 = 2:1 정도)이 가장 잘 맞습니다. */
const RESEARCH = [
  {
    id: "cross-coupling",
    title: "Stereo-controlled cross-coupling of C(sp3)-based reaction partners",
    short: "Stereospecific cross-coupling",
    img: "images/research01.jpg",
    text: "Cross-coupling built on new reactivity of transition-metal catalysts gives convergent access to stereo-enriched C(sp3)-based chemical space — territory that conventional C(sp2) coupling leaves largely unexplored."
  },
  {
    id: "electrochemistry",
    title: "Electrochemical activation of organic compounds",
    short: "Electrochemical activation",
    img: "images/research02.jpg",
    text: "Electrochemical oxidation activates organoboron reagents in a previously unreported way, giving a general route to install a range of heteroatoms at C(sp3) reaction centers. Extension to other bond types is under way."
  },
  {
    id: "radicals",
    title: "Strategic utilization of radical intermediates",
    short: "Radical intermediates",
    img: "images/research03.jpg",
    text: "We generate radical intermediates through atom-transfer and redox processes under tailored conditions, and turn their reactivity into transformations that are hard to reach by polar chemistry."
  },
  {
    id: "natural-products",
    title: "Synthesis of natural products",
    short: "Natural product synthesis",
    img: "images/research04.jpg",
    text: "Our catalytic methods are applied to complex natural products and their analogues, with particular interest in specifically substituted indole alkaloids and type II polyketides."
  }
];

/* prog: 과정 표기 ("Ph.D.", "M.S.", "Integrated M.S.–Ph.D."), edu: 학력 줄. photo가 ""이면 이니셜이 표시됩니다. */
const MEMBERS = [
  { name: "Soo Young Kim",  prog: "Ph.D.", email: "99ksy@snu.ac.kr",      photo: "images/staff/2469385544_ee69964b.png", edu: ["B.S. Chemistry, Seoul National University (2022)", "M.S. in HGL (2022)", "Ph.D. course (2024–)"] },
  { name: "Ju Ho Lee",      prog: "Integrated M.S.–Ph.D.", email: "jhzet12@snu.ac.kr",    photo: "images/staff/2469385544_aa85e71e.png", edu: ["B.S. Chemistry Education, Seoul National University (2022)", "Integrated M.S.–Ph.D. in HGL (2023–)"] },
  { name: "Jung In Kim",    prog: "Integrated M.S.–Ph.D.", email: "jungin2@snu.ac.kr",    photo: "images/staff/2469385544_8fd948b2.jpg", edu: ["B.S. Food and Nutrition, Kyung Hee University (2022)", "Integrated M.S.–Ph.D. in HGL (2023–)"] },
  { name: "Kyeong Do Kim",  prog: "Integrated M.S.–Ph.D.", email: "kkdo99@snu.ac.kr",     photo: "images/staff/2469385544_81675e0a.jpg", edu: ["B.S. Chemistry, Gyeongsang National University (2022)", "Integrated M.S.–Ph.D. in HGL (2024–)"] },
  { name: "Dong Jun Kim",   prog: "Integrated M.S.–Ph.D.", email: "ditbet@snu.ac.kr",     photo: "images/staff/2469385544_67a46174.jpg", edu: ["B.S. Chemistry, Kwangwoon University (2023)", "Integrated M.S.–Ph.D. in HGL (2024–)"] },
  { name: "Nam Hyeon Kwon", prog: "Integrated M.S.–Ph.D.", email: "kwonnam123@snu.ac.kr", photo: "images/staff/2469385544_25544c11.png", edu: ["B.S. Chemistry, Soongsil University (2025)", "Integrated M.S.–Ph.D. in HGL (2025–)"] },
  { name: "Ho Geol Jeong",  prog: "Integrated M.S.–Ph.D.", email: "hogeol@snu.ac.kr",     photo: "images/staff/2469386650_e388657d.jpg", edu: ["B.S. Chemistry, Chungbuk National University (2025)", "Integrated M.S.–Ph.D. in HGL (2025–)"] },
  { name: "Jeong An Kim",   prog: "Integrated M.S.–Ph.D.", email: "kimjeongan@snu.ac.kr", photo: "images/staff/2469385544_4d2424b0.jpg", edu: ["B.S. Chemistry, Sungkyunkwan University (2025)", "Integrated M.S.–Ph.D. in HGL (2025–)"] },
  { name: "Dong Woo Kim",   prog: "Integrated M.S.–Ph.D.", email: "dongwoo5550@snu.ac.kr",photo: "images/staff/2469386650_a38c1266.jpg", edu: ["B.S. Chemistry, Konkuk University (2026)", "Integrated M.S.–Ph.D. in HGL (2026–)"] },
  { name: "Minju Kim",      prog: "Integrated M.S.–Ph.D.", email: "alswn0906@snu.ac.kr",  photo: "images/staff/2469386650_aebbe670.jpg", edu: ["B.S. Chemistry, Sogang University (2026)", "Integrated M.S.–Ph.D. in HGL (2026–)"] },
  { name: "Seungwon Jeon",  prog: "Integrated M.S.–Ph.D.", email: "jsw030702@snu.ac.kr",  photo: "images/staff/2469386650_04f2f64c.jpg", edu: ["B.S. Chemistry, Sogang University (2026)", "Integrated M.S.–Ph.D. in HGL (2026–)"] },
  { name: "Sung Yeop Chung",prog: "Integrated M.S.–Ph.D.", email: "sungyeop914@snu.ac.kr",photo: "images/staff/2469386650_50a8fe8a.jpg", edu: ["B.S. Chemistry, Soongsil University (2026)", "Integrated M.S.–Ph.D. in HGL (2026–)"] },
  { name: "Yu-Na Oh",       prog: "Integrated M.S.–Ph.D.", email: "ynao13@snu.ac.kr", photo: "", edu: ["B.S., Kyung Hee University (2026)", "Integrated M.S.–Ph.D. in HGL (2026–)"] },
  { name: "Seohyun Kim",    prog: "M.S.",  email: "kxxluna@snu.ac.kr",    photo: "images/staff/2469386650_1bb80c06.jpg", edu: ["B.S. Chemistry, Sungshin Women's University (2025)", "M.S. in HGL (2026–)"] }
];

const ALUMNI = [
  { group: "Postdoctoral researchers", people: [
    ["Byeongdo Roh", "Postdoc", "2023.09–2024.08"],
    ["Won Seok Ham", "Postdoc", "2023.04–"]
  ]},
  { group: "Graduate students", people: [
    ["Weonjeong Kim", "Ph.D.", "2017.03–2024.02"],
    ["Su hyun Kim", "M.S.", "2022.03–2024.08"],
    ["Byeongdo Roh", "Ph.D.", "2018.03–2023.08"],
    ["Yu Jin Lee", "Ph.D.", "2018.09–2023.08"],
    ["Yun Seung Nam", "M.S.", "2021.03–2023.08"],
    ["Su Yong Go", "Ph.D.", "2017.09–2023.02"],
    ["Jangwoo Koo", "Ph.D.", "2017.03–2023.02"],
    ["Hyunho Chung", "Ph.D.", "2018.09–2022.08"],
    ["Tae Young Im", "M.S.", "2018.09–2022.08"],
    ["Changhee Kim", "M.S.", "2018.03–2020.08"],
    ["Jeongyun Kim", "M.S.", "2018.03–2020.02"]
  ]},
  { group: "Visiting students", people: [
    ["Boram Han", "Mainz University", "2022.08–2023.02"],
    ["Gisela A. González-Montiel", "Oregon State University", "2022.07–2022.09"],
    ["Finn Moeller", "Mainz University", "2021.08–2022.02"]
  ]}
];

/* area: RESEARCH의 id (연구 페이지의 'Selected papers'에 사용) */
const PUBS = [
  { y: 2026, j: "J. Am. Chem. Soc.", v: "", area: ["electrochemistry"],
    t: "Stereoconservative Heteroatomic Nucleophilic Substitution",
    a: "Soo Young Kim‡, Juho Lee‡, Jacqueline M. Laddusaw, Lusi Borrego-Castaneda, Sunghwan Won, Namhyeon Kwon, Seo Hyun Kim, Seungwon Jeon, Taek Dong Chung*, Paul Ha-Yeon Cheong*, Hong Geun Lee*",
    url: "https://doi.org/10.1021/jacs.6c20752", img: "images/papers/2469386616_ed75f8b1.png" },
  { y: 2026, j: "Org. Chem. Front.", v: "", area: ["cross-coupling"],
    t: "Stereospecific palladium-catalysed defluorinative C(sp3)–C(sp3) cross-coupling of gem-difluorocyclopropanes",
    a: "Jungin Kim‡, Byeongdo Roh‡, Won Seok Ham, Hong Geun Lee*",
    url: "https://doi.org/10.1039/d6qo01589a", img: "images/papers/2469386616_133c9557.png" },
  { y: 2026, j: "Org. Synth.", v: "103, 470", area: ["cross-coupling"],
    t: "Stereospecific Pd-Catalyzed Cross-Coupling of Acyl Chloride and Enantioenriched Benzylic Trifluoroborate Salt",
    a: "Byeongdo Roh, Jungin Kim, Hong Geun Lee*",
    url: "https://doi.org/10.15227/orgsyn.103.0470", img: "images/papers/2469386616_e6a52ff0.png" },
  { y: 2025, j: "Chem. Sci.", v: "", area: ["cross-coupling", "radicals"],
    t: "Employment of a C(sp3)-based nucleophile for photoinduced palladium-catalysed cross-coupling",
    a: "Beom Ho Kim‡, Byeongdo Roh‡, Dong Jun Kim, Hong Geun Lee*",
    url: "https://pubs.rsc.org/en/content/articlelanding/2025/sc/d5sc02325d", img: "images/papers/2469385544_9594dbd0.png" },
  { y: 2025, j: "Org. Lett.", v: "27, 4559–4564", area: [],
    t: "Dual Activation of Organoboron for the Ion-Pair-Mediated Synthesis of Hindered Alkyl Fluorides",
    a: "Soo Young Kim‡, Juho Lee‡, Won Seok Ham, Tae Yeong Im, Su Yong Go, Hong Geun Lee*",
    url: "https://pubs.acs.org/doi/10.1021/acs.orglett.5c01127", img: "images/papers/2469385544_f960c69a.png" },
  { y: 2024, j: "J. Am. Chem. Soc.", v: "146, 22874", area: ["radicals"],
    t: "Halogen Atom Transfer-Induced Homolysis of C–F Bonds by the Excited-State Boryl Radical",
    a: "Jangwoo Koo‡, Weonjeong Kim‡, Byung Hak Jhun, Subin Park, Dayoon Song, Youngmin You*, Hong Geun Lee*",
    url: "https://pubs.acs.org/doi/10.1021/jacs.4c06337", img: "images/papers/2469385544_439ea7e2.png" },
  { y: 2024, j: "Synthesis", v: "56, 2614–2626", area: ["cross-coupling"],
    t: "Stereospecific Palladium-Catalyzed Cross-Coupling of Alkylboron Compounds: A Short Account",
    a: "Byeongdo Roh, Hong Geun Lee*",
    url: "https://www.thieme-connect.com/products/ejournals/abstract/10.1055/s-0042-1751575", img: "images/papers/2469385544_a44672f1.png" },
  { y: 2024, j: "Org. Lett.", v: "26, 198", area: ["electrochemistry"],
    t: "Dual Function of N-Iodosuccinimide for C(sp3)–B Bond Activation",
    a: "Ju Hyun Youn, Su Yong Go, Hyunho Chung, Haeyeon Lee, Taek Dong Chung, Paul Ha-Yeon Cheong*, Hong Geun Lee*",
    url: "https://pubs.acs.org/doi/10.1021/acs.orglett.3c03728", img: "images/papers/2469386650_ca45e55e.png" },
  { y: 2023, j: "Chem. Sci.", v: "14, 7688", area: ["natural-products"],
    t: "Mechanistic duality of indolyl 1,3-heteroatom transposition",
    a: "Yujin Lee, Yun Seung Nam, Soo Young Kim, Jung Eun Ki, Hong Geun Lee*",
    url: "https://pubs.rsc.org/en/content/articlelanding/2023/sc/d3sc00716b", img: "images/papers/2469385544_620b2cc4.png" },
  { y: 2023, j: "J. Am. Chem. Soc.", v: "145, 7075", area: ["cross-coupling"],
    t: "Stereospecific Acylative Suzuki–Miyaura Cross-Coupling: General Access to Optically Active α-Aryl Carbonyl Compounds",
    a: "Byeongdo Roh, Abdikani Omar Farah, Beomsu Kim, Taisiia Feoktistova, Finn Moeller, Kyeong Do Kim, Paul Ha-Yeon Cheong*, Hong Geun Lee*",
    url: "https://pubs.acs.org/doi/10.1021/jacs.3c00637", img: "images/papers/2469385544_5c9ea5a9.png" },
  { y: 2022, j: "J. Am. Chem. Soc.", v: "144, 9149", area: ["electrochemistry"],
    t: "A unified synthetic strategy to introduce heteroatoms via electrochemical functionalization of alkyl organoboron reagents",
    a: "Su Yong Go‡, Hyunho Chung‡, Samuel Jaeho Shin, Sohee An, Ju Hyun Youn, Tae Yeong Im, Ji Yong Kim, Taek Dong Chung*, Hong Geun Lee*",
    url: "https://pubs.acs.org/doi/10.1021/jacs.2c03213", img: "images/papers/2469385544_2c44c069.png" },
  { y: 2022, j: "Chem. Commun.", v: "58, 3767", area: [],
    t: "A tandem process for the synthesis of β-aminoboronic acids from aziridines with haloamine intermediates",
    a: "Subin Park‡, Jangwoo Koo‡, Weonjeong Kim, Hong Geun Lee*",
    url: "https://pubs.rsc.org/en/content/articlelanding/2022/cc/d2cc00808d", img: "images/papers/2469385544_7effc8fb.png" },
  { y: 2021, j: "J. Org. Chem.", v: "86, 17380", area: [],
    t: "Formation of the Tertiary Sulfonamide C(sp3)–N Bond Using Alkyl Boronic Ester via Intramolecular and Intermolecular Copper-Catalyzed Oxidative Cross-Coupling",
    a: "Dong Sun Kim, Hong Geun Lee*",
    url: "https://pubs.acs.org/doi/10.1021/acs.joc.1c01759", img: "images/papers/2469385544_99a38bfd.png" },
  { y: 2021, j: "Chem. Sci.", v: "12, 4119", area: ["radicals", "natural-products"],
    t: "Benzylic C(sp3)–C(sp2) cross-coupling of indoles enabled by oxidative radical generation and nickel catalysis",
    a: "Weonjeong Kim‡, Jangwoo Koo‡, Hong Geun Lee*",
    url: "https://pubs.rsc.org/en/content/articlelanding/2021/sc/d0sc06666d", img: "images/papers/2469385544_dea0ff60.png" },
  { y: 2021, j: "Chem. Sci.", v: "12, 3668", area: ["cross-coupling"],
    t: "Restoration of catalytic activity by the preservation of ligand structure: Cu-catalysed asymmetric conjugate addition with 1,1-diborylmethane",
    a: "Changhee Kim‡, Byeongdo Roh‡, Hong Geun Lee*",
    url: "https://pubs.rsc.org/en/content/articlelanding/2021/sc/d0sc06543a", img: "images/papers/2469385544_fcba5d12.png" },
  { y: 2021, j: "Org. Lett.", v: "23, 1096", area: ["radicals", "natural-products"],
    t: "Modular Counter-Fischer–Indole Synthesis through Radical-Enolate Coupling",
    a: "Hyunho Chung, Jeongyun Kim, Gisela A. González-Montiel, Paul Ha-Yeon Cheong*, Hong Geun Lee*",
    url: "https://pubs.acs.org/doi/10.1021/acs.orglett.1c00003", img: "images/papers/2469385544_5dbaae8b.png" }
];

/* 갤러리: 앨범 하나 = { t: 제목, d: 날짜(없으면 ""), p: [사진 파일들] }
   새 앨범은 맨 위에 추가하고, 사진은 images/gallery/ 에 넣으세요. 첫 사진이 표지가 됩니다. */
const GALLERY = [
  { t: "점심 회식 · 두레미담", d: "2026.03.04", p: ["2469386650_6b614b59.jpg"] },
  { t: "김범호 박사 졸업식", d: "2026.02.25", p: ["2469386650_882e8730.jpg"] },
  { t: "2025년 워크샵", d: "2025", p: ["2469385544_d7a6aa0a.jpg"] },
  { t: "PSRC-11 in Siheung Campus", d: "", p: ["2469385544_46974165.jpg"] },
  { t: "노병도 박사 Farewell", d: "", p: ["2469385544_ed93b5fe.jpg"] },
  { t: "2024 스승의 날", d: "2024", p: ["2469385544_0ab657a1.jpg"] },
  { t: "학부생을 위한 전공분야/연구실 소개 행사", d: "2024", p: ["2469385544_a9064a86.jpg"] },
  { t: "2023년 화학부 체육대회", d: "2023", p: ["2469385544_5ccddb3c.jpg", "2469385544_517a9f33.jpg", "2469385544_02c0b516.jpg", "2469385544_cfef0c18.jpg"] },
  { t: "2023년 8월 졸업", d: "2023.08", p: ["2469385544_349fffd2.jpg", "2469385544_96e24c19.jpg"] },
  { t: "2023년 하계 유기분과회", d: "2023", p: ["2469385544_ba50f599.jpg"] },
  { t: "2023-1 종강 여름 그룹 회식", d: "2023", p: ["2469385544_e3d94c61.jpg", "2469385544_939c5f68.jpg"] },
  { t: "그룹 회식", d: "", p: ["2469385544_2da2152a.jpg"] },
  { t: "최우수박사학위논문상 (고수용 박사)", d: "", p: ["2469385544_7ce1bc14.jpg"] },
  { t: "2023년 2월 졸업", d: "2023.02", p: ["2469385544_1b472cd4.jpg", "2469385544_aa0cf6b3.jpg", "2469385544_32cc7c1a.jpg", "2469385544_a74cedeb.jpg"] },
  { t: "2022 연말 그룹 회식", d: "2022", p: ["2469385544_97c54885.jpg", "2469385544_3f133bb9.jpg"] },
  { t: "그룹 회식", d: "2022.09.14", p: ["2469385544_e0b7d5a7.jpg"] },
  { t: "그룹사진", d: "", p: ["2469385544_0dcb3f7c.jpg"] },
  { t: "2022-1 대한화학회", d: "2022", p: ["2469385544_aceebd9e.jpg"] }
];
