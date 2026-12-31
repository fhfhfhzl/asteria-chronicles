// Shared by the mobile and desktop archives.
const chronicleChapters = [
  ['화폐와 모험가 허가', [
    ['골드·실버·코퍼', '금화는 골드, 은화는 실버, 동화는 코퍼로 쓴다. 카르세노의 금융 조합은 환전과 신용 거래를 맡는다. 공통 교역 환산 기준은 1골드=100실버=10,000코퍼. 국가별 환율 및 도시별 개별 물가는 미정이다.'],
    ['등록비 10골드 · v20', '두 시대 모두 만 16세 이상, 등록비 10골드, S급 이상 몬스터 1마리 또는 B급 이상 100마리 토벌 증명 중 하나가 필요하다. 단독·파티 모두 인정하며 균등 기여도는 100%/인원수, 공격·방어·치유·정찰·지원 등 역할을 종합한다. 카이엔은 비용을 다 마련하지 못해 등록하지 못할 뻔했고 바렌이 부족분을 보탰다. 정식 등록 없이도 길드 의뢰 수행, 여행과 자발적 구조가 가능하다. 마력 총량, 모험 실무 등급, 의뢰 위험도, 허가 요건을 따로 기록한다. 1부에는 모험 등급 제도가 없고 후대는 F~SS를 사용한다.']
  ]],
  ['생활과 길의 등불', [
    ['교통과 길 정보', '도보·말·마차·배의 소요 시간과 악천후 단절 구간을 노선별로 기록한다. 역참과 여관은 관측자와 확인 시점을 전한다. 어제 보행자가 건넌 다리도 오늘 짐마차에는 폐쇄될 수 있다.'],
    ['편지와 송금', '애플린에서는 상인이나 정기 마차에 편지를 맡긴다. 후대 벨로른에서는 송금을 접수하고 카르세노 금융 조합의 연계 창구에서 지급한다. 접수표에 금액과 목적지를 쓰고 수령인의 신원을 확인한다. 글을 읽기 어려운 사람에게 직원이 수령인과 금액을 읽어준다.'],
    ['치료와 구호', '위급한 환자는 가까운 시설에서 먼저 처치한다. 신전 구호실은 응급 처치와 단기 보호, 치료원은 수술·입원·경과 관찰, 약재상은 약의 조제와 공급을 맡는다. 시골에서는 역할이 겹친다. 비용은 안정 후 계약·구호 기금·고용 관계를 확인해 정한다.'],
    ['구조·치안·재판', '길드는 생존자 수색과 구조를 계속하고 범죄 흔적은 시간·장소와 함께 경비대에 알린다. 생명을 구하려 현장을 옮겼다면 옮긴 물건과 사람을 기록한다. 경비대는 수사, 관할 재판기관은 판단, 길드 회계 담당은 계약 분쟁을 맡는다.'],
    ['전쟁 보급과 농가', '군은 물자를 받을 때 현금 또는 농가·품목·수량·상환 주체가 적힌 인수증을 준다. 마을은 겨울 식량과 다음 파종 분량을 구분한다. 수레와 말까지 동원하면 남은 작물의 운반도 영향을 받는다.'],
    ['실종자와 유품', '벨로른은 긴급 수색비를 길드에 예치한다. 가족의 선금 없이 위험 정황만으로 출발할 수 있다. 귀환 지연·연락 두절·실종·사망 확인을 구별한다. 연락인은 친족 밖에서 지정하거나 비워둘 수 있다. 대여품과 개인 유품, 미지급 보수를 따로 인계한다.'],
    ['후대 길드의 계약', '지아의 길의 등불은 본편 2부 시작 3년 전인 비교 연표 147년에 시작하는 민간 길드다. 에린이 접수하고 로웬이 위험을 조사한다. 필요하면 테오가 장비를 분석하고 마레트가 보수·증거·부분 완료 조건을 확인한 뒤 지아가 배정한다. 민간 의뢰 예치금, 운영비, 공공 수색비는 구별한다. 국가가 에드릭의 체불임금을 먼저 지급했고 지아는 경매에서 건물을 인수했다.']
  ]],
  ['인물과 시대', [
    ['카이엔과 바렌', '애플린 사과농장을 떠난 카이엔은 모험가 등록비 10골드를 마련하지 못할 뻔했다. 부족한 금액을 보탠 바렌과 함께 모험을 시작했다.'],
    ['시온의 감각', '시온은 실체화되기 전의 악마를 볼 수 있다. 금속 무기 소환과 구마는 각각 별개의 능력이다.'],
    ['아리아와 루비', '두 사람은 니벨른에서 처음 만나 연인이 되었고 2년 동안 함께 살았다. 아리아가 어린아이를 마차에서 구한 날 주민들은 처음으로 아리아의 마법을 보았다.'],
    ['두 영웅의 동행', '전쟁이 끝난 뒤 에일린과 루나는 약 3년 동안 함께 길을 걸으며 고대 마법을 연구했다. 루나는 아리아의 가르침을 이어 에일린에게 마법을 가르쳤다.'],
    ['2부 직전의 벨로른', '지아와 길의 등불은 2부 3년 전 시작하는 정식 프리퀄이다. 파르디아의 벨로른을 중심으로 의뢰·탐사·구조를 다룬다.']
  ]]
];

const chronicleSections = chronicleChapters.map(([category, rows], index) =>
  rows.map(([title, detail], row) => ({id: 'chronicle-11-25-' + index + '-' + row, category, title, detail})));
const chronicleCorrections = [
  ['귀신·악마를 보고 대화할 수 있으며', '실체화 전의 악마를 볼 수 있으며'],
  ['죽은 자의 영혼과 악마 같은 영적 존재를 직접 보고 대화할 수 있었다', '실체화되기 전의 악마를 볼 수 있었다'],
  ['죽은 자의 영혼과 악마를 보고 대화할 수 있었고', '실체화되기 전의 악마를 볼 수 있었고'],
  ['귀신과 악마 등 보이지 않는 존재를 보았고', '실체화되기 전의 악마를 보았고'],
  ['영적 존재를 보고 말하는 오빠', '실체화 전의 악마를 보는 오빠'],
  ['영적 존재를 보고 그들과 대화하는 아들', '실체화 전의 악마를 보는 아들'],
  ['영적 존재를 보는 감각', '실체화 전 악마를 보는 감각'],
  ['영적 존재를 본다는', '실체화 전의 악마를 본다는'],
  ['바르가스와의 싸움에서 아샤를 지키고 사망', '모르텐과의 싸움에서 아샤를 지키고 사망'],
  ['과거 길드 설정에는 몬스터 100마리 토벌과 100골드 수수료라는 허가 요건이 기록되어 있다.', 'v20: 만 16세 이상, 10골드, S급 이상 1마리 또는 B급 이상 100마리 토벌. 단독·파티 인정.'], ['원문에는 정식 허가 요건으로 몬스터 100마리 토벌과 100골드 수수료가 별도로 기재되어 있다.', '과거 100골드 요건은 폐기되었다. v20 등록 조건을 따른다.'], ['금화 10개', '10골드'], ['금화 2개', '2골드'],
  
];
function reviseChronicleText(value) {
  if (typeof value !== 'string') return value;
  for (const [before, after] of chronicleCorrections) value = value.replaceAll(before, after);
  return value;
}
// v22 approved character profiles. Shared by mobile, desktop, and restored local records.
const chronicleProfilesV22 = [
  ["c1", 182, "76", "ENFP", "계획을 꼼꼼히 세우기보다 상황에 맞춰 즉흥적으로 행동한다.", ""],
  ["c2", 182, "80", "ISTJ", "", "근육형 체격이다."],
  ["c3", 186, "약 100", "ESTP", "", "체중의 상당 부분은 발달한 근육에서 비롯된다."],
  ["c4", 167, "57", "ESTJ", "", ""],
  ["c5", 175, "58", "INTJ", "", ""],
  ["c6", 181, "73", "ENFJ", "", ""],
  ["c7", 176, "63", "INTP", "", "마른 편이다."],
  ["c8", 181, "70", "ISFP", "", ""],
  ["c9", 173, "56", "ENTJ", "", ""],
  ["c10", 180, "56", "INFJ", "평소 소식하며 기분이 좋지 않을 때 식사를 거르는 버릇이 있다.", "매우 마른 체격이지만 단련된 근육이 있고 완력이 강하다."],
  ["c11", 161, "44", "INFP", "", ""],
  ["c12", 163, "50", "INFJ", "", ""],
  ["c13", 165, "48", "ESFP", "", "2부 외형 19세 기준. 마른 편이며 근육질보다는 부드러운 체형이다."],
  ["c14", 158, "44", "ENFP", "", ""],
  ["c22", 161, "50", "ISFJ", "", ""],
];
const chronicleProfileCorrectionsV22 = [
  ["정확한 키와 체형 수치는 미확정.", ""],
  ["키와 나머지 얼굴 세부는 확인된 기록에 없다.", "나머지 얼굴 세부는 확인된 기록에 없다."],
  ["머리색·눈동자색·정확한 신장은 현재 확인된 자료에 없다.", "머리색·눈동자색은 현재 확인된 자료에 없다."],
  ["신장·세부 체형은 이 파일에서 확인되지 않았다.", ""],
  ["정확한 신장은 확인되지 않았다.", ""],
  ["시온 다음으로 마른 남성 영웅. 정확한 체중은 미정.", ""],
  ["남성 영웅 중 가장 마른 체형. 정확한 체중은 미정이며 강한 완력은 유지한다.", ""],
];
function applyChronicleProfilesV22(characters) {
  for (const [id, height, weight, mbti, behavior, body] of chronicleProfilesV22) {
    const p=characters.find(row=>row.id===id);
    if(!p)continue;
    let appearance=String(p.appearance||'');
    for(const [before,after] of chronicleProfileCorrectionsV22)appearance=appearance.replaceAll(before,after);
    appearance=appearance.replace(/(?:키|몸무게): (?:약 )?\d+(?:\.\d+)?(?:cm|kg)\.\s*/g,'');
    if(body)appearance=appearance.replaceAll(body,'');
    p.appearance=('키: '+height+'cm. 몸무게: '+weight+'kg.'+(body?' '+body:'')+'\n'+appearance.trim()).trim();
    let personality=String(p.personality||'').replace(/(?:^|\n)MBTI: [A-Z]{4}\.\s*/g,'');
    if(behavior)personality=personality.replaceAll(behavior,'').trim();
    p.personality='MBTI: '+mbti+'.\n'+personality.trim()+(behavior?'\n'+behavior:'');
  }
}

