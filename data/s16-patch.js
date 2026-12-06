// Season 16 (patch 3.3.0, build 74415, December 1, 2026): patch-note values the live game files (also build 74415) still do not show.
// Everything else from the patch notes is in the files now. Three are values the files leave at 0 (Righteous Will, Light's Epiphany, Bone Graft).
// The rest are cases where the notes and the files disagree; the planner follows the notes. Drop an op once the files match it (check __D4X.PATCH_MISS).
// s15: the old Season 15 data keeps its two zero fixes. Applied by js/app.js before anything reads the data. Each op replaces the first match only.
window.D4PATCH = {
 "live": [
  {
   "t": "u",
   "name": "March of the Stalwart Soul",
   "from": "[100 – 120]",
   "to": "[70 – 100]"
  },
  {
   "t": "a",
   "name": "Moonrise",
   "from": "[60 – 100]",
   "to": "[60 – 80]"
  },
  {
   "t": "a",
   "name": "Scornful",
   "from": "[30 – 45]",
   "to": "[50 – 70]"
  },
  {
   "t": "a",
   "name": "Infestation",
   "from": "[60 – 90]",
   "to": "[60 – 80]"
  },
  {
   "t": "s",
   "name": "Light's Epiphany",
   "tier": 1,
   "from": "<b class=\"num\">0%</b></span> increased Maximum Life",
   "to": "<b class=\"num\">45%</b></span> increased Maximum Life"
  },
  {
   "t": "n",
   "name": "Bone Graft",
   "from": "<b class=\"num\">0%[x]</b>",
   "to": "<b class=\"num\">70%[x]</b>"
  },
  {
   "t": "sf",
   "cls": "Paladin",
   "id": "Paladin_Trinity",
   "i": 0,
   "from": "25",
   "to": "50"
  },
  {
   "t": "sf",
   "cls": "Warlock",
   "id": "Warlock_DemonicSlash",
   "i": 2,
   "from": "0.64",
   "to": "2.88"
  },
  {
   "t": "sf",
   "cls": "Warlock",
   "id": "Warlock_UltimateDemon",
   "i": 25,
   "from": "7",
   "to": "10"
  },
  {
   "t": "s",
   "name": "Cathan's Righteous Will",
   "tier": 2,
   "from": "<b class=\"num\">0</b></span> seconds",
   "to": "<b class=\"num\">20</b></span> seconds"
  }
 ],
 "s15": [
  {
   "t": "s",
   "name": "Cathan's Righteous Will",
   "tier": 2,
   "from": "<b class=\"num\">0</b></span> seconds",
   "to": "<b class=\"num\">15</b></span> seconds"
  },
  {
   "t": "s",
   "name": "Light's Epiphany",
   "tier": 1,
   "from": "<b class=\"num\">0%</b></span> increased Maximum Life",
   "to": "<b class=\"num\">30%</b></span> increased Maximum Life"
  }
 ],
 "build": "3.3.0.74415"
};
