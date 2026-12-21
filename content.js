// All course content lives here. Page numbers refer to the printed readings
// (Nussbaum, "Emotions as Judgments of Value and Importance", pp. 183-199;
//  Prinz, "Embodied Emotions", pp. 44-58, both in Solomon (ed.), Thinking about Feeling, 2004).

const RULES = [
  { icon: "🎯", title: "Answer the question, only the question", text: "Don't write everything you know about Nussbaum and Prinz. Pick out exactly what the question asks for." },
  { icon: "🚫", title: "No comparing", text: "Explain how it works in each theory on its own terms. Avoid 'whereas', 'unlike', 'in contrast', 'better than'." },
  { icon: "🙊", title: "No opinion", text: "Nobody asked whether you agree. Leave out 'I think', 'I believe', 'convincing'." },
  { icon: "🗣️", title: "Your own words", text: "Short quotes are fine as anchors, but the explanation has to be yours." },
  { icon: "📄", title: "1–2 handwritten pages", text: "Roughly 300–600 words. Precision beats length." },
  { icon: "🖍️", title: "Only your printed texts", text: "You may bring your annotated texts, nothing else. So the margins of your texts are your only cheat sheet: use the 'Mark your text' map in each mission." },
];

const WARMUP = [
  { s: "Emotions are forms of evaluative judgment that ascribe great importance to things outside our control.", a: "N", why: "Nussbaum's neo-Stoic thesis (p. 185)." },
  { s: "Emotions are perceptions of patterned changes in the body.", a: "P", why: "Prinz's core idea, defended with James and Lange (p. 45)." },
  { s: "If you made the face of an emotion, that alone can be enough to produce an emotional response.", a: "P", why: "Facial feedback: Prinz uses it as evidence that bodily changes are sufficient for emotions (p. 46)." },
  { s: "Judging is assenting to an appearance: something strikes me as true, and I embrace it.", a: "N", why: "The Stoic picture of judgment Nussbaum uses (p. 191)." },
  { s: "My grief would still be grief even if my pulse never went above sixty.", a: "N", why: "Nussbaum: bodily changes have no 'criterial value' for emotions (p. 195)." },
  { s: "The brain can simulate a bodily change that isn't actually happening: an 'as-if loop'.", a: "P", why: "Prinz borrows Damasio's as-if loop to reply to the spinal-injury objection (p. 48)." },
  { s: "Emotions are 'localized': they focus on the small lamp in my tent, not the light of the whole world.", a: "N", why: "Nussbaum uses Rückert's poem to show emotions are eudaimonistic (p. 189)." },
  { s: "Fear represents danger because it is reliably caused by dangerous things.", a: "P", why: "Prinz's causal theory of content: that is how bodily perceptions get meaning (p. 55)." },
  { s: "Someone who says 'my beloved mother died, but I'm totally fine' hasn't really accepted what happened.", a: "N", why: "Nussbaum's denial example (pp. 192–193)." },
  { s: "Long-lasting love is a disposition to have certain bodily responses, like being 'sickened by seafood'.", a: "P", why: "Prinz's Sally example (p. 50)." },
  { s: "Every emotion we can think of turns out to have a bodily mark, at least as a disposition.", a: "P", why: "Prinz 'defies the critic' to find a counterexample (p. 50)." },
  { s: "A good exam answer starts by summarising all six objections to James and Lange.", a: "X", why: "Trap! Only use what answers the question you chose. A summary of everything is exactly what Ariane asked you NOT to do." },
  { s: "Prinz's theory is more scientific, so it's the better one.", a: "X", why: "Trap! This is an opinion and a comparison: both banned in the exam." },
  { s: "Emotions are appraisals, but an appraisal does not have to be a judgment.", a: "P", why: "Prinz's 'embodied appraisal' (p. 57): bodily perceptions can represent how we are faring without concepts." },
];