function updateChronicleRecords(archive) {
  const records = [...archive.characters, ...archive.events, ...archive.lore, ...archive.regions, archive.guild];
  for (const record of records) {
    for (const key of ['history','style','family','relationships','notes','detail','description','dialogue','role'])
      if (record[key]) record[key] = reviseChronicleText(record[key]);
  }
  for(const person of archive.characters){
    if(person.id==='c5' && !person.history.includes('루비를 만나 2년') && person.history.includes('연인 루비와 함께 노르벨의 가상 도시')){
      person.history=person.history.replace('연인 루비와 함께 노르벨의 가상 도시', '니벨른에서 루비를 만나 2년 동안 함께 살았다. 마차와 충돌할 뻔한 아이를 구하면서 처음으로 마을 사람들 앞에서 마법을 썼다. 연인 루비와 함께 노르벨의 가상 도시');
    }
  }

  // Current canon: v11–v17 (2026-12-03–07); original source documents remain archival.
  const up = (id, fields) => { const p=archive.characters.find(x=>x.id===id); if(p) Object.assign(p,fields); };
  const get = id => archive.characters.find(x=>x.id===id);
  const change = (id,key,fn) => {const p=get(id);if(p&&typeof p[key]==='string')p[key]=fn(p[key]);};
  const append = (id,key,txt) => change(id,key,s=>s.includes(txt)?s:s+'\n'+txt);
  const familyStory='바렌과 조이는 동갑이다. 바렌은 10세부터 조이를 사랑했고 15세에 연애를 시작했다. 에드문트는 바렌의 부재 중 조이를 투옥하고 고문과 멸시를 가했으며 바렌은 몰랐다. 전쟁 후 두 사람은 재회하여 함께 살았다. 에드문트가 몰래 보낸 전령의 압박으로 임신한 조이는 아무 설명 없이 떠났다. 바렌은 전령 방문과 조이가 떠난 정확한 이유를 몰랐다. 임신 가능성을 짐작해 조이와 아이를 평생 찾았으나 확신하지 못했고 아들의 존재를 확인하지 못했다. 조이는 라우하에서 아이를 홀로 키우고 평생 미혼으로 살다가 88세에 자연사했다. 바렌은 이후 엘레오노라와 원치 않는 정략결혼을 했고 아내를 존중했다. 렌은 두 사람의 직계 5대손이다. 두 사람의 아들은 노먼 피츠다.';
  change('c2','history',s=>s.includes(familyStory)?s:s.split('조이 콜린스와 서로 사랑했으나')[0].trim()+' '+familyStory);
  up('c2',{family:'부: 에드문트. 모: 마리엘. 친남동생: 디트리히(9세), 펠릭스(7세). 배우자: 엘레오노라. 과거 연인: 조이 콜린스. 아들 노먼 피츠 및 직계 5대손 렌 피츠.',relationships:familyStory,speech:'전원에게 존댓말. 이름 뒤에 님을 붙이지 않는다. 조이와 두 남동생에게도 존댓말.'});
  up('c22',{age:'1부 18세 / 88세 자연사',history:familyStory,family:'부 토비아스 콜린스(어부), 모 로잘린 콜린스(해산물 상인), 오빠 에드윈(어부), 여동생 클로에. 과거 연인 바렌. 배우자 없음. 아들 노먼 피츠, 손주 3명. 직계 5대손 렌 피츠.',relationships:'바렌과 재회·동거한 뒤 임신 사실을 숨기고 떠났다. 렌은 두 사람의 직계 5대손. 조이는 전원에게 존댓말.',speech:'전원에게 존댓말.'});
  up('c8',{family:'조이 콜린스와 바렌 드 프리드리히의 모계 직계 5대손. 아버지는 출생 전 사망, 증조부는 렌 2세 때, 조부는 4세 때, 마지막 가족인 어머니는 5세 때 사망. 전쟁 후 배우자 루나.',relationships:'루나와 결혼해 라우하에서 산다. 조이의 후손임은 알지만 바렌의 혈통이라는 사실과 두 사람의 연애는 처음에는 모른다. 혈통을 발견하는 시점·방법은 미정.'});
  append('extra37','family','아들: 바렌, 디트리히, 펠릭스.');
  append('extra37','history','바렌 부재 중 조이를 투옥하고 고문과 멸시를 가했으며, 전후 재회한 두 사람 사이에 몰래 전령을 보내 조이를 압박했다.');
  append('extra38','family','아들: 바렌, 디트리히, 펠릭스.');
  const addPerson=(p)=>{if(!archive.characters.some(x=>x.id===p.id||x.name===p.name))archive.characters.push({magic:'',adventure:'',imageId:'',tags:[],style:'',notes:'',dialogue:'',...p});};
  for(const [id,name,age,appearance,personality] of [['v16_dietrich','디트리히 드 프리드리히','9세','은발, 푸른 눈, 바렌을 닮은 늑대상','영리하고 자존심과 장난기가 강하다. 검술·체스·승마를 좋아한다.'],['v16_felix','펠릭스 드 프리드리히','7세','부드러운 은발, 푸른 눈, 통통한 볼과 강아지상','밝고 호기심 많고 짓궂다. 그림·공놀이·숨바꼭질을 좋아한다.']]){
    addPerson({id,name,age,era:'500년 전',country:'루가르 왕국',race:'블라이드족',role:'프리드리히 공작가의 어린 아들',appearance,personality,family:'부모 에드문트·마리엘, 형 바렌, 나머지 한 명은 친형제.',history:'바렌을 존경하지만 어려워한다. 함께 놀 시간이 적었으며 바렌도 동생들과 가까워지는 방법을 잘 모른다.',relationships:'형 바렌에게 형님이라 부르며 존댓말을 쓴다. 두 어린 형제끼리는 반말.',speech:'바렌에게 존댓말, 어린 형제끼리는 반말.'});
  }
  for(const [id,age] of [['c6','2부 초반 18세 / 후반 19세'],['c7','2부 초반 16세 / 후반 17세'],['c9','2부 초반 19세 / 후반 20세'],['c10','2부 초반 19세 / 후반 20세'],['c11','2부 초반 16세 / 후반 17세'],['c12','1부 본인 인식 14세(합류)·15세(종료) / 2부 외형 19세 / 실제 연령 미상'],['c13','1부 합류 13세·종결 14세 / 2부 실제 164세·외형 19세']])up(id,{age});
  up('c7',{speech:'형 카엘과 세라에게 반말, 그 외 전원에게 존댓말(판타지 저택 기준). 온화하고 논리적.'});
  up('c11',{speech:'친오빠 시온과 카이에게 반말, 그 외 전원에게 존댓말(판타지 저택 기준). 부드럽고 조심스러운 말투.'});
  up('c6',{speech:'2부 인물에게 반말, 1부 인물에게 존댓말(판타지 저택 기준). 공식 외교 예법은 별도.'});
  up('c12',{speech:'2부 인물에게 반말, 1부 인물에게 존댓말. 아리아는 스승님(판타지 저택 기준).'});
  append('c10','history','시온이 버림받았을 때 세라는 8세였다. 죽은 사람의 영혼(귀신)을 보거나 대화하는 능력은 폐기되었다. 악마 감각과 구마, 금속 무기 소환 및 도끼 전투는 유지한다.');
  append('c11','history','시온이 11세에 버림받았을 때 세라는 8세였고 자발적으로 오빠를 따라갔다.');
  change('c5','appearance',s=>s.replace('마력이 많아 노화가 느리지만 불로불사는 아니다.','시간의 탑에서 약 100년간 육체 시간이 멈췄다. 마력량 때문이 아니며 불로불사도 아니다.'));
  change('c12','history',s=>s.replaceAll('500년 동안','약 150년 동안'));
  change('c13','family',s=>s.replace('500년 전 연인: 카이엔 아르벨라제.','1부 짝사랑 대상: 카이엔 아르벨라제. 두 사람은 연인이 아니었다.'));
  append('c13','history','1부 합류 13세, 종결 시 14세, 봉인 5년 후 19세에 녹스를 깨우고 노화가 멈췄으며 2부 실제 나이는 164세다. 약 145년은 노화 정지 기간이며 정신 지배 기간과 동일하지 않다.');
  const zero=get('c_1795287655006_4gm6a');if(zero){zero.age='실제 나이 미정 / 외형 19세';zero.history=zero.history.replace('약 200년 전','1부 이후').replace('의사와 무관하게 복종하도록 강제했다.','신체를 지배하지만 의식과 의지는 지배하지 않는다.');zero.notes=zero.notes.replace('실제 나이: 200세.','실제 나이: 미정.').replace('200년의 생애와 오랜 복종에도 불구하고','오랜 복종에도 불구하고');zero.family='포르카 마지막 왕녀. 국왕·왕비인 부모와 형제자매는 멸망 과정에서 사망했다. 이름·수·정확한 사망 경위는 미정.';}
  const gia=get('c23');if(gia){gia.family='아버지 한성호(58, 지구인 건축설계사), 어머니 엘레나 메르벨(55, 파르디아 출신 번개 마검사), 남동생 한지훈(25, IT 회사원).';gia.history='서울에서 지구인 아버지와 아스테리아인 어머니 사이에 태어났다. 경영학과를 졸업하고 기업 경영지원팀에서 일하다 퇴사했다. 현장 구조원·모험가로 활동한 뒤 강현우와 헤어져 아스테리아로 갔다가 국가 경매에서 길의 등불 건물을 충동적으로 인수했다. 과거 불법 몬스터 밀매 조직 간부를 처단했지만 녹스 간부는 아니다.';gia.relationships='강현우와 결별. 레온 애쉬포드와 쌍방 호감, 정식 교제 전. 직원과 모험가들의 전문성을 존중한다.';gia.personality='명랑하고 행동력이 빠르며 친화력과 오지랖, 충동구매 성향이 있다. 위험과 구조 안전에는 단호하다. 여행·게임·맛집·쇼핑을 좋아한다.';gia.era='후대 길드';gia.race='지구인·아스테리아인 혼혈';gia.country='대한민국 서울 / 파르디아 벨로른';}
  addPerson({id:'v17_leon_ashford',name:'레온 애쉬포드',age:'32세',era:'후대 길드',race:'인간족',country:'파르디아',role:'현역 모험가',magic:'B',adventure:'A',appearance:'187cm, 86kg, 탄탄한 근육질, 짙은 잿빛 갈색 머리, 호박색 눈.',style:'바람 속성 장검 마검술. 토벌·호위·탐험·지속전.',personality:'ESTP. 능청스럽고 사교적이며 적극적이다. 요리·여행·수영을 즐긴다.',history:'마레티아 출신. 20세부터 12년간 모험가 활동. 지아와 인수 약 2년 전 같은 토벌 의뢰에서 만나 도움을 받았다. 인수 뒤 길의 등불에 등록한 단골 모험가.',family:'평범한 상인 집안 출신, 미혼.',relationships:'지아와 쌍방 호감. 정식 교제 전. 지아의 지구 출신 사실을 모른다.',speech:'지아와 반말.'});
  for(const [id,name,age,race,role,detail] of [['v17_han_seongho','한성호','58세','지구인','건축설계사','차분하고 현실적이며 은근히 유머러스. 요리·등산 취미.'],['v17_elena','엘레나 메르벨','55세','아스테리아 인간 계통','전직 모험가·주부','파르디아 출신 번개 마검사. 서울에 정착했고 지아에게 마법과 검술을 가르쳤다.'],['v17_han_jihoon','한지훈','25세','혼혈','IT 회사원','번개 마력은 있으나 전투에 관심 없음. 게임과 지구 생활 선호.']])addPerson({id,name,age,race,role,era:'후대 길드',country:'대한민국 서울',history:detail,family:'한지아의 가족. 가족 모두 두 세계의 존재를 안다.'});
  const put=(arr,id,title,detail,category)=>{const old=arr.find(x=>x.id===id);const row={id,title,detail,...(category?{category}:{})};if(old)Object.assign(old,row);else arr.push(row);};
  put(archive.events,'after-kaien-04','전후 바렌과 조이의 재회·결별·정략혼',familyStory);
  put(archive.lore,'addition45','바렌·조이·렌의 혈통',familyStory+' 비교 연표: 조이 -18~70년, 아들 노먼 피츠 1~87년, 증조부 33~133년, 조부 65~135년, 어머니 98~136년, 렌 131년 출생.','인물과 관계');
  put(archive.lore,'added-lore-118','시온과 세라의 종족','둘 다 포르카족이다. 포르카는 1부 이후 약 15년간의 간접 공작으로 몰락하여 2부 이전 멸망했다.','인물과 관계');
  put(archive.lore,'v17_timeline','최신 공식 연표 · 150년','1부 녹스 최초 봉인 0년, 최초 해제 5년, 길의 등불 시작 147년, 2부 150년. 카엘·카이는 기르기오의 직계 5대손. 렌은 바렌·조이의 직계 5대손. 루나의 실제 나이는 미상.','역사와 연표');
  put(archive.lore,'v17_earth','지구와 아스테리아 왕래','지구 1일 = 아스테리아 3일. 양방향 왕래, 물건·화폐 이동, 타인 동반 이동 가능(지아는 타인 동반 가능성을 모른다). 정식 직접 환전기관 없음. 노화·발동 원리 미정.','세계관');
  if(archive.guild){archive.guild.series='길의 등불 · 정식 프리퀄 (2부 3년 전, 147년) · 시즌 1 36화·6장';archive.guild.description='파르디아 벨로른의 민간 모험가 길드. 지아가 실연 직후 충동적으로 국가 경매에서 인수했다. 일상·코미디·인간관계와 세계관, 길드 운영을 중심으로 한다.';if(!archive.guild.notes.includes('레온 애쉬포드'))archive.guild.notes+='\n단골 모험가 레온 애쉬포드·노엘·세린. 지아는 체불임금을 사비로 갚지 않으며 국가는 선지급 후 전 책임자에게 회수한다.';}

  for (const row of archive.lore) {
    if(row.id==='l20')row.detail='길의 등불은 2부 3년 전 시작하는 정식 프리퀄이다. 저택 길드 측정은 비공식 특별 에피소드다.';
    if(row.id==='newlore_78')row.detail=archive.guild.notes;
    if(row.id==='after-kaien-gap-official-20261123'){row.title='카이엔 이후 150년 — 살아남은 이들의 선택';row.detail=row.detail.replaceAll('500년 동안','150년 동안');}
    if(row.id==='canon-deep-20261123-24')row.detail=row.detail.replaceAll('500년의 간격','150년의 간격');
  }

  // Mobile archive retained the previously confirmed family records absent from desktop.
  for(const p of [{"id":"canon-norman-pitts","name":"노먼 피츠","era":"500년 전","race":"이누스족","age":"86세에 사망","role":"어부","magic":"","adventure":"","style":"","history":"라우하에서 조이가 19세에 출산한 바렌의 아들. 가족들의 사랑 속에 성장하고 친아버지 정체를 알게 되는 정확한 시점은 미정이다. 귀족 지위를 요구하지 않고 어부로 살며 라우하 출신 여성과 결혼해 자녀 3명을 두었다. 86세에 사망했다(비교 연표 1~87년).\n\n[2026-11-29 최신 확정]\n조이는 신문과 사람들의 대화에서 매일 바렌의 소식을 접했다. 노먼은 누가 봐도 프리드리히 가문의 아이처럼 바렌을 닮았다. 조이는 혈통 노출을 피하고자 노먼의 은발을 검게 염색했으나 푸른 눈과 얼굴 특징은 숨길 수 없었다. 바렌이 76세로 죽던 날 조이는 로브로 모습을 가리고 추모 장소에 갔다. 노먼도 존경하는 용사에게 꽃을 바치러 갔으며 검은 염색 머리에도 바렌을 닮았다. 바렌은 생전에 아들의 존재를 몰랐다. 노먼이 친부를 알게 되는 시점은 미정.","personality":"온순하고 성실하며 다정함.","appearance":"바렌을 닮은 머리카락, 조이를 닮은 눈동자.","relationships":"바렌·조이의 아들, 렌의 선조.","notes":"피츠 성의 유래는 미정이다.","imageId":"","tags":["주변 인물"],"family":"부모 바렌 드 프리드리히·조이 콜린스. 배우자 라우하 출신 여성, 자녀 3명.","country":"루가르 왕국","speech":"","dialogue":""},{"id":"canon-collins-tobias","name":"토비아스 콜린스","era":"500년 전","race":"이누스족","age":"","role":"어부","magic":"","adventure":"","style":"","history":"조이의 아버지. 과묵하지만 가족을 아끼고 손자의 아기 침대를 만들어 주었다.","personality":"","appearance":"","relationships":"조이의 아버지. 과묵하지만 가족을 아끼고 손자의 아기 침대를 만들어 주었다.","notes":"","imageId":"","tags":["주변 인물"],"family":"콜린스 가족","country":"루가르 왕국","speech":"","dialogue":""},{"id":"canon-collins-rosalin","name":"로잘린 콜린스","era":"500년 전","race":"이누스족","age":"","role":"해산물 상인","magic":"","adventure":"","style":"","history":"조이의 어머니. 임신과 출산을 돌보았다.","personality":"","appearance":"","relationships":"조이의 어머니. 임신과 출산을 돌보았다.","notes":"","imageId":"","tags":["주변 인물"],"family":"콜린스 가족","country":"루가르 왕국","speech":"","dialogue":""},{"id":"canon-collins-edwin","name":"에드윈 콜린스","era":"500년 전","race":"이누스족","age":"","role":"어부","magic":"","adventure":"","style":"","history":"조이의 오빠. 가족 생계와 동생을 도왔다.","personality":"","appearance":"","relationships":"조이의 오빠. 가족 생계와 동생을 도왔다.","notes":"","imageId":"","tags":["주변 인물"],"family":"콜린스 가족","country":"루가르 왕국","speech":"","dialogue":""},{"id":"canon-collins-chloe","name":"클로에 콜린스","era":"500년 전","race":"이누스족","age":"","role":"가족 구성원","magic":"","adventure":"","style":"","history":"조이의 여동생. 밝고 사교적이며 조이와 친밀하고 육아를 도왔다.","personality":"","appearance":"","relationships":"조이의 여동생. 밝고 사교적이며 조이와 친밀하고 육아를 도왔다.","notes":"","imageId":"","tags":["주변 인물"],"family":"콜린스 가족","country":"루가르 왕국","speech":"","dialogue":""}]){const existing=archive.characters.find(x=>x.id===p.id||x.name===p.name);if(existing){const image=existing.imageId;Object.assign(existing,p);if(image)existing.imageId=image;}else addPerson(p);}
  up('c16',{family:'아내, 두 자녀, 부모. 모두 바르가스가 분노로 살해했다. 이름·나이 미정.',relationships:'가족을 살해했으며 죄책감이나 후회가 없다. 녹스의 다섯 번째 간부.'});
  append('c16','history','화가 났다는 이유로 아내와 두 자녀, 부모님까지 살해했으며 죄책감이나 후회가 없었다. 구체적인 사건 경위와 가족 이름·나이는 미정.');
  append('c22','history','라우하 출신 재봉사로 아들 노먼을 가족의 도움을 받아 키웠다. 노먼의 은발을 검게 염색해 혈통의 노출을 피했고, 바렌의 소식을 신문으로 접했다. 노먼은 바렌을 닮은 은발·푸른 눈의 아들이다.');
  append('c2','history','바렌은 19세에 엘레오노라와 정략결혼하고 21세에 첫 자녀를 얻었다. 76세에 노환으로 사망했다. 엘레오노라는 이듬해 회고록을 출간했다. 바렌은 노먼의 존재를 평생 몰랐다.');
  append('c8','family','직계 조상 노먼 피츠는 바렌과 조이의 아들이다.');
  if(Array.isArray(archive.relationships)){/* relationship data is managed separately by the existing renderer */}


  // Shared records required by the latest canon (including desktop archives).
  for(const [group,rows] of [["events",[{"id":"canon-20261127-norman","era":"500년의 간극","title":"노먼 피츠 탄생과 조이의 삶","detail":"조이는 라우하 출신 이누스족 평민이다. 바렌과 동갑으로 10세에 만나 15세부터 연애했고 서로 존댓말을 썼다. 멜킨의 이간질과 가문의 반대, 부친의 투옥·고문 및 왕실의 정략혼 압력으로 고통받았다. 바렌은 당시 고문 사실을 몰랐다. 18세 바렌은 최종전 후 몸과 마음이 만신창이인 채 금의환향했다. 원치 않는 혼인 강요를 피해 로브를 입고 전국을 돌아다니며 조이를 찾았다. 팔에 깁스를 한 채 재회해 조이의 집에서 몇 주간 신혼처럼 살았으며 이때 노먼이 잉태되었다. 에드문트가 사람을 보내 왕녀와의 혼인이 확정되었으니 앞길을 막지 말라고 협박하자 조이는 작별을 고했다. 몇 주 뒤 조이는 임신 사실을 알았고 아스테리아 전역에 혼인 소식이 퍼진 것을 보고 바렌이 위치를 모르는 고향 라우하로 떠났다. 바렌은 조이를 찾으려 했지만 조이는 더 깊이 숨었다. 조이는 19세에 노먼을 출산했다. 몇 년 뒤 에드문트는 조이와 바렌을 닮은 노먼을 우연히 목격했지만 모른 척 지나갔고 조이는 아이와 함께 피했다. 바렌은 평생 아들의 존재를 알지 못했다. 아버지 없는 아이로 키우고 싶지 않아 피츠라는 성을 지었다. 바렌은 임신과 아들의 존재를 평생 몰랐다. 조이는 재봉사로 일하며 가족의 도움으로 아들을 키우고 평생 미혼으로 살았다. 바렌의 결혼, 자녀 탄생, 공적, 중년 초상, 은퇴, 부고 등 수십 년간 신문으로 그의 소식을 접하고 기사를 모았다. 77세에 바렌의 회고록을 읽고 노먼에게 건넸다. 손주 세 명과 가족을 두고 82세에 노환으로 사망하여 라우하 가족 묘지에 안장됐다."},{"id":"canon-20261127-varen-death","era":"500년의 간극","title":"바렌의 장수와 회고록 출간","detail":"18세 전쟁 종결 및 조이와 영원한 작별, 19세 엘레오노라와 정략결혼, 21세 첫 자녀 탄생, 25세 전후 재건, 30세 검술·마법 교육기관 설립, 34세 외교·교역 발전, 40세 종족 차별 완화와 교육 개혁, 48세 모험가 지원·구조 제도 개선, 55세 국가 훈장, 65세 장남에게 작위 계승, 66~75세 독서·집필·여행·가족과 노년, 76세 가족 곁에서 노환으로 사망. 엘레오노라가 이듬해 회고록을 출간했다. 바렌은 여행 중 만남·합류·모험·일상·실제 대화를 1인칭 문어체로 기록했다. 엘레오노라가 사후 원고를 모아 회고록을 편찬하고 반환 편지도 보존했다. 회고록에는 카이엔이 에일린을 ‘린’이라고 부르며 사과를 따로 골라 준 일화가 실린다. 500년 후 지아가 소장하고 에일린이 읽으며 카이엔과 동료들, 어린 시절을 떠올려 운다. 편지는 프리드리히 가문을 거쳐 오르빈의 골동품점 시간의 서랍에 들어온다. 조이의 신문 묶음, 편지, 초상화, 재봉 수첩, 가족 기록장, 일기, 장신구도 후손들에게 나뉘어 보존된다."},{"id":"canon-20261127-ren-reveal","era":"500년 후","title":"렌의 혈통 확인","detail":"렌은 바렌 드 프리드리히와 조이 콜린스의 아들 노먼 피츠의 직계 후손이다. 혈통은 여러 세대를 거치며 잊혔고 렌과 루나는 처음에는 모른다. 본편 2부 중후반에 반환 편지, 조이의 일기, 콜린스 가족 기록장, 라우하 출생·가족 문서 및 외부 보존 사본을 대조해 확인한다. 지아와 오르빈이 일부 단서를 발견하고 루나와 렌이 나머지를 확인한다. 렌과 루나는 라우하 가족 묘지에서 조이와 노먼을 추모한다. 렌은 피츠 성씨와 기존 정체성을 유지하며 귀족 지위·재산을 요구하지 않는다. 바렌과 미묘한 얼굴 윤곽·손·집중 표정의 유사성, 조이의 눈매가 남지만 기존 외모는 유지한다. 능력은 혈통만으로 설명하지 않는다."},{"id":"guild-canon-20261127-jia-arrival","era":"500년 후","title":"지아의 이세계 전이","detail":"19세 현대 대한민국에서 우연히 전이."},{"id":"guild-canon-20261127-jia-dragon","era":"500년 후","title":"니플헤임 드래곤 단독 토벌","detail":"지아 27세, SS급 국가적 재앙 드래곤 토벌. 여러 국가 신문에 보도."},{"id":"guild-canon-20261127-jia-guild","era":"500년 후","title":"길의 등불 인수와 일상 시작","detail":"지아 29세, 본편 2부 진행 중 벨로른 길드 인수."}]],["lore",[{"id":"canon-20261127-varen-life","category":"인물·역사","title":"바렌의 전후 생애","detail":"18세 전쟁 종결 및 조이와 영원한 작별, 19세 엘레오노라와 정략결혼, 21세 첫 자녀 탄생, 25세 전후 재건, 30세 검술·마법 교육기관 설립, 34세 외교·교역 발전, 40세 종족 차별 완화와 교육 개혁, 48세 모험가 지원·구조 제도 개선, 55세 국가 훈장, 65세 장남에게 작위 계승, 66~75세 독서·집필·여행·가족과 노년, 76세 가족 곁에서 노환으로 사망. 엘레오노라가 이듬해 회고록을 출간했다."},{"id":"canon-20261127-joy-life","category":"인물·역사","title":"조이와 노먼의 생애","detail":"조이는 라우하 출신 이누스족 평민이다. 바렌과 동갑으로 10세에 만나 15세부터 연애했고 서로 존댓말을 썼다. 멜킨의 이간질과 가문의 반대, 부친의 투옥·고문 및 왕실의 정략혼 압력으로 고통받았다. 바렌은 당시 고문 사실을 몰랐다. 18세 바렌은 최종전 후 몸과 마음이 만신창이인 채 금의환향했다. 원치 않는 혼인 강요를 피해 로브를 입고 전국을 돌아다니며 조이를 찾았다. 팔에 깁스를 한 채 재회해 조이의 집에서 몇 주간 신혼처럼 살았으며 이때 노먼이 잉태되었다. 에드문트가 사람을 보내 왕녀와의 혼인이 확정되었으니 앞길을 막지 말라고 협박하자 조이는 작별을 고했다. 몇 주 뒤 조이는 임신 사실을 알았고 아스테리아 전역에 혼인 소식이 퍼진 것을 보고 바렌이 위치를 모르는 고향 라우하로 떠났다. 바렌은 조이를 찾으려 했지만 조이는 더 깊이 숨었다. 조이는 19세에 노먼을 출산했다. 몇 년 뒤 에드문트는 조이와 바렌을 닮은 노먼을 우연히 목격했지만 모른 척 지나갔고 조이는 아이와 함께 피했다. 바렌은 평생 아들의 존재를 알지 못했다. 아버지 없는 아이로 키우고 싶지 않아 피츠라는 성을 지었다. 바렌은 임신과 아들의 존재를 평생 몰랐다. 조이는 재봉사로 일하며 가족의 도움으로 아들을 키우고 평생 미혼으로 살았다. 바렌의 결혼, 자녀 탄생, 공적, 중년 초상, 은퇴, 부고 등 수십 년간 신문으로 그의 소식을 접하고 기사를 모았다. 77세에 바렌의 회고록을 읽고 노먼에게 건넸다. 손주 세 명과 가족을 두고 82세에 노환으로 사망하여 라우하 가족 묘지에 안장됐다. 라우하에서 조이가 19세에 출산한 바렌의 아들. 가족들의 사랑 속에 성장하고 어머니에게 친아버지의 정체와 그가 자신의 존재를 몰랐음을 들었다. 귀족 지위를 요구하지 않고 어부로 살며 라우하 출신 여성과 결혼해 자녀 3명을 두었다. 78세에 사망했다. 가족은 조이를 내치지 않고 함께 양육했다."},{"id":"guild-canon-20261127-direction","category":"길의 등불","title":"길의 등불 — 작품 방향과 시대","detail":"《길의 등불》은 본편보다 먼저 연재하는 일상 중심 판타지 군상극이다. 시간대는 본편 2부와 동시대이며 500년 전 영웅들의 행적·결말과 예언은 이미 알려진 역사, 500년 후 용사들의 모험은 현재 진행 중이다. 지아는 미래 결말을 모른다. 길드 운영은 지아의 직업이며 작품의 중심은 지아의 개인적 일상, 시민과 친구들의 삶이다. 의뢰·모험보다 일상이 큰 비중을 차지한다. 용사는 가끔 등장하며 매화 등장하지 않는다. 지아가 등장하지 않는 독립 시민편도 가능하다. 본편 합류 순서 및 관계를 지킨다."},{"id":"guild-canon-20261127-jia","category":"길의 등불","title":"지아 메르벨 — 전이와 드래곤 토벌","detail":"현대 대한민국 출신 인간 여성. 19세에 우연히 아스테리아로 전이하여 10년째 거주하는 29세. 상태창·게임 시스템·원작 지식·미래 예지는 없다. 19~20세 언어·문자·문화 습득, 20~21세 마법·검술 학습, 21~23세 모험가 등록 및 현장 경험, 23~26세 현장 구조원·모험가, 26~28세 의뢰와 명성 축적. 27세에 광역 빙결과 눈보라를 일으키는 국가적 재앙 SS급 니플헤임 드래곤을 단독 토벌했다. 여러 모험가와 군대가 실패한 상황에서 구조를 위해 진입해 승리했고 여러 국가 신문에 보도되었다. 불법 몬스터 밀매 조직 간부 처단도 별개의 업적이며 녹스 간부가 아니다. 29세에 에드릭이 도주한 길드 건물을 국가 경매로 인수했다. 아스테리아를 두 번째 고향으로 여기며 신문과 역사 자료를 공부·수집한다."},{"id":"canon-20261129-five-generals","category":"인물·역사","title":"녹스의 초기 다섯 간부 — 합류 연대와 과거사","detail":"본편 현재 기준 합류 연대. 이전 600·520·470년 전 및 세르칸 합류 간격 50년은 폐기한다. 실제 나이는 합류 당시 외형 나이를 더한 추정치로, 봉인 동조로 육체 시간이 멈춘 기존 설정과 구별한다. 에일린의 후대 합류 및 전투력 서열은 유지한다.\n첫 번째: 모르텐 크로이츠, 800년 전 합류, 외형 15세, 실제 약 815세.\n아비에른 왕국 에르디야족의 셋째 왕자. 태어날 때부터 잔인한 본성을 지녔고 왕족의 권력을 이용해 자신이 원하는 대로 행동했다. 어린 시절의 잔혹한 호기심은 살인으로 이어졌다. 아버지인 국왕을 찌른 뒤 왕자 지위를 박탈당해 서쪽 탑에 유배되었으나 그곳의 신하들까지 잔혹하게 살해했다. 녹스가 데려간 뒤에야 왕실의 살육이 멈췄다. 녹스는 모르텐이 진짜 악마라고 느꼈다. 간부이지만 복종하는 부하는 아니며 녹스의 말도 듣지 않고 호기심이나 무료함 때문에 독단적으로 살인한다. 녹스는 인간이 자신들을 두려워해야 한다고 여겨 굳이 제지하거나 꾸짖지 않는다. 타인의 불행이 자신의 행복이며 잔혹성은 녹스보다 심하다.\n\n두 번째: 벨로스 아르케인, 720년 전 합류, 외형 18세, 실제 약 738세.\n모르텐 합류 80년 후 영입되었다. 학문을 공부하며 정신 지배에 집착했고, 동료에게 실험해 기억과 감각을 훼손했다. 벨로스는 이를 성공으로 판단했다. 녹스는 그 연구를 보고 벨로스를 데려갔다. 실험 대상의 신원과 이후 생사는 미정.\n\n세 번째: 세르칸 베르모스, 680년 전 합류, 외형 22세, 실제 약 702세.\n벨로스 합류 40년 후 영입되었다. 윤리적 경계가 없는 과학자로 인간을 인격체가 아닌 실험체로 취급한다. 인간을 몬스터로 변화시키는 약물 개발, 인간의 장기를 몬스터 장기로 바꾸는 실험, 이종교배 연구를 자행했다. 구체적인 방식과 성공 여부는 미정. 기존 공간 마법 및 질병 연구 설정을 유지한다.\n\n네 번째: 네르시아 벨라트, 620년 전 합류, 외형 27세, 실제 약 647세.\n세르칸 합류 60년 후 영입되었다. 원래부터 질투심이 강했고 타인의 마력을 복제할 수 있다는 가능성에 집착해 연구했다. 자신의 재능을 처음 인정해 준 녹스에게 처음부터 완전히 사랑에 빠졌다. 녹스는 그녀의 능력을 인정했으나 사랑에 응답하지 않았다. 마력 구조 해석·임시 복제·인증 침식은 개인 연구 기술이라는 기존 설정을 유지한다.\n\n다섯 번째: 바르가스 드라벤, 550년 전 합류, 외형 43세, 실제 약 593세.\n네르시아 합류 70년 후 영입되었다. 파르디아 출신 레오칸족 전쟁광. 힘을 과시하기 좋아하며 적이 항복해도 모두 죽을 때까지 불필요한 살육을 계속했다. 화가 났다는 이유로 아내와 두 자녀, 부모님까지 살해했으며 죄책감이나 후회가 없었다. 가족 이름과 나이, 구체적인 사건 경위는 미정.\n500년 전 봉인 이전 다섯 간부가 모두 합류했다."}]]])for(const r of rows)if(!archive[group].some(x=>x.id===r.id))archive[group].push(structuredClone(r));
  // Remove superseded chronology in active mobile entries without deleting archival originals.
  const fixes=[
    ['조이는 작별을 고했다. 몇 주 뒤 조이는 임신 사실을 알았고','조이는 이미 임신한 상태에서 아무 설명 없이 떠났고'],
    ['18세 시점 각각 13세·10세','18세 시점 각각 9세·7세'],['18세 기준 13세·10세','18세 기준 9세·7세'],['13세와 10세 남동생','9세와 7세 남동생'],
    ['아버지 없는 아이로 키우고 싶지 않아 피츠라는 성을 지었다.','피츠 성의 유래는 미정이다.'],
    ['82세에 노환으로 사망','88세에 자연사'],['78세에 사망','86세에 사망'],
    ['열여섯 살에 모험을 떠나 A급 보스를','열일곱 살에 모험을 떠나 S급 보스를'], ['열일곱 살에 모험을 떠나 A급 보스를','열일곱 살에 모험을 떠나 S급 보스를'],
    ['16세에 모험을 떠나며','17세에 모험을 떠나며'],
    ['카이엔과 바렌은 둘 다 16세에 만났다.','카이엔과 바렌은 모험가 등록 과정에서 만났다.'],
    ['500년 동안 옛 동료','약 150년 동안 옛 동료'],['500년 동안 연구와 기록','약 150년 동안 연구와 기록'],
    ['외형 나이: 약 18세.','외형 나이: 19세.']
  ];
  for(const row of records){for(const key of Object.keys(row)){if(typeof row[key]!=='string')continue;for(const [before,after] of fixes)row[key]=row[key].replaceAll(before,after);}}
  for(const row of archive.lore){if(['canon-20261127-norman','canon-20261127-joy-life'].includes(row.id))row.detail=familyStory+' 노먼은 19세 조이가 출산한 은발·푸른 눈의 아들이다. 가족의 도움을 받아 양육했으며 노먼은 어부로 살아가다 라우하 출신 여성과 결혼하여 자녀 3명을 두었다. 조이 88세 자연사, 노먼 86세 사망.';}
  change('c2','history',s=>s.replace(/\[2026-11-30 v7 최신 확정\][\s\S]*?(?=바렌과 조이는 동갑이다|$)/,'').replace('조이는 이미 임신한 상태에서 아무 설명 없이 떠났고 아스테리아 전역에 혼인 소식이 퍼진 것을 보고 바렌이 위치를 모르는 고향 라우하로 떠났다.','조이는 임신한 상태에서 아무 설명 없이 라우하로 떠났다.'));
  change('c8','history',s=>s.replace(/본편 2부 중후반에 반환 편지,[\s\S]*?렌과 루나는 라우하 가족 묘지에서 조이와 노먼을 추모한다\./,'혈통을 발견하는 정확한 시점과 방법은 미정이다.'));
  change('c12','appearance',s=>s.replace('실제로는 500년 이상 살아왔지만','실제 연령은 미상이며'));
  change('c13','appearance',s=>s.replace('외형 나이: 약 18세.','외형 나이: 19세.'));
  for(const person of archive.characters){if(person.id==='c23')person.notes='서울 부모님 집과 벨로른 임대주택에 거주. 음식은 떡볶이·삼겹살·초밥 선호. 마력 총량 등급은 추가 확인 필요.';}

  const staffNames = ['지아 메르벨','로웬 하르트','에린 로웰','마레트 에스카르','테오 바실','에반 로르크','미레나 벨라','에드릭 벨몬트'];
  for (const person of archive.characters) {
    if (staffNames.includes(person.name) && person.era==='500년 후') person.era='후대 길드';
  }
  // v21: approved corrections override older profile and archive entries.
  const v21Append=(row,key,txt)=>{if(row && !String(row[key]||'').includes(txt))row[key]=[row[key],txt].filter(Boolean).join('\n');};
  for(const row of [...archive.characters,...archive.events,...archive.lore,archive.guild]){
    for(const key of Object.keys(row)){
      if(typeof row[key]!=='string')continue;
      row[key]=row[key].replaceAll('아르준의 3년간 국정 운영','아르준의 2년간 국정 운영').replaceAll('아샤·아르준의 3년간 국정 운영','아샤·아르준의 2년간 국정 운영');
      if(/아르준|국정/.test(row[key]))row[key]=row[key].replace(/(?:약 )?3년( 동안|간) (국정|정치·행정|행정·정치|공부와 회의)/g,'2년$1 $2');
    }
  }
  const erin=archive.characters.find(p=>p.name==='에린 로웰');
  if(erin){erin.race='세피라족(엘프)';v21Append(erin,'appearance','뾰족한 엘프 귀.');}
  for(const [id,race] of [['c5','세라핀족(엘프)'],['c13','에르디야족(엘프)'],['c19','세피라족(엘프)'],['c20','에르디야족 계통(엘프)']])up(id,{race});
  v21Append(get('c2'),'appearance','머리색: 은발.');
  v21Append(get('c12'),'notes','정식 모험가 등록 없이 길드 의뢰를 수행했다.');
  v21Append(get('c11'),'notes','정령을 돌보는 것이 취미다.');
  v21Append(get('c10'),'notes','구마사는 악마 감지·민간인 보호·정신 지배와 저주 해제·퇴치와 봉인·사건 조사를 담당한다. 망자 영혼 감지와 별개다.');
  for(const [id,year,age,order,motive] of [
    ['c20',160,15,1,'자유와 유희를 위해 합류했으며 녹스를 맹목적으로 숭배하지 않는다.'],
    ['c18',115,18,2,'기억·감정·자유의지 통제의 연구와 호기심으로 합류했다.'],
    ['c16',65,43,3,'끝없는 싸움을 약속받아 합류했다. 파르디아 출생, 루가르 군대에서 활동했다.'],
    ['c17',45,22,4,'제한 없는 생명 연구를 위해 합류했다.'],
    ['c19',20,27,5,'재능을 인정받아 합류했고 존경이 일방적인 사랑으로 바뀌었다.']
  ]){
    const p=get(id);if(!p)continue;
    p.age='외형 '+age+'세 / 봉인 '+year+'년 전 합류';
    for(const k of ['appearance','notes','history'])if(typeof p[k]==='string')p[k]=p[k].replace(/본편 현재 실제 나이 약 \d+세\.?/g,'').replace(/실제(?: 나이)?(?: 약)? \d+세/g,'실제 연령은 v21 합류 연표 기준');
    v21Append(p,'notes','v21 제'+order+' 간부 · 봉인 약 '+year+'년 전 합류, '+age+'세에 노화 정지. '+motive);
  }
  v21Append(get('c13'),'notes','6번째 간부로 봉인 5년 후 비자발적으로 편입. 2부 카엘·렌과 첫 만남은 바르가스전 이후.');
  const t3=archive.events.find(e=>e.id==='t3');if(t3){t3.title='1부 시작 · 에일린의 합류';v21Append(t3,'detail','아리아와 루나는 본편 시작 전 이미 합류했다. 에일린이 일곱 번째 동료가 된다.');}
  v21Append(archive.guild,'adventureRules','1부에는 모험 등급 제도가 없고 후대는 F~SS를 사용한다. 정식 등록 없이도 길드 의뢰 수행이 가능하다.');
  for(const [id,title,detail,category] of [
    ['v21_elves','엘프 계열 · v21','엘프는 여러 종족을 아우르는 분류. 에르디야족은 멸망했으며 모르텐과 에일린은 예외적 생존자. 세라핀족과 세피라족은 현존 엘프 계열. 네코라족은 멸망한 수인 계열. 에린 로웰은 세피라족 엘프.','종족'],
    ['v21_demons','악마와 구마 · v21','악마는 존재의 본질이 악한 의지에 의해 변질된 상태의 분류. 선천적 악마와 특수한 조건을 통한 변질이 가능하나 단순 악행·불로·지배만으로 악마가 되지 않는다. 구마는 영혼 감지와 구별한다.','마법과 존재'],
    ['v21_spirits','정령 · v21','자연과 속성의 마력이 응집되어 탄생한 생명체. 모든 속성에 대응할 수 있고 선악과 지능은 개체별로 다르다. 교감과 계약으로 협력하며 마력 소진 시 자연으로 돌아가 재형성될 수 있다.','마법과 존재'],
    ['v21_generals','녹스 간부 합류 연표 · v21','최초 봉인 0년 기준 모르텐 -160년(15세), 벨로스 -115년(18세), 바르가스 -65년(43세), 세르칸 -45년(22세), 네르시아 -20년(27세), 에일린 +5년(19세). 간부가 된 것만으로 악마가 되는 것은 아니다.','역사와 연표']
  ]){const old=archive.lore.find(x=>x.id===id);const rec={id,title,detail,category};if(old)Object.assign(old,rec);else archive.lore.unshift(rec);}
  // v23: reconcile public archive with the consolidated canon; only scoped fields are changed.
  const generalsV23 = [
    ['c20','첫 번째',160,15,'모르텐 크로이츠'],
    ['c18','두 번째',115,18,'벨로스 아르케인'],
    ['c16','세 번째',65,43,'바르가스 드라벤'],
    ['c17','네 번째',45,22,'세르칸 베르모스'],
    ['c19','다섯 번째',20,27,'네르시아 벨라트']
  ];
  for(const [id,order,year,age] of generalsV23){
    const p=get(id); if(!p) continue;
    p.role='녹스의 '+order+' 간부 (봉인 '+year+'년 전 합류)';
    p.age='외형 '+age+'세 / 봉인 '+year+'년 전 합류';
    for(const key of ['history','relationships','notes','appearance','family']){
      if(typeof p[key]!=='string')continue;
      p[key]=p[key].replace(/(?:모르텐|벨로스|세르칸|네르시아|바르가스) 합류 \d+년 후 영입되었다\.\s*/g,'')
        .replace(/(?:800|720|680|620|550)년 전 합류/g,'봉인 '+year+'년 전 합류')
        .replace(/녹스의 (?:첫|두|세|네|다섯) 번째 간부/g,'녹스의 '+order+' 간부');
    }
  }
  const oldGeneralLore=archive.lore.find(x=>x.id==='canon-20261129-five-generals');
  if(oldGeneralLore && !oldGeneralLore.title.includes('v21 확정 연표')){
    const old=oldGeneralLore.detail||'';
    const blocks=old.split(/(?:첫|두|세|네|다섯) 번째: /).slice(1);
    const details=new Map(blocks.map(b=>[b.split(',')[0],b.split('\n').slice(1).join('\n')
      .replace(/(?:모르텐|벨로스|세르칸|네르시아|바르가스) 합류 \d+년 후 영입되었다\.\s*/g,'')
      .replace(/500년 전 봉인 이전 다섯 간부가 모두 합류했다\./g,'').trim()]));
    oldGeneralLore.title='녹스의 초기 다섯 간부 — v21 확정 연표와 과거사';
    oldGeneralLore.detail='최초 봉인 0년 기준. 기존 수백 년 단위 합류 기록과 과거 순서를 폐기한다. 정확한 월일은 미정이다.\n'+generalsV23.map(([id,order,year,age,name])=>order+': '+name+', 봉인 '+year+'년 전 합류, 노화 정지 '+age+'세.\n'+(details.get(name)||'')).join('\n\n');
  }
  const familyKnowledge='바렌은 전령 방문과 조이가 떠난 정확한 이유를 몰랐다. 임신 가능성을 짐작해 조이와 아이를 평생 찾았으나 확신하지 못했고 아들의 존재를 확인하지 못했다.';
  const joyDetails='조이는 19세에 노먼 피츠를 출산했다. 아들의 은발을 검게 염색해 혈통 노출을 피했고 가족의 도움으로 양육했다. 바렌이 76세로 사망했을 때 노먼과 장례식에 참석했으며 당시 에드문트는 이미 사망했다. 조이는 평생 미혼으로 살다 88세에 자연사했다. 노먼은 어부로 살며 라우하 출신 여성과 결혼해 자녀 세 명을 두었고 86세에 사망했다. 피츠 성의 유래는 미정이다.';
  const bloodReveal='렌은 노먼 피츠를 통한 바렌·조이의 모계 직계 5대손이다. 본편 2부 중후반 지아와 오르빈이 일부 단서를 찾고 루나와 렌이 반환 편지, 조이의 일기, 콜린스 가족 기록장, 라우하 출생·가족 문서 및 외부 보존 사본을 대조한다. 렌과 루나는 라우하 가족 묘지에서 조이와 노먼을 추모한다. 렌은 피츠 성과 자신의 정체성을 유지하며 귀족 지위·재산을 요구하지 않는다.';
  for(const row of [...archive.characters,...archive.events,...archive.lore]){
    for(const key of ['history','relationships','notes','detail','family']){
      if(typeof row[key]!=='string')continue;
      row[key]=row[key].replaceAll('바렌은 전령·임신·아이의 존재를 전혀 몰랐다.',familyKnowledge)
        .replaceAll('바렌은 임신과 아들의 존재를 평생 몰랐다.',familyKnowledge)
        .replaceAll('피츠 성의 유래는 미정이다.','피츠 성의 유래는 미정이다.');
    }
  }
  v21Append(get('c2'),'history',familyKnowledge);
  v21Append(get('c22'),'history',joyDetails);
  v21Append(get('c8'),'history',bloodReveal);
  change('c8','relationships',s=>s.replace('혈통을 발견하는 시점·방법은 미정.',bloodReveal));
  change('c8','history',s=>s.replace('혈통을 발견하는 정확한 시점과 방법은 미정이다.',''));
  up('canon-norman-pitts',{notes:'피츠 성의 유래 및 친부를 알게 된 정확한 시점은 미정.'});
  for(const row of [...archive.events,...archive.lore]){
    if(row.id==='canon-20261127-norman')row.detail=familyStory+' '+joyDetails+' 조이는 바렌 관련 신문 기사를 모았으며 77세에 회고록을 읽고 노먼에게 건넸다.';
    if(['canon-20261127-norman','canon-20261127-joy-life','after-kaien-04','addition45'].includes(row.id))v21Append(row,'detail',joyDetails);
    if(row.id==='canon-20261127-ren-reveal')row.detail=bloodReveal;
    if(row.id==='guild-canon-20261127-jia-dragon')row.era='후대 길드';
    if(row.id==='guild-canon-20261127-jia-arrival'){
      row.title='지아의 두 세계에서의 성장'; row.era='후대 길드'; row.detail='서울에서 지구인 아버지와 아스테리아인 어머니 사이에 태어나 어린 시절부터 두 세계를 오갔다. 첫 왕래의 정확한 시점과 이동 원리는 미정이다.';
    }
    if(row.id==='guild-canon-20261127-jia-guild'){row.era='후대 길드';row.detail='29세 지아가 실연 직후 벨로른 길드 건물을 국가 경매로 인수한다. 본편 2부 시작 3년 전인 비교 연표 147년.';}
    if(row.id==='guild-canon-20261127-direction')row.detail='길의 등불을 중심으로 펼쳐지는 정식 프리퀄. 본편 2부 시작 3년 전인 147년부터 벨로른과 서울의 일상·코미디·인간관계·길드 경영을 다룬다.';
    if(row.id==='guild-canon-20261127-jia'){
      row.title='지아 메르벨 — 성장과 드래곤 토벌';
      row.detail='서울 출생 혼혈로 어린 시절부터 두 세계를 오가며 성장했다. 어머니에게 마법과 검술을 배웠다. 27세의 니플헤임 드래곤 단독 토벌 기록은 유지한다. 불법 몬스터 밀매 조직 간부 처단은 별개의 업적이다. 29세에 실연 후 국가 경매로 길의 등불을 인수한다.';
    }
    if(row.title?.startsWith('대화와 호칭의 공식 규칙'))row.detail='바렌은 기본적으로 전원에게 존댓말을 쓰고 이름 뒤에 님을 붙이지 않는다. 조이는 모두에게 존댓말. 루나·카엘은 1부 인물에게 존댓말, 2부 인물에게 반말. 카이는 카엘과 세라에게만, 세라는 시온과 카이에게만 반말하고 나머지에게 존댓말. 시온·렌·윈디는 반말하며 렌은 세라 앞에서 욕설하지 않는다.';
  }
  v21Append(get('c23'),'history','어린 시절부터 두 세계를 오가며 성장했다. 27세 니플헤임 드래곤 단독 토벌 기록을 유지한다. 첫 왕래 시점은 미정이다.');
  put(archive.lore,'v23_sync','본편과 홈페이지 정합성 · v23','노먼 출산 당시 조이와 바렌은 19세(20세는 IF 전용). 바렌은 임신 가능성을 짐작했지만 평생 확신하지 못했다. 노먼 피츠의 이름, 86세 사망 및 렌의 혈통 발견 과정은 홈페이지 기록과 통합했다. 녹스 간부는 v21 연표를 따른다. 지아는 어린 시절부터 두 세계를 왕래했고 길의 등불은 147년에 시작한다.','설정 정합성 점검');
  applyChronicleProfilesV22(archive.characters);
  for (const entry of chronicleSections.flat()) {
    const existing = archive.lore.find(old => old.id === entry.id); if (!existing) archive.lore.unshift({...entry}); else if (entry.id === 'chronicle-11-25-0-0' || entry.id === 'chronicle-11-25-0-1' || entry.id === 'chronicle-11-25-2-0') Object.assign(existing,entry);
  }
}

