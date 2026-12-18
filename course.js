const units=['认识新朋友','数字与时间','咖啡馆','家与日常','城市出行','周末计划']
const lessons=`初次见面|Hallo! Ich heiße Mia.|你好！我叫米娅。|Wie heißt du?|你叫什么名字？|Ich heiße Ben.|我叫本。|Freut mich, Ben!|很高兴认识你，本！
你从哪里来|Woher kommst du?|你从哪里来？|Ich komme aus China.|我来自中国。|Und du?|你呢？|Ich komme aus Deutschland.|我来自德国。
你住在哪里|Wo wohnst du?|你住在哪里？|Ich wohne in Berlin.|我住在柏林。|Wohnst du auch hier?|你也住在这里吗？|Nein, ich wohne in Bonn.|不，我住在波恩。
认识新同学|Bist du neu hier?|你是新来的吗？|Ja, ich bin Leo.|是的，我是莱奥。|Welche Sprachen sprichst du?|你会说哪些语言？|Ich spreche Deutsch und Englisch.|我会说德语和英语。
交换号码|Wie ist deine Nummer?|你的号码是多少？|Null eins sieben sechs.|零一七六。|Und dann?|然后呢？|Drei vier fünf sechs sieben acht neun.|三四五六七八九。
询问价格|Was kostet das Buch?|这本书多少钱？|Es kostet zwölf Euro.|十二欧元。|Und der Stift?|那支笔呢？|Nur zwei Euro.|只要两欧元。
现在几点|Wie spät ist es?|现在几点？|Es ist halb acht.|七点半。|Schon so spät?|已经这么晚了？|Ja, wir müssen gehen.|是的，我们得走了。
约个时间|Wann treffen wir uns?|我们什么时候见面？|Am Montag um drei.|星期一三点。|Geht es auch um vier?|四点也可以吗？|Ja, das passt gut.|可以，正合适。
点杯咖啡|Was möchten Sie?|您想要什么？|Einen Kaffee, bitte.|请来一杯咖啡。|Mit Milch oder Zucker?|加奶还是加糖？|Nur mit Milch, danke.|只加奶，谢谢。
选块蛋糕|Haben Sie Kuchen?|你们有蛋糕吗？|Wir haben Apfelkuchen.|我们有苹果蛋糕。|Ein Stück, bitte.|请来一块。|Sehr gern.|好的，没问题。
堂食还是带走|Zum Mitnehmen?|要带走吗？|Nein, ich bleibe hier.|不，我在这里吃。|Hier ist Ihr Tee.|这是您的茶。|Vielen Dank!|非常感谢！
买单结账|Ich möchte zahlen.|我想结账。|Zusammen oder getrennt?|一起付还是分开付？|Zusammen, bitte.|一起付，谢谢。|Das macht neun Euro.|一共九欧元。
我的家人|Hast du Geschwister?|你有兄弟姐妹吗？|Ich habe eine Schwester.|我有一个姐妹。|Wie alt ist sie?|她几岁？|Sie ist zehn Jahre alt.|她十岁。
参观新家|Ist das deine Wohnung?|这是你的公寓吗？|Ja, hier ist die Küche.|是的，这里是厨房。|Wo ist das Bad?|浴室在哪里？|Gleich neben der Tür.|就在门旁边。
早晨起床|Wann stehst du auf?|你几点起床？|Ich stehe um sieben Uhr auf.|我七点起床。|Was machst du dann?|然后你做什么？|Ich mache Frühstück.|我做早饭。
下班以后|Wann bist du zu Hause?|你什么时候到家？|Gegen sechs Uhr.|大约六点。|Kochen wir heute?|我们今天做饭吗？|Ja, wir machen Nudeln.|好，我们做面条。
寻找车站|Entschuldigung, wo ist der Bahnhof?|打扰一下，火车站在哪儿？|Gehen Sie geradeaus.|请直走。|Ist es weit?|远吗？|Nur fünf Minuten zu Fuß.|步行只要五分钟。
街角问路|Wo ist die Apotheke?|药店在哪里？|Biegen Sie links ab.|请向左转。|An der Ampel?|在红绿灯那里吗？|Ja, dann sehen Sie die Apotheke rechts.|对，然后您会看到药店在右边。
购买车票|Eine Fahrkarte nach Köln, bitte.|请给我一张去科隆的票。|Hin und zurück?|往返吗？|Nein, nur hin.|不，只要单程。|Das kostet achtzehn Euro.|十八欧元。
换乘地铁|Fährt diese Bahn zum Markt?|这趟车去市场吗？|Sie müssen umsteigen.|您得换乘。|Wo steige ich um?|我在哪里换车？|Am Hauptbahnhof.|在中央火车站。
发出邀请|Hast du am Samstag Zeit?|你星期六有空吗？|Ja, was hast du vor?|有，你有什么计划？|Gehen wir ins Kino?|我们去看电影好吗？|Gute Idee!|好主意！
聊聊天气|Wie wird das Wetter morgen?|明天天气怎么样？|Es wird warm.|天气会变暖。|Gehen wir in den Park?|我们去公园好吗？|Ja, ich bringe Wasser mit.|好，我带水。
婉拒邀约|Kommst du heute mit?|你今天一起来吗？|Leider kann ich nicht.|可惜我来不了。|Musst du arbeiten?|你得工作吗？|Ja, bis heute Abend.|是的，要忙到今晚。
周日野餐|Was machen wir am Sonntag?|我们周日做什么？|Wir machen ein Picknick.|我们去野餐。|Was soll ich mitbringen?|我该带什么？|Bring bitte Brot und Käse mit.|请带面包和奶酪。`.split('\n').map(row=>{let [name,...a]=row.split('|');return {name,de:a.filter((_,i)=>!(i%2)),zh:a.filter((_,i)=>i%2)}})
