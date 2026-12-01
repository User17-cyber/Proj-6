/* DRILLION data: general knowledge sets. Each row: name | aliases | tags | fame (1-100).
   Tags are space-separated words used by the prompt templates in engine.js. */
window.DRILLION = window.DRILLION || {};

// class: m mammal, b bird, r reptile, a amphibian, i insect or bug, f freshwater fish, o other
// native to: AF AU SA NA AS; also farm, pet, night (nocturnal), x (extinct)
window.DRILLION.animalsRaw = `
Lion||m AF|100
Tiger||m AS|95
Elephant||m AF AS|100
Giraffe||m AF|90
Zebra||m AF|85
Hippopotamus|hippo|m AF|80
Rhinoceros|rhino|m AF AS|80
Cheetah||m AF|80
Leopard||m AF AS|70
Hyena||m AF night|60
Gorilla||m AF|75
Chimpanzee|chimp|m AF|70
Baboon||m AF|45
Meerkat||m AF|45
Warthog||m AF|40
Wildebeest|gnu|m AF|40
Gazelle||m AF|45
Impala||m AF|25
Okapi||m AF|15
Aardvark||m AF night|30
Lemur||m AF|45
Mongoose||m AF AS|30
Jackal||m AF|30
Cape buffalo|buffalo|m AF|40
Ostrich||b AF|60
Flamingo||b AF SA|55
Vulture||b AF|40
Chameleon||r AF|40
Kangaroo||m AU|90
Koala||m AU|85
Wombat||m AU night|40
Platypus||m AU|55
Echidna||m AU|25
Tasmanian devil||m AU night|35
Dingo||m AU|30
Wallaby||m AU|35
Quokka||m AU|20
Kookaburra||b AU|25
Emu||b AU|45
Cassowary||b AU|25
Giant panda|panda|m AS|90
Red panda||m AS|40
Orangutan||m AS|50
Yak||m AS|35
Camel||m AS AF|70
Snow leopard||m AS|35
Komodo dragon||r AS|45
Peacock|peafowl|b AS|45
Cobra|king cobra|r AS AF|40
Sloth||m SA|60
Jaguar||m SA|55
Llama||m SA farm|55
Alpaca||m SA farm|45
Anteater||m SA|35
Armadillo||m SA NA|40
Capybara||m SA|40
Tapir||m SA AS|20
Howler monkey||m SA|15
Toucan||b SA|45
Macaw||b SA|30
Condor||b SA NA|25
Piranha||f SA|40
Anaconda||r SA|40
Poison dart frog||a SA|30
Bald eagle||b NA|50
Grizzly bear||m NA|55
Bison||m NA|50
Moose||m NA|50
Raccoon||m NA night|55
Skunk||m NA night|45
Opossum|possum|m NA night|30
Beaver||m NA|50
Coyote||m NA night|45
Prairie dog||m NA|25
Cougar|mountain lion;puma|m NA SA|40
Alligator||r NA|55
Rattlesnake||r NA|35
Wolf|gray wolf;grey wolf|m NA AS|70
Fox|red fox|m night|70
Brown bear|bear|m NA AS|80
Polar bear||m NA|75
Deer||m|70
Rabbit|bunny|m pet|75
Squirrel||m|60
Hedgehog||m night pet|50
Mole||m|30
Badger||m night|35
Otter||m|40
Mouse||m pet night|65
Rat||m pet night|50
Hamster||m pet|50
Guinea pig||m pet|40
Ferret||m pet|25
Bat||m night|55
Porcupine||m night|35
Horse|pony|m farm|90
Cow|cattle;bull;ox|m farm|90
Pig|hog|m farm|85
Sheep|lamb|m farm|80
Goat||m farm|70
Donkey||m farm|50
Chicken|hen;rooster|b farm|85
Duck||b farm|60
Goose||b farm|40
Turkey||b farm|50
Dog||m pet|100
Cat||m pet|100
Parrot||b pet|50
Budgie|budgerigar;parakeet|b pet|25
Canary||b pet|25
Goldfish||f pet|55
Owl||b night|60
Eagle||b|60
Hawk||b|40
Falcon||b|35
Crow||b|40
Raven||b|30
Pigeon|dove|b|45
Robin||b|35
Sparrow||b|30
Swan||b|35
Penguin||b|70
Hummingbird||b|35
Woodpecker||b|30
Snake||r|60
Lizard||r|45
Gecko||r pet|30
Iguana||r pet|35
Tortoise||r pet|45
Turtle||r pet|50
Crocodile||r AF AU|55
Python||r AS AF|35
Frog||a|65
Toad||a night|40
Salamander||a|30
Newt||a|25
Axolotl||a pet|30
Bee|honeybee;bumblebee|i|70
Ant||i|70
Butterfly||i|75
Spider|tarantula|i|65
Mosquito||i night|50
Ladybug|ladybird|i|45
Grasshopper||i|40
Dragonfly||i|35
Beetle||i|40
Fly|housefly|i|45
Moth||i night|35
Cockroach||i night|40
Wasp||i|35
Scorpion||i night|35
Termite||i|25
Cricket||i night|30
Firefly|lightning bug|i night|25
Caterpillar||i|30
Praying mantis|mantis|i|25
Flea||i|20
Tick||i|20
Centipede||i|20
Snail||o|30
Earthworm|worm|o|35
Trout||f|30
Salmon||f|35
Catfish||f|30
Carp|koi|f|25
Pike||f|15
Dodo||b x|40
Woolly mammoth|mammoth|m x|45
Sabre-toothed cat|saber-toothed tiger;sabre-toothed tiger;smilodon|m x|30
Passenger pigeon||b x|15
Thylacine|tasmanian tiger|m AU x|15
`;

