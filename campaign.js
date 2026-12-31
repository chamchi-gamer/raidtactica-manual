// Raid Tactica — public campaign data (no plot-reveal or internal design tables).
// Add later dungeons here, keeping stable IDs and bilingual values.
const CAMPAIGN_ART=[];
const addCampaignArt=(file,title,caption)=>{
  const n=ART.length;
  ART.push([file,title,caption,false]);
  CAMPAIGN_ART.push(n);
  return n;
};
const A01=addCampaignArt('expeditions/d01-entrance.png',L('The Last Beacon','꺼지지 않는 봉화'),L('A distant light still burns above a ruined border fortress.','폐허가 된 국경 요새 위로 여전히 불빛이 타오른다.'));
const A02=addCampaignArt('expeditions/d02-entrance.png',L('The Road of the Lost','망향의 길'),L('Refugees travel the roads under a gathering dusk.','저무는 하늘 아래 고향을 떠난 피난민들의 행렬.'));
const A03=addCampaignArt('expeditions/d03-entrance.png',L('The Sunken Kingdom','가라앉은 왕국'),L('The settlements and ancient waterways of the wetlands.','습지의 수상 마을과 오래된 수로.'));
const A04=addCampaignArt('expeditions/d04-entrance.png',L('Banners of the Crown','왕관의 깃발 아래'),L('The great fortress of Arden beneath the crimson banners.','진홍색 군기 아래 빛나는 아르덴의 성채.'));
addCampaignArt('expeditions/arden-banner.png',L('The Banner of Arden','아르덴 왕국의 깃발'),L('Four golden towers, a sword and a beacon upon crimson.','진홍색 바탕에 네 개의 황금 성탑, 검과 봉화.'));
ART.push(['logo-ko.png',L('Raid Tactica · Korean logo','레이드 택티카 · 한국어 로고'),L('Korean title emblem.','한국어 타이틀 로고.'),true]);

