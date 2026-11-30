// ==================== 补全题型 bank（口语交际/短文完成/完形/英译汉）====================
// 合并进主 B 对象，补齐同等学力 7 大题型的专项练习
const EXTRA_BANKS={
// ---------- 口语交际 (10分) 情景判断 ----------
sp:[
{q:'A: Thank you so much for your help.<br>B: ____',o:['Never mind','My pleasure','That\'s right','I have no idea'],a:1,h:'回应感谢→My pleasure(我的荣幸)'},
{q:'A: I\'m sorry I\'m late.<br>B: ____',o:['Never mind','My pleasure','Of course not','Well done'],a:0,h:'回应道歉→Never mind(没关系)'},
{q:'A: Would you mind opening the window?<br>B: ____',o:['Yes, I would','Not at all','I\'d love to','Interesting'],a:1,h:'Not at all=一点也不(介意)→同意'},
{q:'A: What about going for a walk?<br>B: ____',o:['I\'m afraid I can\'t','It doesn\'t matter','You\'re welcome','Same to you'],a:0,h:'回应建议→I\'m afraid I can\'t(恐怕不行)'},
{q:'A: How are you doing?<br>B: ____',o:['I\'m doing my homework','Pretty good, thanks','How do you do','Not bad to meet you'],a:1,h:'问候→Pretty good(相当好)'},
{q:'A: Would you like to join us for dinner?<br>B: ____',o:['I\'d love to','Never mind','I don\'t care','That\'s right'],a:0,h:'回应邀请→I\'d love to(我很乐意)'},
{q:'A: What\'s your opinion on this plan?<br>B: ____',o:['I think it\'s quite good','It\'s five o\'clock','I\'m from Beijing','Nice to meet you'],a:0,h:'征意见→给出观点'},
{q:'A: Hello, may I speak to Mr. Wang?<br>B: ____',o:['Speaking','I\'m Mr. Wang','Hold on, please','Who are you'],a:2,h:'电话用语→Hold on, please(请稍等)'},
{q:'A: How much is this shirt?<br>B: ____',o:['It\'s on the second floor','It\'s 50 dollars','It\'s very nice','It\'s too big'],a:1,h:'购物问价→It\'s 50 dollars'},
{q:'A: Goodbye and good luck!<br>B: ____',o:['Thank you, same to you','Yes, I will','See you never','I\'m leaving'],a:0,h:'告别→Thank you, same to you(同样祝福)'},
{q:'A: I\'ve passed the exam!<br>B: ____',o:['That\'s a pity','Congratulations!','Never mind','My pleasure'],a:1,h:'报喜→Congratulations!(祝贺)'},
{q:'A: Could you do me a favor?<br>B: ____',o:['Yes, I could','Sure, what is it?','No, I can\'t','Thank you'],a:1,h:'请求帮忙→Sure, what is it?(当然,什么事)'}
],
// ---------- 短文完成 (10分) 逻辑衔接词 ----------
sc:[
{q:'The weather was terrible. ____, they decided to go out.',o:['However','Therefore','Moreover','Because'],a:0,h:'天气差 vs 还是出去→转折However'},
{q:'He worked very hard. ____, he passed the exam easily.',o:['However','Therefore','Meanwhile','Instead'],a:1,h:'努力→所以通过→因果Therefore'},
{q:'The hotel is cheap. ____, it is clean and quiet.',o:['However','Moreover','Therefore','Otherwise'],a:1,h:'便宜+干净安静→递进Moreover(而且)'},
{q:'I was cooking in the kitchen. ____, my sister was watching TV.',o:['Meanwhile','However','Therefore','Otherwise'],a:0,h:'两个动作同时进行→Meanwhile(与此同时)'},
{q:'You must leave now. ____, you will miss the train.',o:['Therefore','Otherwise','Moreover','However'],a:1,h:'不这样做就会...→Otherwise(否则)'},
{q:'He is young; ____, he is very experienced.',o:['nevertheless','therefore','moreover','because'],a:0,h:'年轻 vs 有经验→转折nevertheless(然而)'},
{q:'____ the heavy rain, the game continued.',o:['Despite','Because of','Thanks to','Due to'],a:0,h:'让步→Despite(尽管)后面接名词'},
{q:'She not only sings well ____ also dances well.',o:['and','but','or','so'],a:1,h:'not only...but also(不但...而且)'},
{q:'____ I know, he is an honest man.',o:['As far as','As long as','As soon as','As well as'],a:0,h:'As far as I know(据我所知)'},
{q:'____ you keep practicing, you will improve.',o:['As long as','As far as','As soon as','As well as'],a:0,h:'As long as(只要)'},
{q:'He has never been abroad; ____ has he ever wanted to.',o:['nor','and','but','so'],a:0,h:'否定+也不→nor(也不)'},
{q:'The plan sounds good. ____, it may be too expensive.',o:['However','Therefore','Moreover','Besides'],a:0,h:'听起来好 vs 可能贵→转折However'},
{q:'First, read the text. ____, answer the questions.',o:['Then','However','Therefore','Meanwhile'],a:0,h:'顺序→Then(然后)'},
{q:'She is talented. ____, she works extremely hard.',o:['In addition','However','Therefore','Otherwise'],a:0,h:'天赋+努力→递进In addition(此外)'},
{q:'____ the fact that he was ill, he came to work.',o:['In spite of','Because of','Thanks to','Due to'],a:0,h:'让步→In spite of(尽管)'}
],
// ---------- 完形填空 (10分) 上下文+词义辨析 ----------
czp:[
{q:'The old man lived alone in a small house. His only company was a dog. Every morning, he would ____ the dog for a walk.',o:['take','make','do','have'],a:0,h:'take...for a walk(带...散步)固定搭配'},
{q:'She was so tired that she fell ____ as soon as she lay down.',o:['sleepy','asleep','sleep','sleeping'],a:1,h:'fall asleep(入睡)固定搭配'},
{q:'The meeting was ____ because the chairman was ill.',o:['put off','put on','put up','put away'],a:0,h:'put off=推迟(会议推迟)'},
{q:'He tried hard to ____ the attention of the teacher.',o:['attract','attack','attach','attend'],a:0,h:'attract attention(吸引注意)'},
{q:'The new policy will have a great ____ on small businesses.',o:['affect','effect','effort','offer'],a:1,h:'have an effect on(对...有影响)effect是名词'},
{q:'Scientists are still trying to ____ out why the disease spreads so fast.',o:['find','figure','work','carry'],a:1,h:'figure out(弄清楚)'},
{q:'She ____ the opportunity to study abroad, and never regretted it.',o:['took','made','did','got'],a:0,h:'take the opportunity(抓住机会)'},
{q:'The bridge was ____ in 2005 and is still in good condition.',o:['built','build','building','builds'],a:0,h:'被动语态→was built(被建造)'},
{q:'He speaks English so well that he could easily ____ a native speaker.',o:['pass for','pass away','pass by','pass out'],a:0,h:'pass for(被当作/冒充)'},
{q:'We must take ____ to protect the environment before it is too late.',o:['measures','means','methods','ways'],a:0,h:'take measures(采取措施)'},
{q:'The students were asked to hand ____ their papers before leaving.',o:['in','out','over','down'],a:0,h:'hand in(上交)'},
{q:'His success is mainly ____ to his hard work and patience.',o:['due','because','owing','thanks'],a:0,h:'be due to(归因于)'},
{q:'The company has decided to cut ____ on spending to save money.',o:['down','up','off','out'],a:0,h:'cut down on(削减)'},
{q:'She has a good ____ of humor, which makes her popular.',o:['sense','feeling','idea','thought'],a:0,h:'a sense of humor(幽默感)'},
{q:'The teacher pointed ____ that many students were absent.',o:['out','at','to','up'],a:0,h:'point out(指出)'}
],
// ---------- 英译汉 (10分) 长难句翻译 ----------
tr2:[
{q:'Not until midnight did he finish his work.',o:['直到半夜他才完成工作','他半夜还没完成工作','他从不半夜工作','他半夜前完成了工作'],a:0,h:'not until...did→倒装,直到...才'},
{q:'It was in this room that the meeting was held.',o:['会议是在这个房间举行的','房间里有会议','在这个房间开会吧','会议在这个房间开过吗'],a:0,h:'强调句It was...that→正是在...'},
{q:'The more you practice, the better you will speak.',o:['你练得越多,说得就越好','你练习,说话变好','越多练习越好说话','练习使你说话更好'],a:0,h:'the more...the more→越...越...'},
{q:'Only in this way can we solve the problem.',o:['只有这样我们才能解决问题','我们这样解决问题','这只是解决问题的方式','这样我们解决了问题'],a:0,h:'Only+状语→倒装,只有...才能'},
{q:'He is the last man to tell a lie.',o:['他是最不可能撒谎的人','他是最后一个撒谎的人','他是最后撒谎的男人','他最后才撒谎'],a:0,h:'the last man to→最不可能做...的人'},
{q:'It is never too late to learn.',o:['活到老,学到老','学习永远不会太晚','学习太晚了','现在学晚了'],a:0,h:'it is never too late to→永远不晚'},
{q:'What matters is not the result but the effort.',o:['重要的不是结果而是努力','重要的是结果不是努力','结果和努力都重要','努力不如结果重要'],a:0,h:'what matters=重要的;not...but=不是...而是'},
{q:'His failure was not so much a result of bad luck as of laziness.',o:['他的失败与其说是运气差,不如说是懒惰','他的失败是运气差也是懒惰','他的失败主要是运气差','他的失败和懒惰无关'],a:0,h:'not so much A as B=与其说A不如说B'},
{q:'Hardly had he arrived when the rain began.',o:['他刚到雨就开始下了','他很难到达下雨的地方','他到达时雨停了','他到达后雨才下'],a:0,h:'hardly...when→一...就...'},
{q:'There is no denying that health is the first wealth.',o:['不可否认,健康是第一财富','没有人否认健康财富','健康不是第一财富','有人否认健康财富'],a:0,h:'There is no denying that→不可否认'},
{q:'It is estimated that over a million people attended.',o:['据估计超过一百万人参加','估计一百万人会参加','一百万人被估计了','超过一百万人被统计'],a:0,h:'It is estimated that→据估计'},
{q:'Nothing is more important than health.',o:['没有什么比健康更重要','健康不是最重要的','有些东西比健康重要','健康和其他一样重要'],a:0,h:'否定+比较级→最高级含义(最重要)'}
]
};