// fruit, veg, herb (herbs and spices), nut; colours R Y O G P W
window.DRILLION.produceRaw = `
Apple||fruit R G|100
Banana||fruit Y|100
Orange||fruit O|95
Grape|grapes|fruit G P|80
Strawberry||fruit R|85
Watermelon||fruit R G|75
Pineapple||fruit Y|70
Mango||fruit O|65
Cherry||fruit R|70
Peach||fruit O|60
Pear||fruit G Y|65
Plum||fruit P|45
Lemon||fruit Y|75
Lime||fruit G|55
Kiwi|kiwifruit|fruit G|50
Blueberry||fruit P|55
Raspberry||fruit R|50
Blackberry||fruit P|40
Coconut||fruit W|45
Avocado||fruit G|45
Papaya||fruit O|30
Pomegranate||fruit R|35
Fig||fruit P|30
Apricot||fruit O|30
Grapefruit||fruit O|30
Cranberry||fruit R|30
Cantaloupe|melon;rockmelon|fruit O|35
Honeydew||fruit G|20
Nectarine||fruit O|20
Passion fruit||fruit P|20
Dragon fruit|pitaya|fruit R|25
Lychee|litchi|fruit R|20
Guava||fruit G|20
Tangerine|mandarin;clementine|fruit O|30
Date|dates|fruit|20
Persimmon||fruit O|15
Starfruit|carambola|fruit Y|15
Durian||fruit Y|15
Jackfruit||fruit Y|15
Gooseberry||fruit G|10
Elderberry||fruit P|5
Quince||fruit Y|5
Kumquat||fruit O|8
Tomato||fruit veg R|70
Rhubarb||veg R|15
Carrot||veg O|95
Potato||veg W|90
Broccoli||veg G|85
Lettuce||veg G|70
Onion||veg W|75
Cucumber||veg G|60
Corn|sweetcorn;maize|veg Y|65
Pea|peas|veg G|60
Spinach||veg G|55
Cabbage||veg G|50
Cauliflower||veg W|50
Celery||veg G|45
Bell pepper|pepper;capsicum|veg R G Y|55
Garlic||veg herb W|55
Mushroom||veg W|50
Pumpkin||veg O|50
Eggplant|aubergine|veg P|45
Zucchini|courgette|veg G|40
Asparagus||veg G|35
Sweet potato|yam|veg O|40
Beet|beetroot|veg P R|35
Radish||veg R|30
Kale||veg G|35
Brussels sprout|brussels sprouts;sprouts|veg G|35
Green bean|green beans;string bean|veg G|35
Artichoke||veg G|20
Leek||veg G|20
Turnip||veg W|20
Parsnip||veg W|15
Okra||veg G|15
Squash|butternut squash|veg Y O|20
Chili pepper|chili;chilli|veg R|30
Jalapeno||veg G|20
Bok choy|pak choi|veg G|15
Arugula|rocket|veg G|15
Watercress||veg G|8
Shallot||veg|10
Cassava|yuca|veg W|10
Taro||veg|8
Fennel||veg herb W|10
Kohlrabi||veg G|5
Celeriac||veg W|5
Basil||herb G|45
Mint||herb G|40
Parsley||herb G|35
Oregano||herb G|30
Cinnamon||herb|45
Black pepper|peppercorn|herb|40
Ginger||herb|40
Thyme||herb G|25
Rosemary||herb G|30
Cumin||herb|20
Paprika||herb R|25
Turmeric||herb Y|20
Nutmeg||herb|20
Vanilla||herb|35
Saffron||herb|20
Coriander|cilantro|herb G|25
Dill||herb G|20
Sage||herb G|20
Clove|cloves|herb|15
Cardamom||herb|12
Chives||herb G|15
Bay leaf||herb G|15
Tarragon||herb G|8
Star anise|anise|herb|8
Mustard||herb Y|25
Peanut||nut|70
Almond||nut|60
Walnut||nut|50
Cashew||nut|45
Pistachio||nut G|40
Hazelnut||nut|35
Pecan||nut|30
Macadamia||nut|25
Brazil nut||nut|20
Chestnut||nut|25
Pine nut||nut|15
`;

