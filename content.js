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
