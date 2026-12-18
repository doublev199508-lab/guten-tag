const letters='A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Ä Ö Ü ß'.split(' ')
const names='aː beː tseː deː eː ɛf ɡeː haː iː jɔt kaː ɛl ɛm ɛn oː peː kuː ɛʁ ɛs teː uː faʊ̯ veː ɪks ˈʏpsilɔn tsɛt ɛː øː yː ɛsˈtsɛt'.split(' ')
const phon=`a|aː · a|下巴放松，张口发 a。第一个词把 a 拉长，第二个词短促收住。双辅音常提示前面的元音短。|der Staat:国家|die Stadt:城市
e|eː · ɛ|长音嘴角微展，舌位靠前。短音下巴再放低一点。|das Beet:花坛|das Bett:床
i 和 ie|iː · ɪ|发长音时嘴角轻展、舌面前部抬高。短音放松，舌位略低。ie 通常读一个长音。|bieten:提供|bitten:请求
o|oː · ɔ|双唇收圆，长音开口小，短音开口稍大。|der Ofen:炉子|offen:敞开的
u|uː · ʊ|嘴唇前伸，舌后部抬起。短音放松，不要拖长。|der Fuß:脚|der Fluss:河流
ä|ɛː · ɛ|舌位靠前，下巴略放低。比较长短，有些人把长 ä 读得接近长 e。|spät:晚的|die Hände:双手
ö|øː · œ|先发长 e，舌头不动，把双唇收圆。再练更短、开口稍大的 ö。|schön:美的|können:能够
ü|yː · ʏ|先发 i，保持舌位，再把嘴唇收圆。像普通话的 ü，注意长短。|fühlen:感觉|füllen:填满
ei 和 ai|aɪ̯|从开口的 a 滑向较短的 i，中途别停。和 ie 的长音比较。|das Ei:鸡蛋|der Mai:五月
au|aʊ̯|从 a 滑向短 u，嘴唇逐渐收圆，连成一个音节。|das Haus:房子|blau:蓝色的
eu 和 äu|ɔʏ̯|嘴唇保持圆形，从较开的 o 滑到短 ü。两种拼写读音相同。|heute:今天|die Häuser:房子（复数）
ich 音|ç|舌尖靠下齿，舌面中部向硬腭抬起，让气流从窄缝擦过，不要发成 sh。|ich:我|das Licht:光
ach 音|x|在 a、o、u、au 后，舌后部抬向软腭，保持缝隙送气。和 ich 的位置对照。|das Buch:书|die Nacht:夜晚
sch|ʃ|嘴唇略前伸，舌头靠近上齿龈后方，让气流持续通过。|die Schule:学校|der Fisch:鱼
sp 和 st|ʃp · ʃt|在常见德语词干开头先发 sch，再接 p 或 t，中间不加元音。|der Sport:体育|der Stein:石头
z 和 tz|ts|先用舌尖堵住气流，再放开成 s，一气呵成。|die Zeit:时间|die Katze:猫
s、ss、ß|z · s|元音前的词首 s 常有声带振动。ss 和 ß 发清音。手指轻触喉咙比较。|die Sonne:太阳|die Straße:街道
w 和 v|v · f|上齿轻触下唇。w 发音时声带振动，Vater 的 v 不振动。外来词如 Video 例外。|das Wasser:水|der Vater:父亲
j 和 h|j · h|j 像“耶”开头的滑音。词首 h 轻轻呼气。元音后的 h 常只标长音。|ja:是|der Hahn:公鸡
r|ʁ · ɐ|词首可用舌后部轻擦，别用力挤。非重读词尾 -er 常弱化为类似短 a 的音。|rot:红色的|die Mutter:母亲
词尾清化|p · t · k|词尾的 b、d、g 常读成清音。收尾后不要再补一个元音。|der Tag:天|das Rad:车轮
弱读 e|ə|词尾非重读 e 放松下颌，舌头居中，轻短带过。别把每个音节念得一样重。|die Blume:花|die Tasche:包
重音|ˈ|听 AN-kommen 和 be-ZAH-len。可分前缀 an- 常重读，非重读前缀 be- 轻轻带过。|ankommen:到达|bezahlen:支付
句子节奏|↘ · ↗|先突出关键词。陈述句句尾常下降，一般疑问句句尾常上扬。听完跟说，别逐字停顿。|Guten Tag!:你好！|Alles gut?:一切都好吗？`.split('\n').map(x=>x.split('|'))
const baseWords=`hallo:你好 ich:我 heißen:叫作 wie:怎样 du:你
woher:从哪里 kommen:来 aus:来自 China:中国 Deutschland:德国
wo:哪里 wohnen:居住 auch:也 hier:这里 nein:不
neu:新的 sein:是 die_Sprache:语言 sprechen:说 Englisch:英语
die_Nummer:号码 null:零 eins:一 sieben:七 dann:然后
kosten:价格为 das_Buch:书 zwölf:十二 der_Euro:欧元 der_Stift:笔
spät:晚 halb:半 acht:八 müssen:必须 gehen:走
wann:什么时候 treffen:见面 der_Montag:星期一 vier:四 passen:合适
möchten:想要 der_Kaffee:咖啡 bitte:请 die_Milch:牛奶 der_Zucker:糖
haben:有 der_Kuchen:蛋糕 der_Apfelkuchen:苹果蛋糕 das_Stück:块 gern:乐意
mitnehmen:带走 bleiben:留下 der_Tee:茶 danke:谢谢 der_Dank:感谢
zahlen:付钱 zusammen:一起 getrennt:分开 neun:九 machen:做
die_Geschwister:兄弟姐妹 die_Schwester:姐妹 alt:年长的 zehn:十 das_Jahr:年
die_Wohnung:公寓 die_Küche:厨房 das_Bad:浴室 neben:在旁边 die_Tür:门
aufstehen:起床 die_Uhr:钟表 um:在…点 das_Frühstück:早餐 früh:早
zu_Hause:在家 gegen:大约 sechs:六 kochen:做饭 die_Nudeln:面条
die_Entschuldigung:抱歉 der_Bahnhof:火车站 geradeaus:直走 weit:远 die_Minute:分钟
die_Apotheke:药店 abbiegen:转弯 links:左边 die_Ampel:红绿灯 rechts:右边
die_Fahrkarte:车票 nach:往 hin:去 zurück:返回 achtzehn:十八
fahren:乘车 die_Bahn:轨道交通 der_Markt:市场 umsteigen:换乘 der_Hauptbahnhof:中央车站
der_Samstag:周六 die_Zeit:时间 vorhaben:打算 das_Kino:电影院 die_Idee:主意
das_Wetter:天气 morgen:明天 warm:暖和 der_Park:公园 mitbringen:带来
mitkommen:一起来 leider:可惜 können:能 arbeiten:工作 der_Abend:晚上
der_Sonntag:周日 das_Picknick:野餐 sollen:应该 das_Brot:面包 der_Käse:奶酪`.split('\n')
const grammar=`人称与动词 · ich heiße，du heißt。德语动词跟着主语换词尾。把 Mia 换成自己的名字说一遍。
来源 · Woher 问从哪里来。aus 后接第三格，多数国名不带冠词，如 aus China。
地点 · Wo 问在哪里。城市前常用 in，如 in Berlin。问居住地用 Wo wohnst du?
问句 · 一般疑问句把变位动词放在第一位，如 Bist du neu hier? 有疑问词时先说疑问词。
物主词 · die Nummer 是阴性，和 du 搭配说 deine Nummer。读电话号码时逐位读。
冠词与代词 · das Buch 可用 es 指代，der Stift 可用 er 指代。试着说 Er kostet zwei Euro.
时间 · halb acht 表示离八点还有半小时，也就是七点半。halb neun 是八点半。
日期和钟点 · 星期前用 am，具体时间用 um。am Montag um drei 表示周一三点。
点单 · 完整句是 Ich möchte einen Kaffee. 阳性名词作第四格宾语时 ein 变为 einen。
数量 · ein Stück Kuchen 是一块蛋糕。Stück 表示计量，后面直接接食物名。
敬称 · 您的茶是 Ihr Tee。敬称 Sie 及相应物主词 Ihr 要大写。
情态表达 · möchte 放在第二位，zahlen 用原形放句末。试着说 Ich möchte getrennt zahlen.
有与没有 · haben 后接第四格。eine Schwester 的否定是 keine Schwester。
静态位置 · 回答 wo 时，neben 表示在旁边，后接第三格，die Tür 变为 der Tür。
可分动词 · aufstehen 拆成 stehe … auf，前缀放句末。提问时说 Wann stehst du auf?
在家和回家 · zu Hause 表示在家，nach Hause 表示往家走。Ich gehe nach Hause.
礼貌指路 · 正式祈使句用动词加 Sie，如 Gehen Sie geradeaus.
转弯 · abbiegen 是可分动词。Biegen Sie links ab! 意为请左转。
目的地 · 去某座城市用 nach，如 nach Köln。只买去程票可以说 nur hin。
情态动词 · müssen 表示必须。Sie müssen umsteigen. 句末的 umsteigen 保持原形。
提议 · Gehen wir …? 可用于邀请。ins 是 in das 的缩写，表示前往电影院。
变化 · werden 加形容词可以表示变化，如 Es wird warm. 天气渐渐暖和。
否定 · nicht 否定动作，如 Ich kann nicht mitkommen. 表示我不能一起来。
非正式祈使句 · 对熟人说 Bring bitte … mit! 去掉主语 du，前缀 mit 放在最后。`.split('\n')