// ball, team, olympic (Summer Games), winter (Winter Games), water, racket, combat
window.DRILLION.sportsRaw = `
Soccer|football;association football|ball team olympic|100
Basketball||ball team olympic|95
Baseball||ball team|85
American football|gridiron|ball team|80
Tennis||ball racket olympic|85
Golf||ball olympic|75
Cricket||ball team|60
Rugby|rugby union;rugby league|ball team olympic|55
Volleyball|beach volleyball|ball team olympic|60
Ice hockey|hockey|team winter|65
Field hockey||ball team olympic|30
Table tennis|ping pong|ball racket olympic|50
Badminton||racket olympic|45
Squash||ball racket|25
Pickleball||ball racket|20
Swimming||water olympic|75
Diving||water olympic|35
Water polo||ball team water olympic|25
Surfing||water olympic|35
Rowing||water olympic|30
Sailing||water olympic|25
Canoeing|kayaking;canoe;kayak|water olympic|25
Water skiing||water|10
Boxing||combat olympic|65
Wrestling||combat olympic|45
Judo||combat olympic|30
Karate||combat olympic|35
Taekwondo||combat olympic|25
Fencing||combat olympic|25
Sumo||combat|20
Mixed martial arts|mma|combat|25
Gymnastics||olympic|55
Athletics|track and field|olympic|45
Marathon||olympic|35
Cycling||olympic|45
Archery||olympic|30
Weightlifting||olympic|25
Triathlon||water olympic|20
Skateboarding||olympic|30
Climbing|rock climbing;sport climbing|olympic|20
Equestrian|show jumping;dressage;horse riding|olympic|20
Shooting||olympic|15
Modern pentathlon|pentathlon|olympic|5
Handball||ball team olympic|25
Skiing|alpine skiing;cross-country skiing|winter|55
Snowboarding||winter|40
Figure skating||winter|40
Speed skating||winter|20
Curling||team winter|25
Bobsleigh|bobsled|team winter|20
Luge||winter|12
Skeleton||winter|8
Biathlon||winter|10
Ski jumping||winter|12
Lacrosse||ball team|20
Softball||ball team|20
Netball||ball team|15
Polo||ball team|15
Hurling||ball team|8
Australian rules football|aussie rules|ball team|15
Dodgeball||ball team|15
Ultimate frisbee|ultimate|team|10
Kabaddi||team|5
Bowling|ten-pin bowling|ball|35
Darts||game|25
Snooker||ball|20
Billiards|pool|ball|25
Croquet||ball|10
Motor racing|formula one;formula 1;f1;nascar|race|40
Horse racing||race|25
`;

