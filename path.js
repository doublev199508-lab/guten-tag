const letters='A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Ä Ö Ü ß'.split(' ')
const names='aː beː tseː deː eː ɛf ɡeː haː iː jɔt kaː ɛl ɛm ɛn oː peː kuː ɛʁ ɛs teː uː faʊ̯ veː ɪks ˈʏpsilɔn tsɛt ɛː øː yː ɛsˈtsɛt'.split(' ')
const phon=`a|aː · a|Relax your jaw and open your mouth. Hold the first a and keep the second short. Double consonants often signal a short vowel.|der Staat:state|die Stadt:city
e|eː · ɛ|Spread your lips slightly and keep your tongue forward for long e. Lower your jaw a little for short e.|das Beet:flower bed|das Bett:bed
i and ie|iː · ɪ|Raise the front of your tongue for long i. Relax and lower it for short i. The spelling ie usually signals long i.|bieten:offer|bitten:ask
o|oː · ɔ|Round your lips. Open your mouth a little wider for short o.|der Ofen:oven|offen:open
u|uː · ʊ|Push your lips forward and raise the back of your tongue. Relax for short u.|der Fuß:foot|der Fluss:river
ä|ɛː · ɛ|Keep your tongue forward and lower your jaw slightly. Some speakers pronounce long ä like long e.|spät:late|die Hände:hands
ö|øː · œ|Start with long e and round your lips without moving your tongue. Open a little wider for short ö.|schön:beautiful|können:can
ü|yː · ʏ|Start with i and round your lips while keeping your tongue in place. Compare the vowel lengths.|fühlen:feel|füllen:fill
ei and ai|aɪ̯|Glide smoothly from a to a brief i. Compare this sound with long ie.|das Ei:egg|der Mai:May
au|aʊ̯|Glide from a to a short u, gradually rounding your lips in one syllable.|das Haus:house|blau:blue
eu and äu|ɔʏ̯|Round your lips and glide from open o toward short ü. Both spellings sound the same.|heute:today|die Häuser:houses
The ich sound|ç|Rest your tongue tip against your lower teeth. Raise the middle toward the hard palate and let air pass through the narrow gap.|ich:I|das Licht:light
The ach sound|x|After a, o, u or au, raise the back of your tongue toward the soft palate and let air pass. Compare with ich.|das Buch:book|die Nacht:night
sch|ʃ|Push your lips slightly forward. Keep your tongue just behind the ridge above your upper teeth and let air flow.|die Schule:school|der Fisch:fish
sp and st|ʃp · ʃt|At the start of many German stems, say sch followed directly by p or t without inserting a vowel.|der Sport:sport|der Stein:stone
z and tz|ts|Stop the air with your tongue tip and release it into s in one motion.|die Zeit:time|die Katze:cat
s, ss and ß|z · s|Initial s before a vowel is often voiced. Both ss and ß are voiceless. Touch your throat to feel the difference.|die Sonne:sun|die Straße:street
w and v|v · f|Touch your upper teeth to your lower lip. Voice w and keep v in Vater voiceless. Loanwords like Video can differ.|das Wasser:water|der Vater:father
j and h|j · h|Say j like the y in yes. Breathe out gently for initial h. After a vowel, h often marks length.|ja:yes|der Hahn:rooster
r|ʁ · ɐ|Start with gentle friction at the back of the tongue. Unstressed final -er often sounds like a soft a.|rot:red|die Mutter:mother
Final devoicing|p · t · k|At the end of a word, b, d and g often sound like p, t and k. Avoid adding a vowel afterward.|der Tag:day|das Rad:wheel
Unstressed e|ə|Relax your jaw and center your tongue for a light, brief final e. Let stressed syllables stand out.|die Blume:flower|die Tasche:bag
Word stress|ˈ|Compare AN-kommen and be-ZAH-len. Separable an- often carries stress. Keep be- light.|ankommen:arrive|bezahlen:pay
Sentence rhythm|↘ · ↗|Emphasize key words. Statements often end with falling pitch and yes/no questions with rising pitch. Repeat without pausing between words.|Guten Tag!:Hello!|Alles gut?:All good?`.split('\n').map(x=>x.split('|'))
const baseWords=`hallo:hello ich:I heißen:be_called wie:how du:you
woher:from_where kommen:come aus:from China:China Deutschland:Germany
wo:where wohnen:live auch:also hier:here nein:no
neu:new sein:be die_Sprache:language sprechen:speak Englisch:English
die_Nummer:number null:zero eins:one sieben:seven dann:then
kosten:cost das_Buch:book zwölf:twelve der_Euro:euro der_Stift:pen
spät:late halb:half acht:eight müssen:must gehen:go
wann:when treffen:meet der_Montag:Monday vier:four passen:suit
möchten:would_like der_Kaffee:coffee bitte:please die_Milch:milk der_Zucker:sugar
haben:have der_Kuchen:cake der_Apfelkuchen:apple_cake das_Stück:piece gern:gladly
mitnehmen:take_away bleiben:stay der_Tee:tea danke:thank_you der_Dank:thanks
zahlen:pay zusammen:together getrennt:separately neun:nine machen:do
die_Geschwister:siblings die_Schwester:sister alt:old zehn:ten das_Jahr:year
die_Wohnung:apartment die_Küche:kitchen das_Bad:bathroom neben:next_to die_Tür:door
aufstehen:get_up die_Uhr:clock um:at das_Frühstück:breakfast früh:early
zu_Hause:at_home gegen:around sechs:six kochen:cook die_Nudeln:noodles
die_Entschuldigung:excuse_me der_Bahnhof:station geradeaus:straight_ahead weit:far die_Minute:minute
die_Apotheke:pharmacy abbiegen:turn links:left die_Ampel:traffic_light rechts:right
die_Fahrkarte:ticket nach:to hin:there zurück:back achtzehn:eighteen
fahren:travel die_Bahn:train der_Markt:market umsteigen:change_trains der_Hauptbahnhof:central_station
der_Samstag:Saturday die_Zeit:time vorhaben:plan das_Kino:cinema die_Idee:idea
das_Wetter:weather morgen:tomorrow warm:warm der_Park:park mitbringen:bring
mitkommen:come_along leider:unfortunately können:can arbeiten:work der_Abend:evening
der_Sonntag:Sunday das_Picknick:picnic sollen:should das_Brot:bread der_Käse:cheese`.split('\n')
const grammar=`Verb endings change with the subject. Compare ich heiße and du heißt. Try replacing Mia with your name.
Woher asks where someone comes from. Use aus with the dative. Most country names have no article, as in aus China.
Wo asks about location. Use in with cities, as in in Berlin. Ask Wo wohnst du? to find out where someone lives.
Start a yes/no question with the conjugated verb, as in Bist du neu hier? If there is a question word, put it first.
Nummer is feminine, so use deine Nummer for “your number.” Read phone numbers one digit at a time.
Use es for das Buch and er for der Stift. Try saying Er kostet zwei Euro.
Halb acht means halfway to eight, or 7:30. Halb neun means 8:30.
Use am for days and um for times. Am Montag um drei means Monday at three.
Say Ich möchte einen Kaffee. Masculine ein becomes einen in the accusative.
Ein Stück Kuchen means a slice of cake. Put the food directly after the unit Stück.
Ihr Tee means your tea in formal speech. Capitalize formal Sie and Ihr.
Put möchte in second position and the infinitive zahlen at the end. Try Ich möchte getrennt zahlen.
Haben takes the accusative. Negate eine Schwester with keine Schwester.
For a fixed location, neben takes the dative. Die Tür becomes der Tür in neben der Tür.
Aufstehen splits into stehe … auf. The prefix comes last, as in Wann stehst du auf?
Zu Hause means at home. Nach Hause indicates movement home, as in Ich gehe nach Hause.
For polite instructions, use the verb followed by Sie. Try Gehen Sie geradeaus.
Abbiegen is separable. Biegen Sie links ab! means Turn left!
Use nach for travel to a city, as in nach Köln. For a one-way ticket, say nur hin.
Müssen means must. In Sie müssen umsteigen, the infinitive umsteigen comes last.
Use Gehen wir …? to suggest an outing. Ins combines in and das in ins Kino.
Werden with an adjective expresses change. Es wird warm means it’s getting warm.
Use nicht to negate an action. Ich kann nicht mitkommen means I can’t come along.
With a friend, say Bring bitte … mit! Omit du and put mit at the end.`.split('\n')
