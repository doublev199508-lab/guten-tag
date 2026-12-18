const units=['Meeting people','Numbers and time','At the café','Daily life','Getting around','Weekend plans']
const lessons=`First introductions|Hallo! Ich heiße Mia.|Hello! My name is Mia.|Wie heißt du?|What’s your name?|Ich heiße Ben.|I’m Ben.|Freut mich, Ben!|Nice to meet you, Ben!
Where are you from?|Woher kommst du?|Where are you from?|Ich komme aus China.|I’m from China.|Und du?|And you?|Ich komme aus Deutschland.|I’m from Germany.
Where do you live?|Wo wohnst du?|Where do you live?|Ich wohne in Berlin.|I live in Berlin.|Wohnst du auch hier?|Do you live here too?|Nein, ich wohne in Bonn.|No, I live in Bonn.
A new classmate|Bist du neu hier?|Are you new here?|Ja, ich bin Leo.|Yes, I’m Leo.|Welche Sprachen sprichst du?|What languages do you speak?|Ich spreche Deutsch und Englisch.|I speak German and English.
Exchanging numbers|Wie ist deine Nummer?|What’s your number?|Null eins sieben sechs.|Zero one seven six.|Und dann?|And then?|Drei vier fünf sechs sieben acht neun.|Three four five six seven eight nine.
Asking about prices|Was kostet das Buch?|How much is the book?|Es kostet zwölf Euro.|Twelve euros.|Und der Stift?|And the pen?|Nur zwei Euro.|Only two euros.
Telling time|Wie spät ist es?|What time is it?|Es ist halb acht.|Half past seven.|Schon so spät?|Is it that late already?|Ja, wir müssen gehen.|Yes, we have to go.
Making plans|Wann treffen wir uns?|When shall we meet?|Am Montag um drei.|Monday at three.|Geht es auch um vier?|Would four work too?|Ja, das passt gut.|Yes, that’s perfect.
Ordering coffee|Was möchten Sie?|What would you like?|Einen Kaffee, bitte.|A coffee, please.|Mit Milch oder Zucker?|Milk or sugar?|Nur mit Milch, danke.|Just milk, thanks.
Choosing a cake|Haben Sie Kuchen?|Do you have cake?|Wir haben Apfelkuchen.|We have apple cake.|Ein Stück, bitte.|One slice, please.|Sehr gern.|Of course.
Here or to go?|Zum Mitnehmen?|To go?|Nein, ich bleibe hier.|No, I’ll stay here.|Hier ist Ihr Tee.|Here’s your tea.|Vielen Dank!|Thank you very much!
Paying the bill|Ich möchte zahlen.|I’d like to pay.|Zusammen oder getrennt?|Together or separately?|Zusammen, bitte.|Together, please.|Das macht neun Euro.|That’s nine euros.
My family|Hast du Geschwister?|Do you have siblings?|Ich habe eine Schwester.|I have one sister.|Wie alt ist sie?|How old is she?|Sie ist zehn Jahre alt.|She’s ten.
A new apartment|Ist das deine Wohnung?|Is this your apartment?|Ja, hier ist die Küche.|Yes, here’s the kitchen.|Wo ist das Bad?|Where’s the bathroom?|Gleich neben der Tür.|Right next to the door.
Morning routine|Wann stehst du auf?|When do you get up?|Ich stehe um sieben Uhr auf.|I get up at seven.|Was machst du dann?|What do you do next?|Ich mache Frühstück.|I make breakfast.
After work|Wann bist du zu Hause?|When will you be home?|Gegen sechs Uhr.|Around six.|Kochen wir heute?|Shall we cook today?|Ja, wir machen Nudeln.|Yes, let’s make noodles.
Finding the station|Entschuldigung, wo ist der Bahnhof?|Excuse me, where’s the station?|Gehen Sie geradeaus.|Go straight ahead.|Ist es weit?|Is it far?|Nur fünf Minuten zu Fuß.|Just five minutes on foot.
Asking for directions|Wo ist die Apotheke?|Where’s the pharmacy?|Biegen Sie links ab.|Turn left, please.|An der Ampel?|At the traffic light?|Ja, dann sehen Sie die Apotheke rechts.|Yes, then you’ll see the pharmacy on the right.
Buying a ticket|Eine Fahrkarte nach Köln, bitte.|A ticket to Cologne, please.|Hin und zurück?|Round trip?|Nein, nur hin.|No, one way.|Das kostet achtzehn Euro.|That’s eighteen euros.
Changing trains|Fährt diese Bahn zum Markt?|Does this train go to the market?|Sie müssen umsteigen.|You need to change trains.|Wo steige ich um?|Where do I change?|Am Hauptbahnhof.|At the central station.
An invitation|Hast du am Samstag Zeit?|Are you free on Saturday?|Ja, was hast du vor?|Yes, what are you planning?|Gehen wir ins Kino?|Shall we go to the movies?|Gute Idee!|Great idea!
The weather|Wie wird das Wetter morgen?|What will the weather be like tomorrow?|Es wird warm.|It’ll be warm.|Gehen wir in den Park?|Shall we go to the park?|Ja, ich bringe Wasser mit.|Yes, I’ll bring water.
Declining politely|Kommst du heute mit?|Are you coming along today?|Leider kann ich nicht.|Unfortunately I can’t.|Musst du arbeiten?|Do you have to work?|Ja, bis heute Abend.|Yes, until this evening.
Sunday picnic|Was machen wir am Sonntag?|What are we doing on Sunday?|Wir machen ein Picknick.|We’re having a picnic.|Was soll ich mitbringen?|What should I bring?|Bring bitte Brot und Käse mit.|Please bring bread and cheese.`.split('\n').map(row=>{let [name,...a]=row.split('|');return {name,de:a.filter((_,i)=>!(i%2)),zh:a.filter((_,i)=>i%2)}})