// string, wood (woodwind), brass, perc (percussion), key (keyboard)
window.DRILLION.instrumentsRaw = `
Guitar|acoustic guitar;electric guitar|string|100
Piano||key|100
Violin|fiddle|string|90
Drums|drum kit;drum|perc|90
Flute||wood|70
Trumpet||brass|75
Saxophone|sax|wood|70
Cello||string|55
Clarinet||wood|50
Harp||string|50
Trombone||brass|45
Ukulele||string|45
Banjo||string|40
Bass guitar|bass|string|45
Double bass|upright bass;contrabass|string|25
Viola||string|25
Tuba||brass|40
French horn|horn|brass|30
Oboe||wood|25
Bassoon||wood|20
Piccolo||wood|15
Recorder||wood|30
Harmonica||wood|35
Accordion||key|35
Organ|pipe organ|key|40
Harpsichord||key|20
Synthesizer|keyboard;synth|key|30
Celesta||key|4
Xylophone||perc|40
Tambourine||perc|35
Triangle||perc|30
Cymbals|cymbal|perc|30
Bongos|bongo|perc|20
Maracas||perc|20
Tabla||perc|10
Marimba||perc|15
Glockenspiel||perc|10
Timpani|kettle drum|perc|15
Snare drum||perc|20
Cowbell||perc|15
Castanets||perc|12
Gong||perc|15
Steelpan|steel drum|perc|12
Djembe||perc|10
Bagpipes||wood|30
Sitar||string|20
Mandolin||string|20
Lute||string|15
Lyre||string|10
Zither||string|6
Balalaika||string|6
Koto||string|5
Didgeridoo||wood|20
Kazoo||wood|15
Ocarina||wood|10
Pan flute|pan pipes|wood|12
Cornet||brass|10
Bugle||brass|15
Euphonium||brass|8
Sousaphone||brass|10
Flugelhorn||brass|8
`;

// C borders Canada (land or lake), M borders Mexico, P Pacific coast, A Atlantic coast, G Gulf of Mexico coast
window.DRILLION.statesRaw = `
Alabama||G|50
Alaska||P C|75
Arizona||M|60
Arkansas|||40
California||P M|100
Colorado|||60
Connecticut||A|35
Delaware||A|30
Florida||A G|90
Georgia||A|60
Hawaii||P|80
Idaho||C|35
Illinois|||50
Indiana|||40
Iowa|||35
Kansas|||45
Kentucky|||45
Louisiana||G|50
Maine||A C|40
Maryland||A|40
Massachusetts||A|55
Michigan||C|50
Minnesota||C|45
Mississippi||G|40
Missouri|||40
Montana||C|40
Nebraska|||35
Nevada|||55
New Hampshire||A C|30
New Jersey||A|50
New Mexico||M|40
New York||A C|90
North Carolina||A|50
North Dakota||C|30
Ohio||C|50
Oklahoma|||40
Oregon||P|45
Pennsylvania||C|50
Rhode Island||A|30
South Carolina||A|40
South Dakota|||30
Tennessee|||45
Texas||G M|95
Utah|||40
Vermont||C|30
Virginia||A|45
Washington|washington state|P C|60
West Virginia|||30
Wisconsin|||40
Wyoming|||35
`;