const MISSIONS = [
  // ---------------------------------------------------------------- Q1
  {
    id: "q1",
    short: "Pushes, not pulls",
    emoji: "🌊",
    color: "#e4572e",
    question: `Nussbaum characterizes "other accounts" (i.e., accounts like the ones by Prinz or James/Lange) as seeing emotions as "nonreasoning movements", "pushes" rather than "pulls", connected to the views that emotions derive from the "animal" part of our nature. Nussbaum herself defines emotions as "judgments about important things, judgments in which we acknowledge our neediness and incompleteness before those elements that we do not fully control" (p. 184). Explain in your own words which feature of emotions can be explained well by the "other accounts" and how Nussbaum explains it in her own theory.`,
    decode: [
      { tag: "Part A", text: "Name the feature the 'other accounts' explain well: the urgency, heat and overwhelming force of emotions, our passivity before them, and the sense that they tear the self apart." },
      { tag: "Part B", text: "Show how Nussbaum's judgment theory explains that same feature. This is the main part." },
      { tag: "Not asked", text: "A full summary of Prinz or James/Lange. Their theory is only the 'other account' here; you don't need its evidence or objections." },
    ],
    marks: [
      { who: "N", pages: "p. 185", what: "List of features: urgency, heat, passivity, adversarial relation to 'rationality'" },
      { who: "N", pages: "pp. 186–187", what: "The adversary view, and what it captures in her story (currents, warring winds, torn limb from limb)" },
      { who: "N", pages: "p. 187", what: "Why the neo-Stoic view 'appears to be in trouble': thoughts seem calm, active, controlled" },
      { who: "N", pages: "pp. 191–192", what: "Judgment = assent to an appearance; the sun 'a foot wide'" },
      { who: "N", pages: "pp. 192–193", what: "Mother example: 'sitting in the hands of the world'; the 'I'm fine' denial case; vulnerable externalities" },
      { who: "N", pages: "pp. 194–195", what: "Reason is dynamic; running to the hospital as 'vain mimesis'; assent IS the upheaval" },
    ],
    cards: [
      { term: "The adversary view", body: "Emotions as 'nonreasoning movements': unthinking energies, like gusts of wind or sea currents, that push the person around without seeing an object or holding beliefs about it. 'Pushes' rather than 'pulls'.", ref: "Nussbaum p. 186" },
      { term: "What the adversary gets right", body: "The terrible power and urgency of emotions, the feeling of being swept away 'without my consent', being torn apart, and our passivity and powerlessness before them. If emotions are forces with no link to our thoughts, of course they hit us like an invading ocean.", ref: "Nussbaum pp. 186–187" },
      { term: "Why that looks bad for judgment", body: "Thoughts seem calm and detached, judgments are actively made (not suffered), and thoughts seem like the part of us we control best. So how could a judgment be hot, passive and self-shattering?", ref: "Nussbaum p. 187" },
      { term: "Judgment = assent", body: "Stoic judgment has two steps: something appears to me ('it strikes me that…'), then I accept it, reject it, or leave it open. Accepting is an act of reason reaching out: dynamic, not inert.", ref: "Nussbaum p. 191" },
      { term: "Evaluative & eudaimonistic content", body: "The judgment in grief is not 'Betty Craven is dead' (that could only cause grief). It is 'a person I deeply love, central to my life, is gone forever'. Fully accepting THAT is already being shaken.", ref: "Nussbaum p. 192" },
      { term: "Assent IS the upheaval", body: "We don't first coolly judge and then start grieving. The full recognition is the upheaval: 'putting the world's nail into my own insides'. Knowing can be violent.", ref: "Nussbaum pp. 194–195" },
      { term: "Vulnerable externalities", body: "Emotion-judgments are about things that can be damaged or taken away by events beyond my control. Accepting them shows I let my good depend on the world: that is where the passivity comes from.", ref: "Nussbaum p. 193" },
      { term: "Vain mimesis", body: "Running to the hospital was just an imitation of the real movement: the movement of her thought toward her mother. The kinetic, moving side of emotion belongs to thought itself.", ref: "Nussbaum p. 194" },
    ],
    quiz: [
      { q: "Which feature of emotions does Nussbaum admit the 'other accounts' capture well?", o: ["That emotions have objects", "Their urgency, force and our passivity before them", "That emotions can be right or wrong", "That emotions differ by culture"], a: 1, why: "She says the view 'does capture some important aspects': the terrible power or urgency, the problematic relation to the self, our passivity (pp. 186–187)." },
      { q: "Why does a judgment theory seem, at first, to be 'in trouble' here?", o: ["Because judgments are always false", "Because thoughts seem calm, actively made and under our control", "Because animals can't judge", "Because Prinz has better experiments"], a: 1, why: "Thoughts are imagined as 'detached and calm', judgments are 'actively made, not just suffered' (p. 187)." },
      { q: "According to the Stoic picture Nussbaum uses, what is a judgment?", o: ["A calculation of costs and benefits", "A bodily feeling", "Assent to an appearance", "A sentence you say out loud"], a: 2, why: "'A judgment is an assent to an appearance' (p. 191)." },
      { q: "Someone says: 'Yes, the person I love most is dead and I'll never see her again. But I'm not disturbed at all.' What does Nussbaum say?", o: ["They're very rational", "They are in denial: they haven't really assented to that proposition", "They have a different kind of grief", "They have no body"], a: 1, why: "She says this person is 'in a state of denial', withholding assent, or assenting only to a non-evaluative proposition (pp. 192–193)." },
      { q: "How does Nussbaum explain our PASSIVITY in emotion?", o: ["Emotions come from the animal part of us", "The judgments concern things outside our control on which we let our good depend", "We are passive because the body reacts first", "She denies that we are passive"], a: 1, why: "Emotion-judgments concern 'vulnerable externalities'. Accepting them acknowledges 'a certain passivity before the world' (p. 193)." },
      { q: "What is the relationship between the judgment and the upheaval of grief?", o: ["The judgment causes the upheaval a bit later", "The upheaval causes the judgment", "The full recognition IS the upheaval", "They are unrelated"], a: 2, why: "'That is not preparation for upheaval, that is upheaval itself' (p. 195)." },
      { q: "Why do negative emotions feel like they tear the SELF apart?", o: ["Because the damage concerns me and my own: my attachments, plans and goals", "Because hormones overwhelm the brain", "Because we lose control of our muscles", "Because emotions are irrational"], a: 0, why: "They concern 'damage to me and to my own, to my plans and goals' (p. 190), and the act of assent tears 'my self-sufficient condition' (p. 195)." },
      { q: "Which sentence would get you in trouble in THIS exam answer?", o: ["For Nussbaum, judging is dynamic, not static.", "Unlike Prinz, Nussbaum thinks emotions are judgments, which is more convincing.", "Accepting an evaluative proposition can itself be an upheaval.", "The judgments concern things we don't control."], a: 1, why: "Comparison + opinion in one sentence. Explain Nussbaum on her own terms." },
    ],
    chain: [
      "The other accounts explain the urgency, force and passivity of emotions well.",
      "For Nussbaum, judging means assenting to an appearance, a dynamic act of reason.",
      "Emotion-judgments are evaluative: they say something of great importance to MY life is at stake or lost.",
      "These things are outside my control, so accepting such a judgment means acknowledging my neediness.",
      "So fully accepting it is itself the upheaval: that's where the heat and passivity come from.",
    ],
    coach: {
      needNames: ["nussbaum"],
      points: [
        { label: "Names the feature: urgency/force/heat", re: /urgen|forc|heat|violen|overwhelm|power|intens|swept|tumult/i },
        { label: "Mentions passivity / being out of control", re: /passiv|control|helpless|suffer/i },
        { label: "Judgment as assent to an appearance", re: /assent|appear|accept|embrac/i },
        { label: "Evaluative / eudaimonistic content (importance to my life)", re: /evaluat|eudaimon|importan|valu|flourish|central to/i },
        { label: "Things outside our control / neediness", re: /outside|beyond|external|need|incomplet|depend|vulnerab/i },
        { label: "The recognition itself is the upheaval", re: /upheav|itself|is the|shak|torn|tear/i },
      ],
      offTopic: [/schachter|singer|spinal|hohmann|mirror neuron|facial feedback|elicitation file|cannon/i],
    },
    model: `The "other accounts" are good at explaining how emotions feel from the inside: their urgency and heat, the way they overwhelm us like currents or storms, and our passivity before them. We don't seem to make our emotions; they happen to us, and sometimes they seem to tear the self apart. If emotions were just unthinking bodily forces, this would be easy to explain. A theory that says emotions are judgments seems to have a problem here, because we usually think of judgments as calm, active and under our control.

Nussbaum explains these features within her judgment theory. First, she uses the Stoic idea that judging means assenting to an appearance: something strikes me as being the case, and I accept it, reject it, or leave it open. This acceptance is a movement of reason, so judging is dynamic, not cold.

Second, the judgments that make up emotions are evaluative and about my own flourishing. In grief, the judgment is not just "Betty Craven is dead", but "a person I deeply love, who is central to my life, is gone forever". Fully accepting this is already being shaken. It doesn't first happen calmly and then cause a reaction; the recognition itself is the upheaval. Someone who claimed to accept it and stay totally calm would be in denial.

Third, these judgments are about things outside our control that we let our good depend on. This explains the passivity. While Nussbaum was flying home, the picture of her mother's death was "sitting in the hands of the world". She could not accept or reject it. In emotions we acknowledge our neediness and incompleteness. And because the damage concerns "me and my own", the emotion feels like it tears the self apart. Even the bodily movement, running to the hospital, is only an imitation of the movement of thought toward the person she loved.`,
    forgeSeeds: [
      "On p. 193 Nussbaum says the judgment is 'sufficient' for the emotion. Does that mean the bodily feelings are caused by the judgment, or that they are part of it?",
      "If assenting is something reason does, how can we be passive in grief at the same time?",
      "How would Nussbaum explain being suddenly startled by a loud noise, before any judgment?",
    ],
  },
  // ---------------------------------------------------------------- Q2
  {
    id: "q2",
    short: "Emotions & well-being",
    emoji: "🪔",
    color: "#7b5cd6",
    question: `For Nussbaum and Prinz, emotions are connected to our well-being. Nussbaum sees them as "eudaimonistic" (p. 189); for Prinz, they are connected to "core relational themes" (p. 52-53). Explain in your own words which connection emotions have to our well-being in Nussbaum's and Prinz' respective accounts of emotions.`,
    decode: [
      { tag: "Part A", text: "Nussbaum: what does 'eudaimonistic' mean, and how does it tie emotions to MY flourishing?" },
      { tag: "Part B", text: "Prinz: what are core relational themes, and how do bodily perceptions come to be about our well-being?" },
      { tag: "Not asked", text: "Which link is better, or how they differ. Two separate explanations, side by side, no verdict." },
    ],
    marks: [
      { who: "N", pages: "p. 189", what: "Value is 'of a particular sort': important for its role in MY life; the Rückert 'small lamp' / 'my tent'" },
      { who: "N", pages: "pp. 189–190", what: "Eudaimonistic: 'How should I live?'; not merely instrumental; 'damage to me and to my own'" },
      { who: "N", pages: "p. 192 & p. 184", what: "Judgment is evaluative and eudaimonistic; neediness before what we don't control" },
      { who: "P", pages: "pp. 52–53", what: "Objection 4: fatigue/starvation vs. core relational themes (Lazarus); list of themes" },
      { who: "P", pages: "pp. 54–55", what: "Reliable causation gives content: fear represents danger; elicitation files" },
      { who: "P", pages: "p. 57", what: "Embodied appraisal: 'representation of an organism-environment relation that bears on well-being'" },
    ],
    cards: [
      { term: "Eudaimonia", body: "Greek for human flourishing: the answer to 'How should I live?'. It includes everything the person values for its own sake. 'Happiness' is a misleading translation.", ref: "Nussbaum pp. 189–190" },
      { term: "Eudaimonistic emotions", body: "Emotions are concerned with the agent's own flourishing. I don't fear every catastrophe in the world, only those threatening my cherished relationships and projects.", ref: "Nussbaum p. 189" },
      { term: "Not selfish, but 'mine'", body: "The objects may be loved for their own sake (her mother had intrinsic worth). But what makes the emotion centre on her is that she is MY mother, part of MY life.", ref: "Nussbaum p. 189" },
      { term: "The small lamp in my tent", body: "Like Rückert's poem: emotions are localized. They focus on the lamp that went out in my tent, not on the light and darkness of the universe.", ref: "Nussbaum p. 189" },
      { term: "Core relational themes", body: "Lazarus's term: organism/environment relations that bear on well-being. Dangers, losses, threats, achievements, status demotions, transgressions.", ref: "Prinz p. 53" },
      { term: "Why fatigue isn't an emotion", body: "Starvation and fatigue matter for well-being too, but they are states of the organism, not relations between organism and environment. So they don't count.", ref: "Prinz p. 53" },
      { term: "Meaning through reliable causes", body: "A mental state represents what reliably causes it. Our fear-body-pattern is reliably caused by danger (loud noises, looming objects, loss of support), so perceiving it represents danger.", ref: "Prinz pp. 54–55" },
      { term: "Embodied appraisal", body: "An appraisal = any representation of an organism-environment relation that bears on well-being. Bodily perceptions do this, not through concepts, but by being in the right causal relations. They tell us 'how we are faring'.", ref: "Prinz p. 57" },
    ],
    quiz: [
      { q: "What does 'eudaimonistic' mean in Nussbaum's account?", o: ["Concerned with pleasure", "Concerned with the agent's own flourishing", "Concerned with what is best for everyone", "Concerned with the body"], a: 1, why: "'The emotions appear to be eudaimonistic—that is, concerned with the agent's flourishing' (p. 189)." },
      { q: "Why don't I fear every catastrophe happening anywhere in the world (according to Nussbaum)?", o: ["Because I don't know about them", "Because emotions focus on what plays a role in MY life", "Because my body can't react to all of them", "Because they aren't dangers"], a: 1, why: "Fear is inspired by damage threatening 'my cherished relationships and projects' (p. 189)." },
      { q: "Does 'eudaimonistic' mean that I only value people as tools for my own happiness?", o: ["Yes, emotions are selfish", "No: they can be loved for their own sake, but as part of MY life", "Yes, that's what eudaimonia means", "Nussbaum doesn't say"], a: 1, why: "Objects 'may be invested with intrinsic worth'. What matters is that they are constituents of a life that is mine (pp. 189–190)." },
      { q: "For Prinz, what is a core relational theme?", o: ["A recurring dream", "An organism/environment relation that bears on well-being", "A cultural rule for feelings", "A brain region"], a: 1, why: "Core relational themes are 'organism/environment relations that bear on well-being' (p. 53)." },
      { q: "Why is fatigue NOT an emotion for Prinz, even though it affects well-being?", o: ["It's too slow", "It is a state of the organism, not a relation to the environment", "It has no bodily change", "It isn't conscious"], a: 1, why: "Starvation and fatigue 'are not relationships between an organism and the environment; they are states of the organism' (p. 53)." },
      { q: "How can a perception of the BODY be about danger (Prinz)?", o: ["We consciously judge that something is dangerous", "The bodily pattern is reliably caused by dangers, so it represents danger", "It can't, Prinz admits this", "Danger is a feeling in the stomach"], a: 1, why: "Content by reliable causation: 'The perception of that bodily state represents danger, because it is under the reliable causal control of dangerousness' (p. 55)." },
      { q: "What does Prinz mean by 'appraisal'?", o: ["An evaluative judgment with concepts", "Any representation of an organism-environment relation bearing on well-being", "A price estimate", "A memory"], a: 1, why: "He redefines appraisal 'not as an evaluative judgment, but as any representation of an organism-environment relation that bears on well-being' (p. 57)." },
      { q: "Which of these is NOT a core relational theme in Prinz's list?", o: ["Danger", "Loss", "Hunger", "Status demotion"], a: 2, why: "The list: dangers, losses, threats, achievements, status demotions, transgressions (p. 53). Hunger is a state of the organism." },
    ],
    chain: [
      "Prinz: emotions are perceptions of bodily changes.",
      "These bodily changes are characteristically caused when we face core relational themes (danger, loss, insult…).",
      "Core relational themes are relations between organism and environment that bear on well-being.",
      "Because the bodily pattern is reliably caused by such themes, perceiving it represents them.",
      "So emotions are 'embodied appraisals': they tell us how we are faring, without judgment.",
    ],
    coach: {
      needNames: ["nussbaum", "prinz"],
      points: [
        { label: "Nussbaum: eudaimonistic = about MY flourishing", re: /eudaimon|flourish/i },
        { label: "Nussbaum: objects important for their role in my life ('my tent')", re: /my life|own life|tent|lamp|role|my own|cherish|attach/i },
        { label: "Nussbaum: not merely instrumental / can be valued for own sake", re: /own sake|intrinsic|instrument|not selfish|tool/i },
        { label: "Prinz: core relational themes = organism-environment relations bearing on well-being", re: /core relational|organism|environment/i },
        { label: "Prinz: examples (danger, loss, threat, achievement…)", re: /danger|loss|threat|achiev|transgress|demotion|insult/i },
        { label: "Prinz: reliable causation / embodied appraisal ('how we are faring')", re: /reliab|caus|embodied apprais|apprais|faring|represent/i },
      ],
      offTopic: [/schachter|singer|spinal|hohmann|mirror neuron|as-if|as if loop|cannon|sun.*foot/i],
    },
    model: `For Nussbaum, emotions are eudaimonistic: they are concerned with the person's own flourishing (eudaimonia), that is, with the person's idea of what it means to live a good life. An emotion sees its object as important for the role it plays in my life. I don't fear every catastrophe in the world, but the damage that threatens my cherished relationships and projects. I grieve for someone who was an important part of my life. This doesn't mean that I see people only as tools for my own happiness: they can be loved for their own sake. But the emotion focuses on them because they are part of my life, like the "small lamp" in "my tent" in Rückert's poem. So emotions are judgments that something outside my control is of great importance for my flourishing. In such judgments I acknowledge that my well-being depends on things I don't fully control. That is also why negative emotions feel as if they tear the self apart: they concern damage to me and my own, to my plans and goals.

For Prinz, emotions are perceptions of bodily changes, and their connection to well-being comes from the situations that cause these changes. He uses Lazarus's idea of core relational themes: relations between an organism and its environment that bear on its well-being, like dangers, losses, threats, achievements, status demotions or transgressions. This is what makes some bodily perceptions emotions and not others. Fatigue or starvation also matter for well-being, but they are states of the organism, not relations to the environment. Because certain bodily patterns are reliably caused by these themes, our perception of them represents the themes. For example, the fear pattern represents danger. Prinz therefore calls emotions "embodied appraisals": they represent how we are faring in the world, not by using concepts or making judgments, but by being caused in the right way.`,
    forgeSeeds: [
      "In note 26 (p. 198) Nussbaum says emotions are about the world, not about my conception of eudaimonia. What's the difference?",
      "Can I feel a Prinz-style emotion about something that has nothing to do with my well-being, like a sad movie?",
      "Is an 'achievement' on Prinz's list a relation between organism and environment in the same way a danger is?",
    ],
  },
  // ---------------------------------------------------------------- Q3
  {
    id: "q3",
    short: "Emotions without a body?",
    emoji: "🫀",
    color: "#17a398",
    question: `Some emotions do not seem to come with bodily changes (e.g. nostalgia or feelings that last for a very long time). Explain in your own words why and how the existence of those emotions support Nussbaum's account and how Prinz deals with this argument against accounts like his (and James'/Lange's).`,
    decode: [
      { tag: "Part A", text: "Nussbaum: why do emotions without bodily change fit her view? Hint: bodily changes are not necessary, so emotions can be defined by judgment alone." },
      { tag: "Part B", text: "Prinz: how does he answer the objection 'some emotions don't involve bodily change'? (Objection 2, plus helpful moves from objections 1 and 5.)" },
      { tag: "Not asked", text: "All six objections, or the spinal-injury studies in detail. Use only what answers this objection." },
    ],
    marks: [
      { who: "N", pages: "p. 195", what: "'Would we withdraw our ascription of grief?' Low blood pressure, pulse never above sixty, cold or warm hands: no criterial value" },
      { who: "N", pages: "pp. 195–196", what: "Two kinds of 'feelings'; 'emotions can be defined in terms of judgment alone'" },
      { who: "N", pages: "pp. 188–189", what: "Agitation alone can't tell fear from grief: 'only an inspection of the thoughts'" },
      { who: "P", pages: "pp. 49–50", what: "Objection 2: guilt, loneliness, long-standing love, cerebral emotions; the 'mongrel category' worry" },
      { who: "P", pages: "p. 50", what: "Art critic = 'vague imitations'; Sally and seafood; 'I would defy the critic…'" },
      { who: "P", pages: "p. 48 & pp. 53–54", what: "As-if loop; nostalgia & emotion families distinguished by eliciting conditions" },
    ],
    cards: [
      { term: "The objection", body: "Some emotions don't seem to come with bodily change: guilt, loneliness, love that lasts for years while the body is calm, James's 'cerebral' moral, aesthetic and intellectual feelings.", ref: "Prinz p. 49" },
      { term: "Nussbaum's test", body: "Ask: would we withdraw the label 'grief' if a bodily element were missing? If her pulse never went above sixty or her hands were cold or warm, there'd be no reason to say she wasn't grieving.", ref: "Nussbaum p. 195" },
      { term: "No criterial value", body: "Bodily states and even brain states don't decide whether an emotion is present. Brain states only got their importance by correlating with emotions identified on other grounds.", ref: "Nussbaum p. 195" },
      { term: "Defined by judgment alone", body: "Feelings without content (fatigue, extra energy) may accompany emotion or not. So nothing outside the judgment is necessary: 'emotions can be defined in terms of judgment alone'.", ref: "Nussbaum pp. 195–196" },
      { term: "Prinz: look again", body: "Guilt may have a face: downcast eyes, lowered chin, a blush. Loneliness has enervation. Aesthetic response sends tingles down the spine; the mathematician grins at an elegant proof.", ref: "Prinz pp. 49–50" },
      { term: "Prinz: 'vague imitations'", body: "A critic who praises art with zero bodily response, or someone who claims to be in love but never shows any somatic response: we'd doubt their sincerity. Not real emotions.", ref: "Prinz p. 50" },
      { term: "Prinz: dispositions", body: "Long-standing emotions are dispositions to enter patterned bodily responses. Sally is 'sickened by seafood' without being sick all the time. Love doesn't vanish in quiet phases.", ref: "Prinz p. 50" },
      { term: "Prinz: families & as-if loops", body: "Subtler emotions (like nostalgia) can share the bodily pattern of an emotion family and be told apart by their eliciting conditions. And the brain can simulate bodily change via an 'as-if loop'.", ref: "Prinz p. 48, pp. 53–54" },
    ],
    quiz: [
      { q: "Why do emotions without bodily change SUPPORT Nussbaum's account?", o: ["Because they show bodily change isn't necessary, so the judgment is what makes the emotion", "Because they prove that emotions are irrational", "Because they show emotions are animal", "Because they show that the body causes judgments"], a: 0, why: "Nussbaum argues no non-judgment element is necessary, so 'emotions can be defined in terms of judgment alone' (pp. 195–196)." },
      { q: "What would Nussbaum conclude if her pulse never went above sixty during her grief?", o: ["She wasn't really grieving", "Nothing: it would be no reason to deny she was grieving", "She was in denial", "Her grief was false"], a: 1, why: "'There would not, I think, be the slightest reason to conclude that I was not grieving' (p. 195)." },
      { q: "Why doesn't Prinz simply accept that some emotions are bodily and some aren't?", o: ["Then 'emotion' would be a mongrel category, and it would be a puzzle why one word covers both", "Because James forbade it", "Because there are only six emotions", "He does accept it"], a: 0, why: "Conceding a 'mongrel category' would leave the puzzle of why one word 'lords over such a motley' (p. 49)." },
      { q: "How does Prinz handle long-standing love, when the body is calm for days?", o: ["It isn't love", "It's a disposition to enter patterned bodily responses", "It's a judgment", "It's a mood"], a: 1, why: "'Long-standing emotions deserve to be called emotions only because they dispose us to enter into patterned bodily responses' (p. 50)." },
      { q: "What is the point of 'Sally is sickened by seafood'?", o: ["Seafood is unhealthy", "A somatic state can be a standing disposition without constant bodily perturbation", "Emotions are like illnesses", "Disgust is a basic emotion"], a: 1, why: "Being sickened by seafood doesn't mean she's always sick, but it's still a somatic state (p. 50)." },
      { q: "What does Prinz say about an art critic who 'loves' a painting with absolutely no bodily response?", o: ["That is a perfect emotion", "We might question her sincerity: it's a 'vague imitation'", "It shows Nussbaum is right", "Critics have special brains"], a: 1, why: "'Some alleged cases of disembodied emotions can be dismissed as vague imitations' (p. 50)." },
      { q: "How could Prinz deal with a subtle emotion like nostalgia that seems to lack its own bodily profile?", o: ["Say it has no content", "It belongs to an emotion family sharing a bodily pattern, distinguished by eliciting conditions", "Say it's purely a judgment", "Ignore it"], a: 1, why: "Emotions belong to families with shared bodily states and can be 'distinguished by their eliciting conditions' (pp. 53–54)." },
      { q: "Which of these is a TRAP sentence for this answer?", o: ["Nussbaum says bodily states have no criterial value.", "Prinz says long-standing emotions are dispositions.", "In my opinion, Prinz's reply about guilt's 'face' is weak.", "Prinz defies critics to find an emotion without a bodily mark."], a: 2, why: "Opinion. The question asks how Prinz deals with the argument, not whether he succeeds." },
    ],
    chain: [
      "Objection: some emotions (guilt, nostalgia, long-lasting love) seem to have no bodily change.",
      "Prinz refuses to call 'emotion' a mongrel category: everything that deserves the name should fit.",
      "So he looks again: guilt has a face and a blush, aesthetic delight has tingles.",
      "Cases with truly zero bodily response are 'vague imitations', not sincere emotions.",
      "Long-standing emotions are dispositions to bodily responses, like Sally and seafood.",
    ],
    coach: {
      needNames: ["nussbaum", "prinz"],
      points: [
        { label: "Nussbaum: bodily changes not necessary (pulse, blood pressure)", re: /necessar|pulse|blood|criteri|withdraw|without bod/i },
        { label: "Nussbaum: so emotion is defined by the judgment alone", re: /judg/i },
        { label: "Prinz: rejects 'mongrel category' / all emotions are embodied", re: /mongrel|category|every emotion|all emotions|single emotion/i },
        { label: "Prinz: hidden bodily marks (guilt's face, blush, tingles)", re: /blush|face|tingl|grin|downcast|chin|pang|enervat/i },
        { label: "Prinz: no bodily response → not sincere / imitation", re: /sincer|imitat|disingenuous|confused|critic/i },
        { label: "Prinz: long-standing emotions as dispositions (Sally)", re: /disposi|sally|seafood/i },
      ],
      offTopic: [/schachter|singer|hula|mirror neuron|cannon|eudaimon|core relational/i],
    },
    model: `Nussbaum argues that emotions can be defined by judgment alone. To test this, she asks whether there is any element we need for an emotion that is not part of the judgment: would we stop calling something grief if that element were missing? Her answer is no. If her blood pressure had been low during her grief or her pulse had never gone above sixty, there would be no reason to say she wasn't grieving. Whether her hands were cold or warm, sweaty or dry, doesn't decide anything. Brain states only seem important because they correlate with emotions we have already identified in another way. Feelings without content, like fatigue or extra energy, may come with an emotion or not. So bodily changes are not necessary, and what makes an emotion the emotion it is, is the evaluative judgment. Emotions like nostalgia or a love that lasts for years without bodily agitation fit this well: the judgment is clearly there, while bodily change is not. They show that the body is not what defines an emotion.

Prinz takes this as a serious objection, because for him emotions are perceptions of bodily changes. He doesn't want to accept that emotions are a "mongrel category" with some bodily and some non-bodily members, because then it would be unclear why one word covers both. Instead he argues that every real emotion has a bodily mark. First, many supposed examples do have bodily signs if we look closer: guilt may have downcast eyes, a lowered chin or a blush, loneliness has a draining tiredness, and aesthetic or intellectual emotions come with tingles or a satisfied grin. Second, if someone claims to have an emotion but shows absolutely no bodily response, like a cold art critic or someone "in love" who never shows anything, we would doubt they really have it: these are "vague imitations". Third, long-standing emotions are dispositions to enter certain bodily states, just as Sally can be "sickened by seafood" without always feeling sick. Love doesn't disappear in its quiet phases. Prinz also has other tools: emotions like nostalgia can share the bodily pattern of an emotion family and be distinguished by what causes them, and the brain can simulate bodily changes through an "as-if loop".`,
    forgeSeeds: [
      "On p. 50 Prinz says long-standing emotions are dispositions. Is a disposition something I perceive? If not, how is it still 'a perception of the body'?",
      "Is Nussbaum's 'low pulse during grief' a case of no bodily change at all, or just a different bodily change?",
      "Where would nostalgia fit in Prinz's emotion families? Is it closer to sadness or to joy?",
    ],
  },
];