const CAMPAIGN=[
 {
  id:'d01',raid:false,artIndex:A01,
  title:L('The Last Beacon','꺼지지 않는 봉화'),
  region:L('Abandoned Borderlands · Northern Fortress','버려진 국경지대 · 북쪽 국경 요새'),
  summary:L('A beacon still burns above the northern fortress. It might promise shelter, supplies, or an answer to the silence that has overtaken the borderlands.','북쪽 국경 요새 위에는 아직 봉화가 타오른다. 그곳에 안전한 거처와 물자, 혹은 국경지대를 뒤덮은 침묵의 이유가 남아 있을지도 모른다.'),
  story:L('The guild’s first company takes to roads haunted by frightened survivors, starving beasts, raiders and the risen dead. The light offers hope, but no guarantee of safety.','길드의 첫 원정대는 두려움에 빠진 생존자와 굶주린 야수, 약탈자, 되살아난 망자들이 배회하는 길을 나선다. 저 불빛은 희망이지만 안전을 약속하지는 않는다.'),
  focus:[
   [L('Learn the company','원정대의 기초'),L('Understand roles, positioning, signature abilities and the enemy before choosing a formation.','역할, 진형, 대표 스킬과 적의 특징을 파악하고 편성을 결정한다.')],
   [L('Choose a path','경로 선택'),L('Weigh battles, rest and discoveries along a branching route through three acts.','세 막으로 이어지는 분기형 경로에서 전투와 휴식, 탐험의 가치를 저울질한다.')],
   [L('Keep the survivors together','동료와 함께 살아남기'),L('Aid those you meet, recover useful equipment and preserve strength for the fortress ahead.','도움을 기다리는 이들을 돕고 장비를 확보하며 요새를 향할 힘을 남겨둔다.')]
  ],
  loot:L('Equipment rewards are limited to Uncommon (green) equipment, forming the first foundation for a growing roster.','장비 보상은 고급(녹색) 등급으로 제한되며 성장하는 로스터의 기초를 마련한다.'),
  requirements:L('The opening expedition.','최초 원정.')
 },
 {
  id:'d02',raid:false,artIndex:A02,
  title:L('The Road of the Lost','망향의 길'),
  region:L('The roads of the Crownlands','왕관령의 가도'),
  summary:L('Beyond the northern fortress, a long procession of refugees seeks a safe road. Among them are strangers whose stories reach far beyond the ruined border.','북쪽 요새를 떠난 길드는 안전한 길을 찾는 긴 피난민 행렬을 마주한다. 그들 사이에는 폐허가 된 변경 너머의 이야기를 품은 낯선 이들도 있다.'),
  story:L('The company lends its strength to the travellers. On roads where order has broken down, danger may come from the woods, from the darkness beyond a campfire, or from unexpected quarters.','원정대는 피난민에게 힘을 보탠다. 질서가 무너진 가도에서는 숲속에서도, 모닥불 너머의 어둠에서도, 전혀 예상하지 못한 곳에서도 위협이 나타날 수 있다.'),
  focus:[
   [L('Escort the travellers','피난민 호위'),L('Keep the expedition moving while aiding those who cannot defend themselves.','스스로를 지킬 수 없는 이들을 도우며 행렬의 이동을 이어 간다.')],
   [L('Unfamiliar threats','정체불명의 위협'),L('Adapt formation and equipment to ambushes and changing enemy compositions.','습격과 달라지는 적 조합에 맞춰 진형과 장비를 조정한다.')],
   [L('Resourceful decisions','위험과 보상의 선택'),L('Choose routes with the company’s health, condition and future equipment needs in mind.','원정대의 체력과 컨디션, 앞으로 필요한 장비를 고려하여 길을 선택한다.')]
  ],
  loot:L('Expand the guild’s equipment options and prepare several heroes, rather than a single core party, for the campaigns ahead.','길드의 장비 선택지를 넓히고 주력 파티뿐 아니라 이후 원정에 참여할 여러 영웅을 준비한다.'),
  requirements:L('Follow the first expedition, The Last Beacon.','D01 꺼지지 않는 봉화 이후.')
 },
 {
  id:'d03',raid:false,artIndex:A03,
  title:L('The Sunken Kingdom','가라앉은 왕국'),
  region:L('Wetlands · Waterways and floating settlements','습지 · 수로와 수상 마을'),
  summary:L('Beyond the roads lies a world of waterways, old stone and mist. Troll and Lizardfolk settlements still trade beneath the trees, yet the waters have begun to recede in ways no boatman can explain.','가도를 벗어나면 물길과 오래된 석조 유적, 안개가 뒤덮인 세계가 펼쳐진다. 트롤과 리자드폭의 수상 공동체는 여전히 교역하지만, 물이 알 수 없는 이유로 사라지고 있다.'),
  story:L('Escort the first refugee boat to safety and seek passage for those who follow. The upper waterways conceal predators, submerged ruins and a creature whose name has passed between generations.','첫 피난선을 안전한 곳으로 호위하고 뒤따르는 이들이 지나갈 수로를 찾아라. 상류에는 포식자와 가라앉은 유적, 여러 세대에 걸쳐 이름이 전해진 존재가 숨어 있다.'),
  focus:[
   [L('The settlements on water','물 위의 도시'),L('Meet the inhabitants and decide between trade, treatment, exploration and further combat.','주민들을 만나 교역과 치료, 탐사와 추가 전투 사이에서 결정한다.')],
   [L('Control and rescue','제어와 동료 구출'),L('Prepare for forced displacement, dangerous pulls and interruptions. No single class is meant to be mandatory.','끌어당김, 위치 변화, 위험한 흡입과 중단 기믹에 대비한다. 특정 직업만이 정답이 되지는 않는다.')],
   [L('The shrinking waterways','사라지는 물길'),L('Follow the clues upstream and open a safe passage for the refugees.','상류의 단서를 좇아 피난민이 지나갈 길을 열어 준다.')]
  ],
  loot:L('Equipment choices emphasize preparation for control, movement and longer expeditions; build depth across your roster.','제어, 이동 대응과 긴 원정을 고려해 장비를 선택하고 길드 로스터의 전력을 넓힌다.'),
  requirements:L('Follow The Road of the Lost.','D02 망향의 길 이후.')
 },
 {
  id:'d04',raid:false,artIndex:A04,
  title:L('Banners of the Crown','왕관의 깃발 아래'),
  region:L('Kingdom of Arden · Royal front line','아르덴 왕국 · 왕국군 전선'),
  summary:L('Light breaks through the clouds over the fortress of Arden. Here, the royal army still raises its banners, receives refugees and resists the dangers pressing against its walls.','먹구름 사이로 아르덴 성채에 빛이 내리쬔다. 이곳에서는 왕국군이 여전히 깃발을 높이 들고 피난민을 맞이하며 성벽을 위협하는 적에게 맞서고 있다.'),
  story:L('Stand with the soldiers at a turning point in the defence of the Crownlands. The guild must help protect the gates and decide when to rely on the kingdom’s military strength.','왕관령의 운명이 걸린 전선에서 왕국군과 함께 싸워라. 길드는 성문을 지키며 언제 직접 적을 상대하고 언제 왕국군의 힘을 빌릴지 결정해야 한다.'),
  focus:[
   [L('Royal military support','왕국군 지원'),L('Use the army’s support to remove eligible enemy nodes, or fight them yourself for equipment opportunities.','왕국군 지원으로 지원 가능한 적 노드를 제거하거나, 직접 전투해 장비를 획득할 기회를 노린다.')],
   [L('Defend the gates','성문 수호'),L('Prepare to meet a coordinated assault. Keep the expedition ready for a prolonged defence.','조직적인 공세에 대비하여 길어진 방어전 속에서도 원정대의 전력을 유지한다.')],
   [L('Prepare a raid roster','레이드 로스터 준비'),L('Your choices now serve the next objective: equipping and sustaining two parties of five.','이 원정의 선택은 다섯 명씩 두 파티를 꾸리는 다음 목표를 위한 준비가 된다.')]
  ],
  loot:L('Uncommon equipment remains the mainstay. The current reward design includes a limited chance to obtain higher-tier Rare equipment; that equipment is not intended as a mandatory raid entry requirement.','고급(녹색) 장비가 주축이며, 현재 보상 설계에는 제한된 확률의 상위 희귀(Rare) 장비가 포함된다. 희귀 장비를 레이드 진입의 필수 조건으로 삼지는 않는다.'),
  requirements:L('Follow The Sunken Kingdom. Clear all four Chapter I dungeons for the first raid.','D03 가라앉은 왕국 이후. 챕터 1의 던전 네 곳을 모두 클리어하면 첫 레이드 도전 자격을 얻는다.')
 },
 {
  id:'r01',raid:true,artIndex:null,
  title:L('The Hollow Regent','공허한 섭정'),
  region:L('Chapter I · The first raid','챕터 1 · 첫 번째 레이드'),
  summary:L('The war is not over when the gates are defended. For the first time, the guild must marshal two companies and face the greater threats beyond the royal front line.','성문을 지켜냈다고 전쟁이 끝난 것은 아니다. 이제 길드는 처음으로 두 파티를 결집하여 왕국군 전선 너머의 더 거대한 위협에 맞서야 한다.'),
  story:L('A raid is not a branching dungeon. It is a fixed sequence of formidable boss battles, each demanding a battle plan, complementary specializations and a roster prepared for the entire expedition.','레이드는 분기형 던전과 다르다. 정해진 순서로 이어지는 강력한 보스전으로 구성되며, 각 전투에는 전술 계획과 상호 보완적인 전문화, 원정 전체를 감당할 로스터가 필요하다.'),
  focus:[
   [L('Two parties, one raid','두 파티, 하나의 레이드'),L('Field up to ten active heroes in two parties of five. Build party-level and raid-wide cooperation around the encounter.','최대 10명을 5명씩 두 파티로 편성한다. 조우에 맞게 파티 단위와 레이드 전체의 협력을 설계한다.')],
   [L('A fixed boss sequence','고정 순서의 연속 보스전'),L('Prepare for multiple phases and complementary tactical requirements as the expedition progresses.','원정이 진행되며 달라지는 다단계 보스전과 상호 보완적인 전술 요구에 대비한다.')],
   [L('Plan before battle','전투 전 계획'),L('Choose specializations, formation and equipment from the roster you have developed through the chapter. Rare equipment is an advantage, not a prerequisite.','챕터 동안 육성한 로스터의 전문화와 진형 및 장비를 선택하라. 희귀 장비는 유리한 요소이지 필수 조건은 아니다.')]
  ],
  loot:L('Bring a well-equipped roster and sufficient supplies. Victory marks the completion of the first campaign chapter. Specific encounter details and rewards will be revealed separately.','충분한 장비를 갖춘 로스터와 보급품을 준비하라. 승리는 첫 캠페인 챕터의 완수를 의미한다. 조우 및 보상의 세부 사항은 차후 공개된다.'),
  requirements:L('Clear D01, D02, D03 and D04. Repeating one dungeon does not substitute for a distinct clear.','D01, D02, D03, D04를 모두 클리어해야 한다. 동일 던전을 반복해도 다른 던전의 클리어를 대신할 수 없다.')
 }
];