let chronicleAuthor = false;
const menuOrder = ['home','characters','relations','regions','monsters','gods','map','timeline','stories','guild','lore','manage'];
const menuLabels = new Map(navItems);
menuLabels.set('regions','국가와 지역');
navItems.splice(0, navItems.length, ...menuOrder.map(key=>[key, menuLabels.get(key)]));
const retiredPages = {'edition-0':'guild','edition-1':'guild','edition-2':'timeline',combat:'characters'};
const oldPage = location.hash.slice(1);
if (retiredPages[oldPage]) history.replaceState(null,'','#'+retiredPages[oldPage]);
function asteriaNovelEraText(input) {
  return String(input)
    .replace(/영웅이\s*사라진\s*500\s*년\s*후\s*,?\s*마왕이\s*깨어났다/g, '아스테리아 연대기')
    .replace(/5년간 이어진 전쟁과 봉인, 그리고 500년 후 깨어난 마왕\./g, '5년 전쟁 끝에 봉인된 마왕, 그리고 훗날 그 위협과 맞서는 새 세대.')
    .replace(/PART I · 500 YEARS AGO/g, 'PART I')
    .replace(/PART II · 500 YEARS LATER/g, 'PART II')
    .replace(/(?:500|오백)\s*년의 시간, 하나의 세계/g, '두 시대, 하나의 세계')
    .replace(/(?:500|오백)\s*년의 간극과/g, '두 시대 사이의 간극과')
    .replace(/(?:500|오백)\s*년의 간격을/g, '두 시대의 간격을')
    .replace(/(?:500|오백)\s*년의 (?:간극|간격)/g, '두 시대 사이')
    .replace(/(?:500|오백)\s*년\s*전[·/]후/g, '1·2부')
    .replace(/(?:500|오백)\s*년\s*전후/g, '1·2부')
    .replace(/(?:500|오백)\s*년\s*후 이전/g, '2부 이전')
    .replace(/(?:500|오백)\s*년\s*후(?:에도|까지|보다)/g, m => '2부 시점'+m.match(/(?:에도|까지|보다)$/)[0])
    .replace(/(?:500|오백)\s*년\s*전보다/g, '1부 시점보다')
    .replace(/(?:500|오백)\s*년\s*전에는/g, '1부에서는')
    .replace(/(?:500|오백)\s*년\s*후에는/g, '2부에서는')
    .replace(/(?:500|오백)\s*년\s*전/g, '1부')
    .replace(/(?:500|오백)\s*년\s*후/g, '2부')
    .replace(/육체 19세\s*\/\s*실제 500년 이상/g, '외형 약 19세 / 실제 연령 미정')
    .replace(/외형 약 15세\s*\/\s*실제 500년 이상/g, '외형 약 15세 / 실제 연령은 간부 연대기 참고')
    .replace(/실제로는 500년 이상 살아왔지만/g, '오랜 세월 살아왔지만')
    .replace(/자전적으로 기억하는 삶은 약 500년이다/g, '자전적으로 기억하는 삶의 정확한 기간은 미정이다')
    .replace(/아르벨라제 왕조는 약 500년 역사이고/g, '아르벨라제 왕조가 이어져 왔으며')
    .replace(/아르벨라제 왕조의 약 500년에 걸친 역사가 시작된다/g, '아르벨라제 왕조가 시작된다')
    .replace(/카이엔 이후의 500년/g, '카이엔이 떠난 뒤')
    .replace(/루나의 500년간 기록/g, '루나의 기록')
    .replace(/(?:약\s+)?(?:500|오백)\s*년(?:간| 동안)의/g, '오랜 세월에 걸친')
    .replace(/(?:약\s+)?(?:500|오백)\s*년(?:간| 동안| 내내)/g, '오랜 세월 동안')
    .replace(/500년 이상 생존/g, '장기간 생존')
    .replace(/500년의 (?:기록|삶|경험|사랑)/g, m => '오랜 세월의 '+m.slice(6))
    .replace(/500년을/g, '오랜 세월을')
    .replace(/500년 사이/g, '두 시대 사이')
    .replace(/500년 세뇌/g, '장기 세뇌')
    .replace(/500년 연구/g, '오랜 연구')
    .replace(/500년 서사/g, '두 시대 서사')
    .replace(/(?:약 )?500년(?=\s*[:|])/g, '두 시대 사이')
    .replace(/봉인 이후 500년/g, '봉인 이후 두 시대 사이')
    .replace(/두 생존자의 500년/g, '두 생존자가 보낸 시간')
    .replace(/500년 현재 삶/g, '현재 삶')
    .replace(/500년 독립 설정집/g, '두 시대 독립 설정집')
    .replace(/《500년》/g, '《아스테리아 연대기》');
}

