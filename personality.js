// Classic script. schools is the full candidate pool; category is presentation metadata.
const OfferVibePersonality = (() => {
  const categories = {
    Scholars: {name:'古典学术型', english:'The Scholars', ideal:'Understand the World', meaning:'以知识理解世界', archetype:'思想家', color:'#B69A6A', traits:['深度思考','独立研究','学术传统','人文精神','追求真理'], fields:['theoreticalResearch','humanisticThinking','academicTradition']},
    Innovators: {name:'科技创新型', english:'The Innovators', ideal:'Change the World', meaning:'以创新改变世界', archetype:'创造者', color:'#5189C4', traits:['逻辑理性','科学探索','技术实践','创业创新','解决问题'], fields:['scientificExploration','technicalPractice','entrepreneurialInnovation']},
    Achievers: {name:'都市精英型', english:'The Achievers', ideal:'Influence the World', meaning:'以成就影响世界', archetype:'领导者', color:'#AE6868', traits:['目标导向','领导能力','商业意识','资源整合','社会影响力'], fields:['businessOrientation','leadership','socialImpact']},
    Explorers: {name:'自由探索型', english:'The Explorers', ideal:'Experience the World', meaning:'以自由体验世界', archetype:'探索者', color:'#65967D', traits:['个人成长','开放多元','跨文化探索','艺术创造','生活体验'], fields:['personalFreedom','culturalOpenness','creativeExperience']}
  };
  const fields = Object.values(categories).flatMap(category => category.fields);
  function deriveDimensions(attributes) {
    return Object.fromEntries(Object.entries(categories).map(([key, category]) => {
      const scores = category.fields.map(field => attributes[field]);
      if (!scores.every(n => Number.isFinite(n) && n >= 0 && n <= 100)) {
        throw new RangeError('Invalid school or quiz attributes for ' + key);
      }
      return [key, scores.reduce((sum, value) => sum + value, 0) / scores.length];
    }));
  }
  const schools = profiles.map(profile => {
    const data = personalityRecords[profile.name];
    const attributes = Object.fromEntries(fields.map((field, index) => [field, data.scores[index]]));
    const {tags, city, name} = profile;
    return {
      id:name, name, englishName:data.englishName, country:data.country, city,
      qsYear:2027, qsRank:data.rank, primaryCategory:data.category, attributes,
      get dimensions() { return deriveDimensions(attributes); },
      motto:data.motto, alumnus:data.alumnus, evidence:data.evidence,
      spirit:data.evidence.map(item => item.fact).join('；'),
      scoringRationale:data.rationale,
      environment:{weather:tags.weather, climate:localWeather[city] || weatherNotes[tags.weather],
        setting:tags.place, landscape:placeNotes[tags.place], architecture:tags.architecture,
        buildings:archNotes[tags.architecture]},
      photo:campusPhotos[name], website:profile.url,
      matchMaterial:{subject:profile.subject, career:profile.career, scene:profile.moment, culture:ethosNotes[tags.culture]}
    };
  });
  return {categories, fields, deriveDimensions, schools};
})();