window.DRILLION.dogsRaw = `
Labrador|labrador retriever;lab|x|95
German Shepherd|alsatian|x|90
Golden Retriever||x|90
Bulldog|english bulldog|x|75
Poodle||x|80
Beagle||x|75
Chihuahua||x|80
Dachshund|sausage dog;wiener dog|x|70
Pug||x|70
Rottweiler||x|65
Siberian Husky|husky|x|70
Boxer||x|55
Dalmatian||x|60
Great Dane||x|55
Shih Tzu||x|50
Yorkshire Terrier|yorkie|terrier|55
Corgi|pembroke welsh corgi;welsh corgi|x|55
Border Collie||x|50
Dobermann|doberman;doberman pinscher|x|50
Pomeranian||x|45
French Bulldog|frenchie|x|50
Cocker Spaniel||x|40
Saint Bernard||x|45
Greyhound||hound|50
Rough Collie|collie|x|35
Maltese||x|30
Schnauzer||x|35
Bichon Frise||x|25
Basset Hound||hound|35
Bloodhound||hound|35
Jack Russell Terrier|jack russell|terrier|35
Pit Bull|american pit bull terrier;pitbull|terrier|45
Shiba Inu||x|35
Akita||x|25
Chow Chow||x|30
Bernese Mountain Dog||x|25
Newfoundland||x|20
Australian Shepherd|aussie|x|30
Mastiff||x|30
Whippet||hound|20
Afghan Hound||hound|20
Samoyed||x|20
Alaskan Malamute|malamute|x|20
Weimaraner||x|15
Vizsla||x|12
Shar Pei||x|20
Papillon||x|12
Basenji||hound|10
Bull Terrier||terrier|20
Cavalier King Charles Spaniel|cavalier|x|25
Borzoi||hound|10
Pointer||x|15
Irish Wolfhound||hound|15
Scottish Terrier|scottie|terrier|15
West Highland Terrier|westie;west highland white terrier|terrier|15
Lhasa Apso||x|10
Havanese||x|8
Old English Sheepdog|sheepdog|x|20
Xoloitzcuintli|xolo|x|5
Komondor||x|5
Puli||x|5
`;

// country of the brand: DE JP US IT GB FR KR SE CN CZ ES RO IN
window.DRILLION.carsRaw = `
Toyota||JP|95
Honda||JP|85
Ford||US|95
Chevrolet|chevy|US|80
BMW||DE|90
Mercedes-Benz|mercedes;benz|DE|90
Volkswagen|vw|DE|85
Audi||DE|75
Porsche||DE|70
Opel||DE|20
Smart||DE|8
Nissan|datsun|JP|75
Mazda||JP|50
Subaru||JP|45
Mitsubishi||JP|45
Suzuki||JP|40
Lexus||JP|45
Infiniti||JP|20
Acura||JP|25
Tesla||US|80
Jeep||US|55
Dodge||US|50
Cadillac||US|50
Chrysler||US|35
Buick||US|30
GMC||US|25
Lincoln||US|30
Pontiac||US|20
Hummer||US|20
Rivian||US|15
DeLorean||US|10
Ferrari||IT|85
Lamborghini||IT|75
Fiat||IT|45
Alfa Romeo||IT|30
Maserati||IT|35
Pagani||IT|10
Rolls-Royce||GB|55
Bentley||GB|45
Jaguar||GB|45
Land Rover|range rover|GB|45
Aston Martin||GB|40
Mini||GB|40
McLaren||GB|35
Lotus||GB|20
Bugatti||FR|40
Peugeot||FR|35
Renault||FR|35
Citroen||FR|25
Hyundai||KR|55
Kia||KR|50
Genesis||KR|10
Volvo||SE|50
Saab||SE|20
Koenigsegg||SE|10
Polestar||SE|8
BYD||CN|20
Geely||CN|8
Skoda||CZ|20
SEAT|seat|ES|12
Dacia||RO|8
Tata||IN|8
`;