function displayNovelEras(root) {
  if (!root) return;
  // Labels change, but the original option values still drive filters and saved records.
  for (const opt of root.querySelectorAll('option')) {
    const label = asteriaNovelEraText(opt.textContent);
    if (label !== opt.textContent) {
      if (!opt.hasAttribute('value')) opt.value = opt.value;
      opt.textContent = label;
    }
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement?.closest('option, textarea, script, style')) {
      const label = asteriaNovelEraText(node.nodeValue);
      if (label !== node.nodeValue) node.nodeValue = label;
    }
  }
}

// v19: author-only battlefield performance; separate from raw combat power.
const battlefieldRankV19 = [["루나","이야기 전체의 사실상 진주인공. 본편 통합 전장 활약 1위."],["에일린","비교적 빠르게 퇴장하지만 간부들에게 치명상을 남긴다. 녹스와의 일대일 전투에서 녹스에게 큰 상처를 입혔으며, 모르텐에게도 큰 피해를 줬다. 네르시아는 일대일로 죽이는 것까지 가능한 상대다(실제로 죽였다는 뜻은 아니다)."],["시온","다른 영웅들이 지쳐 쓰러졌을 때 홀로 모르텐과 제로를 공격하다 사망한다. 제로는 시온의 공격으로 죽을 뻔했고, 실제로 제로를 죽인 사람은 모르텐이다."],["카엘","2부 주인공."],["카이엔","1부 주인공."],["카르코","현재 실제 종합 전투력 최강의 영웅이지만 독자적인 전장 활약은 거의 없다."],["렌","물을 활용하고 자신의 트라우마를 극복한다."],["아리아","직접 전투보다 방어와 핵심을 뚫는 데 기여한다. 독자적인 활약은 많지 않지만 1부 결말에서는 가장 중요한 역할을 했다."],["바렌","근성과 힘의 조화."],["로제","매우 강하지만 후반부에는 직접 전투보다 치료를 우선한다."],["카이","힘을 제대로 쓸 수 없었지만 2부 마지막 승리의 이유가 된다. 승리의 구체적 방식은 기존 설정에 따르며 새로 확정하지 않는다."],["아샤","직접 전투보다 머리를 쓰는 역할이 주력이다."],["세라","직접 전투를 하지 못하지만 성녀의 가호로 기여한다."]];
function battlefieldRankPanelV19() {
  return '<section class="panel guide-reading"><h3>본편 1·2부 통합 전장 활약 순위 · v19</h3><p><strong>작가용 · 결말 스포일러</strong></p><p>'+esc("이 순위는 본편 1·2부 전체에서 실제로 보여 주는 전장 활약을 기준으로 한 공식 확정이다. 선천적 능력, 현재 실제 종합 전투력, 마력 총량, 모험가 등급, 결말의 승리 기여도, 《신의 저택》 AU의 대련 결과와는 별개다.")+'</p><ol>'+battlefieldRankV19.map(([name,detail])=>'<li><strong>'+esc(name)+'</strong> — '+esc(detail)+'</li>').join('')+'</ol><p>'+esc("현재 실제 종합 전투력 최강은 카르코이며, 카이의 마력맥과 신체가 정상이라는 가정에서 최강은 카이다(v18 유지). 다른 종합 전투력 순위는 미정이다.")+'</p><p>'+esc("루나 1위는 전장 활약 기준이며, 카르코의 종합 전투력 최강 설정을 폐기하지 않는다. 아리아·카이·로제·아샤·세라처럼 방어·치료·지략·가호·결정적 기여를 하는 역할의 가치는 순위로 환산하지 않는다.")+'</p></section>';
}

const archiveRender = render;
let lastArchive;
function writerToggle() {
  return '<button class="btn" type="button" data-writer-toggle aria-pressed="'+chronicleAuthor+'">'+(chronicleAuthor?'독자 보기로 돌아가기':'기존 원문 보기 · 스포일러')+'</button>';
}
function writerNotice() {
  return '<section class="panel guide-reading"><h3>과거 원문 자료</h3><p>이전 판본과 결말을 포함합니다.</p>'+writerToggle()+'</section>';
}
const characterScenes = {
  "c1": "겁먹은 사람에게는 다음 한 걸음만 일러 주고 곁에 선다. 말이 끝나기 전에 먼저 손을 내미는 모습이 농장에서 단련한 체격과 어울린다.",
  "c2": "조이에게도 존댓말을 쓴다. 평소라면 한 문장으로 끝낼 부탁을 조이 앞에서는 한 번 고쳐 말하는 식으로 망설임을 드러낸다.",
  "c3": "낯선 발자국을 발견하면 설명이 빨라진다. 동료가 멈춰 서면 손으로 보폭을 짚어 보이며 신이 난 이유를 함께 나눈다.",
  "c4": "환자에게는 “여기 눌러 줘”처럼 한 번에 한 가지씩 부탁한다. 격투로 굳은살이 박인 손인데도 아픈 곳을 짚을 때는 유난히 힘이 가볍다.",
  "c5": "루나가 술식을 틀리면 정답을 먼저 말하지 않고 마지막으로 이해한 부분을 묻는다. 답을 기다리는 조용한 표정에 스승으로서의 자신감이 드러난다.",
  "c6": "동료를 안심시킬 때는 눈높이를 맞추고 편히 말을 건다. 동생이 위험할 때는 목소리를 높이기보다 평소의 웃음과 긴 설명이 먼저 사라진다.",
  "c7": "마법 이야기에 빠져 설명이 길어지다가도 세라가 걱정하면 쉬운 말로 다시 풀어준다. 몸 상태를 살필 때는 표정과 숨 고르는 간격을 함께 본다.",
  "c8": "여관값이 비싸다고 툴툴대면서도 먼저 일행이 잘 자리를 살핀다. 고맙다는 말을 들으면 대꾸가 짧아지고 시선이 다른 데로 간다.",
  "c9": "궁정에서는 누가 무엇을 책임질지 분명히 묻는다. 아르준에게 의견을 구할 때는 명령하던 말을 멈추고 동생의 설명을 끝까지 듣는다.",
  "c10": "카이를 놀릴 때는 대답할 틈을 주고 느긋하게 웃는다. 세라나 아샤가 다치면 그 웃음부터 사라져 같은 목소리의 짧은 말도 무겁게 들린다.",
  "c11": "낯선 환자에게는 먼저 어디를 만질지 조심스레 말해 준다. 낯을 가리는 표정은 그대로여도 치료가 필요한 순간에는 부탁을 분명하게 끝맺는다.",
  "c12": "친구에게 건네는 부드러운 반말도 아리아 앞에서는 ‘스승님’이라는 호칭과 존댓말로 바뀐다. 귀와 높게 묶은 주황색 머리가 고개를 돌리는 동작을 선명하게 보인다.",
  "c13": "두 시대의 에일린은 같은 사람이다. 예전에는 상대의 대답을 기다리며 조심스럽게 묻던 말을, 훗날에는 먼저 가볍게 웃으며 건네 상대의 반응을 살핀다.",
  "c14": "마음에 든 풍경은 어디부터 그리고 싶은지부터 말한다. 아리아의 기분이 가라앉으면 심각한 위로보다 둘만 알아듣는 소박한 농담을 건넨다.",
  "c15": "거절하기 어려운 부탁도 낮고 정중한 목소리로 건넨다. 상대가 대답을 망설여도 단정한 자세와 차분한 표정이 쉽게 흐트러지지 않는다.",
  "c16": "상대가 뒷걸음치면 길게 위협하기보다 웃으며 짧게 도발한다. 갈기처럼 풍성한 머리와 큰 체구 때문에 한 발 다가서는 동작만으로도 압박이 된다.",
  "c17": "상대가 통증을 호소해도 어느 순간부터 아팠는지부터 묻는다. 움직임과 목소리는 차분하지만 대화의 관심은 끝내 관찰 결과에 머문다.",
  "c18": "상대가 스스로 결론을 내린 듯 느끼게 짧은 질문을 건넨다. 나른하게 내리뜬 눈과 긴 손가락의 작은 움직임으로 여유가 드러난다.",
  "c19": "연구 원리를 설명할 때는 정확하고 자신 있다. 대화가 녹스와 에일린에게 닿으면 같은 질문도 상대의 약점을 짚는 날 선 말이 된다.",
  "c20": "아이처럼 밝은 얼굴로 상대가 대답하기를 기다린다. 끔찍한 이야기를 꺼낼 때도 웃음과 말의 속도가 그대로여서 잔인함이 더욱 도드라진다.",
  "c21": "사적인 부탁도 상대에게 무엇을 요구하는지 또렷하게 끝맺는다. 공식 석상에서 말을 고르는 잠깐의 침묵에도 단정한 표정을 유지한다.",
  "c22": "바렌에게 존댓말로 자신의 뜻을 전한다. 마음이 흔들리는 장면에서도 상대가 대신 결정을 내리게 두지 않고 끝내 자기 입으로 부탁한다.",
  "c23": "구조 요청을 받으면 먼저 지금 당장 필요한 일을 묻는다. 직원의 설명을 끊고 혼자 뛰어나가기보다 위험 판단을 듣고 각자 맡을 일을 정한다.",
  "c24": "아샤에게 꽃을 건넬 때는 궁정의 칭호를 늘어놓기보다 오늘 꽃을 고른 이유를 들려준다. 햇볕에 그을린 얼굴과 따뜻한 눈매가 소박한 태도와 어울린다.",
  "extra_25": "보고를 들은 뒤 숫자 하나를 다시 짚어 묻는다. 누나에게도 단순히 동의하지 않고 자기가 확인한 근거를 차분히 덧붙인다.",
  "extra_26": "수정구의 수치가 어긋나면 흥분해서 원리를 길게 설명한다. 상대가 따라오지 못하면 작은 안경 너머로 장비를 살피며 실제 값 두 개를 나란히 보여준다.",
  "extra_27": "몸집과 무표정 때문에 첫인상은 위압적이다. 걱정하는 상대에게 긴 위로를 건네기보다는 무거운 것을 받아 들고 필요한 말을 짧게 한다.",
  "extra_28": "동생의 무모한 결심에는 걱정부터 앞서도 말을 끝까지 들어 준다. 왕이 된 뒤에도 평범한 농가가 치러야 할 수고를 떠올리며 질문하는 편이다.",
  "extra_29": "카르코의 농담을 웃어넘기다가도 집안일을 의논할 때는 무엇을 약속하는지 확인한다. 다정한 인상과 또렷한 말끝이 동시에 살아난다.",
  "extra_30": "왕자로서 내린 판단을 평가할 때에는 결론보다 그 이유를 먼저 묻는다. 아버지의 걱정이 말에 직접 드러나지 않아도 답을 기다려 주는 태도에서 읽힌다.",
  "extra_31": "두 아들에게 똑같은 위로를 반복하지 않는다. 각자가 말하기 편한 속도를 살피는 동안 차분하게 시선을 맞춘다.",
  "extra_32": "당장 계약을 따낼 때는 날짜와 수익을 낙관적으로 말한다. 지급할 날짜를 다시 물으면 구겨진 정장 차림으로 다음 계약 이야기부터 꺼낸다.",
  "extra_33": "어린 동생이 이해하지 못한 말을 어른에게 다시 묻는다. 밝은 표정과 끊이지 않는 질문에는 자신도 알고 남도 챙기고 싶은 마음이 함께 있다.",
  "extra_34": "처음 보는 물건 앞에서는 자기가 해 보겠다는 말이 먼저 나온다. 짧은 머리와 동그란 눈, 들뜬 표정으로 호기심을 드러낸다.",
  "extra_35": "궁금한 것이 있으면 먼저 가까이 가서 보고 질문한다. 낯선 사람 앞에서도 환하게 웃으며 금세 말을 붙인다.",
  "extra_36": "누나가 먼저 발견한 것을 한동안 조용히 본다. 한참 뒤에 남들이 놓친 작은 차이를 한마디로 꺼내는 편이다.",
  "extra37": "가족끼리의 대화에도 가문의 체면과 의무를 먼저 들이민다. 푸른 눈과 각진 얼굴이 단호한 말끝과 만나면 아들이 느끼는 압박이 커진다.",
  "extra38": "궁정에서 상대의 실수를 지적할 때는 누가 듣고 있는지부터 살핀다. 정갈하게 올린 머리와 고른 어조에 예법을 중시하는 태도가 드러난다.",
  "c39": "걱정을 길게 말하기보다 아들이 길에서 쓸 물건을 직접 살핀다. 햇볕에 그을린 얼굴과 농사일로 단련한 손이 말보다 먼저 눈에 들어온다.",
  "c40": "돌아온 가족에게 무엇을 해냈는지보다 밥은 먹었는지 먼저 묻는다. 소박한 차림과 온화한 미소가 일상의 걱정을 자연스럽게 받쳐 준다.",
  "c41": "가족이 크게 놀란 날에도 지금 누가 아이들을 돌보고 누가 일을 마칠지부터 정한다. 앞치마를 두른 채 질문을 하나씩 건네는 모습에 생활력이 드러난다.",
  "c42": "무슨 일인지 모르겠으면 아는 척하지 않고 곧바로 되묻는다. 리본을 단 머리를 들고 어른의 얼굴을 살피는 모습이 애교 섞인 말투와 어울린다.",
  "c43": "설명을 다 듣기 전에 손부터 뻗고, 실수하면 상대의 표정을 살핀다. 짧은 갈색 머리와 활짝 웃는 얼굴에서 장난기가 먼저 보인다.",
  "c44": "환자를 받을 때 절차를 먼저 묻는 말에 병원 책임자로서의 자부심이 묻어난다. 가운을 단정히 갖춘 엄정한 인상은 가족과 의논할 때도 쉽게 풀리지 않는다.",
  "c45": "가족의 안위를 걱정할수록 가능한 일정을 차례대로 짚는다. 단정히 묶은 머리와 또박또박 끊어 말하는 습관 때문에 당부도 지시처럼 들릴 수 있다.",
  "c46": "목소리를 낮게 유지하면서 위험이 따르는 선택에는 끝까지 이유를 묻는다. 날카로운 눈매와 감정을 누른 말투 때문에 동생에게는 걱정이 엄격함으로 전해진다.",
  "c47": "상대가 반대하면 목소리를 높이기보다 근거를 하나 더 설명한다. 안경을 쓴 차분한 인상과 길어지는 설명에서 연구자다운 고집이 드러난다.",
  "c48": "급한 의료 현장에서는 짧은 지시가 장점이다. 가족에게도 그 속도로 말을 던져 걱정에서 나온 한마디가 타박으로 들릴 수 있다.",
  "guild_29": "보고할 때 확인한 위험과 아직 확인할 수 없는 위험을 구분한다. 섣부른 낙관에 고개를 쉽게 끄덕이지 않는 태도가 말수보다 인상 깊다.",
  "guild_34": "낯익은 의뢰인의 이름을 기억해 주면서도 접수 절차는 차례로 설명한다. 상대가 글을 읽기 어려우면 금액과 수령인을 소리 내 다시 확인한다.",
  "guild_36": "동료의 다급한 사정은 듣되 장부에 적을 금액과 지급일을 다시 묻는다. 반대할 때도 상대의 숙련도를 탓하기보다 어긋난 숫자를 짚는다.",
  "guild_evan_20261123": "왼쪽 뺨에 얕은 흉터가 있고 평소에는 먼저 농담을 건넨다. 위험 신호를 발견하는 순간 농담이 뚝 끊기는 것이 동료에게도 신호가 된다.",
  "guild_44": "길을 안내할 때는 방향을 먼저, 위험 지점을 다음에 말한다. 출발을 재촉하는 사람 앞에서도 아직 살피지 않은 구간은 솔직하게 짚는다.",
  "c_1795284801229_5nw7u": "부드럽게 동의를 구하며 상대가 스스로 답을 정한 것처럼 대화를 이끈다. 중성적인 인상과 낮은 목소리에서 속내를 읽기 어렵다.",
  "c_1795286472429_d7kvl": "초보자가 실수하면 푸근하게 웃으며 손으로 다시 보여 준다. 묵직한 체구와 느긋한 인상은 불의를 보고 웃음을 거두는 순간 더 단단하게 느껴진다.",
  "c_1795287655006_4gm6a": "붉은 긴 머리 아래로 표정 변화가 작아도 필요한 정보는 놓치지 않는다. 상대가 당장 알아야 할 한마디를 낮게 건네는 식으로 마음을 드러낸다.",
  "asha_parent_father": "백성의 안전을 묻는 보고에서는 책임자를 확인하고, 가족에게는 부드러운 당부를 남긴다. 짙은 갈색 머리와 녹색 눈, 단정한 수염이 군주다운 인상을 이룬다.",
  "asha_parent_mother": "딸의 선택을 막을 때조차 궁정의 격식을 지킨다. 긴 검은 머리와 통제된 말투가 흐트러지는 순간은 가족의 상실을 드러내는 단서가 된다.",
  "sion_parent_edmon": "설명할 수 없는 현상을 들으면 질문이 짧고 급해진다. 금발을 단정하게 다듬은 모습과 달리 불안 앞에서는 말을 마칠 여유가 사라진다.",
  "sion_parent_marena": "시온을 대할 때 걱정과 두려움이 한 문장에 함께 실린다. 낮게 올린 금발과 조심스러운 말씨로 시작했다가 끝에서는 다급한 당부가 튀어나온다.",
  "karko_parent_archer": "아들에게 활을 가르칠 때는 짧은 말로 자세 하나씩 고쳐 준다. 오랜 경험은 묘기를 보이는 일보다 주변의 안전을 먼저 살피는 태도에 드러난다.",
  "karko_parent_mage": "카르코를 말리고 싶을 때도 결정을 대신 내리기보다 무엇을 보고 판단했는지 묻는다. 부드럽게 물결치는 갈색 머리와 차분히 기다리는 눈길이 그 말투와 어울린다."
};
function protectLunaOrigin() {
  if (chronicleAuthor) return;
  const luna = DEFAULT_DATA.characters.find(person=>person.id==='c12');
  const formerName = luna?.role?.split('(')[0];
  const secret = {test:text=>Boolean(formerName && text.includes(formerName)) || /최초의 인간|관찰자의 기원|루나와 녹스의 기원/.test(text)};
  const candidates=document.querySelectorAll('#main p,#main span,#main strong,#main small,#main summary,#main h4,#main td,#main dd,#main li,#main div');
  for(const node of Array.from(candidates).reverse()){
    const reveals=Array.from(node.childNodes).some(child=>child.nodeType===3 && secret.test(child.textContent));
    if(!reveals)continue;
    for(const child of Array.from(node.childNodes)){
      if(child.nodeType===3 && secret.test(child.textContent))child.textContent='[루나의 기원 · 작가용]';
    }
  }
}
function editionEntry(index,row){
  const original=chronicleSections[index][row];
  return data.lore.find(record=>record.id===original.id)||original;
}
function inlineEntries(entries){
  return entries.map(row=>`<details class="list-card integrated-entry"><summary>${esc(row.title)}</summary><p>${esc(row.detail)}</p></details>`).join('');
}
const combatOwners = {
  '자연 마법 전투 방식':['c3','c9'], '아리아의 어둠 마법':['c5'],
  '바렌의 무연성 즉발 마법':['c2'], '렌의 수중 호흡·보행과 물 조작':['c8'],
  '카엘의 초고온 화염과 절제된 검술':['c6']
};
const personalGradeTitles=/영웅 13인 비공식|모험 등급과 마력 등급|마력 총량 등급 F~SS|전투력 서열/;
const publicLore = renderLore;
renderLore = function(){
  const records=data.lore;
  try {
    data.lore=records.filter(row=>!combatOwners[row.title]&&!personalGradeTitles.test(row.title));
    return publicLore();
  } finally {data.lore=records;}
};

