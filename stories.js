// Compact authoring keys only. The public option vectors use Phase 1 field names.
const traitKeys = {
  theory:'theoreticalResearch', humanities:'humanisticThinking', tradition:'academicTradition',
  science:'scientificExploration', practice:'technicalPractice', venture:'entrepreneurialInnovation',
  business:'businessOrientation', lead:'leadership', impact:'socialImpact',
  freedom:'personalFreedom', culture:'culturalOpenness', art:'creativeExperience'
};
function question(id, prompt, lines, environmentAxis = null) {
  const answers = lines.trim().split('\n').map(line => {
    const [key,label,keywords,weights] = line.split('|');
    const scores = {};
    if (weights) for (const pair of weights.split(' ')) {
      const [field, value] = pair.split(':');
      if (!traitKeys[field]) throw Error('Unknown trait ' + field);
      scores[traitKeys[field]] = Number(value);
    }
    return {id:id+'.'+key, label, words:keywords.split('、'), scores,
      preference:environmentAxis && key !== 'any' ? key : null};
  });
  return {id,prompt,environmentAxis,answers};
}
const quizBank = [
question('fund','你有100万元，必须投入一件愿意长期做的事。你把钱用在哪里？',`
research|资助自己着迷的研究，哪怕很久都看不到回报|资助、研究、回报|theory:5 freedom:3 science:2 business:-4 practice:-2
develop|组一支研发团队，用新技术解决眼前的难题|研发、难题、新技术|practice:5 lead:3 science:3 impact:2 tradition:-3 art:-2
company|创办有商业潜力的公司，让事业持续增长|公司、商业、增长|business:5 venture:4 lead:2 theory:-4 freedom:-2
travel|做一个环球探索项目，记录不同文化里的生活|环球、文化、记录|culture:5 art:3 freedom:4 business:-3 practice:-3`),
question('traffic','城市堵车越来越严重，市政府邀你帮忙。你想接哪一项工作？',`
causes|研究城市规划和人口变化，弄清拥堵的社会原因|原因、人口、规划|theory:5 humanities:4 impact:3 practice:-3
system|用数据和算法测试新的交通信号方案|算法、信号、数据|practice:5 science:4 theory:2 humanities:-4 culture:-3
partners|协调政府、企业和投资方，把交通项目落地|协调、投资、落地|lead:5 business:3 impact:4 science:-3 freedom:-2
community|走进社区，跟居民一起找被忽略的出行路线|居民、社区、路线|culture:4 impact:4 freedom:2 humanities:2 business:-3 theory:-2`),
question('photo','相机里只剩最后一张底片。你愿意早起拍哪个清晨？',`
hot|阵雨刚停，热带街道上还飘着水汽|热带、水汽、阵雨
cold|白雪盖住小路，只听得见脚步声|白雪、雪、脚步
sun|阳光照进街头球场，第一场球刚开打|阳光、球场
mild|车窗上落着细雨，街灯还没熄|车窗、细雨、街灯`,'weather'),
question('job','毕业时有四份待遇差不多的工作。你最想去哪儿？',`
institute|去研究所，把一个有价值的问题研究透|研究所、研究透|theory:5 science:3 tradition:2 business:-3 venture:-3
frontier|去科技公司，试一试尚未成熟的技术|科技、技术、成熟|science:5 venture:3 practice:4 tradition:-3
finance|进入金融机构或大型企业，参与重要商业决策|金融、决策、企业|business:5 lead:4 art:-4 freedom:-4
creative|加入跨国创意项目，自己安排工作方式|跨国、创意、自己安排|freedom:5 culture:4 art:3 theory:-3 practice:-3`),
question('team','和朋友参加国际创业比赛，你最想接手哪一块？',`
background|研究行业背景和理论依据，判断项目的长期价值|背景、理论、长期|theory:5 business:2 tradition:2 practice:-3 lead:-2
product|开发产品，改功能，直到它真的好用|产品、功能、好用|practice:5 venture:3 business:-3 humanities:-3
pitch|制定商业策略，找投资人，带队路演|策略、投资、路演|lead:5 business:4 venture:3 theory:-3 art:-3
design|设计用户体验，画出几种新方向让大家试|体验、设计、新方向|art:5 freedom:3 practice:2 tradition:-3`),
question('setting','如果把你未来的生活拍成电影，你希望在哪里取景？',`
town|大学城的小街，有家常去的旧书店|大学城、旧书店
city|大都市，坐地铁就能去看展或逛夜市|都市、地铁、夜市
green|自然校园，出门就能走到树林、湖边或海岸|自然、树林、湖、海
any|都可以，我更看重学校本身|都可以、本身、无所谓`,'setting'),
question('course','四门课难度、学分都一样，你最想选哪门？',`
civilization|人类文明、哲学与社会制度如何演变|文明、哲学、制度|humanities:5 tradition:4 theory:3 practice:-4 business:-3
energy|人工智能与未来能源的技术应用|智能、能源、应用|science:5 practice:4 tradition:-4 humanities:-3
markets|全球资本市场、商业战略与领导力|市场、战略、领导|business:5 lead:3 culture:2 art:-4 science:-2
arts|跨文化交流、艺术创作与社会实践|交流、艺术、实践|culture:5 art:4 impact:2 business:-3 theory:-3`),
question('legacy','30年后，记者来采访你。你最希望报道用哪个标题？',`
ideas|一个想法，改变了人们理解问题的方式|想法、理解、思想|humanities:5 theory:4 impact:3 business:-3
invention|一项新技术，改变了数百万人的生活|技术、发明、百万|practice:5 impact:5 venture:3 tradition:-3 humanities:-3
enterprise|从零开始的事业，在全球产生了影响|事业、全球、事业版图|impact:5 lead:4 business:4 freedom:-4
path|跳出惯常轨道，活出了自己的样子|轨道、自己、人生|freedom:5 art:2 lead:-3 impact:-2`),
question('setback','忙了半年的项目失败了。你接下来会怎么做？',`
review|重新翻一遍笔记，看看最初的判断错在哪|笔记、判断、复盘|theory:5 humanities:3 venture:-3
debug|找出具体故障，改方案，再测试一轮|故障、测试、改方案|practice:5 science:4 freedom:-3 humanities:-2
regroup|找新伙伴和资源，一起调整战略|伙伴、战略、资源|lead:5 venture:4 business:3 theory:-3 science:-2
pivot|换个方向，把这次失败当成探索的起点|换个、探索、起点|freedom:5 venture:2 art:2 tradition:-4`),
question('architecture','要拍一段大学生活的长镜头，你把摄影机架在哪里？',`
old|古老的石阶上，镜头穿过拱廊和历史建筑|古老、石阶、拱廊
new|现代教学楼前，玻璃幕墙映着实验室的灯|现代、玻璃、幕墙
mix|老楼与新馆之间，把两个时代拍进同一格|老楼、新旧、两个时代
any|哪里都行，我更想拍校园里的人|都行、人、无所谓`,'architecture'),
question('mentor','可以和一位杰出人士单独聊一小时，你想约谁？',`
thinker|哲学家、作家或学者，聊那些流传很久的思想|哲学、作家、学者|humanities:5 tradition:5 art:2 venture:-3 business:-2
scientist|推动重大科学发现的科学家，聊发现的过程|科学、发现|science:5 theory:4 art:-3 lead:-3
leader|企业家或外交家，聊影响全球的决定|企业家、外交、决定|lead:5 impact:4 business:2 theory:-3 science:-3
artist|艺术家、旅行家或文化创造者，聊如何突破边界|艺术、旅行、边界|art:5 culture:4 freedom:3 tradition:-3`),
question('learning','如果大学的培养方式由你决定，你会选哪一种？',`
tutorial|和导师小班读经典、讨论，再独立做研究|导师小班、经典、独立|tradition:5 humanities:4 theory:3 venture:-3 business:-3
lab|进实验室做工程项目，用实验验证设计|实验、工程、验证|practice:5 science:4 humanities:-3 culture:-3
industry|分析商业案例，跟行业导师去企业实习|案例、行业、实习|business:5 lead:3 practice:2 freedom:-4 theory:-3
exchange|自由选课，去交换，做自己的跨学科项目|自由、交换、跨学科|freedom:5 culture:4 tradition:-3`),
question('cinema','你和朋友让一家旧电影院重新开张。散场时，你希望片尾哪一栏出现你的名字？',`
archive|历史与档案研究，找回这家影院的故事|档案、历史、故事|tradition:5 humanities:4 art:2 venture:-3 business:-2
repair|技术与设备改造，让老放映机重新运转|设备、技术、放映机|practice:5 science:2 art:-3 humanities:-2
operate|运营与资源协调，让影院长期经营下去|运营、资源、经营|business:5 lead:4 venture:3 theory:-3 science:-2
curate|创意与艺术策展，为观众安排独特的片单|艺术、策展、片单|art:5 culture:3 freedom:2 practice:-3`),
question('friday','周五晚上，四场活动同时开始。你赴哪一个约？',`
salon|和几个人围坐，聊历史、哲学和社会议题|历史、哲学、沙龙|humanities:5 tradition:4 impact:2 practice:-3
hack|参加黑客马拉松，和队友连夜做出原型|黑客、马拉松、原型|venture:5 practice:4 lead:2 tradition:-3
network|去校友交流会，认识投资人和行业前辈|校友、投资、前辈|business:5 lead:3 tradition:2 art:-3 freedom:-3
festival|逛校园文化节，听音乐、尝美食、看演出|文化节、音乐、美食|culture:5 art:4 business:-3 theory:-2`)
];
