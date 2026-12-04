// Climate, setting, buildings, subject, career and learning culture.
// The first tag is the featured route. Other tags represent compatible routes.
const profiles = `
麻省理工学院|剑桥（美国）|cold city mix tech,science build,research make|工程与计算机科学|研发团队里的原型设计|在剑桥，把实验室里的想法做成可以演示的原型|https://mit.edu
帝国理工学院|伦敦|mild city mix tech,health research,build lab|工程与生物医学|医疗技术研发|在伦敦南肯辛顿做实验，下课后走进科学博物馆|https://imperial.ac.uk
斯坦福大学|斯坦福|sun green old tech,biz build,research make|计算机与工程|硅谷的技术创业|骑车穿过校园，找不同专业的伙伴组队做项目|https://stanford.edu
牛津大学|牛津|mild town old arts,civic research,serve debate|哲学、政治与人文|政策分析与学术研究|在学院的导师课上，和老师细聊自己刚写完的论证|https://ox.ac.uk
哈佛大学|剑桥（美国）|cold town old civic,health serve,research debate|公共政策与生命科学|公共机构与研究团队|在哈佛广场找一家书店，把研讨课的讨论延续到下午|https://harvard.edu
剑桥大学|剑桥（英国）|mild town old science,arts research,build lab|数学与自然科学|基础研究与深科技研发|沿康河回到学院，在小组指导课上逐步拆解难题|https://cam.ac.uk
加州理工学院|帕萨迪纳|sun town mix science,tech research,build lab|物理与航空航天|空间科学研究|在帕萨迪纳的小校园里，和实验搭档为一个问题钻到底|https://caltech.edu
苏黎世联邦理工学院|苏黎世|cold city mix tech,science research,build lab|工程与自然科学|工程研发|从苏黎世的实验室出发，把数学想法变成工程方案|https://ethz.ch
伦敦大学学院|伦敦|mild city old arts,health studio,research open|建筑与神经科学|建筑设计与跨学科研究|在布卢姆斯伯里上课，午后去附近的博物馆找灵感|https://ucl.ac.uk
新加坡国立大学|新加坡|hot green mix civic,tech serve,build open|公共政策与计算机科学|亚洲城市政策与科技产业|在肯特岗的校园里，从不同学科中找项目搭档|https://nus.edu.sg
香港大学|香港薄扶林|hot city old health,civic serve,research debate|医学与法律|医疗服务与法律实务|从薄扶林下山走进港岛街区，给课堂案例找现实注脚|https://hku.hk
南洋理工大学|新加坡|hot green new tech,arts build,research make|材料工程与传播|先进制造与技术研发|穿过云南园的绿荫，和工程伙伴一起打磨作品|https://ntu.edu.sg
北京大学|北京|cold green old arts,science research,serve debate|中文、哲学与基础科学|学术研究与文化出版|沿未名湖散步，把课堂里没聊完的问题带到湖边|https://pku.edu.cn
清华大学|北京|cold green mix tech,arts build,research make|工程与设计|工程研发与产品设计|在清华园骑车穿行，把工程想法带进学生项目|https://tsinghua.edu.cn
宾夕法尼亚大学|费城|cold city old biz,health build,serve make|金融与护理|商业分析与医疗管理|走进费城街区，把社会观察写进跨学科案例|https://upenn.edu
康奈尔大学|伊萨卡|cold town mix science,tech build,research make|农业与生命科学、工程|把研究用于农业和食品生产|从伊萨卡的峡谷回到课堂，把田间观察带进农业实验，体验康奈尔重视实际应用的传统|https://cornell.edu
耶鲁大学|纽黑文|cold town old arts,civic studio,serve debate|戏剧、人文与法律|剧场创作与公共事务|在纽黑文的住宿学院和剧场，想想校训「光明与真理」放进今天的生活，会是什么样子|https://yale.edu
香港中文大学|香港沙田|hot green mix health,arts research,serve open|医学与中国研究|生物医学研究与文化交流|在沙田山坡上的书院生活圈里，慢慢认识熟面孔|https://cuhk.edu.hk
新南威尔士大学|悉尼|sun city new tech,biz build,research make|工程与商科|工程咨询与技术产业|在悉尼肯辛顿校区组队，把课堂设计做成作品|https://unsw.edu.au
约翰斯·霍普金斯大学|巴尔的摩|cold city mix health,science research,serve lab|公共卫生与生物医学工程|公共卫生研究|在巴尔的摩，围绕一个研究问题和实验伙伴反复求证|https://jhu.edu
加州大学伯克利分校|伯克利|sun town mix tech,civic build,serve debate|计算机科学与公共政策|科技产业与政策分析|在伯克利的学生社团，为一个跨学科想法找到同伴|https://berkeley.edu
洛桑联邦理工学院|洛桑|cold green new tech,science build,research make|微工程与计算机科学|自动化与精密技术研发|在日内瓦湖畔的校园，动手调试小组原型|https://epfl.ch
墨尔本大学|墨尔本|mild city mix arts,health studio,serve open|表演艺术与医学|舞台制作与文化机构|从帕克维尔的课堂走到卡尔顿，和朋友逛书店听演出|https://unimelb.edu.au
芝加哥大学|芝加哥|cold city old biz,civic research,serve debate|经济学与社会科学|经济研究与政策分析|在海德公园，把一场核心课程讨论延续到晚餐|https://uchicago.edu
慕尼黑工业大学|慕尼黑及加兴|cold town new tech,science build,research make|机械工程与信息技术|工业研发|在加兴校园，和工程团队一起验证设计|https://tum.de
复旦大学|上海|hot city mix civic,arts serve,studio debate|新闻传播与社会科学|新闻编辑与公共传播|在上海五角场一带，约同伴把课堂讨论聊得更远|https://fudan.edu.cn
普林斯顿大学|普林斯顿|cold town old science,civic research,serve lab|数学、物理与公共事务|基础研究与政策研究|在小镇的图书馆里，把好奇的问题写成独立研究|https://princeton.edu
悉尼大学|悉尼|sun city old health,civic serve,research open|医学与法律|临床与法律实务|从砂岩庭院出发，在悉尼市区寻找下一场展览|https://sydney.edu.au
澳大利亚国立大学|堪培拉|cold green mix civic,science serve,research debate|国际关系与天文学|公共政策研究|在堪培拉的林荫校园，给独立研究留一个安静下午|https://anu.edu.au
麦吉尔大学|蒙特利尔|cold city old health,arts research,serve open|医学与音乐|医学研究与音乐制作|从皇家山脚下的校园，走进蒙特利尔的音乐与文化现场|https://mcgill.ca
莫纳什大学|墨尔本|mild green new health,tech research,build make|药学与工程|药物研发|在克莱顿校区，和不同背景的同学一起完成应用项目|https://monash.edu
多伦多大学|多伦多|cold city mix science,tech research,build lab|生命科学与计算机科学|机器学习与生物医学研究|从圣乔治校区走进多伦多市中心，为课题收集城市观察|https://utoronto.ca
香港科技大学|香港清水湾|hot green new tech,biz build,research lab|工程与商科|科技产品研发|在清水湾的海景校园里，约实验伙伴一起测试新点子|https://hkust.edu.hk
巴黎文理研究大学|巴黎|mild city old arts,science research,studio lab|人文、艺术与基础科学|研究机构与文化创作|在巴黎的研究与艺术环境里，让不同学科的想法碰面|https://psl.eu
爱丁堡大学|爱丁堡|mild city old arts,tech studio,research debate|文学与信息学|出版与创意技术|在老城的街巷里，给剧场和阅读各留一个下午|https://ed.ac.uk
上海交通大学|上海|hot green mix tech,health build,research make|船舶工程与医学|工程设计与制造|在闵行校园，找队友把工程构想带进实验室|https://sjtu.edu.cn
伦敦国王学院|伦敦|mild city mix health,civic serve,research debate|护理与国际事务|卫生服务与政策工作|沿泰晤士河散步，把伦敦街头见闻带回讨论课|https://kcl.ac.uk
首尔大学|首尔|cold green mix science,tech research,build lab|自然科学与工程|科学研究与技术研发|在冠岳山一带的校园里，在专业学习和山间散步间切换|https://snu.ac.kr
东京大学|东京|hot city old science,civic research,serve lab|基础科学与法学|科学研究与公共事务|从本乡校园出发，在东京把研究问题追得更深|https://u-tokyo.ac.jp
曼彻斯特大学|曼彻斯特|mild city mix tech,science build,research make|材料科学与化学工程|材料开发与工业研发|沿牛津路去上课，把周末留给城市的球场或现场音乐|https://manchester.ac.uk
昆士兰大学|布里斯班|hot green old science,health research,serve lab|环境科学与生命科学|生态保护与生物技术|在圣卢西亚的河畔校园，和项目组在草坪上碰头|https://uq.edu.au
延世大学|首尔|cold city old biz,health build,serve open|商科与医学|商业运营与医疗服务|在首尔新村认识新朋友，和同学一起为校队加油|https://yonsei.ac.kr
哥伦比亚大学|纽约|cold city old civic,arts studio,serve debate|新闻与国际事务|新闻报道与公共事务|从核心课程的讨论桌，走进纽约的展览和街区|https://columbia.edu
巴黎综合理工学院联盟|巴黎萨克雷地区|mild green new tech,science research,build lab|应用数学与工程|数学建模与技术研发|在巴黎萨克雷一带，和理工伙伴一起推进研究项目|https://ip-paris.fr
西北大学|埃文斯顿|cold town mix arts,biz studio,build open|新闻传播与表演艺术|媒体制作|沿密歇根湖散步，再去听一场学生排练|https://northwestern.edu
不列颠哥伦比亚大学|温哥华|mild green mix science,tech research,serve open|林学与环境科学|森林生态与可持续发展|在温哥华校园，从图书馆走向森林步道|https://ubc.ca
浙江大学|杭州|hot green mix tech,science build,research open|工程与农业科学|数字技术与产业研发|在杭州的校园里骑行，和不同专业的同学合作探索|https://zju.edu.cn
代尔夫特理工大学|代尔夫特|mild town new tech,arts build,studio make|工业设计与土木工程|设计工作室与工程咨询|在代尔夫特的设计工作室，把草图变成能测试的模型|https://tudelft.nl
加州大学洛杉矶分校|洛杉矶|sun city mix arts,health studio,serve open|影视与生命科学|洛杉矶的影视制作|在韦斯特伍德，把主场比赛和电影放映排进同一周|https://ucla.edu
香港理工大学|香港红磡|hot city new arts,tech studio,build make|设计与酒店管理|设计工作室与服务业运营|在红磡的设计与应用课堂，把城市观察做成作品|https://polyu.edu.hk`.trim().split('\n').map(line=>{
 const [name,city,features,subject,career,moment,url]=line.split('|');
 const [weather,place,architecture,field,work,culture]=features.split(' ');
 return {name,city,subject,career,moment,url,tags:{weather,place,architecture,field,work,culture}};
});
const weatherNotes={cold:'冷季明显，出门要为低温留些余地',mild:'气温相对温和，阴天和雨天也是日常',sun:'日照充足，适合安排户外活动',hot:'暖湿时节明显，雨具和透气衣物很实用'};
const placeNotes={town:'大学城或校园街区',city:'与城市街区相连',green:'绿地较多的校园'};
const archNotes={old:'历史建筑与庭院',mix:'新旧建筑交错',new:'现代教学楼与设计空间'};
const ethosNotes={make:'通过动手与应用检验想法',debate:'在阅读和讨论中追问依据',lab:'反复观察、验证和推导',open:'在跨学科与社群交流中探索'};
const localWeather={
 '新加坡':'全年高温潮湿，午后雷阵雨常见',
 '芝加哥':'冬季寒冷，湖边的风会让体感更冷',
 '埃文斯顿':'紧靠密歇根湖，冬季寒冷多风',
 '伊萨卡':'四季分明，冬天会下雪，秋天峡谷层林变色',
 '洛杉矶':'夏季通常晴朗干燥，雨水较集中在冬季',
 '帕萨迪纳':'夏天炎热干燥，冬季较温和',
 '蒙特利尔':'冬季漫长多雪，夏季也有温暖的户外日子',
 '香港薄扶林':'夏季炎热潮湿、多阵雨，冬季较凉爽',
 '香港红磡':'夏热多雨，入秋后日子通常干爽些',
 '香港清水湾':'沿海校园夏季湿热，偶有热带气旋影响',
 '香港沙田':'夏季湿热多雨，冬季较凉爽',
 '上海':'夏季湿热，梅雨时节多雨，冬季湿冷',
 '杭州':'夏季湿热、梅雨明显，冬天也需要厚外套',
 '东京':'夏季炎热潮湿，有梅雨季，冬季凉而较干燥',
 '堪培拉':'冬晨常有霜，夏季白天暖热，昼夜温差明显',
 '温哥华':'秋冬温和多雨，夏季通常较干爽',
 '布里斯班':'亚热带气候，夏季闷热多雷雨，冬天温和',
 '悉尼':'沿海气候，夏暖冬温，全年都可能下雨',
 '伯克利':'受旧金山湾影响，夏季较干爽，早晚常偏凉'
};