// Keep the legacy desktop app in sync with the published v15 profile descriptions.
const desktopCostumeV15 = {
  "카이엔 아르벨라제": "정통 모험가 검사복. 짧은 후드 망토, 가죽 상의·벨트, 어깨·팔·무릎 부분 금속 보호구, 긴 바지와 장화.",
  "바렌 드 프리드리히": "절제된 군복풍 공작 제복. 높은 깃, 가로형 가슴 장식, 견장, 긴 코트, 장갑·팔 보호대·부츠.",
  "카르코 더스틴": "숲의 레인저복. 넉넉한 후드 망토, 튜닉과 벨트, 활동적인 바지, 끈 장화, 활·화살통. 거대한 근육질 체격에 맞춤.",
  "로제 엘리시아": "경량 격투가복. 간결한 민소매 또는 짧은 소매 상의, 벨트, 긴 바지, 격투 장갑, 부츠, 의료용 허리 가방. 프릴과 복잡한 장식 없음.",
  "아리아 글라스": "정통 마법사 로브. 높은 깃, 긴소매, 허리띠, 앞이 짧고 뒤가 긴 로브, 무릎 길이 치마, 끈 부츠, 연구용 허리 가방.",
  "카엘 아르벨라제": "고급 왕세자 군복풍 제복. 높은 깃, 견장, 체인, 훈장, 자수, 한쪽 어깨 망토, 슬림한 바지와 부츠. 비싸고 고급스러운 옷을 많이 소유.",
  "카이 아르벨라제": "귀족풍 마법사복. 셔츠와 조끼, 긴 코트, 금속 테두리·자수, 긴 바지, 장갑, 발목 부츠, 벨트와 체인. 안경은 참고 대상 아님.",
  "렌 피츠": "민소매 경량 검사복. 목 스카프, 손가락이 드러나는 장갑, 팔 보호대, 넓은 벨트, 긴 바지, 천 붕대와 부츠. 쌍검은 적용하지 않음.",
  "시온": "우아한 성직자풍 전투복. 높은 깃, 짧은 어깨 케이프, 허리선이 잡힌 긴 분할 로브, 바지·부츠, 절제된 자수. 도끼 중심 전투 유지.",
  "아샤 베르디아": "우아한 전투 마법사복. 밀착형 가죽 상의, 코르셋형 허리, 드러난 어깨, 긴 팔 보호대, 바지 또는 트임 치마, 긴 부츠. 참고 이미지 색·무기·흡연 제외.",
  "세라": "단정한 성녀복. 높은 깃, 짧은 어깨 케이프, 긴소매와 넓은 소맷단, 무릎 길이 원피스, 자수와 목 보석. 여성 복장만 참고.",
  "루나": "주황색·노란색·흰색 계열의 풍성한 마법사복. 넓은 소매, 망토, 프릴·리본, 겹치마, 스타킹, 발목 부츠, 작은 가방. 모자 없음, 고양이 귀 노출.",
  "에일린 발렌시아": "2부 성인 여행복. 어깨·허리가 드러나는 짧은 상의, 트임 깊은 긴 치마, 얇고 흐르는 원단, 보석·금속 장신구, 궁술 팔 보호대.",
  "조이 콜린스": "비전투원 일상복. 긴 원피스, 풍성한 긴소매 블라우스, 끈 몸판, 긴 치마와 소박한 자수, 후드 망토, 가죽 신발. 전투 장비 없음.",
  "시온 라우렌": "우아한 성직자풍 전투복. 높은 깃, 짧은 어깨 케이프, 허리선이 잡힌 긴 분할 로브, 바지·부츠, 절제된 자수. 도끼 중심 전투 유지.",
  "세라 라우렌": "단정한 성녀복. 높은 깃, 짧은 어깨 케이프, 긴소매와 넓은 소맷단, 무릎 길이 원피스, 자수와 목 보석. 여성 복장만 참고."
};
function ensureCostumeV15(c, area, panels){
  const title='기본 복장 · v15';
  if(panels.has(title)||!Object.hasOwn(desktopCostumeV15,c.name))return;
  const panel=document.createElement('div');
  panel.className='panel';
  const heading=document.createElement('h4');
  heading.textContent=title;
  const body=document.createElement('p');
  body.textContent=desktopCostumeV15[c.name];
  panel.append(heading,body);
  area.append(panel);
  panels.set(title,panel);
}

function characterDetails(c){
  const area=$('#main .text-areas');
  if(!area)return;
  const panels = new Map([...area.children].map(el=>[el.querySelector('h4')?.textContent,el]));
  ensureCostumeV15(c,area,panels);
  const sequence=['성격','말투','대표 대사 3가지 (말투 예시 · 정사 속 실제 발언 아님)','외형 상세','기본 복장 · v15','인물의 역사','전투 방식','가족·혈연·혼인','관계','추가 메모'];
  for(const title of sequence)if(panels.has(title))area.append(panels.get(title));
  const appearance=panels.get('외형 상세');
  if(appearance && c.appearance){
    const parts=c.appearance.split(/\n+|(?<=\.)\s+(?=[가-힣· ]{1,14}:)/).map(line=>line.trim()).filter(Boolean);
    appearance.querySelector('p').innerHTML=parts.map(line=>'<span class="appearance-line">'+esc(line)+'</span>').join('');
  }
  const scene=characterScenes[c.id];
  if(scene)panels.get('말투')?.insertAdjacentHTML('beforeend','<h5>말투와 행동 · 묘사 예시</h5><p>'+esc(scene)+'</p>');
  const notes=data.lore.filter(row=>combatOwners[row.title]?.includes(c.id));
  if(notes.length)panels.get('전투 방식')?.insertAdjacentHTML('beforeend',inlineEntries(notes));
  if(canDisplayRank(c)){
    for(const field of document.querySelectorAll('.detail-hero .field')){
      const label=field.querySelector('b');
      if(label?.textContent==='모험 등급')label.textContent='모험가 등급';
      if(label && /등급/.test(label.textContent) && !field.querySelector('span').textContent.trim())field.querySelector('span').textContent='미정';
    }
  }
}
function integrateGuild(){
  const headers=[...document.querySelectorAll('#main .section-head')];
  const rank=headers.find(el=>el.querySelector('h3')?.textContent==='모험가 등급과 마력 등급');
  if(rank){
    const rules=rank.nextElementSibling;
    const table=rules?.nextElementSibling;
    rules?.remove(); if(table?.querySelector('.ranks'))table.remove(); rank.remove();
  }
  const entries=[editionEntry(0,0),editionEntry(0,1),...chronicleSections[1].map((_,i)=>editionEntry(1,i))];
  $('#main .hero')?.insertAdjacentHTML('afterend',section('화폐와 생활 제도')+inlineEntries(entries));
}
render = function renderArchiveEdition(){
  if(lastArchive!==data){updateChronicleRecords(data);lastArchive=data;}
  page=retiredPages[page]||page;
  archiveRender();
  const c=page==='characters'&&selected?data.characters.find(person=>person.id===selected):null;
  if(c){
    if(c.id==='c12'&&!chronicleAuthor)$('#main').innerHTML=renderDetail({...c,role:'기록자 · 마법사',history:'아리아가 달빛 아래 만난 아이에게 루나라는 이름을 지어 주었다. 루나는 아리아에게 마법을 배우고 500년 전 동료들과 길을 걸었다.',relationships:'아리아는 스승이며 에일린은 함께 마법을 연구한 동행자다.',notes:'자신이 어디에서 왔는지 찾고 있다.'});
    characterDetails(c);
  } else {
    document.querySelectorAll('#main .chip[title="마력 등급"],#main .chip[title="모험 등급"]').forEach(el=>el.remove());
  }
  if(page==='characters'&&!selected){
    const filter=$('#eraFilter');if(filter){filter.add(new Option('후대 길드','후대 길드'));filter.value=eraFilter;}
  }
  if(page==='home'){
    const link=$('[data-act="go-guild"]');if(link)link.textContent='모험가 길드 보기';
  }
  if(page==='guild')integrateGuild();
  if(page==='timeline'){
    const headings=[...document.querySelectorAll('#main .section-head')];
    for(const [era,rows] of [['500년 전',[0,2]],['500년의 간극',[3]]]){
      headings.find(el=>el.querySelector('h3')?.textContent===era)?.insertAdjacentHTML('afterend',inlineEntries(rows.map(i=>editionEntry(2,i))));
    }
    $('#main').insertAdjacentHTML('beforeend',section('후대 길드')+inlineEntries([editionEntry(2,4)]));
  }
  if(page==='lore'){
    if(!chronicleAuthor){
      const sources=$('#main section.section h3');if(sources?.textContent.includes('원본 자료'))sources.parentElement.replaceWith(document.createRange().createContextualFragment(writerNotice()));
    } else {
      for(const original of document.querySelectorAll('#main pre'))original.textContent=original.textContent.split('\n').filter(line=>!/(?:카이엔|에일린|카엘|아리아|루나|지아).*(?:SS?급|[A-F]급|마력 등급|모험 등급|카이엔 [A-FS])/.test(line)).join('\n');
    }
    for(const card of document.querySelectorAll('#main details.list-card > p')){
      card.textContent=card.textContent.replace(/카이의 SS급 선천 마력/g,'카이의 선천 마력');
    }
  }
  // v20 verified additions; pending records remain explicitly marked.
  if (page==='lore') {
    const base = location.pathname.includes('/pc/') ? '../' : './';
    $('#main').insertAdjacentHTML('beforeend','<section class="panel guide-reading"><h3>세계관 확장 · v20 통합 검토</h3><p>확인된 종족·국가 문화·생활·경제·제도 설정을 정리했습니다. 미복원 및 충돌 항목은 검토 중입니다.</p><p><a class="btn" href="'+base+'world-v20.html">v20 세계관 확장 열람</a></p></section>');
  }
  if (page==='lore') {
    const base=location.pathname.includes('/pc/')?'../':'./';
    $('#main').insertAdjacentHTML('beforeend','<section class="panel guide-reading"><h3>v21 공식 확정 · 2026-12-15</h3><p>본편 합류 정정, 간부 연표, 엘프·악마·정령 및 길드 의뢰 규칙.</p><p><a class="btn" href="'+base+'world-v21.html">v21 확정 설정 열람</a></p></section>');
  }
  if (page==='lore') {
    const base=location.pathname.includes('/pc/')?'../':'./';
    $('#main').insertAdjacentHTML('beforeend','<section class="panel guide-reading"><h3>v22 공식 확정 · 인물 프로필</h3><p>영웅 13인과 루비·조이의 키, 몸무게, MBTI.</p><p><a class="btn" href="'+base+'world-v22.html">15인 프로필 표 보기</a></p></section>');
  }
  if (page==='lore') {
    const base=location.pathname.includes('/pc/')?'../':'./';
    $('#main').insertAdjacentHTML('beforeend','<section class="panel guide-reading"><h3>v23 최신 확정 · 홈페이지와 통합설정집 정합성</h3><p>노먼·바렌·렌, 녹스 간부 및 프리퀄 기록을 통일했습니다. v22 인물 프로필은 유지합니다.</p><p><a class="btn" href="'+base+'ASTERIA_통합설정집_v23.md">통합설정집 v23</a> <a class="btn" href="'+base+'canon/2026-12-16-v23-archive-sync.md">정정 전문</a></p></section>');
  }
  protectLunaOrigin();
  displayNovelEras($('#main'));
  document.title = asteriaNovelEraText(document.title);
  if(chronicleAuthor && (page==='home'||page==='lore')) $('#main').insertAdjacentHTML('beforeend',battlefieldRankPanelV19());
  $('#main').insertAdjacentHTML('beforeend','<footer class="guide-footer">'+writerToggle()+'</footer>');
};
document.addEventListener('click',event=>{
  if(event.target.closest('[data-writer-toggle]')){chronicleAuthor=!chronicleAuthor;render();}
});

// The editing dialog is outside the main content and opens without re-rendering.
const eraDialog = $('#editor');
if (eraDialog && typeof MutationObserver === 'function') {
  const eraDialogObserver = new MutationObserver(() => displayNovelEras(eraDialog));
  eraDialogObserver.observe(eraDialog, {childList: true, subtree: true});
}

/* Shared archive navigation: character sections, preserving original records. */
const archiveRenderV24 = render;
const archiveCharacterTabs = new Map();
render = function(){
  archiveRenderV24();
  const main=document.querySelector('#main');
  if(!main)return;
  if(page==='characters' && selected){
    const area=main.querySelector('.text-areas');
    if(area && area.children.length){
      const groups=[['성격·말투',/성격|말투|대표 대사/],['외모·복장',/외형|복장|외모/],['일대기',/역사|일대기|과거/],['전투 능력',/전투|능력/],['인간관계',/가족|혈연|혼인|관계/],['기타 설정',/.*/]];
      const panels=Array.from(area.children);
      const assigned=panels.map(el=>groups.findIndex(([,re])=>re.test(el.querySelector('h4')?.textContent||'')));
      const available=groups.map((g,i)=>i).filter(i=>assigned.includes(i));
      const nav=document.createElement('nav');
      nav.className='character-section-tabs';nav.setAttribute('aria-label','인물 상세 정보');
      nav.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:18px 0';
      area.before(nav);
      function activate(index){
        archiveCharacterTabs.set(selected,index);
        panels.forEach((el,i)=>{el.hidden=assigned[i]!==index;el.style.display=assigned[i]===index?'':'none';});
        Array.from(nav.children).forEach(btn=>{const on=Number(btn.dataset.section)===index;btn.setAttribute('aria-pressed',String(on));btn.style.borderColor=on?'#e0bd7d':'';btn.style.fontWeight=on?'700':'';});
      }
      for(const i of available){
        const btn=document.createElement('button');btn.type='button';btn.className='btn';btn.dataset.section=i;btn.textContent=groups[i][0];btn.addEventListener('click',()=>activate(i));nav.append(btn);
      }
      const remembered=archiveCharacterTabs.get(selected);
      activate(available.includes(remembered)?remembered:available[0]);
    }
  }
  if(page==='home'||page==='lore'){
    const base=location.pathname.includes('/pc/')?'../':'./';
    const section=document.createElement('section');section.className='panel guide-reading';
    section.innerHTML='<h3>최신 설정 · v31</h3><p>150년 후 영웅들의 후손, 왕위 계승, 의료·생태·마법학의 유산을 확정했습니다.</p><p><a class="btn" href="'+base+'world-v31.html">150년 후 영웅들의 유산</a> <a class="btn" href="'+base+'ASTERIA_통합설정집_v31.md">통합설정집 v31</a> <a class="btn" href="'+base+'world-v27.html">v27 기록</a></p>';
    main.prepend(section);
    const older=Array.from(main.querySelectorAll('.guide-reading')).filter(el=>/^v2[0-3]|^세계관 확장 · v20/.test(el.querySelector('h3')?.textContent||''));
    if(older.length){const d=document.createElement('details');d.className='panel';const summary=document.createElement('summary');summary.textContent='이전 설정집 및 변경 이력';d.append(summary);older[0].before(d);older.forEach(el=>d.append(el));}
  }
};
render();

/* Korean IME: keep the original input mounted until composition commits. */
(() => {
  const ids = new Set(['charSearch','loreSearch','combatSearch','relSearch','monsterSearch']);
  const composing = new WeakSet();
  const pending = new WeakMap();
  document.addEventListener('compositionstart', e => {
    if(ids.has(e.target.id)) composing.add(e.target);
  }, true);
  document.addEventListener('input', e => {
    if(!ids.has(e.target.id)) return;
    if(e.isComposing || composing.has(e.target)) {
      e.stopImmediatePropagation();
      return;
    }
    if(pending.has(e.target)) {
      clearTimeout(pending.get(e.target));
      pending.delete(e.target);
    }
  }, true);
  document.addEventListener('compositionend', e => {
    const field=e.target;
    if(!ids.has(field.id)) return;
    composing.delete(field);
    // Some browsers emit a final input event, others only compositionend.
    const timer=setTimeout(()=>{
      pending.delete(field);
      if(field.isConnected) field.dispatchEvent(new Event('input',{bubbles:true}));
    },0);
    pending.set(field,timer);
  }, true);
})();

/* Compact navigation, shared by desktop and mobile. Keep existing page buttons and handlers. */
(() => {
 const previous=render;
 const opened=new Map();
 const groups=[
 ['작품과 인물',['stories','characters','relations']],
 ['세계관 도감',['map','regions','gods','monsters','combat','timeline','guild']],
 ['설정 자료실',['lore','manage']]
 ];
 function organize(){
   const nav=document.querySelector('#nav');if(!nav)return;
   const buttons=Array.from(nav.querySelectorAll('button[data-page]'));
   if(!buttons.length)return;
   const byKey=new Map(buttons.map(b=>[b.dataset.page,b]));
   const home=byKey.get('home');
   const fragment=document.createDocumentFragment();
   if(home)fragment.append(home);
   const used=new Set(['home']);
   for(const [title,keys] of groups){
     const items=keys.map(k=>byKey.get(k)).filter(Boolean);
     if(!items.length)continue;
     const group=document.createElement('details');group.className='archive-nav-group';
     group.open=items.some(b=>b.classList.contains('active'))||opened.get(title)===true;
     const summary=document.createElement('summary');summary.textContent=title;
     group.append(summary);
     for(const button of items){used.add(button.dataset.page);group.append(button);}
     group.addEventListener('toggle',()=>opened.set(title,group.open));
     fragment.append(group);
   }
   for(const b of buttons)if(!used.has(b.dataset.page))fragment.append(b);
   nav.replaceChildren(fragment);
   const base=location.pathname.includes('/pc/')?'../':'./';
   const link=document.createElement('a');link.className='archive-v24-link';link.href=base+'world-v31.html';link.textContent='최신 설정 · v31';nav.append(link);
 }
 const style=document.createElement('style');style.textContent='.archive-nav-group{border:0;margin:4px 0}.archive-nav-group>summary{cursor:pointer;padding:12px 10px;font-weight:700;color:#e5cc99;font-size:14px}.archive-nav-group>button{display:block;width:100%;text-align:left;padding-left:24px!important}.archive-v24-link{display:block;padding:12px 10px;color:#e5cc99;font-size:13px;text-decoration:none}.archive-nav-group>summary:focus-visible,.archive-v24-link:focus-visible{outline:2px solid #e5cc99;outline-offset:2px}';document.head.append(style);
 render=function(){previous();organize();};
 organize();
})();

/* Work-specific landing pages, using the same character records as the archive. */
(() => {
 const previous=render;
 const style=document.createElement('style');
 style.textContent='.work-landing{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px;margin:20px 0}.work-tile{padding:24px;border:1px solid #35465b;border-radius:14px;background:linear-gradient(145deg,#202f43,#14202e);display:flex;flex-direction:column;gap:12px}.work-tile h2{font-size:clamp(21px,3vw,30px);line-height:1.35;color:#e5cc99;margin:0}.work-tile p{line-height:1.7;margin:0}.work-tile .actions{margin-top:auto}.work-intro{padding:24px 0 8px}.work-intro h2{font-size:clamp(28px,5vw,42px);margin:8px 0}.work-quick{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.work-tile .btn{white-space:normal}.guild-work-header{margin-bottom:20px}';
 document.head.append(style);
 function workHome(main){
   const oldHero=main.querySelector('.hero');
   if(!oldHero)return;
   const intro=document.createElement('section');intro.className='work-intro';
   intro.innerHTML='<span class="eyebrow">ASTERIA WORLD ARCHIVE</span><h2>아스테리아의 이야기</h2><p>150년을 잇는 영웅들의 기록과, 그 세계에서 살아가는 사람들의 일상.</p>';
   const tiles=document.createElement('div');tiles.className='work-landing';
   tiles.innerHTML='<article class="work-tile"><span class="eyebrow">MAIN STORY · 본편</span><h2>아스테리아 연대기</h2><p>150년 전과 후, 두 시대의 영웅들이 마왕과 맞서는 판타지 이야기.</p><div class="actions"><button class="btn primary" data-page="stories">본편 이야기</button><button class="btn" data-page="characters">인물 도감</button></div></article><article class="work-tile"><span class="eyebrow">PREQUEL · 프리퀄</span><h2>실연당하고 이 세계 길드장이 되었습니다.</h2><p>2부 시작 3년 전, 벨로른의 길의 등불. 지아와 직원들, 모험가들이 함께 만드는 일상과 모험.</p><div class="actions"><button class="btn primary" data-work-guild>작품 페이지</button><button class="btn" data-work-guild-people>등장인물</button></div></article>';
   oldHero.replaceWith(intro,tiles);
   const quick=document.createElement('div');quick.className='work-quick';quick.innerHTML='<button class="btn" data-page="map">대륙 지도</button><button class="btn" data-page="regions">국가·도시</button><button class="btn" data-page="gods">신과 신계</button><button class="btn" data-page="monsters">몬스터</button><button class="btn" data-page="relations">인물 관계</button>';
   tiles.after(quick);
 }
 function guildLanding(main){
   const box=document.createElement('section');box.className='work-tile guild-work-header';
   box.innerHTML='<span class="eyebrow">PREQUEL · 작품 안내</span><h2>실연당하고 이 세계 길드장이 되었습니다.</h2><p>파르디아 벨로른 · 본편 2부 시작 3년 전</p><p>실연 후 길드를 인수한 지아의 길드 운영과 일상, 코미디, 모험 이야기.</p><div class="actions"><button class="btn primary" data-work-guild-people>길드 소설 등장인물</button><button class="btn" data-page="home">작품 목록</button></div>';
   const first=main.firstElementChild;if(first)first.after(box);else main.append(box);
   const people=data.characters.filter(c=>c.era==='후대 길드');
   if(people.length){const heading=document.createElement('h3');heading.textContent='등장인물';const grid=document.createElement('div');grid.className='character-grid';grid.innerHTML=people.map(characterCard).join('');box.after(heading,grid);}
 }
 render=function(){previous();const main=document.querySelector('#main');if(!main)return;if(page==='home')workHome(main);if(page==='guild')guildLanding(main);};
 document.addEventListener('click',e=>{
   if(e.target.closest('[data-work-guild-people]')){e.preventDefault();eraFilter='후대 길드';search='';selected=null;go('characters');}
   else if(e.target.closest('[data-work-guild]')){e.preventDefault();go('guild');}
 });
 render();
})();

