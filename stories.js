// Compact authoring keys only. The public option vectors use Phase 1 field names.
const traitKeys = {
  theory:'theoreticalResearch', humanities:'humanisticThinking', tradition:'academicTradition',
  science:'scientificExploration', practice:'technicalPractice', venture:'entrepreneurialInnovation',
  business:'businessOrientation', lead:'leadership', impact:'socialImpact',
  freedom:'personalFreedom', culture:'culturalOpenness', art:'creativeExperience'
};
function question(id, prompt, lines, weight, environmentAxis = null) {
  const answers = lines.trim().split('\n').map(line => {
    const [key,label,keywords,weights] = line.split('|');
    const scores = {};
    if (weights) for (const pair of weights.split(' ')) {
      const [field, value] = pair.split(':');
      if (!traitKeys[field]) throw Error('Unknown trait ' + field);
      scores[traitKeys[field]] = weight * Number(value);
    }
    return {id:id+'.'+key, label, words:keywords.split('、'), scores,
      preference:environmentAxis && key !== 'any' ? key : null};
  });
  return {id,prompt,weight,environmentAxis,answers};
}
const quizBank = [
question('fund','假如你获得了一笔1000万元的资金，不需要偿还，但必须用于一项自己选择的长期事业。你会怎么使用这笔钱？',`
a|研究一个自己长期感兴趣的问题，即使短期内没有实际回报。|研究、回报|theory:5 freedom:3 science:2 business:-4 practice:-2
b|投资研发一项自己看好的新技术，让一个大胆的创意成为现实。|研发、新技术|practice:5 lead:3 science:3 impact:2 tradition:-3 art:-2
c|创办一家属于自己的公司，争取将事业不断扩大。|商业、公司|business:5 venture:4 lead:2 theory:-4 freedom:-2
d|开展一个全球探索项目，体验不同文化并记录自己的发现。|全球、文化|culture:5 art:3 freedom:4 business:-3 practice:-3`, 1),
question('goodbye','你很喜欢一个人，但TA还有7天就要离开这座城市，你们很可能再也难以见面。你会怎么做？',`
a|直接告诉TA自己的心意，无论结果如何。|直接、心意|freedom:2
b|精心安排一次难忘的相处，寻找合适的时机表达。|安排、时机|art:2
c|认真了解TA的未来计划，看看是否还有继续发展的可能再做决定。|计划、可能|theory:1
d|珍惜最后7天的相处，像平常一样相处。|珍惜、平常`, 0.5),
question('settlement','2150年，人类即将在一颗新的星球建立文明。如果你能够成为第一批移民，你最希望负责什么？',`
a|建立第一座大学和图书馆，保存人类的知识与文明。|大学、图书馆|tradition:5 humanities:3 impact:3 venture:-3
b|研发能源、交通和生命维持系统。|能源、交通|practice:5 science:4 tradition:-3
c|参与制定新社会的制度，组织人们建立新的城市。|制度、城市|lead:5 impact:4 practice:-3
d|当哥伦布探索未知大陆，记录新星球上的生命与自然。|哥伦布、自然|culture:3 freedom:5 science:2 business:-3`, 1),
question('traffic','你所在的城市每天都面临严重的交通拥堵。市政府决定组建一个团队解决这个问题，并邀请你加入。你认为你最先要着手的是？',`
a|研究城市的发展历史和人口结构，弄清交通问题产生的根本原因。|历史、人口|theory:5 humanities:4 impact:3 practice:-3
b|利用数据和智能交通系统，设计更高效的出行方案。|数据、智能|practice:5 science:4 theory:2 humanities:-4 culture:-3
c|协调政府、企业和投资机构，让改善交通的项目真正落地。|政府、投资|lead:5 business:3 impact:4 science:-3 freedom:-2
d|深入不同社区，与居民交流，发现现有方案忽略的实际需求。|社区、居民|culture:4 impact:4 freedom:2 humanities:2 business:-3 theory:-2`, 1),
question('photo','你的相机只剩下最后一张底片。你最想用它记录哪一幅画面？',`
hot|热带地区雨后带着水汽、绿树环绕的街道。|热带、水汽
cold|极地漫长的夜色中，白雪覆盖、安静而清冷的小路。|极地、白雪
sun|南美阳光明亮、充满活力的街头球场。|南美、球场
mild|江南水乡的蒙蒙细雨，车窗外亮着温柔的街灯。|江南、细雨`, 0, 'weather'),
question('confession','有人在学校操场上，当着许多人的面向你表白。但你并不喜欢TA，你会怎么做？',`
a|当场温和而明确地拒绝，不给对方错误的期待。|明确、期待
b|邀请TA离开人群，找一个安静的地方认真解释。|人群、解释
c|装作很惊喜的样子接受表白，反正在一起又没损失。|惊喜、损失
d|直接拒绝对方并且表示对方配不上自己。|配不上`, 0),
question('job','毕业时，你同时收到四份收入、工作稳定性和发展前景相近的工作邀请。你最愿意接受哪一份？',`
a|在研究机构工作，拥有充足的时间深入研究自己感兴趣的领域。|研究、机构|theory:5 science:3 tradition:2 business:-3 venture:-3
b|加入一家科技公司，参与一项目前还没有成熟解决方案的新产品研发。|科技、研发|science:5 venture:3 practice:4 tradition:-3
c|加入一家国际企业，参与重要决策，并逐渐承担管理职责。|决策、管理|business:5 lead:4 art:-4 freedom:-4
d|加入一个跨国创意项目，能够接触不同文化，并拥有较高的工作自由度。|创意、自由度|freedom:5 culture:4 art:3 theory:-3 practice:-3`, 1),
question('parallel','你发现了一扇通往平行宇宙的门。你可以安全地在那里生活一年，并保留全部记忆。你最想做什么？',`
a|研究两个世界的历史为什么会走向不同的道路。|历史、道路|theory:4 humanities:5 tradition:2 practice:-3
b|寻找并研究那个世界尚未出现在现实中的科学和技术。|科学、技术|science:5 practice:3 humanities:-3
c|了解那个世界的社会规则，尝试建立一番新的事业。|规则、事业|business:4 venture:4 lead:2 tradition:-3
d|体验一个与现在完全不同的人生，看看自己还可以成为谁。|人生、成为谁|freedom:5 culture:4 theory:-3`, 1),
question('team','你和三位朋友决定共同开发一个新产品。大家的能力相近，也可以自由选择分工。你最想承担什么角色？',`
a|研究用户需求和行业规律，判断哪些问题真正值得解决。|需求、规律|theory:5 business:2 tradition:2 practice:-3 lead:-2
b|亲手设计、开发和测试产品，让想法逐渐变成现实。|开发、测试|practice:5 venture:3 business:-3 humanities:-3
c|制定发展策略，寻找合作伙伴和投资，并负责对外沟通。|投资、伙伴|lead:5 business:4 venture:3 theory:-3 art:-3
d|负责产品创意、视觉设计和用户体验，让产品拥有独特的个性。|视觉、体验|art:5 freedom:3 practice:2 tradition:-3`, 1),
question('setting','如果有一部电影记录你未来四年的大学生活，你最希望它在哪里取景？',`
town|一座安静的大学城，有旧书店、咖啡馆和熟悉的街道。|大学城、旧书店
city|一座热闹的国际大都市，有地铁、展览和丰富的夜生活。|都市、地铁
green|一座靠近森林、湖泊或海边的校园，可以随时亲近自然。|森林、湖泊
any|在哪里都可以，我更在意大学本身，而不是周围的环境。|都可以、本身`, 0, 'setting'),
question('rivalry','你和最好的朋友同时竞争一个非常珍贵的机会，但最终只有一个人能够获得。你会怎么做？',`
a|主动放弃这次机会，对我来说友谊更加重要。|放弃、友谊
b|专注提升自己的实力，让最终结果说明一切。|实力、提升
c|寻找其他可能性，尝试创造一个双方都能获益的方案。|双方、获益|venture:1 impact:1
d|这个机会对我太重要了，即使需要一些不太光彩的竞争手段，我也想赢。|手段、想赢`, 0.5),
question('course','大学允许你免费选修一门完全没有考试、成绩和就业压力的课程。你会选择哪一门？',`
a|人类文明：历史、哲学与社会制度为什么会发展成今天的样子。|文明、哲学|humanities:5 tradition:4 theory:3 practice:-4 business:-3
b|未来世界：人工智能、太空探索与尚未实现的科学技术。|人工智能、太空|science:5 practice:4 tradition:-4 humanities:-3
c|全球社会：资本市场、商业决策与国际政治如何影响世界。|资本、政治|business:5 lead:3 culture:2 art:-4 science:-2
d|创意人生：电影、艺术、建筑、旅行与不同文化的生活方式。|艺术、旅行|culture:5 art:4 impact:2 business:-3 theory:-3`, 1),
question('pause','你获得了一种超能力：可以让整个世界暂停24小时，只有你能够自由行动，并且在这段时间内可以瞬移到任何地方。你会如何利用这一天？',`
a|安静地阅读和思考那些平时没有时间研究的问题。|阅读、思考|theory:3 humanities:1
b|把平时得不到买不起的东西统统搬到家里。|搬到家、买不起
c|瞬移到想去的任何地方，把自己想去的地方玩个遍。|玩个遍、瞬移|culture:2 art:1
d|独自走遍这座安静的城市，享受一个完全属于自己的世界。|安静、独自|freedom:3`, 0.25),
question('legacy','假如30年后，有一家媒体希望报道你的人生经历。以下四个新闻标题，你最希望哪一个属于自己？',`
a|一个人的思想，改变了世界看待某个问题的方式。|思想、看待|humanities:5 theory:4 impact:3 business:-3
b|一项曾经不被看好的发明，改变了数百万人的生活。|发明、百万|practice:5 impact:5 venture:3 tradition:-3 humanities:-3
c|从普通人到行业领袖，TA建立了具有全球影响力的事业。|领袖、事业|impact:5 lead:4 business:4 freedom:-4
d|不被传统的人生道路束缚，TA活出了自己真正喜欢的样子。|束缚、喜欢|freedom:5 art:2 lead:-3 impact:-2`, 1),
question('abroad','你独自来到一个完全陌生的国家生活，身边没有任何认识的人。第一周你最想做什么？',`
a|找到图书馆、博物馆，了解这个地方的历史和文化。|图书馆、博物馆|tradition:3 humanities:3 culture:2
b|研究当地的交通、生活系统，快速建立自己的生活节奏。|交通、节奏|practice:2
c|参加社交活动，主动建立新的朋友圈和人际网络。|社交、人际|lead:2 culture:1
d|漫无目的地走走，探索街道、美食和那些地图上没有标记的地方。|美食、街道|freedom:3 culture:2 art:1`, 0.5),
question('architecture','如果要拍摄一部关于大学生活的电影，你最希望它发生在哪种校园？',`
old|古老的石阶、拱廊、钟楼和拥有百年历史的图书馆。|石阶、拱廊
new|现代化的玻璃建筑、开放空间和充满设计感的教学楼。|玻璃、开放空间
mix|古典与现代建筑相互融合，既有历史感，也有当代活力。|融合、当代
any|建筑风格并不重要，我更在意校园里的人和生活。|不重要、生活`, 0, 'architecture'),
question('setback','你为一个重要项目付出了半年时间，但最终没有取得预期的成果。如果你还有一次重新选择的机会，你会怎么做？',`
a|暂停行动，深入分析失败的原因，重新审视最初的判断。|原因、审视|theory:5 humanities:3 venture:-3
b|找出具体的问题，修改方案并尽快进行下一轮尝试。|修改、下一轮|practice:5 science:4 freedom:-3 humanities:-2
c|寻找新的合作伙伴和资源，重新制定实现目标的策略。|伙伴、资源|lead:5 venture:4 business:3 theory:-3 science:-2
d|接受这次失败带来的经验，尝试一个自己此前没有考虑过的新方向。|新方向、经验|freedom:5 venture:2 art:2 tradition:-4`, 1),
question('rewind','你可以回到10年前，保留现在的全部记忆，但之后的人生可能与现在完全不同。你会怎么选择？',`
a|回去，重新理解和弥补那些曾经错误的判断和决定。|弥补、错误|humanities:2
b|回去，利用已经掌握的知识抢先一步做出贡献获得诺贝尔奖。|诺贝尔、贡献|science:3 impact:2 venture:1
c|不回去，因为回去会改变历史导致时空紊乱|紊乱、时空|theory:2
d|不回去，即使有遗憾，我也珍惜现在的人生。|珍惜、遗憾|freedom:1`, 0.5),
question('mentor','你获得了一次特别的机会，可以邀请历史上或当代任何一位杰出人物与你共进晚餐，并自由交流两个小时。你最希望邀请谁？',`
a|苏格拉底：一位思想深刻的哲学家、历史学家或文学家。|苏格拉底、哲学|humanities:5 tradition:5 art:2 venture:-3 business:-2
b|爱因斯坦：一位发现自然规律、改变科学技术发展方向的科学家。|爱因斯坦、科学|science:5 theory:4 art:-3 lead:-3
c|曼德拉：一位建立伟大事业、影响国际社会或推动社会变革的领导者。|曼德拉、领导|lead:5 impact:4 business:2 theory:-3 science:-3
d|徐霞客：一位突破传统边界、拥有独特人生经历的艺术家或探险家。|徐霞客、探险|art:5 culture:4 freedom:3 tradition:-3`, 1),
question('misunderstood','一群你很在意的人误解了你的某个决定，但你仍然认为自己的选择是合理的。你会怎么做？',`
a|直接放弃计划，听从大家的安排。|放弃、安排
b|继续行动，用实际结果证明自己的选择。|行动、结果|practice:1 freedom:1
c|主动与他们沟通，尝试找到彼此都能接受的解释。|沟通、解释|lead:2
d|反思自己的决定，综合考虑后再做出决定|反思、综合|theory:2 humanities:1`, 0.5),
question('learning','假如一所大学允许学生自由选择培养方式，而且不同方式获得的学位具有同等价值。你更希望选择哪一种？',`
a|名师引路：由导师指导，大量阅读、讨论，并深入完成研究。|导师、阅读|tradition:5 humanities:4 theory:3 venture:-3 business:-3
b|实践出真知：在实验室和工作室中学习，通过实际项目掌握知识。|实验室、工作室|practice:5 science:4 humanities:-3 culture:-3
c|学以致用：将课程与企业、社会机构和真实案例结合，提前积累实践经验。|企业、案例|business:5 lead:3 practice:2 freedom:-4 theory:-3
d|自由探索：自主组合不同学科的课程，参加国际交换，发现自己的兴趣。|交换、自主|freedom:5 culture:4 tradition:-3`, 1),
question('cinema','你和朋友一起让一家停业多年的电影院重新开放。电影结束后，你最希望自己的名字出现在片尾的哪一栏？',`
a|历史与档案研究：找回电影院过去的故事。|档案、历史|tradition:5 humanities:4 art:2 venture:-3 business:-2
b|技术与设备改造：让老旧的设备重新运转。|设备、改造|practice:5 science:2 art:-3 humanities:-2
c|项目运营与资源协调：让电影院长期经营下去。|运营、协调|business:5 lead:4 venture:3 theory:-3 science:-2
d|创意与艺术策展：为观众带来独特的观影体验。|策展、艺术|art:5 culture:3 freedom:2 practice:-3`, 1),
question('friday','结束了一周的课程，周五晚上你同时收到四场校园活动的邀请。所有活动都是免费的，你最想参加哪一场？',`
a|几位教授和学生围坐在一起，讨论一个有争议的历史或社会问题。|教授、讨论|humanities:5 tradition:4 impact:2 practice:-3
b|一场限时创意挑战赛，参与者可以合作设计任何有趣的发明。|挑战赛、发明|venture:5 practice:4 lead:2 tradition:-3
c|一场校友交流晚宴，可以认识不同领域的人，了解他们的职业和人生经历。|校友、晚宴|business:5 lead:3 tradition:2 art:-3 freedom:-3
d|一场露天电影与音乐节，可以和朋友轻松地享受夜晚。|露天、音乐节|culture:5 art:4 business:-3 theory:-2`, 1),
question('ability','有一天，命运允许你永久获得以下四种能力中的一种，但你只能选择一个。你会选择什么？',`
a|看透任何事物的本质，理解这个世界所有复杂的规律。|本质、规律|theory:5 humanities:2 science:3 practice:-3
b|将脑海中的任何创意变成现实，但仍需要承担创造失败的风险。|创意、创造|venture:5 practice:4 tradition:-3
c|拥有强大的说服力和影响力，让更多人愿意支持你的理想。|说服、影响力|lead:5 impact:4 theory:-3
d|拥有无限的时间，可以体验所有自己想体验的人生。|无限、体验|freedom:5 art:3 business:-3`, 1),
question('farewell','世界将在30秒后结束，已经无法挽回。你只来得及做一件事，你会选择什么？',`
a|给自己最重要的人打一个电话，告诉TA自己的心意。|电话、心意
b|回想自己的一生，思考这一生究竟意味着什么。|回想、意义|humanities:3
c|写下自己最后想说的一句话，作为存在过的证明。|写下、证明|art:2 tradition:1
d|走到窗前，安静地看一眼这个世界。|窗前、安静|freedom:1 art:1`, 0.25)
];