const FORGE_TYPES = [
  { id: "clarify", label: "Clarify a term", hint: "You found a word or phrase you can't explain in your own words.", tpl: (a, p, c, x) => `On ${p || "p. __"}, ${a} uses "${c || "___"}". Does it mean ${x || "___"}, or something else?` },
  { id: "example", label: "Test with a case", hint: "Throw a concrete example at the theory and see what it says.", tpl: (a, p, c, x) => `How would ${a} explain ${x || "___ (your example)"}${c ? `, given the idea of "${c}"` : ""}${p ? ` (${p})` : ""}?` },
  { id: "step", label: "Probe a step", hint: "You see the premise and the conclusion, but not the bridge.", tpl: (a, p, c, x) => `On ${p || "p. __"}, how does ${a} get from "${c || "___"}" to ${x || "___"}? What's the missing step?` },
  { id: "stuck", label: "Name your stuck point", hint: "Honest and very useful for the teacher.", tpl: (a, p, c, x) => `I understand ${a}'s idea of "${c || "___"}"${p ? ` (${p})` : ""}, but I don't see how it fits with ${x || "___"}.` },
];

const CONCEPTS = {
  Nussbaum: ["assent to an appearance", "eudaimonistic", "vulnerable externalities", "neediness and incompleteness", "intentional object", "upheaval", "vain mimesis", "pushes rather than pulls", "criterial value", "defined in terms of judgment alone"],
  Prinz: ["core relational themes", "embodied appraisal", "elicitation file", "as-if loop", "reliable causation", "formal vs. particular object", "disposition (Sally & seafood)", "emotion families", "vague imitations", "mongrel category"],
};