/* Visual overview and concise, spoiler-conscious chronology. */
(() => {
 const previous=render;
 const style=document.createElement('style');
 style.textContent='.era-overview{margin:20px 0}.era-track{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:12px}.era-step{background:#182638;border:1px solid #35465b;border-radius:12px;padding:16px;overflow:hidden}.era-step strong{display:block;color:#e5cc99;font-size:24px}.era-step h4{margin:8px 0}.era-step p{font-size:14px;line-height:1.65}.era-portraits{display:flex;gap:6px;margin:12px 0}.era-portraits .portrait{width:72px;height:96px;flex:0 0 72px;border-radius:8px;overflow:hidden;background:#101824;display:grid;place-items:center}.era-portraits img{width:100%;height:100%;object-fit:cover}.era-full{margin-top:20px}.era-full>summary{cursor:pointer;padding:16px;color:#e5cc99;font-weight:700}.work-portraits{display:flex;gap:8px;overflow:hidden}.work-portraits .portrait{flex:1;min-width:0;aspect-ratio:3/4;max-height:190px;overflow:hidden;border-radius:8px;background:#101824;display:grid;place-items:center}.work-portraits img{width:100%;height:100%;object-fit:cover}';
 document.head.append(style);
 const find=name=>data.characters.find(c=>c.name===name)||data.characters.find(c=>c.name.startsWith(name));
 function portraits(names,cls){
   return '<div class="'+cls+'">'+names.map(find).filter(Boolean).map(c=>'<div class="portrait" data-character="'+esc(c.id)+'" title="'+esc(c.name)+'">'+portraitFor(c)+'</div>').join('')+'</div>';
 }
 function overview(){
   const rows=[
    ['고대','구세계와 신들','구세계가 멸망한 뒤 신들은 생명을 직접 해치지 않기로 합의했다.',[]],
    ['0년','1부 · 최초 봉인','마왕과 맞선 영웅들의 시대. 녹스가 처음 봉인된다.',['카이엔 아르벨라제','바렌 드 프리드리히']],
    ['5년','봉인 해제','최초 봉인으로부터 5년 후 녹스의 봉인이 해제된다.',[]],
    ['147년','프리퀄 · 길의 등불','지아가 벨로른의 길드를 인수한다. 2부 시작 3년 전.',['지아','레온 애쉬포드']],
    ['150년','2부 · 새로운 영웅','카엘과 새로운 동료들의 이야기가 펼쳐진다.',['카엘 아르벨라제','렌 피츠']]
   ];
   const el=document.createElement('section');el.className='era-overview';
   el.innerHTML='<h3>한눈에 보는 아스테리아 연대기</h3><p class="minor">최초 봉인을 0년으로 삼은 비교 연표 · 신력과 별개</p><div class="era-track">'+rows.map(([year,title,detail,names])=>'<article class="era-step"><strong>'+year+'</strong><h4>'+title+'</h4>'+portraits(names,'era-portraits')+'<p>'+detail+'</p></article>').join('')+'</div>';
   return el;
 }
 render=function(){
   previous();
   const main=document.querySelector('#main');if(!main)return;
   if(page==='timeline'){
     const original=Array.from(main.children);
     const full=document.createElement('details');full.className='panel era-full';
     const summary=document.createElement('summary');summary.textContent='전체 상세 연대기 열기 · 스포일러 포함';full.append(summary);
     original.slice(1).forEach(el=>full.append(el));
     main.append(overview(),full);
   }
   if(page==='home'){
     const tiles=main.querySelectorAll('.work-landing .work-tile');
     if(tiles[0])tiles[0].querySelector('h2')?.insertAdjacentHTML('afterend',portraits(['카이엔 아르벨라제','카엘 아르벨라제','루나'],'work-portraits'));
     if(tiles[1])tiles[1].querySelector('h2')?.insertAdjacentHTML('afterend',portraits(['지아','레온 애쉬포드'],'work-portraits'));
     const quick=main.querySelector('.work-quick');if(quick){const o=overview();const link=document.createElement('button');link.className='btn';link.dataset.page='timeline';link.textContent='전체 연대기 보기';o.append(link);quick.after(o);}
   }
 };
 render();
})();

/* Independent ruins are not part of any national atlas. */
(() => {
 const original=independentRuinsCard;
 const ruinsName='리엔느 옛터';
 independentRuinsCard=function(){
   return regionFilter==='전체'||regionFilter===ruinsName?original():'';
 };
 const previous=render;
 render=function(){
   previous();
   if(page!=='regions')return;
   const field=document.querySelector('#regionFilter');
   if(!field)return;
   if(!Array.from(field.options).some(o=>o.value===ruinsName))field.add(new Option(ruinsName,ruinsName));
   field.value=regionFilter;
   const count=field.parentElement.querySelector('.minor');
   if(count){
     if(regionFilter===ruinsName)count.textContent='독립 옛터 1곳';
     else if(regionFilter==='전체')count.textContent=data.regions.length+'개 지역 · 독립 옛터 1곳';
   }
 };
 render();
})();

/* Home final pass: prioritize stories, visual navigation and chronology. */
(() => {
 const previous=render;
 const css=document.createElement('style');
 css.textContent='.home-directory{margin:28px 0}.home-directory-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px}.home-directory-grid button{display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;padding:16px;min-height:86px;background:#182638;border:1px solid #35465b;border-radius:10px;color:inherit;cursor:pointer}.home-directory-grid strong{color:#e5cc99;font-size:15px}.home-directory-grid small{font-size:12px;opacity:.8}.home-directory-grid button:hover,.home-directory-grid button:focus-visible{border-color:#e5cc99}.home-archive{margin-top:24px}.home-archive>summary{cursor:pointer;padding:14px;color:#e5cc99;font-weight:700}.home-archive>div{padding:0 12px 12px}';
 document.head.append(css);
 render=function(){
   previous();
   if(page!=='home')return;
   const main=document.querySelector('#main');
   const intro=main?.querySelector('.work-intro'),tiles=main?.querySelector('.work-landing'),era=main?.querySelector('.era-overview');
   if(!intro||!tiles||!era)return;
   const directory=document.createElement('section');directory.className='home-directory';
   directory.innerHTML='<h3>세계관 둘러보기</h3><div class="home-directory-grid">'+[
    ['characters','인물 도감','영웅과 등장인물'],['regions','국가·도시','문화와 생활'],['map','대륙 지도','지역의 위치'],['gods','신과 신계','신과 속성'],['monsters','몬스터 도감','생태와 위험도'],['relations','인물 관계','가족과 동료'],['combat','전투 방식','마법과 능력'],['guild','길의 등불','길드와 프리퀄']
   ].map(([key,title,desc])=>'<button type="button" data-page="'+key+'"><strong>'+title+'</strong><small>'+desc+'</small></button>').join('')+'</div>';
   const archive=document.createElement('details');archive.className='panel home-archive';
   const summary=document.createElement('summary');summary.textContent='설정 자료 및 관리';archive.append(summary);
   const contents=document.createElement('div');archive.append(contents);
   const keep=new Set([intro,tiles,era]);
   for(const el of Array.from(main.children)){
     if(keep.has(el))continue;
     if(el.classList.contains('work-quick')){el.remove();continue;}
     contents.append(el);
   }
   main.replaceChildren(intro,tiles,directory,era,archive);
 };
 render();
})();

/* Character directory: concise cards and identity-safe portrait fallback. */
(() => {
 const previous=render;
 const css=document.createElement('style');
 css.textContent='.directory-cards{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(min(100%,156px),1fr))!important;gap:14px!important}.directory-cards .char-card{overflow:hidden;border-radius:12px;cursor:pointer}.directory-cards .portrait{aspect-ratio:3/4;height:auto!important;width:100%;overflow:hidden;display:grid;place-items:center;background:#182638}.directory-cards .portrait img{width:100%;height:100%;object-fit:cover;object-position:center 25%}.directory-cards .char-body{padding:12px!important}.directory-cards h4{margin:0 0 5px;font-size:16px;line-height:1.35}.directory-cards p{margin:3px 0;font-size:13px;line-height:1.4}.directory-age{color:#e5cc99}.portrait-pending{font-size:12px;color:#aab5c4;text-align:center;padding:8px}.directory-filters{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0 18px}.directory-filters button[aria-pressed=true]{border-color:#e5cc99;color:#e5cc99;font-weight:bold}@media(max-width:480px){.directory-cards{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}.directory-cards h4{font-size:14px}}';
 document.head.append(css);
 render=function(){
   previous();
   if(page!=='characters'||selected)return;
   const main=document.querySelector('#main'),grid=main?.querySelector('.character-grid'),filter=main?.querySelector('#eraFilter');
   if(!main||!filter)return;
   const bar=document.createElement('div');bar.className='directory-filters';
   for(const opt of Array.from(filter.options)){
     const button=document.createElement('button');button.type='button';button.className='btn small';button.textContent=opt.textContent.replaceAll('500년','150년');button.setAttribute('aria-pressed',String(opt.value===eraFilter));button.addEventListener('click',()=>{eraFilter=opt.value;render();});bar.append(button);
   }
   filter.hidden=true;filter.style.display='none';filter.parentElement.after(bar);
   if(!grid)return;
   grid.classList.add('directory-cards');
   for(const card of grid.querySelectorAll('[data-character]')){
     const c=data.characters.find(x=>x.id===card.dataset.character);if(!c)continue;
     const body=card.querySelector('.char-body');if(!body)continue;
     body.innerHTML='<h4>'+esc(c.name)+'</h4><p class="directory-age">'+esc(c.age||'나이 미정')+'</p><p>'+esc(c.role||'역할 미정')+'</p>';
     const portrait=card.querySelector('.portrait');
     if(portrait&&!portrait.querySelector('img')&&!portrait.querySelector('.portrait-pending'))portrait.innerHTML='<span class="portrait-pending">초상화 준비 중</span>';
     card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',c.name+' 상세 정보');
     card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}});
   }
 };
 render();
})();

/* Reject known incorrect royal portraits for these guild employees. */
(() => {
 const previous=portraitFor;
 portraitFor=function(c){
   if(/^(로웬 하르트|마레트 에스카르)$/.test(c.name)){
     const uploaded=images[c.imageId||''];
     if(uploaded&&c.imageId)return '<img src="'+esc(uploaded)+'" alt="'+esc(c.name)+'" loading="lazy">';
     const file=c.name==='로웬 하르트'?'rowen-hart.webp':'maret-escar.webp';return '<img src="'+esc(new URL('../images/'+file,document.querySelector('script[src*="chronicle-guide.js"]').src).href)+'" alt="'+esc(c.name)+'" loading="lazy" onerror="this.replaceWith(document.createTextNode(\'초상화 등록 대기\'))">';
   }
   return previous(c);
 };
 render();
})();

/* Confirmed appearance references, 2026-12-18. */
(()=>{const refs=[["카이엔","이도현","세븐틴 민규"],["바렌","김영대","더보이즈 주연"],["카르코","안보현","몬스타엑스 셔누"],["카엘","송강","엔하이픈 성훈"],["카이","이현우","투모로우바이투게더 수빈"],["렌","우도환","에이티즈 산"],["시온","이준기, 김재욱","장현승"],["로제","김세정","트와이스 지효"],["아리아","김태리","레드벨벳 아이린"],["아샤","서예지","있지 예지"],["세라","김유정","엔믹스 설윤"],["루나","아이유","레드벨벳 웬디, 트와이스 나연"],["에일린","문가영, 고윤정","아이브 장원영"],["루비","김슬기","레드벨벳 예리"],["조이","박보영","츄"],["오스윈","마동석","백호"],["엘레오노라","김지원","소녀시대 서현"]];const prev=characterDetails;characterDetails=function(c){prev(c);const row=refs.find(x=>c.name===x[0]||c.name.startsWith(x[0]+' '));if(!row)return;const area=document.querySelector('#main .text-areas');const panel=Array.from(area?.children||[]).find(el=>el.querySelector('h4')?.textContent==='외형 상세');if(panel)panel.insertAdjacentHTML('beforeend','<h5>외모 모티브 · 배우</h5><p>'+esc(row[1])+'</p><h5>외모 모티브 · 아이돌</h5><p>'+esc(row[2])+'</p>');};render();})();

/* Confirmed sibling age and existing portrait link. */
(()=>{const prev=render;render=function(){const c=data.characters.find(x=>x.id==='extra_28'||x.name==='기르기오 아르벨라제');if(c){c.age='30세 (카이엔 18세 기준, 12살 연상)';}prev();};render();})();

(()=>{const prev=render;render=function(){for(const c of data.characters){if(c.id==='canon-norman-pitts')c.name='노먼 피츠';if(c.id==='c8')c.name='렌 피츠';}prev();};render();})();

/* Regional atlas: overview cards, focused country pages and expandable city records. */
(()=>{
const previous=render;
const css=document.createElement('style');css.textContent='.atlas-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px}.atlas-card{display:flex;flex-direction:column;gap:9px;text-align:left;padding:20px;cursor:pointer;border:1px solid #526078;border-radius:14px;background:linear-gradient(145deg,#243449,#182435);color:#f1e9dc}.atlas-card h3{margin:0}.atlas-card p{margin:0;line-height:1.65}.atlas-card small{color:#d8c29a}.atlas-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0}.atlas-tabs button[aria-pressed=true]{border-color:#e5cc99;color:#e5cc99}.atlas-city{margin:10px 0;padding:14px;border:1px solid #526078;border-radius:10px}.atlas-city summary{cursor:pointer;font-weight:bold}.atlas-city .city-tile{margin-top:12px}.atlas-related{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px}.atlas-related .portrait{aspect-ratio:3/4;height:auto;overflow:hidden}.atlas-related img{width:100%;height:100%;object-fit:cover}.atlas-related .char-body{padding:8px}.atlas-related .char-body p{display:none}';document.head.append(css);
let active='overview',last='';
const openRegion=name=>{regionFilter=name;active='overview';render();window.scrollTo(0,0);};
render=function(){previous();if(page!=='regions')return;const main=document.querySelector('#main');if(!main)return;const filter=main.querySelector('#regionFilter');if(!filter)return;const tools=filter.closest('.tools');if(last!==regionFilter){active='overview';last=regionFilter;}
if(regionFilter==='전체'){
 const grid=document.createElement('div');grid.className='atlas-grid';
 for(const r of data.regions){const cities=OFFICIAL_CITIES[r.name]||[];const capital=cities.find(x=>/수도|왕도|평의회 소재/.test(x[1]));const card=document.createElement('button');card.className='atlas-card';card.type='button';card.innerHTML='<small>'+esc(r.name==='포르카'?'멸망한 국가 · 옛 영토':'국가 도감')+'</small><h3>'+esc(r.name)+'</h3><p>'+esc((r.detail||'').split(' | ')[0].split(/(?<=다\.)\s/).slice(0,2).join(' '))+'</p><small>'+esc(capital?capital[0]+' · ':'')+cities.length+'개 도시·지역</small>';card.onclick=()=>openRegion(r.name);grid.append(card);}
 const ruins=document.createElement('button');ruins.className='atlas-card';ruins.innerHTML='<small>독립 옛터</small><h3>리엔느</h3><p>국가에 속하지 않았던 엘프 숲마을의 폐허.</p>';ruins.onclick=()=>openRegion('리엔느 옛터');grid.append(ruins);
 while(tools.nextSibling)tools.nextSibling.remove();main.append(grid);return;
}
if(regionFilter==='리엔느 옛터')return;
const r=data.regions.find(x=>x.name===regionFilter);if(!r)return;
const panel=Array.from(main.children).find(x=>x.classList.contains('panel')&&x.querySelector('h3')?.textContent===r.name);if(!panel)return;
const culture=panel.querySelector('.culture-box'),cities=panel.querySelector('.city-atlas'),chips=panel.querySelector('.chips');
const tabs=document.createElement('div');tabs.className='atlas-tabs';const panes={};
const add=(id,label,node)=>{if(!node)return;panes[id]=node;const b=document.createElement('button');b.className='btn small';b.textContent=label;b.onclick=()=>{active=id;show();};b.dataset.atlasTab=id;tabs.append(b);};
const overview=document.createElement('div');for(const el of Array.from(panel.children))if(el!==culture&&el!==cities&&el!==chips&&!el.matches('h3,.kicker'))overview.append(el);
add('overview','국가 개요',overview);add('culture','정치·문화·생활',culture);
if(cities){for(const tile of Array.from(cities.querySelectorAll('.city-tile'))){const d=document.createElement('details');d.className='atlas-city';const s=document.createElement('summary');s.textContent=(tile.querySelector('strong')?.textContent||'')+' · '+(tile.querySelector('small')?.textContent||'');tile.replaceWith(d);d.append(s,tile);}add('cities','도시·마을',cities);}
const related=document.createElement('div');related.className='atlas-related';if(chips){for(const b of chips.querySelectorAll('[data-character]')){const c=data.characters.find(x=>x.id===b.dataset.character);if(c)related.insertAdjacentHTML('beforeend',characterCard(c));}if(!related.children.length)related.textContent='등록된 출신 인물 없음';chips.remove();}add('people','관련 인물',related);
panel.append(tabs,...Object.values(panes));const show=()=>{if(!panes[active])active='overview';for(const [id,node] of Object.entries(panes))node.hidden=id!==active;for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.atlasTab===active));};show();
};render();
})();

/* Independent atlas card heights. */
(()=>{const style=document.createElement('style');style.textContent='.atlas-grid,.atlas-related,.city-grid{align-items:start!important;grid-auto-rows:auto!important}.atlas-card,.atlas-related .char-card,.city-grid>*,.atlas-city{align-self:start!important;height:auto!important;min-height:0!important}.atlas-card{justify-content:flex-start}';document.head.append(style);})();

