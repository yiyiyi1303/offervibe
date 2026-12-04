const OfferVibeQuiz = (() => {
  const {fields, categories, schools, deriveDimensions} = OfferVibePersonality;
  const axes = Object.keys(categories);
  const config = Object.freeze({version:'2.0-phase2', core:0.50, detail:0.35, environment:0.15,
    maxResidualDistance:800/9, compoundGap:10});
  const personalityQuestions = quizBank.filter(q => !q.environmentAxis);
  const bounds = Object.fromEntries(fields.map(field => {
    let min = 0, max = 0, coverage = 0;
    for (const q of personalityQuestions) {
      const values = q.answers.map(a => a.scores[field] || 0);
      const low = Math.min(...values), high = Math.max(...values);
      min += low; max += high;
      if (high > low) coverage++;
    }
    return [field,{min,max,coverage}];
  }));
  const issues = fields.filter(f => bounds[f].min === bounds[f].max);
  const mean = values => values.reduce((a,b) => a+b,0) / values.length;
  const residuals = (attrs,dims) => axes.flatMap(axis => categories[axis].fields.map(f => attrs[f]-dims[axis]));
  const candidates = schools.map(s => ({school:s, dims:s.dimensions, relative:residuals(s.attributes,s.dimensions)}));
  const partialPairs = {weather:['cold/mild','hot/sun','mild/sun'],setting:['green/town'],architecture:['mix/new','mix/old']};
  function compute(answers) {
    const raw = Object.fromEntries(fields.map(f => [f,0]));
    const preferences = {}, evidence = [];
    for (const q of quizBank) {
      const a = q.answers.find(option => option.id === answers[q.id]);
      if (!a && !q.environmentAxis) throw Error('Missing or invalid answer: '+q.id);
      if (!a && answers[q.id] != null) throw Error('Invalid environmental answer: '+q.id);
      if (q.environmentAxis) preferences[q.environmentAxis] = a?.preference ?? null;
      if (!a) continue;
      for (const [field,value] of Object.entries(a.scores)) raw[field] += value;
      evidence.push({questionId:q.id,answerId:a.id,label:a.label,scores:a.scores});
    }
    const attributes = Object.fromEntries(fields.map(f => {
      const {min,max} = bounds[f];
      return [f,max === min ? 50 : 100*(raw[f]-min)/(max-min)];
    }));
    const dimensions = deriveDimensions(attributes);
    const relative = residuals(attributes,dimensions);
    const active = Object.entries(preferences).filter(([,value]) => value != null);
    const matches = candidates.map(({school,dims,relative:target}) => {
      const core = 100-mean(axes.map(k => Math.abs(dimensions[k]-dims[k])));
      const detail = 100-100*mean(relative.map((v,i) => Math.abs(v-target[i])))/config.maxResidualDistance;
      const environment = active.length ? mean(active.map(([axis,value]) => {
        const actual = school.environment[axis];
        if (actual === value) return 100;
        return partialPairs[axis].includes([actual,value].sort().join('/')) ? 50 : 0;
      })) : null;
      const personality = config.core*core + config.detail*detail;
      const score = environment === null ? personality/(config.core+config.detail) : personality+config.environment*environment;
      const gaps = fields.map(field => ({field,gap:Math.abs(attributes[field]-school.attributes[field])}));
      gaps.sort((a,b) => a.gap-b.gap);
      return {id:school.id,score,core,detail,environment,closestAttributes:gaps.slice(0,3)};
    }).sort((a,b) => b.score-a.score || b.core-a.core || b.detail-a.detail || (a.id<b.id?-1:a.id>b.id?1:0));
    const ordered = axes.slice().sort((a,b) => dimensions[b]-dimensions[a]);
    const dominant = ordered[0];
    return {version:config.version,raw,attributes,dimensions,dominant,
      compound:ordered.filter(axis => dimensions[dominant]-dimensions[axis]<=config.compoundGap),
      preferences,evidence,matches,top3:matches.slice(0,3)};
  }
  function newSession() {
    return quizBank.map(q => {
      const answers = q.answers.slice();
      for (let i=answers.length-1;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1));
        [answers[i],answers[j]] = [answers[j],answers[i]];
      }
      return {...q,answers};
    });
  }
  return {compute,newSession,questions:quizBank,config,bounds,issues};
})();
