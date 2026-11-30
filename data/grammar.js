// ==================== 语法课体系（零基础 · 聚焦长难句）====================
// step类型: show(讲解) tap(互动找成分) quiz(例题) practice(3题快练)
const LESSONS=[
// ---------- Lv1 · 句子骨架 ----------
{id:'l1',lv:1,title:'SV与SVO',icon:'📐',steps:[
{type:'show',t:'英文只有5种骨架',p:'蓝色=主语 红色=动词 绿色=宾语',html:'<div class="sent"><span class="s">Birds</span> <span class="v">fly</span>.</div><div class="sent"><span class="s">She</span> <span class="v">eats</span> <span class="o">rice</span>.</div>',extra:'<br><button onclick="speak(\'Birds fly. She eats rice.\')" class="spk">🔊 听发音</button>'},
{type:'tap',t:'找主语：谁是"做动作的人"？',p:'点一下主语：',html:'<div class="sent"><span class="tap s" data-ans="1" onclick="lTap(this)">She</span> <span class="tap v" data-ans="0" onclick="lTap(this)">eats</span> <span class="tap o" data-ans="0" onclick="lTap(this)">rice</span>.</div>',hint:'She是动作发出者→主语'},
{type:'quiz',t:'判断句型',q:{q:'Birds fly.',o:['SV','SVO','SVC','SVOO'],a:0,h:'动词后没宾语→SV'}},
{type:'practice',t:'快速判断(3题)',qs:[{q:'She eats rice.',o:['SV','SVO'],a:1},{q:'He laughed.',o:['SV','SVO'],a:0},{q:'I love you.',o:['SV','SVO'],a:1}]}]},
{id:'l2',lv:1,title:'SVC系动词',icon:'📐',steps:[
{type:'show',t:'系动词=等号',p:'系动词:be,look,sound,smell,taste,feel,become,get,seem',html:'<div class="sent"><span class="s">She</span> <span class="v">is</span> <span class="c">tall</span>.</div>',extra:'<br><button onclick="speak(\'She is tall\')" class="spk">🔊</button>'},
{type:'quiz',t:'SVC vs SVO',q:{q:'He is a doctor.',o:['SVC(doctor=身份)','SVO'],a:0,h:'doctor就是he→SVC。不是"他做了一个医生"'}},
{type:'practice',t:'快速判断(3题)',qs:[{q:'The food tastes good.',o:['SVC','SVO'],a:0},{q:'She looks tired.',o:['SVC','SVO'],a:0},{q:'He opened the door.',o:['SVC','SVO'],a:1}]}]},
{id:'l3',lv:1,title:'SVOO双宾 & SVOC宾补',icon:'📦',steps:[
{type:'show',t:'两个宾语 vs 宾语+补语',p:'SVOO=给两个东西(人+物) · SVOC=说宾语怎么样',html:'<div class="sent"><span class="s">I</span> <span class="v">gave</span> <span class="o">her</span> <span class="o">a book</span>.</div><div class="sent"><span class="s">She</span> <span class="v">made</span> <span class="o">me</span> <span class="c">happy</span>.</div>'},
{type:'quiz',t:'判断:gave her a book',q:{q:'I gave her a book.',o:['SVOO(her和book两个东西)','SVOC'],a:0,h:'her和book是不同东西→SVOO'}},
{type:'quiz',t:'判断:made me happy',q:{q:'She made me happy.',o:['SVOC(happy说的是me)','SVOO'],a:0,h:'happy是"我"的状态→宾补SVOC'}},
{type:'practice',t:'快速判断(3题)',qs:[{q:'He sent me a letter.',o:['SVOO','SVOC'],a:0},{q:'I find it difficult.',o:['SVOO','SVOC'],a:1},{q:'She gave me a pen.',o:['SVOO','SVOC'],a:0}]}]},
// ---------- Lv2 · 词性 ----------
{id:'l4',lv:2,title:'词性识别(填空利器)',icon:'🏷️',steps:[
{type:'show',t:'冠词后接名词',p:'a/an/the 后面一定是名词。这是完形填空最常用的技巧。',html:'<div class="sent">a <span class="o">book</span> · the <span class="o">problem</span> · an <span class="o">idea</span></div>',extra:'<br><button onclick="speak(\'a book, the problem, an idea\')" class="spk">🔊</button>'},
{type:'show',t:'形容词修饰名词,副词修饰动词',p:'形容词放在名词前(red apple)；副词修饰动词(run fast)。',html:'<div class="sent">a <span class="c">red</span> apple · run <span class="c">fast</span></div>'},
{type:'quiz',t:'选词填空',q:{q:'The ___ is beautiful.',o:['flowers','beautifully','beauty','flower'],a:3,h:'the+名词(单数)→flower'}},
{type:'practice',t:'快练(3题)',qs:[{q:'He runs ___.',o:['quick','quickly'],a:1},{q:'a ___ car',o:['fastly','fast'],a:1},{q:'pay attention ___',o:['to','for'],a:0}]}]},
// ---------- Lv3 · 时态 ----------
{id:'l5',lv:3,title:'四大核心时态',icon:'⏰',steps:[
{type:'show',t:'时间+动作状态',p:'一般现在(习惯) · 一般过去(昨天) · 一般将来(明天) · 现在完成(已经)',html:'<div class="sent">I <span class="v">study</span> every day.</div><div class="sent">I <span class="v">studied</span> yesterday.</div><div class="sent">I <span class="v">will study</span> tomorrow.</div><div class="sent">I <span class="v">have studied</span> for 3 years.</div>'},
{type:'quiz',t:'选时态',q:{q:'He ___ to school yesterday.',o:['goes','went','will go','has gone'],a:1,h:'yesterday→过去式went'}},
{type:'quiz',t:'选时态',q:{q:'She ___ here for 5 years.',o:['works','worked','will work','has worked'],a:3,h:'for 5 years→现在完成has worked'}},
{type:'practice',t:'快练(3题)',qs:[{q:'They ___ TV now.',o:['watch','are watching'],a:1},{q:'I ___ him tomorrow.',o:['see','will see'],a:1},{q:'We ___ there last week.',o:['go','went'],a:1}]}]},
// ---------- Lv4 · 被动语态 ----------
{id:'l6',lv:4,title:'被动语态 be+done',icon:'🔄',steps:[
{type:'show',t:'动作的承受者做主语',p:'主动:They built the bridge. → 被动:The bridge was built.',html:'<div class="sent">The bridge <span class="v">was built</span>.</div>',extra:'<br><button onclick="speak(\'The bridge was built\')" class="spk">🔊</button>'},
{type:'quiz',t:'选被动形式',q:{q:'The book ___ by him.',o:['writes','wrote','was written','written'],a:2,h:'书被写→be+done=was written'}},
{type:'practice',t:'快练(3题)',qs:[{q:'English ___ worldwide.',o:['speaks','is spoken'],a:1},{q:'The work ___ finished yesterday.',o:['is','was'],a:1},{q:'The cake ___ by mom.',o:['made','was made'],a:1}]}]},
// ---------- Lv5 · 定语从句 ----------
{id:'l7',lv:5,title:'定语从句(阅读核心)',icon:'🔗',steps:[
{type:'show',t:'从句修饰名词',p:'who(人) which(物) that(人物) whose(谁的)',html:'<div class="sent">The man <span class="v">who called you</span> is my boss.</div><div class="sent">The book <span class="v">which I read</span> is good.</div>'},
{type:'quiz',t:'选关系词',q:{q:'The girl ___ is singing is my sister.',o:['which','who','whose','what'],a:1,h:'girl是人→who'}},
{type:'quiz',t:'选关系词',q:{q:'The book ___ cover is red is mine.',o:['who','which','whose','whom'],a:2,h:'cover是"书的封面"→whose'}},
{type:'practice',t:'快练(3题)',qs:[{q:'The man ___ helped me.',o:['who','which'],a:0},{q:'The car ___ is red is fast.',o:['who','which'],a:1},{q:'I know a girl ___ father is a doctor.',o:['whose','which'],a:0}]}]},
// ---------- Lv6 · 名词性从句 ----------
{id:'l8',lv:6,title:'名词性从句(主语/宾语)',icon:'🧩',steps:[
{type:'show',t:'从句当名词用',p:'that(陈述) what(东西) whether(是否)',html:'<div class="sent"><span class="o">What she said</span> surprised me.</div><div class="sent">I know <span class="o">that he is right</span>.</div>'},
{type:'quiz',t:'选连接词',q:{q:'___ she said is true.',o:['That','What','Whether','Which'],a:1,h:'"她说的话"→What she said'}},
{type:'quiz',t:'选连接词',q:{q:'I believe ___ he is honest.',o:['what','that','whether','who'],a:1,h:'陈述一个完整事实→that'}},
{type:'practice',t:'快练(3题)',qs:[{q:'___ he did was wrong.',o:['That','What'],a:1},{q:'I know ___ she is a teacher.',o:['that','what'],a:0},{q:'I wonder ___ he will come.',o:['whether','what'],a:0}]}]},
// ---------- Lv7 · 状语从句 ----------
{id:'l9',lv:7,title:'状语从句(时间/原因/让步)',icon:'➡️',steps:[
{type:'show',t:'连词决定逻辑',p:'because(因为) although(虽然) if(如果) when(当)',html:'<div class="sent"><span class="v">Although</span> he is young, he is smart.</div><div class="sent"><span class="v">If</span> it rains, we stay home.</div>'},
{type:'quiz',t:'选连词',q:{q:'___ it was raining, we went out.',o:['Because','Although','If','When'],a:1,h:'"虽然下雨,我们还是出去"→Although'}},
{type:'quiz',t:'选连词',q:{q:'___ you work hard, you will succeed.',o:['Although','If','Because','When'],a:1,h:'"如果努力,就会成功"→If'}},
{type:'practice',t:'快练(3题)',qs:[{q:'___ he was tired, he kept working.',o:['Although','If'],a:0},{q:'___ it rains, I will stay.',o:['If','Although'],a:0},{q:'I was late ___ the traffic was heavy.',o:['because','although'],a:0}]}]},
// ---------- Lv8 · 非谓语 ----------
{id:'l10',lv:8,title:'非谓语动词(长难句钥匙)',icon:'🗝️',steps:[
{type:'show',t:'动词不做谓语时变形',p:'doing(主动/进行) done(被动/完成) to do(目的/将来)',html:'<div class="sent">The man <span class="v">standing</span> there is my boss.</div><div class="sent">The house <span class="v">built</span> last year is old.</div>'},
{type:'quiz',t:'选非谓语',q:{q:'The girl ___ under the tree is reading.',o:['sits','sitting','sat','to sit'],a:1,h:'主动"坐着"→sitting(非谓语)'}},
{type:'quiz',t:'选非谓语',q:{q:'The bridge ___ in 2000 is famous.',o:['builds','building','built','to build'],a:2,h:'桥"被建"→built(被动)'}},
{type:'practice',t:'快练(3题)',qs:[{q:'The boy ___ in the room is crying.',o:['sleeps','sleeping'],a:1},{q:'The book ___ by him is popular.',o:['written','writing'],a:0},{q:'I have a lot of work ___.',o:['do','to do'],a:1}]}]}
];