/* Official canon v26, 2026-12-24. Shared across desktop and mobile archives. */
(() => {
  const profiles=[["아이","사랑","S","여성형 · 약 19세","태초부터 존재한 강력한 신. 밝고 애정 표현이 풍부하며 영웅들의 사랑을 응원하고 참견하기 좋아한다. 상대를 해치는 사랑에는 단호하다.","루네시엘과의 자녀는 엘루미아. 신들 중 대표적인 미녀."],["솔라디온","태양","S","남성형 · 30대","위엄 있고 책임감 강한 완벽주의자. 질서와 권위를 중시하며 독단적이고 사과에 인색하다.","아스테리아를 창조했으며 루나와 녹스의 기원에 관여한다. 최초의 신은 아니다. 멜킨의 처형을 윈디에게 명령했다."],["네레이온","물","A","남성형 · 30대","평온하고 느긋하며 관대하지만 화가 나면 무섭다. 자녀의 자유를 존중한다.","실바리아와의 아들은 윈디."],["엘루미아","신령한 빛","A","여성형 · 약 14세","예의 바르고 순수하며 사려 깊다. 진실과 계시를 숙고하며 리리온 앞에서 수줍어한다.","아이와 루네시엘의 자녀. 리리온을 좋아한다. 리리온의 응답은 미정."],["페르카논","금속","A","남성형 · 40대","엄격한 장인. 말보다 결과와 인간의 도구·발명을 높이 평가하고 칭찬에 인색하나 재능 있는 이를 챙긴다.","금속과 제작을 관장."],["에레보스","어둠","A","남성형 · 20대 후반","서늘한 인상과 달리 다정하고 여유롭다. 과묵하며 건조한 농담과 장난을 즐긴다. 어둠은 악이 아니라 휴식이다.","아리아에게 어둠 마법의 축복을 부여했으며 아리아를 좋아한다. 대표적인 미남."],["아스트레아","별","A","여성형 · 20대 중반","낭만적이고 섬세한 이상주의자. 인간이 별에 소원을 빌고 길을 찾는 모습을 관찰한다.","별과 별자리를 관장."],["크로니엘","시간","A","남성형 · 60대","이성적이고 인내심이 깊으나 시간 약속에 엄격하며 기다림을 싫어한다. 과거를 함부로 바꾸지 않는다.","시간의 흐름과 순서를 관장."],["테라시아","대지","A","여성형 · 40대","호탕하고 듬직하며 관대하다. 공평한 중재자이나 고집이 있다.","땅·산맥·지층을 관장."],["세레피아","치유","A","여성형 · 30대","온화하고 헌신적이지만 건강 문제에는 엄격하다. 자신의 몸을 돌보지 않는 치유사를 걱정한다.","치유를 관장하며 로제에게 치유의 축복을 부여한다. 죽은 자를 되살릴 수 없다. 모르티스와 서로의 역할을 존중한다."],["모르티스","죽음","A","남성형 · 30대","진중하고 공정하며 자연스러운 죽음 앞에서는 자애롭다. 무의미한 살육을 혐오한다.","악신이 아니다. 소멸한 카이엔을 부활시킬 수 없다. 세레피아와 서로의 역할을 존중한다."],["실바리아","자연","B","여성형 · 30대","온화하고 자유로우며 성장과 쇠퇴의 순환을 중시한다. 자연을 파괴하는 이에게는 냉정하다.","네레이온과의 아들은 윈디. 자녀의 자유를 존중한다."],["윈디","바람","B","젊은 남성형","자유분방하고 장난기와 호기심이 많다. 덜렁거리며 감정이 얼굴에 드러난다. 사랑 앞에서 약하며 서늘한 미인에게 성별과 무관하게 약하다.","네레이온과 실바리아의 아들. 멜킨과 연인에 가까운 과거가 있다. 공식 이름은 윈디이며 아네리아는 사용하지 않는다."],["루네시엘","달빛","B","남성형 · 20대 중반","고요하고 사색적이며 우아하다. 아이의 이야기를 들어 주지만 혼자만의 시간과 밤의 고독을 좋아한다.","아이와의 자녀는 엘루미아."],["하리","불","B","여성형 · 20대","활달하고 다정하며 솔직하고 활기차다. 인간의 용기를 존중하고 응원한다.","카르반 왕국의 수호신. 카이엔을 응원하고 카엘과 카이를 아낀다."],["니베리아","겨울","B","여성형 · 20대 후반","차갑고 도도해 보이지만 정이 많고 표현이 서툴다. 소란과 소외를 싫어한다.","겨울·서리·휴면을 관장하며 계절 균형을 지킨다."],["라이트론","번개","B","남성형 · 20대 초반","성급하고 경쟁심이 강해 행동부터 하지만 뒤끝이 없고 잘못을 인정한다.","전기·번개는 같은 속성. 전류 조작·방전·감전·낙뢰를 관장하며 지아의 주속성이다."],["몽테르","꿈","B","여성형 · 20대 초반","나른하고 몽환적이며 엉뚱하다. 어디서든 잠들지만 의외로 통찰력이 깊다.","수면·꿈·무의식을 관장."],["소피엘라","지식","B","여성형 · 50대","호기심 많은 지식인. 토론과 설명을 좋아하고 질문으로 탐구를 돕는다. 틀린 지식을 고집하는 태도를 싫어한다.","지식·기록·발견을 관장."],["리리온","음악","B","남성형 · 약 16세","감수성이 풍부하고 밝고 친근하며 표현력이 뛰어나다. 사람의 감정을 음악으로 이해하지만 자신의 연애에는 눈치가 없다.","음악·선율·리듬을 관장. 엘루미아가 좋아하는 신."]];
  const sections=[["신계 공통","신에게 고정된 외모는 없다. 나이·성별처럼 보이는 모습은 각 신이 선호하여 선택하는 외형이며 실제 연령이나 생물학적 성별을 뜻하지 않는다. 기본 선호 외형은 남성형 10명·여성형 10명. 아래 표의 연령은 선호하는 겉보기 연령으로, 변신에 제한을 새로 부여하지 않는다. 루나는 태양신의 창조체로서 사실상 신에 가까운 존재이지만 공식 신계 20인에 추가하지 않으며 신의 등급·관장 영역·새 능력은 부여하지 않는다. 머리색·눈색·의상 등 상세 외모는 기존 확정만 유지한다."],["멜킨과 윈디의 과거","천사는 성별이 없으며 남성과 여성의 생식기관을 함께 갖는다. 멜킨 역시 천사였던 존재로 동일한 특성을 갖는다. 멜킨과 윈디는 과거 연인에 가까웠고 친밀한 관계였으며 커플링을 나누어 끼었다. 멜킨은 윈디와 함께하고 싶은 마음도 있었지만 독자적으로 신의 권능 자체를 넘어서고 싶어 했다. 태양신 솔라디온에게 직접 도전했으며, 윈디는 그만두라고 뺨을 때렸다. 당시 윈디의 손에 끼워진 커플링이 멜킨의 얼굴을 깊게 긁어 눈 밑의 상처가 남았다. 솔라디온은 윈디에게 멜킨을 죽이라고 명령했으나 윈디는 차마 죽이지 못하고 그를 악마로 만들었다. 멜킨은 여전히 자신의 반지를 끼고 있으며 윈디는 자기 반지를 소중히 보관한다. 타락 시기와 구체적인 권능의 작동 원리는 미정이다. 멜킨은 신들과 신의 추종자를 파괴하려 하며 녹스의 간부나 동업자가 아닌 독립적 존재다. v24 신들의 생명 직접 가해 금지 합의는 유지하며 이 사건이 합의 전후 어느 시점인지 미정이다. 두 사람의 본편 재결합은 확정하지 않는다."],["로제 엘리시아 · 치유 속성","치유의 신 세레피아의 축복을 받은 치유 속성 격투가이자 의사. 마력 B급, 모험 A급은 유지한다. 맨손 격투와 마법을 병행하며 치유 능력으로 자신과 동료를 치료한다. 건틀릿은 주먹의 뼈와 손목을 보호하며 마디 부분은 철제로 되어 있다. 강한 타격과 숙련된 격투술은 단련에서 비롯되며 치유 마법에 별도의 공격력 증폭이나 부활 능력이 생긴 것은 아니다."],["세라 라우렌 · 신성력과 신 소환","세라는 처음에는 자신에게 신 소환 능력이 있는지 몰랐다. 전투 중 신성력으로 A급 이하(A·B급)의 신을 소환할 수 있다. 지속 시간 10분, 재사용 대기시간 하루, 마력 소모가 크다. 동시에 한 신만 소환 가능하며 신의 사전 동의는 요구되지 않는다. 신의 복종 의무·강제 공격 여부·정확한 재사용 기산점 등은 미정이다. 본편의 신들이 생명을 직접 해치지 않기로 한 v24 합의는 유지하고 소환 자체를 직접 살생의 예외로 해석하지 않는다."],["신의 저택 전용","저택에서만 세라의 신 소환 재사용 대기시간 제한을 풀며 소환된 신이 원한다면 10분이 지나도 머무를 수 있다. 나머지 소환 조건은 그대로 둔다. 하리 및 에레보스 소환·몬스터 전투 시범, 멜킨의 방문과 윈디의 사적인 재회는 저택 사건이다. 에일린의 두 사람 이어주기 프로젝트와 루비의 아리아 보호 반응, 카이엔이 에일린 대신 네르시아가 복제한 활의 화살에 어깨를 맞고 안정하는 사건도 본편 사건이 아니다. 동물 귀·꼬리와 성별 외형이 변하는 체험은 일시적이며 원상 복귀된다. 렌은 어린아이들에게, 카이엔은 어르신들에게, 카엘은 폭넓은 사람들에게, 카르코는 운동을 좋아하는 남성들에게 인기가 많다. 150년 전 모험은 대륙을 구한 것이 기적에 가까웠고, 150년 후 팀은 대륙을 구할 만한 전력과 성장 가능성이 있었다. 공식 전투력·마력·모험 등급의 변경은 없다."]];
  const updates={"c4":"치유의 신 세레피아의 축복을 받은 치유 속성 격투가이자 의사. 마력 B급, 모험 A급은 유지한다. 맨손 격투와 마법을 병행하며 치유 능력으로 자신과 동료를 치료한다. 건틀릿은 주먹의 뼈와 손목을 보호하며 마디 부분은 철제로 되어 있다. 강한 타격과 숙련된 격투술은 단련에서 비롯되며 치유 마법에 별도의 공격력 증폭이나 부활 능력이 생긴 것은 아니다.","c11":"세라는 처음에는 자신에게 신 소환 능력이 있는지 몰랐다. 전투 중 신성력으로 A급 이하(A·B급)의 신을 소환할 수 있다. 지속 시간 10분, 재사용 대기시간 하루, 마력 소모가 크다. 동시에 한 신만 소환 가능하며 신의 사전 동의는 요구되지 않는다. 신의 복종 의무·강제 공격 여부·정확한 재사용 기산점 등은 미정이다. 본편의 신들이 생명을 직접 해치지 않기로 한 v24 합의는 유지하고 소환 자체를 직접 살생의 예외로 해석하지 않는다.","c_1795284801229_5nw7u":"천사는 성별이 없으며 남성과 여성의 생식기관을 함께 갖는다. 멜킨 역시 천사였던 존재로 동일한 특성을 갖는다. 멜킨과 윈디는 과거 연인에 가까웠고 친밀한 관계였으며 커플링을 나누어 끼었다. 멜킨은 윈디와 함께하고 싶은 마음도 있었지만 독자적으로 신의 권능 자체를 넘어서고 싶어 했다. 태양신 솔라디온에게 직접 도전했으며, 윈디는 그만두라고 뺨을 때렸다. 당시 윈디의 손에 끼워진 커플링이 멜킨의 얼굴을 깊게 긁어 눈 밑의 상처가 남았다. 솔라디온은 윈디에게 멜킨을 죽이라고 명령했으나 윈디는 차마 죽이지 못하고 그를 악마로 만들었다. 멜킨은 여전히 자신의 반지를 끼고 있으며 윈디는 자기 반지를 소중히 보관한다. 타락 시기와 구체적인 권능의 작동 원리는 미정이다. 멜킨은 신들과 신의 추종자를 파괴하려 하며 녹스의 간부나 동업자가 아닌 독립적 존재다. v24 신들의 생명 직접 가해 금지 합의는 유지하며 이 사건이 합의 전후 어느 시점인지 미정이다. 두 사람의 본편 재결합은 확정하지 않는다.","c17":"세르칸: 아비에른에 비밀 연구소를 운영한다. 포르카 폐허에서 불법적으로 확보한 시신, 죽어가는 사람 및 연구에 필요할 경우 건강한 사람도 납치하여 실험 대상으로 삼는다. 사람을 이름 대신 ‘실험체 3호’와 같은 번호로 부른다.","c20":"모르텐: 사람을 납치하여 자신의 잔혹한 놀이 대상으로 삼다가 싫증이 나면 버리며, 일부를 세르칸에게 실험 대상으로 넘기기도 한다.","c18":"벨로스: 별도의 비밀 실험실에서 정신 개조, 복종 강제, 자아 소거 등을 연구한다. 실험실의 소재지는 미정이다.","c_1795287655006_4gm6a":"제로: 포르카 왕실 넷째 공주(여성). 벨로스의 실험실에서 정신 개조를 당했다. 완전한 성공은 아니었으나 활용 가능하다고 판단한 벨로스가 모르텐에게 선물로 넘겼다. 남은 자아와 기억의 범위, 실험 시점 및 왕가 멸망과의 정확한 선후 관계는 미정이다.","c19":"네르시아: 타인의 마력과 스킬을 그대로 복제하기 위한 연구를 한다. 복제의 구체적 한계, 선천적 능력 및 신의 가호 복제 가능성, 기술 융합·개량은 미정이다.","c16":"바르가스: 글씨를 보기만 해도 짜증을 내며 연구에 관심이 없다. 지적 능력과 보고서 작성 능력이 부족하여 녹스는 보고서 작성의 미흡함을 용인한다. 문맹 여부는 확정하지 않는다.","c15":"녹스: 체계적으로 조직을 운영하는 마왕이다. 간부들의 능력에 따라 관리 방식을 달리한다. 모르텐은 일반적인 부하가 아니라 사실상의 동업자다. 기존 전투력 서열과 명목상 간부 분류는 변경하지 않는다."};
  const previousGetGods=getGods;
  const godArrays=new WeakSet();
  const applyGods=rows=>{
    if(!Array.isArray(rows)||godArrays.has(rows))return rows;
    for(const [name,domain,rank,appearance,personality,notes] of profiles){
      let g=rows.find(x=>x.name===name);
      if(!g){const original=GODS_DATA.find(x=>x.name===name);if(!original)continue;g=structuredClone(original);rows.push(g);}
      Object.assign(g,{domain,rank,appearance:appearance+' (선호 형태 · 고정 외모 아님)',personality,notes});
    }
    godArrays.add(rows);return rows;
  };
  applyGods(GODS_DATA);
  getGods=function(){return applyGods(previousGetGods());};
  const append=(c,key,detail)=>{const current=String(c[key]||'');if(!current.includes(detail))c[key]=current.trim()+'\n\n'+detail;};
  const putLore=(a,id,title,detail,category)=>{const item=a.lore.find(x=>x.id===id);if(item)Object.assign(item,{title,detail,category});else a.lore.push({id,title,detail,category});};
  const applyArchive=a=>{
    if(!a||!Array.isArray(a.characters)||!Array.isArray(a.lore))return;
    for(const [id,detail] of Object.entries(updates)){
      const c=a.characters.find(x=>x.id===id);if(!c)continue;
      if(id==='c4'||id==='c11')append(c,'style',detail);
      else if(id==='c_1795284801229_5nw7u'){
        c.history=String(c.history||'').replaceAll('결국 윈디에게 버림받아 악마가 되었다.','태양신의 처형 명령을 받은 윈디가 죽이지 못하고 악마로 만들었다.').replaceAll('윈디가 버린 경위, ','');
        c.appearance=String(c.appearance||'').replaceAll('성별: 중성.','성별 없음(천사였던 존재).');
        c.notes=String(c.notes||'').replaceAll('성별: 중성.','성별 없음(천사였던 존재).');
        c.relationships='윈디와 과거 연인에 가까웠으며 서로 나눈 반지를 간직한다. 녹스의 간부나 동업자가 아닌 독립적 악역. 본편 재결합은 미정.';
        append(c,'history',detail);
      }else if(id==='c_1795287655006_4gm6a'){
        c.family='포르카 왕실 넷째 공주. 국왕·왕비인 부모와 형제자매는 멸망 과정에서 사망했으며 나머지 가족의 세부 정보는 미정.';
        append(c,'history',detail);
      }else if(id==='c20'){append(c,'history',detail);append(c,'relationships','녹스와는 복종하는 부하가 아닌 사실상 동업 관계.');}
      else append(c,'history',detail);
    }
    for(const row of a.lore){
      if(typeof row.detail==='string')row.detail=row.detail.replaceAll('물의 신과 자연의 신의 딸은 바람의 신','물의 신과 자연의 신의 아들은 바람의 신').replaceAll('실바리아와의 딸은 윈디','실바리아와의 아들은 윈디').replaceAll('네레이온과의 딸은 윈디','네레이온과의 아들은 윈디');
    }
    for(let i=0;i<sections.length;i++)putLore(a,'canon_v26_'+i,sections[i][0],sections[i][1],i===4?'신의 저택 (비공식)':'세계관');
    putLore(a,'canon_v25_research','v25 · 녹스 진영 연구와 관계',"세르칸: 아비에른에 비밀 연구소를 운영한다. 포르카 폐허에서 불법적으로 확보한 시신, 죽어가는 사람 및 연구에 필요할 경우 건강한 사람도 납치하여 실험 대상으로 삼는다. 사람을 이름 대신 ‘실험체 3호’와 같은 번호로 부른다.\n모르텐: 사람을 납치하여 자신의 잔혹한 놀이 대상으로 삼다가 싫증이 나면 버리며, 일부를 세르칸에게 실험 대상으로 넘기기도 한다.\n벨로스: 별도의 비밀 실험실에서 정신 개조, 복종 강제, 자아 소거 등을 연구한다. 실험실의 소재지는 미정이다.\n제로: 포르카 왕실 넷째 공주(여성). 벨로스의 실험실에서 정신 개조를 당했다. 완전한 성공은 아니었으나 활용 가능하다고 판단한 벨로스가 모르텐에게 선물로 넘겼다. 남은 자아와 기억의 범위, 실험 시점 및 왕가 멸망과의 정확한 선후 관계는 미정이다.\n네르시아: 타인의 마력과 스킬을 그대로 복제하기 위한 연구를 한다. 복제의 구체적 한계, 선천적 능력 및 신의 가호 복제 가능성, 기술 융합·개량은 미정이다.\n바르가스: 글씨를 보기만 해도 짜증을 내며 연구에 관심이 없다. 지적 능력과 보고서 작성 능력이 부족하여 녹스는 보고서 작성의 미흡함을 용인한다. 문맹 여부는 확정하지 않는다.\n녹스: 체계적으로 조직을 운영하는 마왕이다. 간부들의 능력에 따라 관리 방식을 달리한다. 모르텐은 일반적인 부하가 아니라 사실상의 동업자다. 기존 전투력 서열과 명목상 간부 분류는 변경하지 않는다.\n멜킨 아르베스: 본래 천사였으며 신이 되고 싶어 신의 권능에 도전했다. 신들에게 버림받아 악마가 되었다. 신들을 파괴하고 신을 따르는 모든 이를 죽이려 한다. 녹스의 간부도 동업자도 아닌 독립적 존재이며 녹스는 그를 방임한다. 기존 윈디와의 관계 및 정신 간섭 능력은 유지한다. 권능에 도전한 구체적 방법과 추방·타락 과정은 미정이다.",'인물과 관계');
  };
  const previousUpdate=updateChronicleRecords;
  updateChronicleRecords=function(a){previousUpdate(a);applyArchive(a);};
  applyArchive(data);applyGods(getGods());
  const previousRender=render;
  render=function(){
    previousRender();
    if(page==='gods'){
      const main=document.querySelector('#main');
      const panel=document.createElement('section');panel.className='panel guide-reading';
      panel.innerHTML='<h3>신계의 선호 외형 · v26</h3><p>신의 외모는 고정되어 있지 않습니다. 남성형 10명, 여성형 10명은 선호 형태이며 겉보기 나이는 실제 연령이 아닙니다.</p><p>그림은 속성을 상징하며 실제 신의 얼굴을 나타내지 않습니다.</p>';
      const tools=main.querySelector('.tools');if(tools)tools.after(panel);else main.prepend(panel);
    }
  };
  render();
})();

/* Official canon v27, 2026-12-28: Eileen and Luna, shared mobile/PC. */
(() => {
  const eileenAge='1부 합류 13세·종결 14세 / 2부 실제 164세·외형 19세';
  const lunaAge='1부 본인 인식 14세(합류)·15세(종료) / 2부 외형 약 19세 / 실제 연령 미상';
  const eileenHistory='1부에 13세로 합류하여 14세에 전쟁을 마쳤다. 최초 봉인 5년 후 19세에 녹스의 봉인을 해제해 노화가 정지했다. 2부 실제 164세, 외형 19세. 노화 정지 기간 약 145년은 정신 지배 기간과 동일하지 않다.';
  const lunaHistory='1부 합류 당시 본인은 14세라고 알고 있었고 전쟁 종료 당시 15세가 되었다. 실제 연령은 미상이며 2부 외형은 약 19세다.';
  const pairs=[["에일린 +4년(19세)","에일린 +5년(19세)"],["4년(최초 해제)","5년(최초 해제)"],["봉인 4년 후","봉인 5년 후"],["해제 4년","해제 5년"],["최초 해제 = 4년","최초 해제 = 5년"],["4년 후 최초 봉인 해제","5년 후 최초 봉인 해제"],["에일린은 14세에 합류하고 1부 약 6개월 중 생일을 맞아 전쟁 종료 당시 15세다.","에일린은 13세에 합류하고 1부 약 6개월 중 생일을 맞아 전쟁 종료 당시 14세다."],["1부 합류 14세 / 전쟁 종료 15세","1부 합류 13세 / 전쟁 종료 14세"],["합류 당시 14세였으며 1부 도중 생일을 맞아 전쟁 종료 당시 15세가 되었다.","합류 당시 13세였으며 1부 도중 생일을 맞아 전쟁 종료 당시 14세가 되었다."],["1부에서 14세에 합류해 전쟁 종료 당시 15세가 된 에일린","1부에서 13세에 합류해 전쟁 종료 당시 14세가 된 에일린"],["카이엔과 14세 에일린","카이엔과 13~14세 에일린"],["165세","164세"],["146년","145년"],["카이엔을 되살릴 방법을 약 4년 동안 찾았고","카이엔을 되살릴 방법을 약 5년 동안 찾았고"],["- 루나의 실제 나이는 미상이다. 약 150년","- 루나는 1부 합류 당시 자신이 14세라고 알고 있었으며 전쟁 종료 당시 15세가 되었다. 실제 나이는 미상이다. 약 150년"],["기존 1부 나이 유지 원칙의 예외다.","루나와 함께 1부 나이 유지 원칙의 예외다."],["리엔느 멸망 후 14세 에일린","리엔느 멸망 후 13세 에일린"],["1부에서 14세 에일린은","1부에서 13세에 합류해 14세가 된 에일린은"],["1부 종결 시 15세","1부 합류 13세, 종결 시 14세"],["1부 합류 14세·종결 15세","1부 합류 13세·종결 14세"],["최초 봉인으로부터 4년 후","최초 봉인으로부터 5년 후"]];
  const normalize=s=>pairs.reduce((v,[a,b])=>v.replaceAll(a,b),s);
  function applyV27(a) {
    if(!a||!Array.isArray(a.characters))return;
    for(const row of [...a.characters,...(a.events||[]),...(a.lore||[])]) {
      for(const key of Object.keys(row))if(typeof row[key]==='string')row[key]=normalize(row[key]);
    }
    for(const [id,age,history] of [['c13',eileenAge,eileenHistory],['c12',lunaAge,lunaHistory]]){
      const c=a.characters.find(x=>x.id===id);if(!c)continue;
      c.age=age;
      if(!String(c.history||'').includes(history))c.history=String(c.history||'').trim()+'\n\n'+history;
    }
    if(Array.isArray(a.lore)){
      const row={id:'canon_v27_ages',title:'v27 · 에일린·루나 1부 연령 및 연표',category:'역사와 연표',detail:eileenHistory+' '+lunaHistory+' 비교 연표: 최초 봉인 0년, 최초 해제 5년, 길의 등불 147년, 2부 150년. 전후 약 3년 여행 유지.'};
      const prior=a.lore.find(x=>x.id===row.id);
      if(prior)Object.assign(prior,row);else a.lore.unshift(row);
    }
  }
  const priorUpdate=updateChronicleRecords;
  updateChronicleRecords=function(a){priorUpdate(a);applyV27(a);};
  applyV27(data);
  const priorRender=render;
  render=function(){applyV27(data);priorRender();};
  render();
})();