// spoken mainly in: E Europe, A Asia, F Africa, M the Americas or Oceania (native)
window.DRILLION.languagesRaw = `
English||E|100
Spanish||E|95
French||E F|90
Mandarin|chinese;mandarin chinese|A|85
Hindi||A|60
Arabic||A F|70
Portuguese||E|60
Russian||E A|65
Japanese||A|70
German||E|75
Italian||E|65
Korean||A|50
Bengali|bangla|A|25
Urdu||A|25
Turkish||E A|35
Vietnamese||A|25
Polish||E|30
Dutch||E|35
Greek||E|45
Swedish||E|30
Norwegian||E|20
Danish||E|20
Finnish||E|20
Hebrew||A|35
Latin||E|45
Swahili|kiswahili|F|30
Thai||A|25
Indonesian||A|15
Malay||A|12
Tagalog|filipino|A|20
Persian|farsi|A|25
Punjabi||A|15
Tamil||A|15
Telugu||A|8
Marathi||A|6
Gujarati||A|8
Cantonese||A|25
Ukrainian||E|20
Czech||E|15
Hungarian||E|15
Romanian||E|15
Bulgarian||E|10
Serbian||E|10
Croatian||E|10
Irish|irish gaelic;gaelic|E|20
Welsh||E|20
Scottish Gaelic||E|10
Icelandic||E|12
Yiddish||E|15
Basque||E|12
Catalan||E|15
Estonian||E|6
Latvian||E|5
Lithuanian||E|6
Albanian||E|6
Armenian||A|8
Georgian||A|8
Kazakh||A|5
Uzbek||A|5
Pashto||A|6
Nepali||A|8
Sinhala||A|5
Burmese||A|6
Khmer||A|6
Lao||A|4
Mongolian||A|8
Tibetan||A|6
Sanskrit||A|15
Zulu||F|12
Xhosa||F|8
Amharic||F|8
Yoruba||F|8
Hausa||F|6
Igbo||F|6
Somali||F|6
Afrikaans||F|12
Hawaiian||M|15
Maori||M|12
Navajo||M|10
Cherokee||M|8
Quechua||M|6
Esperanto||x|15
Klingon||x|10
`;

// c meat-eater, h plant-eater, f flying reptile (not a dinosaur), s sea reptile (not a dinosaur), o other
window.DRILLION.dinosRaw = `
Tyrannosaurus rex|t rex;t-rex;trex;tyrannosaurus|c|100
Triceratops||h|90
Velociraptor|raptor|c|85
Stegosaurus||h|85
Brachiosaurus||h|70
Brontosaurus||h|60
Diplodocus||h|55
Pterodactyl|pterodactylus|f|70
Pteranodon||f|40
Quetzalcoatlus||f|20
Spinosaurus||c|55
Ankylosaurus||h|55
Allosaurus||c|40
Parasaurolophus||h|35
Iguanodon||h|30
Apatosaurus||h|30
Pachycephalosaurus||h|25
Dilophosaurus||c|30
Carnotaurus||c|25
Giganotosaurus||c|25
Gallimimus||o|20
Compsognathus||c|20
Archaeopteryx||o|25
Plesiosaurus|plesiosaur|s|30
Mosasaurus|mosasaur|s|40
Ichthyosaurus|ichthyosaur|s|20
Argentinosaurus||h|20
Deinonychus||c|20
Utahraptor||c|15
Oviraptor||o|15
Maiasaura||h|10
Protoceratops||h|12
Styracosaurus||h|15
Edmontosaurus||h|10
Therizinosaurus||h|12
Baryonyx||c|15
Ceratosaurus||c|10
Microraptor||c|10
Megalosaurus||c|15
Coelophysis||c|10
Plateosaurus||h|8
Kentrosaurus||h|8
Corythosaurus||h|8
Troodon||c|10
Albertosaurus||c|10
Dimetrodon||o|25
`;
