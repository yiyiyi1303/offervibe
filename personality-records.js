// Indexed by the existing profile and photo key. Scores follow OfferVibePersonality.fields.
const personalityRecords = {
  "麻省理工学院": {
    "englishName": "Massachusetts Institute of Technology",
    "country": "美国",
    "rank": 1,
    "category": "Innovators",
    "scores": [
      86,
      43,
      55,
      98,
      100,
      89,
      68,
      62,
      78,
      74,
      69,
      57
    ],
    "evidence": [
      {
        "topic": "UROP",
        "source": "https://nrl.mit.edu/education/urop/",
        "sourceTitle": "UROP – MIT Nuclear Reactor Laboratory",
        "status": "校方资料",
        "fact": "本科生可以进入研究团队工作"
      },
      {
        "topic": "Media Lab",
        "source": "https://www.media.mit.edu/about/lab-faqs/",
        "sourceTitle": "Lab FAQs — MIT Media Lab",
        "status": "校方资料",
        "fact": "媒体实验室把设计、计算与实验放在一起"
      }
    ],
    "motto": {
      "original": "Mens et Manus",
      "meaning": "心智与双手并用",
      "status": "已核实",
      "source": "https://handbook.mit.edu/intro/",
      "title": "Mission Statement | MIT - Massachusetts Institute of Technology"
    },
    "alumnus": {
      "name": "Buzz Aldrin",
      "contribution": "参与阿波罗11号登月",
      "status": "学籍与贡献待逐项复核",
      "source": "https://news.mit.edu/2006/astro-side-1004",
      "title": "MIT logs 40 years of flight | MIT News | Massachusetts Institute of Technology"
    },
    "rationale": "结合UROP与Media Lab，本画像重点刻画技术实践、科学探索。"
  },
  "帝国理工学院": {
    "englishName": "Imperial College London",
    "country": "英国",
    "rank": 2,
    "category": "Innovators",
    "scores": [
      75,
      35,
      54,
      95,
      96,
      84,
      66,
      58,
      79,
      53,
      78,
      41
    ],
    "evidence": [
      {
        "topic": "Enterprise Lab",
        "source": "https://www.imperial.ac.uk/enterprise/about/meet-the-enterprise-team/entrepreneurship-education/",
        "sourceTitle": "Enterprise Lab and entrepreneurship | Administration and support services | Imperial College London",
        "status": "校方资料",
        "fact": "创业支持延伸到学生项目"
      },
      {
        "topic": "Dyson School of Design Engineering",
        "source": "https://www.imperial.ac.uk/events/213110/imperial-dyson-park-royal-design-district-tour-exhibition/",
        "sourceTitle": "Imperial Dyson School of Design Engineering @ Park Royal Design District: Tour + Exhibition | Events | Imperial College London",
        "status": "校方资料",
        "fact": "设计工程把原型设计与工程训练结合"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "Alexander Fleming",
      "contribution": "发现青霉素",
      "status": "学籍与贡献待逐项复核",
      "source": "https://www.imperial.ac.uk/about/history/past-people/",
      "title": "People from Imperial's past | About | Imperial College London"
    },
    "rationale": "结合Enterprise Lab与Dyson School of Design Engineering，本画像重点刻画技术实践、科学探索。"
  },
  "斯坦福大学": {
    "englishName": "Stanford University",
    "country": "美国",
    "rank": 2,
    "category": "Innovators",
    "scores": [
      79,
      58,
      44,
      91,
      94,
      100,
      94,
      78,
      72,
      88,
      81,
      70
    ],
    "evidence": [
      {
        "topic": "StartX",
        "source": "https://sen.stanford.edu/startx",
        "sourceTitle": "StartX | SEN | Stanford Entrepreneurship Network",
        "status": "校方资料",
        "fact": "创业者可以依托校友社群"
      },
      {
        "topic": "d.school",
        "source": "https://events.stanford.edu/department/dschool_hasso_plattner_institute_of_design",
        "sourceTitle": "d.school (Hasso Plattner Institute of Design) - Stanford University",
        "status": "校方资料",
        "fact": "设计教学强调以人为中心的试验"
      }
    ],
    "motto": {
      "original": "Die Luft der Freiheit weht",
      "meaning": "自由之风吹拂",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://facts.stanford.edu/admin-finances",
      "title": "University Administration | Facts"
    },
    "alumnus": {
      "name": "Sally Ride",
      "contribution": "美国首位进入太空的女性",
      "status": "学籍与贡献待逐项复核",
      "source": "https://gender.stanford.edu/news/stanford-renames-buildings-sally-ride-and-carolyn-lewis-attneave",
      "title": "Stanford renames buildings for Sally Ride and Carolyn Lewis Attneave | The Clayman Institute for Gender Research"
    },
    "rationale": "结合StartX与d.school，本画像重点刻画创业创新、技术实践。"
  },
  "牛津大学": {
    "englishName": "University of Oxford",
    "country": "英国",
    "rank": 4,
    "category": "Scholars",
    "scores": [
      94,
      97,
      100,
      77,
      45,
      37,
      48,
      81,
      82,
      67,
      74,
      73
    ],
    "evidence": [
      {
        "topic": "tutorials",
        "source": "https://www.ox.ac.uk/admissions/undergraduate/applying/for-parents-and-families/what-is-learning-at-oxford-like",
        "sourceTitle": "What is learning at Oxford like? | Oxford University",
        "status": "校方资料",
        "fact": "导师课围绕个人论证展开"
      },
      {
        "topic": "Bodleian Libraries",
        "source": "https://www.bodleian.ox.ac.uk/libraries",
        "sourceTitle": "Find a library | Bodleian Libraries",
        "status": "校方资料",
        "fact": "博德利图书馆群保存长期积累的学术资源"
      }
    ],
    "motto": {
      "original": "Dominus illuminatio mea",
      "meaning": "主是我的光",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.oxfordsparks.ox.ac.uk/news/vice-chancellors-oration-2023/",
      "title": "Vice-Chancellor's Oration 2023 - Oxford Sparks"
    },
    "alumnus": {
      "name": "Tim Berners-Lee",
      "contribution": "发明万维网",
      "status": "校方校友或人物资料",
      "source": "https://www.cs.ox.ac.uk/news/1206-full.html",
      "title": "Sir Tim Berners-Lee joins the University of Oxford’s Department of Computer Science"
    },
    "rationale": "结合tutorials与Bodleian Libraries，本画像重点刻画传统认同、人文思辨。"
  },
  "哈佛大学": {
    "englishName": "Harvard University",
    "country": "美国",
    "rank": 5,
    "category": "Scholars",
    "scores": [
      85,
      94,
      95,
      80,
      54,
      65,
      76,
      94,
      93,
      69,
      83,
      70
    ],
    "evidence": [
      {
        "topic": "Institute of Politics",
        "source": "https://iop.harvard.edu/",
        "sourceTitle": "The Institute of Politics at Harvard University | The Institute of Politics at Harvard University",
        "status": "校方资料",
        "fact": "政治研究所连接本科生与公共事务"
      },
      {
        "topic": "General Education",
        "source": "https://gened.college.harvard.edu/",
        "sourceTitle": "Program in General Education – Explore. Expand. Engage.",
        "status": "校方资料",
        "fact": "通识课程要求跨领域理解问题"
      }
    ],
    "motto": {
      "original": "Veritas",
      "meaning": "真理",
      "status": "已核实",
      "source": "https://www.harvard.edu/about/history/shields/",
      "title": "Harvard University Shields"
    },
    "alumnus": {
      "name": "Barack Obama",
      "contribution": "美国前总统",
      "status": "校方校友或人物资料",
      "source": "https://news.harvard.edu/gazette/story/2008/11/obama-joins-list-of-seven-presidents-with-harvard-degrees/",
      "title": "Obama joins list of seven presidents with Harvard degrees — Harvard Gazette"
    },
    "rationale": "结合Institute of Politics与General Education，本画像重点刻画传统认同、人文思辨。"
  },
  "剑桥大学": {
    "englishName": "University of Cambridge",
    "country": "英国",
    "rank": 6,
    "category": "Scholars",
    "scores": [
      99,
      83,
      96,
      96,
      64,
      55,
      47,
      60,
      66,
      64,
      73,
      62
    ],
    "evidence": [
      {
        "topic": "supervisions",
        "source": "https://www.undergraduate.study.cam.ac.uk/supervisions-and-assessment",
        "sourceTitle": "Supervisions and modes of assessment at Cambridge | Undergraduate Study",
        "status": "校方资料",
        "fact": "小组指导课重视推导过程"
      },
      {
        "topic": "Cavendish Laboratory",
        "source": "https://www.cam.ac.uk/affiliations/cavendish-laboratory",
        "sourceTitle": "Cavendish Laboratory | University of Cambridge",
        "status": "校方资料",
        "fact": "卡文迪许实验室承载实验物理传统"
      }
    ],
    "motto": {
      "original": "Hinc lucem et pocula sacra",
      "meaning": "由此获得光明与神圣的知识之杯",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.cam.ac.uk/about-the-university/history/the-coat-of-arms",
      "title": "The coat of arms | University of Cambridge"
    },
    "alumnus": {
      "name": "Charles Darwin",
      "contribution": "提出自然选择学说",
      "status": "学籍与贡献待逐项复核",
      "source": "https://www.christs.cam.ac.uk/sites/default/files/inline-files/exhibition_catalogue_final-updated.pdf#page=4",
      "title": "Penny Price"
    },
    "rationale": "结合supervisions与Cavendish Laboratory，本画像重点刻画理论研究、传统认同。"
  },
  "加州理工学院": {
    "englishName": "California Institute of Technology",
    "country": "美国",
    "rank": 7,
    "category": "Innovators",
    "scores": [
      98,
      33,
      62,
      100,
      87,
      55,
      32,
      48,
      57,
      68,
      59,
      39
    ],
    "evidence": [
      {
        "topic": "Jet Propulsion Laboratory",
        "source": "https://catalog.caltech.edu/current/trustees-administration-faculty/staff-of-instruction-and-research/jet-propulsion-laboratory/",
        "sourceTitle": "Jet Propulsion Laboratory | Caltech Academic Catalog",
        "status": "校方资料",
        "fact": "喷气推进实验室参与行星探测"
      },
      {
        "topic": "SURF",
        "source": "https://www.caltech.edu/campus-life-events/calendar/surf-2026-information-session-off-campus-surfs-4",
        "sourceTitle": "SURF 2026 Information Session | Off-Campus SURFs - www.caltech.edu",
        "status": "校方资料",
        "fact": "本科暑期研究项目提供独立研究机会"
      }
    ],
    "motto": {
      "original": "The truth shall make you free",
      "meaning": "真理将使你自由",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://calteches.library.caltech.edu/180/2/ES21.3.1957.pdf#page=7",
      "title": "## Howard Hughes Fellowships"
    },
    "alumnus": {
      "name": "Kip Thorne",
      "contribution": "研究引力波物理",
      "status": "学籍与贡献待逐项复核",
      "source": "https://commencement.caltech.edu/documents/34808/2026_COMMENCEMENT_BODY_FINALv1.pdf#page=8",
      "title": "# ABOUT THE KEYNOTE SPEAKER"
    },
    "rationale": "结合Jet Propulsion Laboratory与SURF，本画像重点刻画科学探索、理论研究。"
  },
  "苏黎世联邦理工学院": {
    "englishName": "ETH Zurich",
    "country": "瑞士",
    "rank": 8,
    "category": "Innovators",
    "scores": [
      88,
      42,
      65,
      94,
      97,
      75,
      51,
      57,
      72,
      61,
      77,
      48
    ],
    "evidence": [
      {
        "topic": "Student Project House",
        "source": "https://ethz.ch/students/en/studies/student-project-house.html",
        "sourceTitle": "Student Project House – Student portal | ETH Zurich",
        "status": "校方资料",
        "fact": "学生项目空间支持制作原型"
      },
      {
        "topic": "Pioneer Fellowship",
        "source": "https://entrepreneurship.ethz.ch/startups-spinoffs/find-offers-programs-space-grants-for-entrepreneurs/pioneer-fellowship.html",
        "sourceTitle": "ETH Pioneer Fellowship – ETH Entrepreneurship | ETH Zurich",
        "status": "校方资料",
        "fact": "创业奖助帮助研究成果走向应用"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "Albert Einstein",
      "contribution": "创立相对论",
      "status": "学籍与贡献待逐项复核",
      "source": "https://einstein-school.ethz.ch/en/about-us/name-albert-einstein.html",
      "title": "About the namesake Albert Einstein – Albert Einstein School of Public Policy | ETH Zurich"
    },
    "rationale": "结合Student Project House与Pioneer Fellowship，本画像重点刻画技术实践、科学探索。"
  },
  "伦敦大学学院": {
    "englishName": "University College London",
    "country": "英国",
    "rank": 8,
    "category": "Achievers",
    "scores": [
      74,
      83,
      64,
      77,
      67,
      68,
      65,
      79,
      96,
      78,
      95,
      90
    ],
    "evidence": [
      {
        "topic": "Slade School of Fine Art",
        "source": "https://www.ucl.ac.uk/prospective-students/graduate/research-degrees/slade-school-fine-art-mphil-phd",
        "sourceTitle": "Slade School of Fine Art MPhil/PhD | Prospective Students Graduate - UCL – University College London",
        "status": "校方资料",
        "fact": "斯莱德美术学院提供工作室训练"
      },
      {
        "topic": "Grand Challenges",
        "source": "https://www.ucl.ac.uk/research-innovation/grand-challenges",
        "sourceTitle": "UCL Grand Challenges | Research and innovation",
        "status": "校方资料",
        "fact": "跨学科挑战项目聚焦公共问题"
      }
    ],
    "motto": {
      "original": "Cuncti adsint meritaeque expectent praemia palmae",
      "meaning": "让所有人前来，期待应得的荣誉",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.ucl.ac.uk/mathematical-physical-sciences/earth-sciences/department-glance/geology-ucl-brief-history",
      "title": "Geology at UCL: a brief history | Faculty of Mathematical & Physical Sciences"
    },
    "alumnus": {
      "name": "Christopher Nolan",
      "contribution": "电影导演和编剧",
      "status": "学籍与贡献待逐项复核",
      "source": "https://www.ucl.ac.uk/about/our-people/renowned-alumni",
      "title": "Renowned alumni | About UCL"
    },
    "rationale": "结合Slade School of Fine Art与Grand Challenges，本画像重点刻画社会影响、跨文化开放性。"
  },
  "新加坡国立大学": {
    "englishName": "National University of Singapore",
    "country": "新加坡",
    "rank": 10,
    "category": "Achievers",
    "scores": [
      68,
      57,
      44,
      84,
      82,
      88,
      89,
      91,
      87,
      62,
      93,
      54
    ],
    "evidence": [
      {
        "topic": "Overseas Colleges",
        "source": "https://cde.nus.edu.sg/edic/idp/idp-noc/",
        "sourceTitle": "NUS Overseas Colleges – Engineering Design and Innovation Centre",
        "status": "校方资料",
        "fact": "海外学院结合学习与创业实习"
      },
      {
        "topic": "Lee Kuan Yew School of Public Policy",
        "source": "https://lkyspp.nus.edu.sg/",
        "sourceTitle": "Lee Kuan Yew School of Public Policy",
        "status": "校方资料",
        "fact": "公共政策学院研究亚洲治理"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "Tan Eng Chye",
      "contribution": "1985 年获该校数学学士学位，后从事李群表示论研究",
      "source": "https://www.nus.edu.sg/president/biography",
      "status": "已核实"
    },
    "rationale": "结合Overseas Colleges与Lee Kuan Yew School of Public Policy，本画像重点刻画跨文化开放性、领导能力。"
  },
  "香港大学": {
    "englishName": "University of Hong Kong",
    "country": "中国",
    "rank": 11,
    "category": "Achievers",
    "scores": [
      65,
      76,
      76,
      70,
      56,
      66,
      82,
      89,
      91,
      67,
      94,
      65
    ],
    "evidence": [
      {
        "topic": "Faculty of Law",
        "source": "https://www.law.hku.hk/about-us/job-openings/",
        "sourceTitle": "Job Openings | Faculty of Law, The University of Hong Kong",
        "status": "校方资料",
        "fact": "法律教育连接香港社会实践"
      },
      {
        "topic": "Faculty of Dentistry",
        "source": "https://www.hku.hk/en/academics/faculties/dentistry",
        "sourceTitle": "HKU Faculty of Dentistry | The University of Hong Kong (HKU)",
        "status": "校方资料",
        "fact": "牙医学院将临床训练与研究结合"
      }
    ],
    "motto": {
      "original": "明德格物",
      "meaning": "彰明德行，探究事理",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.civil.hku.hk/mingde/naming_logo.html",
      "title": "Project Mingde - Naming and Logo"
    },
    "alumnus": {
      "name": "Sun Yat-sen",
      "contribution": "推动中国近代革命",
      "status": "学籍与贡献待逐项复核",
      "source": "https://www.cpao.hku.hk/media/VC.pdf#page=1",
      "title": "Speech of HKU Vice-Chancellor Professor Lap-Chee Tsui"
    },
    "rationale": "结合Faculty of Law与Faculty of Dentistry，本画像重点刻画跨文化开放性、社会影响。"
  },
  "南洋理工大学": {
    "englishName": "Nanyang Technological University",
    "country": "新加坡",
    "rank": 12,
    "category": "Innovators",
    "scores": [
      72,
      38,
      35,
      94,
      95,
      78,
      62,
      56,
      83,
      55,
      85,
      52
    ],
    "evidence": [
      {
        "topic": "Earth Observatory of Singapore",
        "source": "https://www.ntu.edu.sg/media/docs/default-source/corporate-ntu/hub-news/rapid-land-sinking-is-making-many-coastal-cities-worldwide-vulnerable-to-sea-level-rise-finds-international-group-of-scientists.pdf#page=5",
        "sourceTitle": "**About the Earth Observatory of Singapore**",
        "status": "校方资料",
        "fact": "地球观测研究关注自然灾害"
      },
      {
        "topic": "Lee Kong Chian School of Medicine",
        "source": "https://www.ntu.edu.sg/medicine",
        "sourceTitle": "Lee Kong Chian School of Medicine | NTU Singapore",
        "status": "校方资料",
        "fact": "医学院连接生物科学与临床教育"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "Stefanie Sun",
      "contribution": "歌手与词曲创作者",
      "status": "学籍与贡献待逐项复核",
      "title": "Future-ready Graduates | Undergraduate Admissions | NTU Singapore",
      "source": "https://www.ntu.edu.sg/admissions/undergraduate/why-ntu/future-ready-graduates"
    },
    "rationale": "结合Earth Observatory of Singapore与Lee Kong Chian School of Medicine，本画像重点刻画技术实践、科学探索。"
  },
  "北京大学": {
    "englishName": "Peking University",
    "country": "中国",
    "rank": 13,
    "category": "Scholars",
    "scores": [
      92,
      99,
      91,
      83,
      54,
      47,
      46,
      76,
      87,
      85,
      74,
      68
    ],
    "evidence": [
      {
        "topic": "元培学院",
        "source": "https://bkzs.pku.edu.cn/docs/2026-05/9ca7f304e69d4b56a23aeae3e058a64f.pdf#page=17",
        "sourceTitle": "# 元培学院",
        "status": "校方资料",
        "fact": "元培学院鼓励跨学科选课"
      },
      {
        "topic": "燕京学堂",
        "source": "https://yenching.pku.edu.cn/info/1040/5844.htm",
        "sourceTitle": "北京大学燕京学堂2026级学生名单正式公布-北京大学燕京学堂",
        "status": "校方资料",
        "fact": "燕京学堂从多个学科研究中国"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "屠呦呦",
      "contribution": "研发青蒿素",
      "status": "校方校友或人物资料",
      "source": "https://news.pku.edu.cn/info/7921/2959841.htm",
      "title": "祝贺北京大学校友屠呦呦获2015诺贝尔生理医学奖-北京大学新闻网"
    },
    "rationale": "结合元培学院与燕京学堂，本画像重点刻画人文思辨、理论研究。"
  },
  "清华大学": {
    "englishName": "Tsinghua University",
    "country": "中国",
    "rank": 14,
    "category": "Innovators",
    "scores": [
      78,
      58,
      74,
      89,
      99,
      82,
      62,
      77,
      94,
      50,
      66,
      43
    ],
    "evidence": [
      {
        "topic": "工程物理系",
        "source": "https://www.ep.tsinghua.edu.cn/",
        "sourceTitle": "清华大学工程物理系",
        "status": "校方资料",
        "fact": "工程物理联系基础科学与工程"
      },
      {
        "topic": "基础工业训练中心",
        "source": "https://www.icenter.tsinghua.edu.cn/",
        "sourceTitle": "清华大学基础工业训练中心",
        "status": "校方资料",
        "fact": "工业训练中心强调实际操作"
      }
    ],
    "motto": {
      "original": "自强不息，厚德载物",
      "meaning": "持续自我砥砺，以宽厚德行承担责任",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.tsinghua.edu.cn/info/2030/78813.htm",
      "title": "清华校训的来源与含义-清华大学"
    },
    "alumnus": {
      "name": "Zhu Rongji",
      "contribution": "曾任中国国务院总理",
      "status": "学籍与贡献待逐项复核",
      "title": "Former Premier Zhu Rongji Donates US$100,000 to SEM-Tsinghua University",
      "source": "https://www.tsinghua.edu.cn/en/info/1245/3389.htm"
    },
    "rationale": "结合工程物理系与基础工业训练中心，本画像重点刻画技术实践、社会影响。"
  },
  "宾夕法尼亚大学": {
    "englishName": "University of Pennsylvania",
    "country": "美国",
    "rank": 15,
    "category": "Achievers",
    "scores": [
      65,
      62,
      72,
      65,
      64,
      89,
      100,
      95,
      84,
      72,
      78,
      64
    ],
    "evidence": [
      {
        "topic": "Wharton",
        "source": "https://www.wharton.upenn.edu/",
        "sourceTitle": "The Wharton School of the University of Pennsylvania",
        "status": "校方资料",
        "fact": "沃顿将组织与商业决策作为教学对象"
      },
      {
        "topic": "Netter Center",
        "source": "https://admissions.upenn.edu/student-life/exploring-community/community-engagement/netter-center",
        "sourceTitle": "Netter Center | Penn Admissions",
        "status": "校方资料",
        "fact": "内特中心推动社区合作学习"
      }
    ],
    "motto": {
      "original": "Leges sine moribus vanae",
      "meaning": "缺少德行，法律徒然",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://secretary.upenn.edu/trustees-governance/frequently-asked-questions",
      "title": "Frequently Asked Questions | Office of the University Secretary"
    },
    "alumnus": {
      "name": "John Legend",
      "contribution": "音乐创作与表演",
      "status": "学籍与贡献待逐项复核",
      "source": "https://penntoday.upenn.edu/news/award-winning-musician-humanitarian-and-alumnus-john-legend-speak-penn-s-258th-commencement",
      "title": "John Legend to Speak at Penn’s 258th Commencement | Penn Today"
    },
    "rationale": "结合Wharton与Netter Center，本画像重点刻画商业意识、领导能力。"
  },
  "康奈尔大学": {
    "englishName": "Cornell University",
    "country": "美国",
    "rank": 16,
    "category": "Explorers",
    "scores": [
      69,
      67,
      66,
      81,
      88,
      63,
      53,
      65,
      82,
      93,
      81,
      86
    ],
    "evidence": [
      {
        "topic": "College of Agriculture and Life Sciences",
        "source": "https://www.cce.cornell.edu/",
        "sourceTitle": "Cornell CALS - College of Agriculture and Life Sciences",
        "status": "校方资料",
        "fact": "农业与生命科学连接研究和土地"
      },
      {
        "topic": "College of Human Ecology",
        "source": "https://catalog.cornell.edu/human-ecology/",
        "sourceTitle": "College of Human Ecology | Cornell University",
        "status": "校方资料",
        "fact": "人类生态学把设计与日常生活相连"
      }
    ],
    "motto": {
      "original": "I would found an institution where any person can find instruction in any study.",
      "meaning": "让任何人都能学习任何学科",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://exhibits-prod.library.cornell.edu/presidents/feature/symbols-of-the-university",
      "title": "Symbols of the University | Legacy of Leadership - Online exhibitions across Cornell University Library"
    },
    "alumnus": {
      "name": "Toni Morrison",
      "contribution": "诺贝尔文学奖得主",
      "status": "学籍与贡献待逐项复核",
      "source": "https://as.cornell.edu/news/toni-morrison-be-inducted-womens-hall-fame",
      "title": "Toni Morrison to be inducted into Women’s Hall of Fame"
    },
    "rationale": "结合College of Agriculture and Life Sciences与College of Human Ecology，本画像重点刻画个人自由、技术实践。"
  },
  "耶鲁大学": {
    "englishName": "Yale University",
    "country": "美国",
    "rank": 16,
    "category": "Scholars",
    "scores": [
      82,
      100,
      95,
      64,
      42,
      38,
      47,
      79,
      81,
      87,
      80,
      98
    ],
    "evidence": [
      {
        "topic": "School of Drama",
        "source": "https://provost.yale.edu/sites/default/files/files/Faculty%20Handbook%20July-1-2024.pdf#page=94",
        "sourceTitle": "IX. David Geffen School of Drama",
        "status": "校方资料",
        "fact": "戏剧训练强调创作协作"
      },
      {
        "topic": "Directed Studies",
        "source": "https://directedstudies.yale.edu/",
        "sourceTitle": "Welcome | Directed Studies",
        "status": "校方资料",
        "fact": "定向研读项目把文学、哲学与政治思想并读"
      }
    ],
    "motto": {
      "original": "Lux et Veritas",
      "meaning": "光明与真理",
      "status": "已核实",
      "source": "https://chem.yale.edu/about/mission",
      "title": "YCI 1: Lux et Veritas (Phelps Hall) | New Haven - Yale Inscriptions"
    },
    "alumnus": {
      "name": "Maya Lin",
      "contribution": "设计越战纪念碑",
      "status": "学籍与贡献待逐项复核",
      "source": "https://news.yale.edu/2002/05/30/maya-lin-elected-yale-corporation",
      "title": "Maya Lin Elected to Yale Corporation | Yale News"
    },
    "rationale": "结合School of Drama与Directed Studies，本画像重点刻画人文思辨、艺术与生活体验。"
  },
  "香港中文大学": {
    "englishName": "Chinese University of Hong Kong",
    "country": "中国",
    "rank": 18,
    "category": "Scholars",
    "scores": [
      75,
      95,
      94,
      69,
      48,
      40,
      50,
      65,
      78,
      78,
      94,
      76
    ],
    "evidence": [
      {
        "topic": "书院",
        "source": "https://admission.cuhk.edu.hk/introducing-cuhk/unique-college-system/",
        "sourceTitle": "Unique College System - CUHK Undergraduate Admissions",
        "status": "校方资料",
        "fact": "书院提供跨学科生活社群"
      },
      {
        "topic": "新亚书院",
        "source": "https://www.orientation.cuhk.edu.hk/zh-hans/undergraduates/understanding-colleges/new-asia-college/",
        "sourceTitle": "新亚书院 – CUHK – Orientation",
        "status": "校方资料",
        "fact": "新亚书院延续人文教育传统"
      }
    ],
    "motto": {
      "original": "博文约礼",
      "meaning": "广学文化，以礼自律",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.cuhk.edu.hk/clc/50/penmanship_full.pdf#page=7",
      "title": "Chinese Penmanship Competition script#3"
    },
    "alumnus": {
      "name": "陈德霖",
      "contribution": "参与香港金融管理工作",
      "status": "学籍与贡献待逐项复核",
      "source": "https://www.cpr.cuhk.edu.hk/sc/press/cuhk-holds-92nd-congregation-for-the-conferment-of-degrees/",
      "title": "香港中文大學舉行第九十二屆大會（頒授學位典禮） | 香港中文大学传讯及公共关系处"
    },
    "rationale": "结合书院与新亚书院，本画像重点刻画人文思辨、传统认同。"
  },
  "新南威尔士大学": {
    "englishName": "University of New South Wales",
    "country": "澳大利亚",
    "rank": 19,
    "category": "Achievers",
    "scores": [
      58,
      49,
      42,
      77,
      85,
      92,
      90,
      85,
      88,
      72,
      80,
      58
    ],
    "evidence": [
      {
        "topic": "Founders",
        "source": "https://www.founders.unsw.edu.au/contactile-0",
        "sourceTitle": "Contactile | Founders Program - UNSW Sydney",
        "status": "校方资料",
        "fact": "创业项目帮助学生组建企业"
      },
      {
        "topic": "Social Impact",
        "source": "https://www.unsw.edu.au/study/postgraduate/agsm-mbax-master-of-business-administration-online-social-impact",
        "sourceTitle": "AGSM Master of Business Administration (Social Impact)",
        "status": "校方资料",
        "fact": "社会影响研究关注组织如何回应社会问题"
      }
    ],
    "motto": {
      "original": "Scientia Corde Manu et Mente",
      "meaning": "以心、手与思想求知",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.unsw.edu.au/about-us",
      "title": "About us | UNSW Sydney"
    },
    "alumnus": {
      "name": "Mike Cannon-Brookes",
      "contribution": "联合创办 Atlassian",
      "status": "学籍与贡献待逐项复核",
      "source": "https://www.arc.unsw.edu.au/blitz/read/secret-unsw-students",
      "title": "Secret UNSW Students | Arc UNSW Student Life"
    },
    "rationale": "结合Founders与Social Impact，本画像重点刻画创业创新、商业意识。"
  },
  "约翰斯·霍普金斯大学": {
    "englishName": "Johns Hopkins University",
    "country": "美国",
    "rank": 20,
    "category": "Innovators",
    "scores": [
      85,
      48,
      69,
      99,
      91,
      61,
      38,
      72,
      98,
      52,
      71,
      40
    ],
    "evidence": [
      {
        "topic": "Bloomberg School of Public Health",
        "source": "https://publichealth.jhu.edu/about",
        "sourceTitle": "About | Johns Hopkins | Bloomberg School of Public Health",
        "status": "校方资料",
        "fact": "公共卫生学院研究群体健康"
      },
      {
        "topic": "Applied Physics Laboratory",
        "source": "https://ep.jhu.edu/about/locations-facilities/applied-physics-laboratory/",
        "sourceTitle": "Applied Physics Laboratory | Hopkins EP Online",
        "status": "校方资料",
        "fact": "应用物理实验室开展任务导向的研发"
      }
    ],
    "motto": {
      "original": "Veritas vos liberabit",
      "meaning": "真理将使你自由",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://brand.jhu.edu/visual-identity/university-marks/",
      "title": "University Marks | Johns Hopkins University Brand Guidelines"
    },
    "alumnus": {
      "name": "Rachel Carson",
      "contribution": "推动环境保护写作",
      "status": "学籍与贡献待逐项复核",
      "source": "https://giving.jhu.edu/story/zaitchik-baltimore-weather/",
      "title": "Environmental Impacts in Urban Neighborhoods | Giving to Johns Hopkins"
    },
    "rationale": "结合Bloomberg School of Public Health与Applied Physics Laboratory，本画像重点刻画科学探索、社会影响。"
  },
  "加州大学伯克利分校": {
    "englishName": "University of California, Berkeley",
    "country": "美国",
    "rank": 20,
    "category": "Innovators",
    "scores": [
      87,
      72,
      55,
      96,
      88,
      92,
      69,
      68,
      89,
      94,
      78,
      66
    ],
    "evidence": [
      {
        "topic": "Berkeley Lab",
        "source": "https://begin.berkeley.edu/resources/berkeley-lab/",
        "sourceTitle": "Berkeley Lab - BEGIN",
        "status": "校方资料",
        "fact": "伯克利实验室开展基础科研"
      },
      {
        "topic": "SkyDeck",
        "source": "https://skydeck.berkeley.edu/our_team/",
        "sourceTitle": "Team – Berkeley SKYDECK",
        "status": "校方资料",
        "fact": "SkyDeck 连接创业团队与产业"
      }
    ],
    "motto": {
      "original": "Fiat Lux",
      "meaning": "要有光",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://life.berkeley.edu/berkeleyisms/",
      "title": "Berkeleyisms - Life"
    },
    "alumnus": {
      "name": "Steve Wozniak",
      "contribution": "联合创办苹果公司",
      "status": "校方校友或人物资料",
      "source": "https://engineering.berkeley.edu/steve-wozniak-inventor-and-apple-co-founder/",
      "title": "Steve Wozniak: Inventor and Apple co-founder - Berkeley Engineering"
    },
    "rationale": "结合Berkeley Lab与SkyDeck，本画像重点刻画科学探索、个人自由。"
  },
  "洛桑联邦理工学院": {
    "englishName": "École Polytechnique Fédérale de Lausanne",
    "country": "瑞士",
    "rank": 22,
    "category": "Innovators",
    "scores": [
      77,
      38,
      39,
      91,
      99,
      90,
      65,
      53,
      63,
      73,
      92,
      62
    ],
    "evidence": [
      {
        "topic": "Innovation Park",
        "source": "https://memento.epfl.ch/innovationpark/",
        "sourceTitle": "Memento INNOVATION PARK - EPFL",
        "status": "校方资料",
        "fact": "创新园连接科研团队和企业"
      },
      {
        "topic": "MAKE projects",
        "source": "https://www.epfl.ch/education/educational-initiatives/discovery-learning-program-2/interdisciplinary-projects/",
        "sourceTitle": "MAKE Projects ‒ Educational initiatives ‐ EPFL",
        "status": "校方资料",
        "fact": "学生工程项目重视动手制作"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "Daniel Borel",
      "contribution": "联合创办罗技",
      "status": "学籍与贡献待逐项复核",
      "source": "https://actu.epfl.ch/news/epfl-embarks-on-a-new-approach-to-promoting-talent/",
      "title": "EPFL embarks on a new approach to promoting talented students"
    },
    "rationale": "结合Innovation Park与MAKE projects，本画像重点刻画技术实践、跨文化开放性。"
  },
  "墨尔本大学": {
    "englishName": "University of Melbourne",
    "country": "澳大利亚",
    "rank": 22,
    "category": "Explorers",
    "scores": [
      70,
      77,
      65,
      70,
      55,
      57,
      59,
      67,
      72,
      92,
      91,
      97
    ],
    "evidence": [
      {
        "topic": "Melbourne curriculum",
        "source": "https://stories.unimelb.edu.au/featured/the-melbourne-curriculum-explained",
        "sourceTitle": "The Melbourne curriculum – explained",
        "status": "校方资料",
        "fact": "本科课程为跨领域选课留出空间"
      },
      {
        "topic": "Victorian College of the Arts",
        "source": "https://finearts-music.unimelb.edu.au/about-us/vca",
        "sourceTitle": "Victorian College of the Arts | About | UniMelb",
        "status": "校方资料",
        "fact": "维多利亚艺术学院提供表演与创作训练"
      }
    ],
    "motto": {
      "original": "Postera crescam laude",
      "meaning": "愿我在后世的赞誉中成长",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://about.unimelb.edu.au/leadership-strategy-governance/vision",
      "title": "The University of Melbourne's Motto"
    },
    "alumnus": {
      "name": "Germaine Greer",
      "contribution": "女性主义写作",
      "status": "学籍与贡献待逐项复核",
      "source": "https://archives.library.unimelb.edu.au/nodes/view/61620",
      "title": "Greer, Germaine | University of Melbourne Archives"
    },
    "rationale": "结合Melbourne curriculum与Victorian College of the Arts，本画像重点刻画艺术与生活体验、个人自由。"
  },
  "芝加哥大学": {
    "englishName": "University of Chicago",
    "country": "美国",
    "rank": 24,
    "category": "Scholars",
    "scores": [
      99,
      98,
      84,
      85,
      47,
      38,
      65,
      56,
      69,
      89,
      66,
      53
    ],
    "evidence": [
      {
        "topic": "Core Curriculum",
        "source": "https://college.uchicago.edu/academics/core-curriculum",
        "sourceTitle": "The Core Curriculum | The College | The University of Chicago | The University of Chicago",
        "status": "校方资料",
        "fact": "核心课程跨越多个知识领域"
      },
      {
        "topic": "Great Books",
        "source": "https://college.uchicago.edu/academics/core/humanities-core",
        "sourceTitle": "Humanities Core | The College | The University of Chicago | The University of Chicago",
        "status": "校方资料",
        "fact": "经典文本研读鼓励追问论证"
      }
    ],
    "motto": {
      "original": "Crescat scientia; vita excolatur",
      "meaning": "愿知识增长，生活因之充实",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://125.uchicago.edu/about-anniversary/theme-and-logo/",
      "title": "Theme and Logo | 125th Anniversary"
    },
    "alumnus": {
      "name": "Carl Sagan",
      "contribution": "天文学研究与科学传播",
      "status": "学籍与贡献待逐项复核",
      "source": "https://chronicle.uchicago.edu/000608/sagan.shtml",
      "title": "Astronomy & Astrophysics honors graduate students with Sagan, MacMinn awards"
    },
    "rationale": "结合Core Curriculum与Great Books，本画像重点刻画理论研究、人文思辨。"
  },
  "慕尼黑工业大学": {
    "englishName": "Technical University of Munich",
    "country": "德国",
    "rank": 25,
    "category": "Innovators",
    "scores": [
      71,
      40,
      58,
      86,
      98,
      98,
      80,
      68,
      66,
      61,
      74,
      43
    ],
    "evidence": [
      {
        "topic": "UnternehmerTUM",
        "source": "https://www.tum.de/aktuelles/alle-meldungen/pressemitteilungen/details/unternehmertum-erneut-europas-bestes-start-up-zentrum",
        "sourceTitle": "UnternehmerTUM zum dritten Mal in Folge Europas bestes Start-up-Zentrum - TUM",
        "status": "校方资料",
        "fact": "创业中心支持技术转化"
      },
      {
        "topic": "Munich Institute of Robotics",
        "source": "https://www.mirmi.tum.de/en/mirmi/home/",
        "sourceTitle": "MUNICH INSTITUTE OF ROBOTICS AND MACHINE INTELLIGENCE (MIRMI) - MIRMI-AIM",
        "status": "校方资料",
        "fact": "机器人研究连接智能系统与工程实践"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "Rudolf Diesel",
      "contribution": "开发柴油发动机",
      "status": "校方校友或人物资料",
      "title": "Zeitreise durch das Leben von TUM-Alumnus Rudolf Diesel - TUM",
      "source": "https://www.tum.de/aktuelles/alle-meldungen/pressemitteilungen/details/31185"
    },
    "rationale": "结合UnternehmerTUM与Munich Institute of Robotics，本画像重点刻画技术实践、创业创新。"
  },
  "复旦大学": {
    "englishName": "Fudan University",
    "country": "中国",
    "rank": 26,
    "category": "Scholars",
    "scores": [
      83,
      96,
      87,
      75,
      51,
      49,
      59,
      71,
      84,
      76,
      77,
      68
    ],
    "evidence": [
      {
        "topic": "复旦学院",
        "source": "https://www.fudan.edu.cn/2019/0423/c515a95968/page.htm",
        "sourceTitle": "书院教育",
        "status": "校方资料",
        "fact": "本科书院连接通识教育与学生生活"
      },
      {
        "topic": "哲学学院",
        "source": "https://news.fudan.edu.cn/2024/1016/c596a142560/page.htm",
        "sourceTitle": "〖院系本科教育教学撷英系列〗扎根学术、守护思想、引领时代 ——复旦大学哲学学院本科教育教学",
        "status": "校方资料",
        "fact": "哲学学院延续系统的哲学训练"
      }
    ],
    "motto": {
      "original": "博学而笃志，切问而近思",
      "meaning": "广学立志，恳切发问，从身边深入思考",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.fudan.edu.cn/451/list.htm",
      "title": "复旦标志"
    },
    "alumnus": {
      "name": "邵力子",
      "contribution": "从事新闻与公共事务",
      "status": "学籍与贡献待逐项复核",
      "title": "一人创办三份报纸的校友邵力子 | 你可能不知道的复旦",
      "source": "https://www.fdsm.fudan.edu.cn/nwmba/2017/0131/c248a17156/page.htm"
    },
    "rationale": "结合复旦学院与哲学学院，本画像重点刻画人文思辨、传统认同。"
  },
  "普林斯顿大学": {
    "englishName": "Princeton University",
    "country": "美国",
    "rank": 27,
    "category": "Scholars",
    "scores": [
      100,
      87,
      90,
      95,
      53,
      35,
      39,
      66,
      73,
      80,
      62,
      50
    ],
    "evidence": [
      {
        "topic": "independent work",
        "source": "https://www.cs.princeton.edu/ugrad/independent-work-seminars",
        "sourceTitle": "Independent Work Seminars | CS",
        "status": "校方资料",
        "fact": "本科独立研究强调自行提出问题"
      },
      {
        "topic": "senior thesis",
        "source": "https://politics.princeton.edu/senior-thesis-project-planning-map-and-timeline",
        "sourceTitle": "Senior Thesis Project Planning Map and Timeline | Princeton Politics",
        "status": "校方资料",
        "fact": "毕业论文要求持续推进个人课题"
      }
    ],
    "motto": {
      "original": "Dei sub numine viget",
      "meaning": "在上帝的庇佑下兴盛",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://profile.princeton.edu/princeton-milestones",
      "title": "Princeton Milestones | A Princeton Profile"
    },
    "alumnus": {
      "name": "Alan Turing",
      "contribution": "奠定现代计算理论基础",
      "status": "校方校友或人物资料",
      "source": "https://www.cs.princeton.edu/news/princeton-commissions-portrait-alan-turing-38-update-and-diversify-university-collection",
      "title": "Princeton commissions portrait of Alan Turing *38 to update and diversify University collection | CS"
    },
    "rationale": "结合independent work与senior thesis，本画像重点刻画理论研究、科学探索。"
  },
  "悉尼大学": {
    "englishName": "University of Sydney",
    "country": "澳大利亚",
    "rank": 28,
    "category": "Explorers",
    "scores": [
      61,
      80,
      78,
      64,
      56,
      52,
      54,
      67,
      80,
      86,
      92,
      96
    ],
    "evidence": [
      {
        "topic": "Sydney Conservatorium of Music",
        "source": "https://www.sydney.edu.au/music/about/our-history.html",
        "sourceTitle": "Our history - Sydney Conservatorium of Music",
        "status": "校方资料",
        "fact": "音乐学院连接表演与教学"
      },
      {
        "topic": "Sydney Ideas",
        "source": "https://www.sydney.edu.au/engage/events-sponsorships/sydney-ideas.html",
        "sourceTitle": "Sydney Ideas - The University of Sydney",
        "status": "校方资料",
        "fact": "公共讲座把研究带入城市讨论"
      }
    ],
    "motto": {
      "original": "Sidere mens eadem mutato",
      "meaning": "星空虽异，求知之心如一",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.sydney.edu.au/about-us/our-story/our-motto-and-coat-of-arms.html",
      "title": "Our motto and coat of arms - The University of Sydney"
    },
    "alumnus": {
      "name": "Germaine Greer",
      "contribution": "女性主义写作",
      "status": "学籍与贡献待逐项复核",
      "source": "https://www.sydney.edu.au/arts/industry-and-community/alumni.html",
      "title": "Alumni - The University of Sydney"
    },
    "rationale": "结合Sydney Conservatorium of Music与Sydney Ideas，本画像重点刻画艺术与生活体验、跨文化开放性。"
  },
  "澳大利亚国立大学": {
    "englishName": "Australian National University",
    "country": "澳大利亚",
    "rank": 29,
    "category": "Scholars",
    "scores": [
      92,
      84,
      69,
      92,
      50,
      36,
      34,
      72,
      90,
      72,
      88,
      53
    ],
    "evidence": [
      {
        "topic": "Asia and the Pacific",
        "source": "https://researchportalplus.anu.edu.au/en/organisations/anu-college-of-asia-and-the-pacific/publications/?type=%2Fdk%2Fatira%2Fpure%2Fresearchoutput%2Fresearchoutputtypes%2Fworkingpaper%2Fworkingpaper",
        "sourceTitle": "ANU College of Asia and the Pacific - Research output - The Australian National University",
        "status": "校方资料",
        "fact": "亚太研究连接区域与政策问题"
      },
      {
        "topic": "Mount Stromlo Observatory",
        "source": "https://www.anu.edu.au/about/campuses-facilities/mount-stromlo-observatory",
        "sourceTitle": "Mount Stromlo Observatory | Australian National University",
        "status": "校方资料",
        "fact": "斯特罗姆洛山天文台延续观测传统"
      }
    ],
    "motto": {
      "original": "Naturam primum cognoscere rerum",
      "meaning": "首先认识事物的本质",
      "status": "待核实"
    },
    "alumnus": {
      "name": "Kevin Rudd",
      "contribution": "曾任澳大利亚总理",
      "status": "学籍与贡献待逐项复核",
      "title": "In conversation with Kevin Rudd | Australian National University",
      "source": "https://www.anu.edu.au/events/in-conversation-with-kevin-rudd"
    },
    "rationale": "结合Asia and the Pacific与Mount Stromlo Observatory，本画像重点刻画理论研究、科学探索。"
  },
  "麦吉尔大学": {
    "englishName": "McGill University",
    "country": "加拿大",
    "rank": 30,
    "category": "Explorers",
    "scores": [
      77,
      70,
      73,
      81,
      49,
      43,
      41,
      57,
      65,
      90,
      94,
      88
    ],
    "evidence": [
      {
        "topic": "Schulich School of Music",
        "source": "https://www.mcgill.ca/music/about-us",
        "sourceTitle": "About the Schulich School of Music | Music - McGill University",
        "status": "校方资料",
        "fact": "音乐学院结合研究与演奏"
      },
      {
        "topic": "McGill Outdoors Club",
        "source": "https://www.mcgill.ca/sustainability/engage/sustainability-groups",
        "status": "校方资料",
        "sourceTitle": "Sustainability Student Groups | Sustainability - McGill University",
        "fact": "户外社团组织自然探索"
      }
    ],
    "motto": {
      "original": "Grandescunt aucta labore",
      "meaning": "万物因耕耘而成长",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.mcgill.ca/apb/files/apb/budget_book_2022-2023_-_final.pdf#page=3",
      "title": "# INSTITUTIONAL SETTING"
    },
    "alumnus": {
      "name": "Leonard Cohen",
      "contribution": "诗歌与音乐创作",
      "status": "校方校友或人物资料",
      "source": "https://www.mcgill.ca/newsroom/channels/news/alumnus-leonard-cohen-honoured-prix-du-qu%C3%A9bec-218763",
      "title": "Alumnus Leonard Cohen honoured with Prix du Québec | Newsroom - McGill University"
    },
    "rationale": "结合Schulich School of Music与McGill Outdoors Club，本画像重点刻画跨文化开放性、个人自由。"
  },
  "莫纳什大学": {
    "englishName": "Monash University",
    "country": "澳大利亚",
    "rank": 31,
    "category": "Explorers",
    "scores": [
      54,
      65,
      33,
      76,
      69,
      65,
      59,
      62,
      83,
      82,
      99,
      74
    ],
    "evidence": [
      {
        "topic": "global immersion",
        "source": "https://www.monash.edu/__data/assets/pdf_file/0007/3651127/2025-Arts-undergraduate-faculty-course-guide.pdf#page=5",
        "sourceTitle": "GLOBAL IMMERSION GUARANTEE",
        "status": "校方资料",
        "fact": "海外学习将课程延伸到不同地区"
      },
      {
        "topic": "Monash Indonesia",
        "source": "https://www.monash.edu/indonesia/study/study-abroad/global-intercampus-program-postgraduate",
        "status": "校方资料",
        "sourceTitle": "Global Intercampus Program - Postgraduate - Monash University, Indonesia",
        "fact": "印尼校区提供跨国学习环境"
      }
    ],
    "motto": {
      "original": "Ancora imparo",
      "meaning": "我仍在学习",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.monash.edu/about/who/history/sir-john-monash",
      "title": "About Sir John Monash | Monash University"
    },
    "alumnus": {
      "name": "Tim Flannery",
      "contribution": "环境研究与科普",
      "status": "学籍与贡献待逐项复核",
      "source": "https://www.monash.edu/__data/assets/pdf_file/0004/3482797/Earth-Matters-December-2023-1.pdf#page=6",
      "title": "Earth Matters December 2023"
    },
    "rationale": "结合global immersion与Monash Indonesia，本画像重点刻画跨文化开放性、社会影响。"
  },
  "多伦多大学": {
    "englishName": "University of Toronto",
    "country": "加拿大",
    "rank": 32,
    "category": "Explorers",
    "scores": [
      86,
      78,
      72,
      83,
      58,
      61,
      57,
      65,
      78,
      88,
      97,
      80
    ],
    "evidence": [
      {
        "topic": "college system",
        "source": "https://stmikes.utoronto.ca/academics/st-michaels-college/the-college-system",
        "sourceTitle": "The College System - University of St. Michael's College",
        "status": "校方资料",
        "fact": "学院制提供小规模社群"
      },
      {
        "topic": "Hart House",
        "source": "https://defygravitycampaign.utoronto.ca/initiatives/enhance-programming-and-spaces-at-hart-house/",
        "sourceTitle": "Enhance programming and spaces at Hart House - Defy Gravity Campaign",
        "status": "校方资料",
        "fact": "Hart House 将艺术与校园生活结合"
      }
    ],
    "motto": {
      "original": "Velut arbor aevo",
      "meaning": "如树随岁月成长",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.registrar.utoronto.ca/convocation/history-tradition/",
      "title": "Convocation History and Tradition - University Registrar's Office"
    },
    "alumnus": {
      "name": "Margaret Atwood",
      "contribution": "小说与诗歌创作",
      "status": "校方校友或人物资料",
      "source": "https://alumni.utoronto.ca/news/featured-alumni/margaret-atwood",
      "title": "Margaret Atwood | University of Toronto Alumni"
    },
    "rationale": "结合college system与Hart House，本画像重点刻画跨文化开放性、个人自由。"
  },
  "香港科技大学": {
    "englishName": "Hong Kong University of Science and Technology",
    "country": "中国",
    "rank": 33,
    "category": "Innovators",
    "scores": [
      74,
      33,
      28,
      90,
      95,
      98,
      85,
      66,
      61,
      67,
      88,
      40
    ],
    "evidence": [
      {
        "topic": "Entrepreneurship Center",
        "source": "https://ec.hkust.edu.hk/events/cigna-healthcare-x-ja-healthnext-challenge-202627",
        "sourceTitle": "Cigna Healthcare x JA HealthNext Challenge 2026/27 | Entrepreneurship Center - The Hong Kong University of Science and Technology",
        "status": "校方资料",
        "fact": "创业中心支持学生实践"
      },
      {
        "topic": "Robotics Institute",
        "source": "https://ri.hkust.edu.hk/index.php/",
        "sourceTitle": "Home | Robotics Institute - The Hong Kong University of Science and Technology",
        "status": "校方资料",
        "fact": "机器人研究汇集多个工程方向"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "Frank Wang",
      "contribution": "创办大疆",
      "status": "学籍与贡献待逐项复核",
      "source": "https://hkust.edu.hk/news/making-impossible-possible",
      "title": "Making the Impossible Possible | HKUST"
    },
    "rationale": "结合Entrepreneurship Center与Robotics Institute，本画像重点刻画创业创新、技术实践。"
  },
  "巴黎文理研究大学": {
    "englishName": "Paris Sciences et Lettres University",
    "country": "法国",
    "rank": 34,
    "category": "Scholars",
    "scores": [
      96,
      91,
      84,
      94,
      61,
      48,
      37,
      49,
      63,
      81,
      77,
      96
    ],
    "evidence": [
      {
        "topic": "ENS",
        "source": "https://www.ens.psl.eu/",
        "sourceTitle": "Accueil | ENS",
        "status": "校方资料",
        "fact": "巴黎高师延续基础研究传统"
      },
      {
        "topic": "Conservatoire",
        "source": "https://cnsad.psl.eu/la-newsletter-du-conservatoire",
        "sourceTitle": "La newsletter du conservatoire - Conservatoire National Supérieur d'Art Dramatique",
        "status": "校方资料",
        "fact": "成员院校的表演艺术教育把创作带入研究共同体"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "Louis Pasteur",
      "contribution": "微生物学研究（成员校巴黎高师）",
      "status": "学籍与贡献待逐项复核",
      "title": "Louis Pasteur à l’ENS : rencontre entre chimie et biologie | ENS",
      "source": "https://www.ens.psl.eu/en/node/7587"
    },
    "rationale": "结合ENS与Conservatoire，本画像重点刻画理论研究、艺术与生活体验。"
  },
  "爱丁堡大学": {
    "englishName": "University of Edinburgh",
    "country": "英国",
    "rank": 35,
    "category": "Scholars",
    "scores": [
      86,
      97,
      90,
      83,
      56,
      46,
      42,
      63,
      78,
      81,
      84,
      89
    ],
    "evidence": [
      {
        "topic": "Scottish Enlightenment",
        "source": "https://hca.ed.ac.uk/research/research-projects/archive/ancients-moderns-scottish-enlightenment",
        "sourceTitle": "Ancients & Moderns in Scottish Enlightenment | School of History, Classics & Archaeology | History Classics and Archaeology",
        "status": "校方资料",
        "fact": "大学与苏格兰启蒙传统相连"
      },
      {
        "topic": "Edinburgh College of Art",
        "source": "https://www.eca.ed.ac.uk/contact-us",
        "sourceTitle": "Contact us | Edinburgh College of Art",
        "status": "校方资料",
        "fact": "艺术学院将设计和艺术纳入大学教育"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "Charles Darwin",
      "contribution": "提出自然选择学说",
      "status": "学籍与贡献待逐项复核",
      "source": "https://biology.ed.ac.uk/about/notable-alumni",
      "title": "Notable alumni | Biological Sciences | Biology"
    },
    "rationale": "结合Scottish Enlightenment与Edinburgh College of Art，本画像重点刻画人文思辨、传统认同。"
  },
  "上海交通大学": {
    "englishName": "Shanghai Jiao Tong University",
    "country": "中国",
    "rank": 36,
    "category": "Innovators",
    "scores": [
      71,
      45,
      65,
      87,
      99,
      71,
      55,
      70,
      86,
      50,
      76,
      37
    ],
    "evidence": [
      {
        "topic": "船舶海洋",
        "source": "https://naoce.sjtu.edu.cn/active/search/p1.html?search_keywords=%E5%90%8D%E5%8D%95",
        "sourceTitle": "上海交通大学船舶海洋与建筑工程学院",
        "status": "校方资料",
        "fact": "船舶与海洋工程面向大型工程系统"
      },
      {
        "topic": "密西根学院",
        "source": "https://gc.sjtu.edu.cn/wp-content/uploads/formidable/2/2020%E5%AF%86%E8%A5%BF%E6%A0%B9%E5%AD%A6%E9%99%A2%E6%9C%AC%E7%A7%91%E6%8B%9B%E7%94%9F%E8%AF%B4%E6%98%8E%E5%86%8C.pdf#page=10",
        "sourceTitle": "终稿-招生手册_724--",
        "status": "校方资料",
        "fact": "国际联合工程教育推动跨文化协作"
      }
    ],
    "motto": {
      "original": "饮水思源，爱国荣校",
      "meaning": "铭记来处，服务国家与学校",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://plan.sjtu.edu.cn/info/1008/2535.htm",
      "title": "上海交通大学章程（2024）-规划发展处 - 上海交通大学"
    },
    "alumnus": {
      "name": "钱学森",
      "contribution": "参与中国航天事业建设",
      "status": "学籍与贡献待逐项复核",
      "source": "https://museum.sjtu.edu.cn/info/1085/1523.htm",
      "title": "钱学森-上海交通大学校史博物馆"
    },
    "rationale": "结合船舶海洋与密西根学院，本画像重点刻画技术实践、科学探索。"
  },
  "伦敦国王学院": {
    "englishName": "King's College London",
    "country": "英国",
    "rank": 37,
    "category": "Achievers",
    "scores": [
      66,
      79,
      80,
      76,
      63,
      41,
      47,
      88,
      98,
      61,
      85,
      64
    ],
    "evidence": [
      {
        "topic": "Policy Institute",
        "source": "https://www.kcl.ac.uk/policy-institute?view=current",
        "sourceTitle": "The Policy Institute | King’s College London",
        "status": "校方资料",
        "fact": "政策研究连接学者与决策者"
      },
      {
        "topic": "King's Health Partners",
        "source": "https://www.kcl.ac.uk/ioppn/our-connections/kings-health-partners",
        "sourceTitle": "King's Health Partners | Institute of Psychiatry, Psychology & Neuroscience | King’s College London",
        "status": "校方资料",
        "fact": "健康合作网络整合教学、研究与临床"
      }
    ],
    "motto": {
      "original": "Sancte et Sapienter",
      "meaning": "以圣洁与智慧行事",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.kcl.ac.uk/dean/office-of-the-dean/why",
      "title": "Why King's has a Dean | Dean's Office | King’s College London"
    },
    "alumnus": {
      "name": "Desmond Tutu",
      "contribution": "推动南非反种族隔离运动",
      "status": "学籍与贡献待逐项复核",
      "title": "Strand campus tour accessible script | King's College London",
      "source": "https://www.kcl.ac.uk/study/campus-tours/strand-campus-tour-accessible-script"
    },
    "rationale": "结合Policy Institute与King's Health Partners，本画像重点刻画社会影响、领导能力。"
  },
  "首尔大学": {
    "englishName": "Seoul National University",
    "country": "韩国",
    "rank": 38,
    "category": "Achievers",
    "scores": [
      79,
      72,
      70,
      79,
      70,
      61,
      71,
      97,
      92,
      56,
      73,
      52
    ],
    "evidence": [
      {
        "topic": "Graduate School of Public Administration",
        "source": "https://gspa.snu.ac.kr/en/",
        "sourceTitle": "Seoul National University | Graduate School of Public Administration(GSPA)",
        "status": "校方资料",
        "fact": "公共行政教育培养治理能力"
      },
      {
        "topic": "Graduate School of International Studies",
        "source": "https://gsis.snu.ac.kr/",
        "status": "校方资料",
        "sourceTitle": "서울대학교 국제대학원 home - SNU GSIS",
        "fact": "国际研究教育关注跨境政策"
      }
    ],
    "motto": {
      "original": "Veritas lux mea",
      "meaning": "真理是我的光",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://en-cdn.snu.ac.kr/about/symbol/ui",
      "title": "Identity - University Symbols - About SNU - Seoul National University"
    },
    "alumnus": {
      "name": "Ban Ki-moon",
      "contribution": "前联合国秘书长",
      "status": "学籍与贡献待逐项复核",
      "source": "https://newen.snu.ac.kr/snunow/snu_media/news?bbsidx=71702&md=v",
      "title": "Address by UN Secretary-General Ban Ki-moon on Receiving an Honorary Doctorate Degree from Seoul National University - News - SNU NOW - Seoul National University"
    },
    "rationale": "结合Graduate School of Public Administration与Graduate School of International Studies，本画像重点刻画领导能力、社会影响。"
  },
  "东京大学": {
    "englishName": "University of Tokyo",
    "country": "日本",
    "rank": 39,
    "category": "Scholars",
    "scores": [
      95,
      81,
      88,
      96,
      70,
      45,
      44,
      67,
      77,
      60,
      72,
      54
    ],
    "evidence": [
      {
        "topic": "Kavli IPMU",
        "source": "https://utf.u-tokyo.ac.jp/project/pjt06",
        "sourceTitle": "日本発アインシュタイン：カブリ数物連携宇宙研究機構（Kavli IPMU） | 東京大学基金",
        "status": "校方资料",
        "fact": "数物合作研究跨越数学与宇宙学"
      },
      {
        "topic": "College of Arts and Sciences",
        "source": "https://www.u-tokyo.ac.jp/en/academics/cas.html",
        "sourceTitle": "College of Arts and Sciences | The University of Tokyo",
        "status": "校方资料",
        "fact": "教养学部强调广泛的基础训练"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "Yasunari Kawabata",
      "contribution": "诺贝尔文学奖得主",
      "status": "学籍与贡献待逐项复核",
      "source": "https://www.u-tokyo.ac.jp/en/whyutokyo/indpt_utokyo_nobel_017.html",
      "title": "UTokyo and the Nobel Prize: A Look Back at the Achievements of Our Alumni Nobel Laureates, in their Own Words | The University of Tokyo"
    },
    "rationale": "结合Kavli IPMU与College of Arts and Sciences，本画像重点刻画科学探索、理论研究。"
  },
  "曼彻斯特大学": {
    "englishName": "University of Manchester",
    "country": "英国",
    "rank": 40,
    "category": "Explorers",
    "scores": [
      68,
      73,
      62,
      82,
      77,
      51,
      50,
      65,
      96,
      82,
      89,
      93
    ],
    "evidence": [
      {
        "topic": "social responsibility",
        "source": "https://www.manchester.ac.uk/about/social-responsibility/",
        "sourceTitle": "Social responsibility at The University of Manchester",
        "status": "校方资料",
        "fact": "社会责任是大学工作的一部分"
      },
      {
        "topic": "Whitworth",
        "source": "https://www.whitworth.manchester.ac.uk/about/",
        "sourceTitle": "About ｜ the Whitworth",
        "status": "校方资料",
        "fact": "惠特沃思美术馆连接校园和城市"
      }
    ],
    "motto": {
      "original": "Cognitio, sapientia, humanitas",
      "meaning": "知识、智慧与人文精神",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://documents.manchester.ac.uk/display.aspx?DocID=25548#page=6",
      "title": "Layout 1"
    },
    "alumnus": {
      "name": "Benedict Cumberbatch",
      "contribution": "舞台与影视表演",
      "status": "学籍与贡献待逐项复核",
      "source": "https://www.manchester.ac.uk/about/bicentenary/bicentenary-way/",
      "title": "Bicentenary Way | The University of Manchester"
    },
    "rationale": "结合social responsibility与Whitworth，本画像重点刻画社会影响、艺术与生活体验。"
  },
  "昆士兰大学": {
    "englishName": "University of Queensland",
    "country": "澳大利亚",
    "rank": 40,
    "category": "Explorers",
    "scores": [
      61,
      55,
      43,
      94,
      72,
      50,
      43,
      56,
      82,
      86,
      77,
      89
    ],
    "evidence": [
      {
        "topic": "Heron Island Research Station",
        "source": "https://heron-island.research.uq.edu.au/",
        "sourceTitle": "Heron Island Research Station - University of Queensland",
        "status": "校方资料",
        "fact": "海岛研究站支持野外生态研究"
      },
      {
        "topic": "Art Museum",
        "source": "https://art-museum.uq.edu.au/node/4098",
        "sourceTitle": "SUNA (Middle Ground) - Art Museum - University of Queensland",
        "status": "校方资料",
        "fact": "校园美术馆提供艺术体验"
      }
    ],
    "motto": {
      "original": "Scientia ac Labore",
      "meaning": "以知识与勤勉",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://about.uq.edu.au/profile-rankings",
      "title": "Profile and rankings | UQ"
    },
    "alumnus": {
      "name": "Peter Doherty",
      "contribution": "免疫学研究",
      "status": "学籍与贡献待逐项复核",
      "source": "https://stories.uq.edu.au/celebrating-90-years-of-uq-veterinary-science/index.html",
      "title": "Celebrating 90 years of UQ Veterinary Science"
    },
    "rationale": "结合Heron Island Research Station与Art Museum，本画像重点刻画科学探索、艺术与生活体验。"
  },
  "延世大学": {
    "englishName": "Yonsei University",
    "country": "韩国",
    "rank": 42,
    "category": "Achievers",
    "scores": [
      59,
      70,
      70,
      68,
      57,
      61,
      77,
      85,
      92,
      72,
      97,
      63
    ],
    "evidence": [
      {
        "topic": "Underwood International College",
        "source": "https://uic.yonsei.ac.kr/main/about.php?mid=m01_01_01",
        "sourceTitle": "ABOUT - Underwood International College",
        "status": "校方资料",
        "fact": "国际学院以跨学科课程连接不同背景的学生"
      },
      {
        "topic": "Severance",
        "source": "https://www.yonsei.ac.kr/en_sc/1771/subview.do",
        "sourceTitle": "History of Yonsei | Yonhi·Severance",
        "status": "校方资料",
        "fact": "医院传统连接教育和公共健康"
      }
    ],
    "motto": {
      "original": "The truth will set you free",
      "meaning": "真理将使你自由",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.yonsei.ac.kr/en_sc/1764/subview.do",
      "title": "YONSEI University, Seoul, Korea | About Yonsei | Yonsei Vision | Spirit & Philosophy"
    },
    "alumnus": {
      "name": "Bong Joon-ho",
      "contribution": "电影导演",
      "status": "学籍与贡献待逐项复核",
      "source": "https://about.yonsei.ac.kr/img/Profile_eng.pdf#page=16",
      "title": "The Power of Yonsei’s Century-Long Legacy"
    },
    "rationale": "结合Underwood International College与Severance，本画像重点刻画跨文化开放性、社会影响。"
  },
  "哥伦比亚大学": {
    "englishName": "Columbia University",
    "country": "美国",
    "rank": 43,
    "category": "Achievers",
    "scores": [
      82,
      96,
      86,
      68,
      46,
      53,
      72,
      90,
      96,
      75,
      93,
      83
    ],
    "evidence": [
      {
        "topic": "Core Curriculum",
        "source": "https://www.college.columbia.edu/sites/default/files/columbia_college_bulletin_2024_-_2025.pdf#page=92",
        "sourceTitle": "Columbia College Bulletin 2024 - 2025",
        "status": "校方资料",
        "fact": "核心课程围绕文本和讨论展开"
      },
      {
        "topic": "School of International and Public Affairs",
        "source": "https://www.sipa.columbia.edu/",
        "sourceTitle": "Columbia SIPA | School of International and Public Affairs",
        "status": "校方资料",
        "fact": "国际与公共事务学院强调政策实践"
      }
    ],
    "motto": {
      "original": "In lumine tuo videbimus lumen",
      "meaning": "在你的光中得见光明",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.columbia.edu/cu/identityguidelines/identity1.html",
      "title": "Columbia University Web & Identity Guidelines :: History of the University Identity"
    },
    "alumnus": {
      "name": "Barack Obama",
      "contribution": "美国前总统",
      "status": "已核实",
      "source": "https://www.columbia.edu/content/university-history",
      "title": "President Barack Obama to Speak at Barnard College Commencement | Columbia News"
    },
    "rationale": "结合Core Curriculum与School of International and Public Affairs，本画像重点刻画人文思辨、社会影响。"
  },
  "巴黎综合理工学院联盟": {
    "englishName": "Polytechnic Institute of Paris",
    "country": "法国",
    "rank": 43,
    "category": "Innovators",
    "scores": [
      95,
      38,
      82,
      94,
      92,
      67,
      48,
      73,
      63,
      45,
      72,
      34
    ],
    "evidence": [
      {
        "topic": "École Polytechnique",
        "source": "https://researchportal.ip-paris.fr/fr/organisations/%C3%A9cole-polytechnique/",
        "sourceTitle": "École Polytechnique - Institut Polytechnique de Paris",
        "status": "校方资料",
        "fact": "综合理工成员校强调数学和科学基础"
      },
      {
        "topic": "Télécom Paris",
        "source": "https://researchportal.ip-paris.fr/fr/organisations/t%C3%A9l%C3%A9com-paris/",
        "sourceTitle": "Télécom Paris - Institut Polytechnique de Paris",
        "status": "校方资料",
        "fact": "电信工程成员校侧重数字技术"
      }
    ],
    "motto": {
      "original": null,
      "meaning": null,
      "status": "待核实"
    },
    "alumnus": {
      "name": "Henri Poincaré",
      "contribution": "数学与天体力学研究（成员校 École Polytechnique）",
      "status": "学籍与贡献待逐项复核",
      "title": "La bibliothèque enrichit son fonds ancien - Bibliothèque Centrale",
      "source": "https://www.polytechnique.edu/bibliotheque/actualites/la-bibliotheque-enrichit-son-fonds-ancien"
    },
    "rationale": "结合École Polytechnique与Télécom Paris，本画像重点刻画理论研究、科学探索。"
  },
  "西北大学": {
    "englishName": "Northwestern University",
    "country": "美国",
    "rank": 45,
    "category": "Achievers",
    "scores": [
      62,
      69,
      53,
      66,
      59,
      80,
      96,
      94,
      78,
      76,
      75,
      88
    ],
    "evidence": [
      {
        "topic": "Medill",
        "source": "https://www.medill.northwestern.edu/",
        "sourceTitle": "Medill - Northwestern University",
        "status": "校方资料",
        "fact": "麦迪尔学院训练新闻传播能力"
      },
      {
        "topic": "Kellogg",
        "source": "https://www.kellogg.northwestern.edu/-/media/images/kellogg-magazine/2025-spring-summer/kellogg-magazine-summer2025.pdf%3Frev%3D7669b67eeb884e98b0a496731b548968%26sc_lang%3Den%26hash%3DF0B64AC3E28D9935578DE7B3E9C1C14D#page=4",
        "sourceTitle": "**Kellogg",
        "status": "校方资料",
        "fact": "凯洛格学院关注管理与组织领导"
      }
    ],
    "motto": {
      "original": "Quaecumque sunt vera",
      "meaning": "凡真实之事",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://findingaids.library.northwestern.edu/repositories/6/archival_objects/799962",
      "title": "Northwestern Seal and Motto, circa 1950s-1960s | Archival and Manuscript Collections"
    },
    "alumnus": {
      "name": "George R. R. Martin",
      "contribution": "小说创作",
      "status": "校方校友或人物资料",
      "title": "George R. R. Martin - Medill - Northwestern University",
      "source": "https://www.medill.northwestern.edu/about-us/awards/hall-of-achievement/george-r-r-martin.html"
    },
    "rationale": "结合Medill与Kellogg，本画像重点刻画商业意识、领导能力。"
  },
  "不列颠哥伦比亚大学": {
    "englishName": "University of British Columbia",
    "country": "加拿大",
    "rank": 45,
    "category": "Explorers",
    "scores": [
      65,
      79,
      48,
      81,
      55,
      48,
      42,
      61,
      86,
      91,
      97,
      92
    ],
    "evidence": [
      {
        "topic": "Museum of Anthropology",
        "source": "https://moa.ubc.ca/",
        "sourceTitle": "Home - Museum of Anthropology at UBC",
        "status": "校方资料",
        "fact": "人类学博物馆连接文化与公共教育"
      },
      {
        "topic": "Botanical Garden",
        "source": "https://botanicalgarden.ubc.ca/visit/",
        "sourceTitle": "Plan Your Visit | UBC Botanical Garden",
        "status": "校方资料",
        "fact": "植物园提供在地自然观察"
      }
    ],
    "motto": {
      "original": "Tuum Est",
      "meaning": "这取决于你",
      "status": "已核实",
      "source": "https://graduation.ok.ubc.ca/about/history-and-traditions/mace/",
      "title": "UBC Brand Wheel"
    },
    "alumnus": {
      "name": "Kim Campbell",
      "contribution": "曾任加拿大总理",
      "status": "学籍与贡献待逐项复核",
      "title": "What have UBC graduates gone on to do? | UBC life blog | UBC | Undergraduate Programs and Admissions",
      "source": "https://you.ubc.ca/ubc-life/blog/what-have-ubc-graduates-gone-on-to-do/"
    },
    "rationale": "结合Museum of Anthropology与Botanical Garden，本画像重点刻画跨文化开放性、艺术与生活体验。"
  },
  "浙江大学": {
    "englishName": "Zhejiang University",
    "country": "中国",
    "rank": 47,
    "category": "Innovators",
    "scores": [
      80,
      51,
      59,
      91,
      96,
      85,
      65,
      62,
      77,
      61,
      70,
      47
    ],
    "evidence": [
      {
        "topic": "竺可桢学院",
        "source": "https://zdzsc.zju.edu.cn/zkzxy_91507/list.htm",
        "sourceTitle": "竺可桢学院",
        "status": "校方资料",
        "fact": "竺可桢学院支持跨学科培养"
      },
      {
        "topic": "工程师学院",
        "source": "https://pi.zju.edu.cn/_web/main.psp",
        "sourceTitle": "浙江大学工程师学院",
        "status": "校方资料",
        "fact": "工程师学院重视产学合作"
      }
    ],
    "motto": {
      "original": "求是创新",
      "meaning": "追求真实，开拓创新",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.zju.edu.cn/english/mission_vision/list.htm",
      "title": "Vision & Mission"
    },
    "alumnus": {
      "name": "陈薇",
      "contribution": "疫苗与生物防护研究",
      "status": "学籍与贡献待逐项复核",
      "title": "浙大报刊",
      "source": "https://zdjy.zju.edu.cn/review/toReview?dbID=23&dbName=ZHEJIANGDAXUEBAO&sysID=33379"
    },
    "rationale": "结合竺可桢学院与工程师学院，本画像重点刻画技术实践、科学探索。"
  },
  "代尔夫特理工大学": {
    "englishName": "Delft University of Technology",
    "country": "荷兰",
    "rank": 48,
    "category": "Innovators",
    "scores": [
      73,
      42,
      50,
      87,
      100,
      76,
      54,
      59,
      79,
      77,
      82,
      81
    ],
    "evidence": [
      {
        "topic": "Dream Hall",
        "source": "https://www.tudelft.nl/dreamhall",
        "sourceTitle": "TU Delft | Dream Hall",
        "status": "校方资料",
        "fact": "学生团队在制作空间开发原型"
      },
      {
        "topic": "Aerospace Engineering",
        "source": "https://www.tudelft.nl/onderwijs/opleidingen/bachelors/ae/bsc-aerospace-engineering/from-application-to-enrolment/selection-procedure",
        "sourceTitle": "Selection Procedure Aerospace Engineering – TU Delft",
        "status": "校方资料",
        "fact": "航空航天教育将设计和工程验证结合"
      }
    ],
    "motto": {
      "original": "Challenge the future",
      "meaning": "挑战未来",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://delftxdownloads.tudelft.nl/aero/Week02/AE1110x-4b-slides.pdf#page=1",
      "title": "# Navigation & Instruments"
    },
    "alumnus": {
      "name": "Jaap Haartsen",
      "contribution": "参与开发蓝牙技术",
      "status": "学籍与贡献待逐项复核",
      "title": "Verhalen achter de innovatie: acht TU Delft-alumni op de vernieuwde Collection Wall",
      "source": "https://www.tudelft.nl/community/alumni/verhalen-achter-de-innovatie-acht-tu-delft-alumni-op-de-vernieuwde-collection-wall"
    },
    "rationale": "结合Dream Hall与Aerospace Engineering，本画像重点刻画技术实践、科学探索。"
  },
  "加州大学洛杉矶分校": {
    "englishName": "University of California, Los Angeles",
    "country": "美国",
    "rank": 49,
    "category": "Explorers",
    "scores": [
      55,
      74,
      39,
      69,
      58,
      68,
      64,
      72,
      82,
      96,
      95,
      100
    ],
    "evidence": [
      {
        "topic": "School of Theater Film and Television",
        "source": "https://www.tft.ucla.edu/programs/film-television-digital-media-ba/",
        "status": "校方资料",
        "sourceTitle": "Film, Television & Digital Media (BA) | UCLA School of Theater, Film, and Television",
        "fact": "戏剧影视教育支持团队创作"
      },
      {
        "topic": "Hammer Museum",
        "source": "https://hammer.ucla.edu/visit",
        "sourceTitle": "Hours & Directions | Hammer Museum",
        "status": "校方资料",
        "fact": "哈默博物馆将当代艺术带入公共生活"
      }
    ],
    "motto": {
      "original": "Fiat Lux",
      "meaning": "要有光",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://chancellor.ucla.edu/messages/the-loss-of-federal-funding-is-a-loss-for-america",
      "title": "The Loss of Federal Funding is a Loss for America - UCLA Office of the Chancellor"
    },
    "alumnus": {
      "name": "Jackie Robinson",
      "contribution": "推动美国职业棒球种族融合",
      "status": "学籍与贡献待逐项复核",
      "source": "https://alumni.ucla.edu/class-notes/rachel-robinson-42/",
      "title": "Rachel Robinson ’42 – UCLA Alumni"
    },
    "rationale": "结合School of Theater Film and Television与Hammer Museum，本画像重点刻画艺术与生活体验、个人自由。"
  },
  "香港理工大学": {
    "englishName": "Hong Kong Polytechnic University",
    "country": "中国",
    "rank": 50,
    "category": "Innovators",
    "scores": [
      48,
      44,
      40,
      74,
      99,
      75,
      84,
      68,
      79,
      65,
      77,
      89
    ],
    "evidence": [
      {
        "topic": "School of Design",
        "source": "https://www.polyu.edu.hk/sd/study/admissions/ug/",
        "sourceTitle": "Undergraduate Programmes | School of Design",
        "status": "校方资料",
        "fact": "设计学院强调应用设计"
      },
      {
        "topic": "Hotel ICON",
        "source": "https://events.polyu.edu.hk/2026hkwinterschool/furtherinformation",
        "sourceTitle": "2026 Hong Kong PolyU Winter School - Further Information",
        "status": "校方资料",
        "fact": "教学酒店将酒店管理与真实运营结合"
      }
    ],
    "motto": {
      "original": "开物成务，励学利民",
      "meaning": "探究事理成就实务，勤学以服务社会",
      "status": "有校方来源，正式称谓待复核",
      "source": "https://www.polyu.edu.hk/publications/excelximpact/sc/issue/202104/dialogue/a-conversation-with-deputy-president-and-provost-professor-wing-tak-wong-advancing-an-interdisciplinary-framework-to-foster-education-and-research",
      "title": "完善跨学科框架 促进教育与科研 — 与常务及学务副校长黄永德教授的一席话 | 2021年春季号 - 第4期 | PolyU 励学利民"
    },
    "alumnus": {
      "name": "Vivienne Tam",
      "contribution": "时装设计",
      "status": "校方校友或人物资料",
      "source": "https://www.polyu.edu.hk/alumni/featured-alumni/alumni-stories/vivienne-tam/?sc_lang=en",
      "title": "Vivienne TAM｜Entrepreneurs｜PolyU alumni"
    },
    "rationale": "结合School of Design与Hotel ICON，本画像重点刻画技术实践、艺术与生活体验。"
  }
};