/* Official canon v29–v31, 2026-12-31. Shared across PC and mobile. */
(() => {
  const loreRows=[{"id":"canon_v31_0","title":"v31 · 공통 원칙","category":"영웅의 유산","detail":"150년 동안 여러 세대에 걸쳐 직계와 방계가 함께 번성한다. 세대마다 자녀 수는 자유롭고, 혼인·이주·개명이나 성씨 변경으로 서로 다른 성과 나라에 속할 수 있다.\n영웅의 후손이라고 모두 귀족이거나 선량하거나 같은 직업·마법·능력을 갖는 것은 아니다. 전통을 계승하는 사람, 명예를 사적으로 이용하는 사람, 가문과 무관한 평범한 삶을 사는 사람, 자신의 혈통을 모르는 사람이 모두 존재한다.\n아래 150년 후 인물들은 각 가문의 다양성을 보여 주는 대표 인물이지 후손 전체가 아니다. 구체적으로 명시하지 않은 친족 관계, 혼인 상대, 생년·속성·능력·개별 사건은 미정이다. 아리아의 학파는 혈통이 아닌 학문적 계승이다."},{"id":"canon_v31_1","title":"v31 · 1. 아르벨라제 왕가 — 카르반 왕위","category":"영웅의 유산","detail":"기르기오와 엘레네의 자녀는 딸 니카와 아들 레반이다. 니카는 백작가 귀족과 혼인하며, 그 후손은 여러 귀족가 및 평민과의 혼인을 통해 평범한 시민 가계까지 뻗어 나간다. 니카의 배우자 이름·자녀 수와 세부 족보는 미정이다. 레반은 2대 국왕이 되고 혼인하여 다섯 자녀를 두며 장남 알렉시스가 뒤를 잇는다. 통상 특별한 사정이 없다면 장남이 왕위를 계승한다. 구체적인 예외 조건은 미정이다.\n\n대수 · 국왕 · 계보\n1대 · 기르기오 아르벨라제 · 카이엔의 형, 왕조 창건\n2대 · 레반 아르벨라제 · 기르기오의 아들\n3대 · 알렉시스 아르벨라제 · 레반의 장남\n4대 · 에르디안 아르벨라제 · 알렉시스의 뒤를 이은 직계\n5대 · 레오나르 아르벨라제 · 에르디안의 뒤를 이은 직계, 카엘·카이의 아버지\n6대 · 카엘 아르벨라제 · 레오나르의 장남, 2부 전쟁 후 즉위\n\n카엘과 카이는 기르기오의 5대손(왕조 6세대)이며 레반의 직계 후손이다. 카이엔의 직계 자손은 없다.\n왕가의 여러 방계에도 자녀와 후손이 많다. 귀족·군인·정치가·학자·예술가·상인·평범한 시민 등이 존재하며 왕위를 탐내는 이도 있을 수 있다.\n카엘과 카이가 여행으로 왕궁을 비워도 친척들이 함부로 왕위를 찬탈하려 하지 않는다. 두 왕자의 정통성이 인정되며, 한 방계가 왕위를 탈취하려 하면 다른 방계도 반발하여 왕족 사이의 내전으로 번질 수 있기 때문이다. 모든 왕족이 충성스럽다는 뜻은 아니다. 섭정 및 여행 중 국정 담당자는 미정이다.\n알렉시스와 에르디안의 방계 자녀·배우자 이름과 구체적인 족보는 추가 확정 전까지 미정으로 남긴다.\n카엘의 기존 후일담 유지: 평생 미혼이며 포르카 출신 전쟁고아 다섯 명(셀레네·기온·알버트·니콜라·레나)을 입양한다(v8). 그중 한 명이 뒤를 잇지만 누구인지는 미정이다. 입양에 의한 왕위 계승은 혈연 계승과 구별한다."},{"id":"canon_v31_2","title":"v31 · 2. 프리드리히 공작가 — 루가르의 군사·정치","category":"영웅의 유산","detail":"바렌과 엘레오노라 왕녀 사이의 자녀는 3남 3녀, 총 여섯 명이다. 조이와의 아들 노먼 피츠까지 합하면 바렌의 친생 자녀는 일곱 명이다. 노먼은 공작가에서 함께 자란 자녀가 아니다.\n\n출생 순서 · 자녀 · 주요 진로\n1 · 빌헬름 드 프리드리히 · 장남, 공작위 계승\n2 · 아델하이드 드 프리드리히 · 외교·정치\n3 · 루트비히 드 프리드리히 · 군인\n4 · 클라우디아 드 프리드리히 · 예술·문학\n5 · 펠릭스 드 프리드리히 · 상업·사업\n6 · 아멜리아 드 프리드리히 · 평민과 혼인\n\n바렌은 19세에 정략결혼하고 21세에 혼인의 첫 자녀를 얻었으며 65세에 장남 빌헬름에게 작위를 넘기고 76세에 사망한다. 아들 펠릭스와 바렌의 동생 펠릭스는 별개 인물이다.\n\n150년 후에도 프리드리히 공작가는 루가르의 최고위 귀족 가문으로 군사·정치적 영향력을 유지한다. 검술과 얼음 마법, 바렌의 전술·군사 기록을 이어 가는 자손이 있지만 모두가 그 길을 택하지는 않는다.\n바렌의 이름을 블라이드 우월주의에 이용하는 사람과 종족 차별에 반대하는 사람, 가문의 권력과 무관하게 살아가는 사람도 있다.\n프리드리히 후손 가운데 조이의 아이에게서 이어진 혈통을 찾아보려는 움직임이 있다. 구체적 인물·동기·성공 여부는 미정이다. 렌이 귀족 지위나 재산을 요구하지 않는 기존 본편 설정은 유지한다."},{"id":"canon_v31_3","title":"v31 · 3. 더스틴 가문 — 몬스터·자연·생태학과 모험","category":"영웅의 유산","detail":"카르코 더스틴과 엘리나 베르디스의 딸 리아는 자연 생태 연구자로 아버지의 조사 기록·몬스터 도감을 이어받고 연구 및 교육기관 설립에 기여한다. 자녀는 네 명이다. 아들 에단은 궁술과 자연 마법을 활용하는 모험가·탐험가이며 자녀는 다섯 명이다.\n\n150년 후 가문은 생태 연구기관과 자연사 박물관, 도감 개정·출판, 궁술 교육, 자연 마법 연구, 국제 길드·학계 협력을 이어 간다. 카르코의 원본 도감 및 현장 수첩을 보존한다. 그러나 모든 후손이 연구자나 모험가는 아니다.\n\n대표 인물 · 나이 · 직업·특징\n가레스 더스틴 · 56 · 연구기관장\n레이나 더스틴 · 32 · 몬스터 생태학자\n로웬 더스틴 · 24 · 음식과 여행을 좋아하는 모험가\n실비아 더스틴 · 28 · 수의사\n다리안 더스틴 · 41 · 가문의 명성을 수익에 이용하는 사업가\n마야 · 34 · 음식점 운영\n루벤 · 22 · 농부\n\n마야와 루벤의 정확한 성씨·방계는 미정. 다리안의 개별 불법행위는 확정하지 않는다. 로웬 더스틴 등은 기존 동명 인물과 동일인으로 간주하지 않는다."},{"id":"canon_v31_4","title":"v31 · 4. 엘리시아·그린우드 가문 — 파르디야의 세계 최대 의료기관","category":"영웅의 유산","detail":"로제 엘리시아의 부모는 도미니크와 이사벨 엘리시아, 세 오빠는 레온·율리안·세드릭 엘리시아다. 로제는 오스윈 그린우드와 결혼했다. 딸 에밀리 그린우드는 외과 의사로 3남 2녀를 두며, 아들 루카스 그린우드는 약물과 마력 질환을 연구하는 의학 연구자로 2남 2녀를 둔다. 로제의 친생 후손인 그린우드 계통과 오빠들로부터 이어진 엘리시아 계통을 구분한다.\n\n포르카는 로제 생전 국력 3위의 강대국이었다. 로제가 사망한 뒤 녹스 진영 간부들의 간접적인 국가 붕괴 공작이 시작되어 약 15년 안에 국력 최하위로 추락하고 멸망했다. 로제의 죽음 자체가 멸망의 직접 원인은 아니다.\n로제의 후손과 엘리시아 의료 가문은 막대한 자산을 바탕으로 파르디야에 망명하여 의료업을 이어 갔다. 150년 후에도 부유하며 엘리시아 중앙의료원, 아스테리아 세계 최대 규모의 병원을 운영한다.\n의료원에는 외과·내과·마력의학과·치유마법과·약학연구소·응급의료센터·재활의학과·의학교육원·국제진료부가 있다.\n의료진은 선천적 마력맥 폐쇄증을 앓는 카이 아르벨라제를 치료하기 위해 카르반 왕궁까지 왕진한다. 완치하지 못하며 기존 불치 설정 유지. 왕진 담당자·치료 방식·병상 수·재산 액수·로제 사망 및 포르카 멸망의 정확한 연도는 미정이다.\n\n대표 인물 · 나이 · 직업·특징\n에드문 엘리시아 · 58 · 중앙의료원장\n헬레나 그린우드 · 46 · 외과 의사\n다니엘 그린우드 · 37 · 마력의학 전문의\n소피아 엘리시아 · 33 · 약학 연구자\n빅토리아 엘리시아 · 42 · 의료 경영 담당\n오스카 그린우드 · 25 · 격투가\n클레어 그린우드 · 29 · 화가\n리암 엘리시아 · 31 · 음식점 운영\n\n모든 후손이 의술을 계승하거나 로제와 같은 신념을 지니는 것은 아니다. 구체적인 비윤리적 의료 행위나 특정 인물의 악행은 미정이다."},{"id":"canon_v31_5","title":"v31 · 5. 피츠 가계 — 라우하의 평범한 시민과 렌","category":"영웅의 유산","detail":"세대 · 인물 · 출생 · 사망 · 나이·비고\n1 · 조이 콜린스 · -18 · 70 · 88세 자연사\n2 · 노먼 피츠 · 1 · 87 · 86세, 바렌·조이의 아들, 어부\n3 · 토마스 · 33 · 133 · 100세, 어부, 자녀 넷, 렌의 증조부\n4 · 헨리 · 65 · 135 · 70세, 렌의 외조부\n5 · 엘라 · 98 · 136 · 38세, 렌의 어머니\n6 · 렌 피츠 · 131 · — · 150년 현재 19세\n\n노먼은 라우하 출신 여성과 결혼하여 세 자녀를 두었다. 토마스 외에 마르타(재봉사, 자녀 다섯)와 에릭(목수, 자녀 셋)이 있다. 피츠 성의 유래 및 후손별 성씨·세부 족보는 미정이다.\n\n대표 방계 후손 · 나이 · 직업\n마르틴 · 48 · 어부\n로라 · 36 · 재봉사\n올리버 · 27 · 목수\n엠마 · 31 · 빵집 운영\n빈센트 · 42 · 상인\n노아 · 23 · 모험가\n소피 · 20 · 여관 종업원\n\n렌은 가족에게 버림받은 아이가 아니다. 가족의 사랑을 받으며 성장했다. 아버지는 렌 출생 전 사망했고 증조부는 렌 2세, 외조부는 4세 때 사망했으며, 5세 때 라우하 습격으로 마지막 가까운 가족인 어머니 엘라까지 잃었다. 먼 방계 친척들은 다른 지역 등에 살아 렌이 존재하거나 살아남았다는 사실, 고아가 되었다는 사정을 알지 못했다. 렌 역시 그들을 알지 못했다. 고의로 양육을 거부하거나 버린 친척은 없다. 살아 있는 먼 친척까지 모두 사망한 것은 아니다. 이후 친척들과의 재회 여부는 미정이다. 부모에게 유기된 시온과 달리 렌은 사랑받던 가족을 잃은 경우다. v23 본편의 혈통 발견 및 피츠 성 유지 설정은 그대로 따른다."},{"id":"canon_v31_6","title":"v31 · 6. 아리아 학파 — 혈통이 아닌 마법학의 계승","category":"영웅의 유산","detail":"아리아 글라스는 혈연 자녀와 후손이 없으며 직접 가르친 제자는 루나 한 명이다. 루나는 스승의 연구 자료를 보존하고 정리하여 후대에 전했다. 후대 연구자들은 그 자료와 이론을 연구하는 학문적 계승자이지 아리아에게 직접 배우거나 혈연으로 이어진 사람이 아니다.\n\n비교 연표 · 학파의 발전\n0~20년 · 루나가 연구 기록을 보존·정리하고 이론을 전파\n20~50년 · 연구자들이 모이며 아리아 학파 형성\n50~100년 · 마력 지문, 효율적 운용, 방어 마법, 실용적인 탐지 수정구 연구\n100~150년 · 국제적인 교육·연구와 학파 내부의 분화·논쟁\n\n여덟 연구 분야: 마력 지문학, 마력 운용학, 마법 구조학, 방어 마법학, 마법 도구학, 고대 마법학, 마법 교육학, 마법 윤리학(정신 지배와 금지 마법의 위험 포함). 종족과 속성에 관계없이 연구할 수 있으며, 공식 학파원 모두가 아리아를 숭배하거나 선량한 것은 아니다. 학문적 해석과 활용은 다양하다.\n\n대표 연구자 · 나이 · 분야·직업\n발테르 · 67 · 연구기관장\n엘레나 · 43 · 마력 지문 연구자\n실베스터 · 51 · 고대 마법 연구자\n노엘 · 29 · 마법 도구 개발자\n아이리스 · 35 · 교수\n카스파르 · 46 · 금지 마법 연구자\n미레나 · 24 · 신진 연구자\n유리안 · 32 · 독립 마법사\n\n루나는 아리아를 직접 알고 가르침을 받은 유일한 제자이자 시대를 잇는 살아 있는 증인·독립 연구자다. 학파의 공식 수장은 아니다. 카이는 이 학파의 마력 운용 효율 이론을 루나에게서 배울 수 있으나 마력맥 폐쇄증의 완치를 뜻하지 않는다."},{"id":"canon_v31_7","title":"v31 · 본편과 외전의 적용 범위","category":"영웅의 유산","detail":"위의 가계·직업·학파는 본편 세계관 공식 설정이다. 《신의 저택》 수정구로 과거·미래를 보는 장면 자체와 등장인물의 외전 대사는 비공식 외전으로 유지한다. 현대 AU 및 게임의 독자 사건에는 자동 소급하지 않는다."},{"id":"canon_v29_rules","title":"v29 · 외형 및 존대 규칙","category":"인물과 관계","detail":"렌은 꼬리와 동물 귀가 없다. 윈디는 신의 저택에서 남성으로 등장한다. 세라는 시온과 카이에게만 반말하고 그 외 전원에게 존댓말을 쓴다. 150년 전 어린 에일린은 기본 존댓말, 150년 후 성인 에일린은 예외 없이 모든 인물에게 반말한다."}];
  const porca='포르카는 로제 엘리시아 생전 국력 3위의 강대국이었다. 로제 사망 후 녹스 진영 간부들의 간접 붕괴 공작이 시작되어 약 15년 안에 국력 최하위로 추락하고 멸망했다. 로제의 죽음 자체가 직접 원인은 아니다.';
  const medical='엘리시아·그린우드 의료 가문은 파르디야로 망명했으며 150년 후에도 막대한 재산을 보유하고 세계 최대 병원 엘리시아 중앙의료원을 운영한다. 의료진이 카르반 왕궁에 왕진하여 카이의 선천적 마력맥 폐쇄증을 치료하려 하지만 완치하지 못한다.';
  const renFamily='렌은 가족에게 버림받은 아이가 아니다. 사랑받으며 성장했고 출생 전 아버지, 2세 때 증조부 토마스, 4세 때 외조부 헨리, 5세 때 라우하 습격으로 마지막 가까운 가족인 어머니 엘라를 잃었다. 먼 방계 친척들은 렌의 존재 또는 생존과 고아가 된 사정을 몰랐으며 렌도 그들을 몰랐다. 이후 재회 여부는 미정이다.';
  const dynasty='기르기오(1대) → 레반(2대) → 알렉시스(3대) → 에르디안(4대) → 레오나르(5대) → 카엘(6대). 카엘·카이는 기르기오의 5대손이며 레반의 직계 후손이다. 특별한 이유가 없다면 장남이 계승한다. 두 왕자가 여행 중이라도 다른 왕족이 찬탈하면 방계 간 내전이 될 수 있어 함부로 도전하지 않는다.';
  const barenChildren='엘레오노라와 3남 3녀: 빌헬름(장남·공작위 계승), 아델하이드(외교·정치), 루트비히(군사), 클라우디아(예술·문학), 펠릭스(상업), 아멜리아(평민과 혼인). 조이와의 아들 노먼 피츠까지 친생 자녀 일곱 명이다.';
  function append(o,key,s){if(o&&!String(o[key]||'').includes(s))o[key]=(String(o[key]||'').trim()+'\n'+s).trim();}
  function apply(a){
    if(!a||!Array.isArray(a.characters))return;
    const c=id=>a.characters.find(x=>x.id===id);
    const rewrite=[['노먼 콜린스','노먼 피츠'],['노먼은 어머니의 콜린스 성씨를 이어받았다.','피츠 성의 유래는 미정이다.'],['포르카는 1부 이후 약 15년간의 간접 공작으로 몰락하여 2부 이전 멸망했다.',porca],['다른 가족은 모두 사망했다','다른 가까운 가족은 모두 사망했다'],['마지막 가족인 어머니','마지막 가까운 가족인 어머니'],['니카·레반 중 직계 조상은 미정이다.','직계 조상은 레반이다.'],['니카 또는 레반','레반']];
    for(const row of [...a.characters,...(a.lore||[]),...(a.events||[]),...(a.regions||[])]){
      for(const key of Object.keys(row))if(typeof row[key]==='string')for(const [before,after] of rewrite)row[key]=row[key].replaceAll(before,after);
    }
    const norm=c('canon-norman-pitts');if(norm){norm.name='노먼 피츠';norm.notes='피츠 성의 유래와 친부를 알게 된 정확한 시점은 미정이다.';append(norm,'family','자녀: 토마스·마르타·에릭. 토마스의 직계가 헨리·엘라를 거쳐 렌에게 이어진다.');}
    for(const id of ['c6','c7'])append(c(id),'family',dynasty);
    append(c('c6'),'history','20세에 카르반의 제6대 국왕으로 즉위한다.');
    append(c('c7'),'history',medical);
    append(c('c7'),'notes','아리아 학파의 마력 운용 효율 이론을 루나에게서 배울 수 있으나 마력맥 폐쇄증 완치를 의미하지 않는다.');
    append(c('c2'),'family',barenChildren);
    append(c('c2'),'history','65세에 장남 빌헬름에게 공작위를 물려준다. 150년 후에도 공작가는 군사·정치·검술·얼음 마법 전통과 함께 다양한 방계를 유지한다.');
    const queen=a.characters.find(x=>String(x.name||'').startsWith('엘레오노라 폰'));append(queen,'family',barenChildren);
    const ren=c('c8');if(ren){ren.family='바렌 드 프리드리히·조이 콜린스의 모계 직계 5대손. 노먼 피츠 → 토마스 → 헨리 → 엘라 → 렌 피츠. '+renFamily+' 전쟁 후 배우자 루나.';append(ren,'history',renFamily);append(ren,'appearance','꼬리와 동물 귀가 없다.');}
    // Earlier visitors from the ducal house are not the distant Pitts relatives.
    if(ren&&typeof ren.history==='string')ren.history=ren.history.replace(/렌이 13세일 때 가문 사람들이 찾아왔으나[^\n]*?방문자의 신원 미정\./g,'프리드리히 가문 후손의 혈통 수색 움직임이 있다. 구체적 인물·동기·성공 여부는 미정이다.');
    append(c('c3'),'history','딸 리아는 자연 생태 연구자로 자녀 넷, 아들 에단은 모험가·탐험가로 자녀 다섯을 두었다. 후대 더스틴 가문은 몬스터 도감, 생태 연구기관, 자연사 박물관, 궁술 및 학술 협력을 계승한다.');
    append(c('c4'),'history',porca+' '+medical);
    append(c('c4'),'family','부모 도미니크·이사벨 엘리시아, 오빠 레온·율리안·세드릭 엘리시아. 배우자 오스윈 그린우드. 딸 에밀리(외과 의사, 3남 2녀), 아들 루카스(의학 연구자, 2남 2녀).');
    for(const [id,before,after,family] of [
      ['c42','성인이 된 뒤의 일대기는 아직 정하지 않았다.','성인이 되어 백작가 귀족과 혼인한다. 후손은 귀족가와 평민 가계로 뻗어 나간다.','백작가와 혼인. 배우자 이름과 구체적 자녀 수는 미정.'],
      ['c43','성년 이후의 구체적 삶은 현재 확정되지 않았다.','성인이 되어 2대 국왕으로 즉위하고 혼인하여 다섯 자녀를 둔다. 장남 알렉시스가 뒤를 잇는다.','장남 알렉시스, 전체 자녀 다섯 명.'],
      ['extra_33','장래의 직업이나 구체적인 모험 경력은 아직 확정되지 않았다.','외과 의사가 된다.','자녀 3남 2녀.'],
      ['extra_34','성인이 된 뒤의 직업이나 전쟁과의 직접적인 관계는 아직 정하지 않았다.','약물과 마력 질환을 연구하는 의학 연구자가 된다.','자녀 2남 2녀.'],
      ['extra_35','본인이 어떤 길을 택하는지는 아직 확정되지 않았다.','자연 생태 연구자로 아버지의 조사 기록을 계승하고 연구·교육기관 설립에 기여한다.','자녀 네 명.'],
      ['extra_36','성인이 되었을 때의 직업과 독립적인 모험 서사는 아직 정하지 않았다.','궁술과 자연 마법을 활용하는 모험가·탐험가가 된다.','자녀 다섯 명.']
    ]){const p=c(id);if(p){if(String(p.history||'').includes(before))p.history=p.history.replace(before,after);else append(p,'history',after);append(p,'family',family);}}
    append(c('c5'),'history','혈연 자손은 없다. 직접 가르친 제자는 루나 한 명이다. 루나가 연구 자료를 보존·전파하면서 후대 아리아 학파가 형성된다.');
    append(c('c12'),'history','아리아의 유일한 직접 제자이자 살아 있는 증인·독립 연구자이며 학파 공식 수장은 아니다.');
    if(c('c13'))c('c13').speech='1부 어린 에일린은 기본 존댓말. 2부 성인 에일린은 시대·나이·신분에 관계없이 모든 인물에게 예외 없이 반말한다.';
    if(c('c11'))c('c11').speech='친오빠 시온과 카이에게만 반말하고 그 외 전원(윈디 포함)에게 존댓말.';
    const windy=(Array.isArray(a.gods)?a.gods:[]).find(x=>x.name==='윈디');if(windy)append(windy,'detail','신의 저택에서는 젊은 남성형으로 등장한다. 신의 고정 외모는 없다.');
    const porcaRegion=(a.regions||[]).find(x=>x.name==='포르카');if(porcaRegion)append(porcaRegion,'detail',porca);
    const lore=a.lore||[];for(const row of loreRows){const old=lore.find(o=>o.id===row.id);if(old)Object.assign(old,row);else lore.unshift({...row});}
    for(const row of [...(a.lore||[]),...(a.events||[])]){
      if(row.id==='added-lore-118')row.detail='시온과 세라는 포르카족이다. '+porca;
      if(row.title?.startsWith('대화와 호칭의 공식 규칙'))append(row,'detail','성인 에일린은 모든 인물에게 예외 없이 반말한다(v29).');
      if(/포르카.*멸망|포르카.*붕괴/.test(row.title||'')&&!String(row.id||'').startsWith('canon_v31_'))append(row,'detail',porca);
    }
  }
  const priorUpdate=updateChronicleRecords;updateChronicleRecords=function(a){priorUpdate(a);apply(a);};
  const priorRender=render;render=function(){apply(data);priorRender();};
  render();
})();
