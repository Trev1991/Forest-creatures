const creatures = [
  { name: `Merfolk`, type: `Water`, location: `Coral Bay` },
  { name: `Phoenix`, type: `Fire`, location: `Ashen Peaks` },
  { name: `Griffin`, type: `Air`, location: `Skyhold` },
  { name: `Kelpie`, type: `Water`, location: `Enchanted Forest` },
  { name: `Dryad`, type: `Earth`, location: `Enchanted Forest` }
];

// 1. Find first Water creature
const firstWaterCreature = creatures.find((creature) => creature.type === `Water`);
console.log(firstWaterCreature.name);

// 2. Find index of Griffin
const griffinIndex = creatures.findIndex((creature) => creature.name === `Griffin`);
console.log(griffinIndex);

// 3. Find first creature last seen in Enchanted Forest
const forestCreature = creatures.find((creature) => creature.location === `Enchanted Forest`);
console.log(forestCreature);