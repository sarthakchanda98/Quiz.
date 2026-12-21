
const quizzes = {
    "Sports": {
        medium: [
            {
                id: "sports-medium-1",
                type: "text",
                question: "Which athlete holds the men's long jump world record of 8.95 metres?",
                options: ["Carl Lewis", "Mike Powell", "Bob Beamon", "Jesse Owens"],
                answer: 1
            },
            {
                id: "sports-medium-2",
                type: "text",
                question: "Who was the first Indian to win an individual Olympic gold medal?",
                options: ["Neeraj Chopra", "Abhinav Bindra", "Rajyavardhan Singh Rathore", "Leander Paes"],
                answer: 1
            },
            {
                id: "sports-medium-3",
                type: "text",
                question: "Which football club won the first edition of the UEFA Champions League under its current name in 1992–93?",
                options: ["AC Milan", "Barcelona", "Marseille", "Real Madrid"],
                answer: 2
            },
            {
                id: "sports-medium-4",
                type: "text",
                question: "Who holds the men's 100-metre world record with a time of 9.58 seconds?",
                options: ["Yohan Blake", "Justin Gatlin", "Usain Bolt", "Tyson Gay"],
                answer: 2
            },
            {
                id: "sports-medium-5",
                type: "text",
                question: "Which chess player became the youngest undisputed World Chess Champion in 2024?",
                options: ["Magnus Carlsen", "D. Gukesh", "R. Praggnanandhaa", "Viswanathan Anand"],
                answer: 1
            },
            {
                id: "sports-medium-6",
                type: "image",
                question: "Identify the sportsperson.",
                media: {
                    type: "image",
                    src: "assets/images/football/6.png",
                    alt: "Footballer wearing a Mexico jersey"
                },
                options: ["Chicharito", "Carlos Tevez", "Cristiano Ronaldo", "Carlos Vela"],
                answer: 0
            },
            {
                id: "sports-medium-7",
                type: "image",
                question: "Who is this sports commentator?",
                media: {
                    type: "image",
                    src: "assets/images/football/7.png",
                    alt: "Sports commentator Martin Brundle"
                },
                options: ["Peter Drury", "Martin Brundle", "Geoff Shreeves", "Matthew Hayden"],
                answer: 1
            },
            {
                id: "sports-medium-8",
                type: "image",
                question: "How many Ballon d'Or awards has this footballer won?",
                media: {
                    type: "image",
                    src: "assets/images/football/8.png",
                    alt: "Franz Beckenbauer in a Germany jersey"
                },
                options: ["1", "2", "3", "4"],
                answer: 1
            },
            {
                id: "sports-medium-9",
                type: "image",
                question: "Identify this footballer.",
                media: {
                    type: "image",
                    src: "assets/images/football/9.png",
                    alt: "Footballer Alan Shearer"
                },
                options: ["Franz Beckenbauer", "Frank Lampard", "Alan Shearer", "Michael Owen"],
                answer: 2
            },
            {
                id: "sports-medium-10",
                type: "image",
                question: "Identify this basketball player.",
                media: {
                    type: "image",
                    src: "assets/images/football/10.png",
                    alt: "Basketball player Luka Doncic"
                },
                options: ["Luka Doncic", "Stephen Curry", "LeBron James", "Victor Wembanyama"],
                answer: 0
            }
        ],

        hard: []
    }
};

/* Compact rows: question|correct|wrong|wrong|wrong. Options are shuffled on load. */
const easyRows = {
 "Sports": [
  "In cricket, how many runs is a batter out for in a \"golden duck\"?|0, first ball|0, any ball|1, first ball|0, last ball",
  "Which country has won the most men's FIFA World Cups before 2026?|Brazil|Germany|Italy|Argentina",
  "How long is an Olympic swimming pool?|50 m|25 m|100 m|75 m",
  "In tennis, what follows deuce?|Advantage|Game point|Tiebreak|Love",
  "Which sport awards the Thomas Cup?|Badminton|Table tennis|Golf|Hockey",
  "How many players from one team are on a volleyball court?|6|5|7|9",
  "Which city hosted the 2016 Summer Olympics?|Rio de Janeiro|London|Tokyo|Beijing",
  "The \"Silver Arrows\" nickname belongs to which F1 team?|Mercedes|McLaren|Williams|Sauber"
 ],
 "Music": [
  "How many keys does a standard piano have?|88|76|92|64",
  "Which band released the album \"Abbey Road\"?|The Beatles|The Rolling Stones|Queen|Pink Floyd",
  "Who composed the music for \"Roja\" (1992)?|A. R. Rahman|Ilaiyaraaja|M. M. Keeravani|Anu Malik",
  "How many strings does a violin have?|4|5|6|7",
  "Which instrument is Zakir Hussain famous for?|Tabla|Sitar|Santoor|Flute",
  "\"Thriller\" is an album by which artist?|Michael Jackson|Prince|Stevie Wonder|Lionel Richie",
  "What does \"forte\" tell a musician to do?|Play loudly|Play softly|Play faster|Pause",
  "Which band was fronted by Freddie Mercury?|Queen|U2|Genesis|The Who"
 ],
 "Food": [
  "Which country is kimchi most associated with?|Korea|Japan|Thailand|Vietnam",
  "What is the main ingredient of hummus?|Chickpeas|Lentils|Fava beans|White beans",
  "Saffron comes from which flower?|Crocus|Hibiscus|Orchid|Marigold",
  "Which cheese is traditional in tiramisu?|Mascarpone|Ricotta|Mozzarella|Feta",
  "Paneer is made by doing what to milk?|Curdling it|Fermenting it with yeast|Freezing it|Churning it",
  "Which nut is used in marzipan?|Almond|Cashew|Walnut|Hazelnut",
  "Which country does the dish pho come from?|Vietnam|China|Laos|Cambodia",
  "Which vitamin are citrus fruits best known for?|Vitamin C|Vitamin D|Vitamin B12|Vitamin K"
 ],
 "History": [
  "In which year did India become a republic?|1950|1947|1949|1952",
  "Who was the first Mughal emperor?|Babur|Akbar|Humayun|Sher Shah Suri",
  "The French Revolution began in which year?|1789|1776|1804|1815",
  "Which civilisation built Machu Picchu?|Inca|Maya|Aztec|Olmec",
  "The Berlin Wall fell in which year?|1989|1991|1985|1993",
  "Who was the first Roman emperor?|Augustus|Julius Caesar|Nero|Tiberius",
  "Ashoka belonged to which dynasty?|Maurya|Gupta|Chola|Kushan",
  "Which ship carried the Pilgrims to America in 1620?|Mayflower|Santa Maria|Endeavour|Beagle"
 ],
 "Geography": [
  "What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth",
  "Which is the largest hot desert?|Sahara|Arabian|Gobi|Kalahari",
  "Which river flows through Baghdad?|Tigris|Euphrates|Jordan|Nile",
  "Mount Kilimanjaro is in which country?|Tanzania|Kenya|Uganda|Ethiopia",
  "Which is the smallest country by area?|Vatican City|Monaco|San Marino|Nauru",
  "The Strait of Gibraltar separates Spain from which country?|Morocco|Algeria|Tunisia|Libya",
  "Which Indian state has the longest mainland coastline?|Gujarat|Tamil Nadu|Andhra Pradesh|Maharashtra",
  "What is the capital of Canada?|Ottawa|Toronto|Vancouver|Montreal"
 ],
 "Chemistry": [
  "What is the chemical symbol for potassium?|K|P|Po|Pt",
  "Which gas do plants take in for photosynthesis?|Carbon dioxide|Oxygen|Nitrogen|Hydrogen",
  "What is the pH of pure water at 25°C?|7|0|5|14",
  "Which metal is liquid at room temperature?|Mercury|Gallium|Lead|Sodium",
  "Which is the most abundant gas in Earth's air?|Nitrogen|Oxygen|Argon|Carbon dioxide",
  "Diamond is a form of which element?|Carbon|Silicon|Boron|Sulphur",
  "What is the atomic number of oxygen?|8|6|10|16",
  "Table salt is chiefly which compound?|Sodium chloride|Sodium carbonate|Potassium chloride|Calcium chloride"
 ],
 "Physics": [
  "What is the SI unit of force?|Newton|Joule|Pascal|Watt",
  "Which colour of visible light has the shortest wavelength?|Violet|Red|Green|Yellow",
  "Sound cannot travel through what?|A vacuum|Water|Steel|Air",
  "What does an ammeter measure?|Current|Voltage|Resistance|Power",
  "Who formulated the three laws of motion?|Newton|Galileo|Einstein|Kepler",
  "What is absolute zero in Celsius?|-273.15°C|-100°C|-373.15°C|0°C",
  "Which particle carries a negative charge?|Electron|Proton|Neutron|Photon",
  "What bends light as it enters water?|Refraction|Reflection|Diffraction|Dispersion"
 ],
 "Movies & Cinema": [
  "Who directed \"Jurassic Park\"?|Steven Spielberg|James Cameron|George Lucas|Ridley Scott",
  "Which was the first Indian talkie?|Alam Ara|Raja Harishchandra|Kisan Kanya|Mother India",
  "Which song from \"RRR\" won an Oscar?|Naatu Naatu|Dosti|Komuram Bheemudo|Janani",
  "Who directed \"Inception\"?|Christopher Nolan|Denis Villeneuve|David Fincher|Martin Scorsese",
  "Which film features the fictional metal unobtanium?|Avatar|Interstellar|Dune|Gravity",
  "Who played Jack in \"Titanic\"?|Leonardo DiCaprio|Brad Pitt|Matt Damon|Johnny Depp",
  "Satyajit Ray's debut feature was?|Pather Panchali|Charulata|Aparajito|Nayak",
  "Which Korean film won Best Picture at the Oscars?|Parasite|Oldboy|Minari|Decision to Leave"
 ],
 "Technology": [
  "What does \"CPU\" stand for?|Central Processing Unit|Computer Power Unit|Core Program Utility|Central Peripheral Unit",
  "Who co-founded Microsoft with Bill Gates?|Paul Allen|Steve Wozniak|Steve Ballmer|Larry Page",
  "How many bits are in a byte?|8|4|16|32",
  "Which company develops Android?|Google|Samsung|Apple|Nokia",
  "Who invented the World Wide Web?|Tim Berners-Lee|Vint Cerf|Alan Turing|Linus Torvalds",
  "What does the \"S\" in HTTPS stand for?|Secure|Server|System|Standard",
  "Which memory is lost when power is off?|RAM|ROM|SSD|Flash",
  "Which language mainly styles web pages?|CSS|HTML|SQL|XML"
 ],
 "Gaming": [
  "In Minecraft, which mob is known for exploding?|Creeper|Enderman|Zombie|Skeleton",
  "Which company created Mario?|Nintendo|Sega|Sony|Capcom",
  "In chess, which piece moves in an L shape?|Knight|Bishop|Rook|Queen",
  "Who is the protagonist of \"The Legend of Zelda\"?|Link|Zelda|Ganon|Epona",
  "Which studio made \"The Witcher 3\"?|CD Projekt Red|Bethesda|BioWare|Ubisoft",
  "In which game do you \"drop\" from a Battle Bus?|Fortnite|PUBG|Apex Legends|Valorant",
  "What colour is the ghost Blinky in Pac-Man?|Red|Pink|Cyan|Orange",
  "Kratos is the hero of which series?|God of War|Diablo|Doom|Halo"
 ],
 "Geopolitics": [
  "Where is the United Nations headquarters?|New York|Geneva|Vienna|The Hague",
  "How many permanent members does the UN Security Council have?|5|7|10|15",
  "In which city is NATO's headquarters?|Brussels|Paris|London|Washington",
  "Which was NOT a founding BRIC country?|South Africa|Brazil|Russia|China",
  "Where is the International Court of Justice?|The Hague|Geneva|Strasbourg|Rome",
  "The Panama Canal links the Atlantic with which ocean?|Pacific|Indian|Arctic|Southern",
  "In which city is the ASEAN Secretariat?|Jakarta|Bangkok|Singapore|Manila",
  "Which country left the European Union in 2020?|United Kingdom|Norway|Switzerland|Denmark"
 ],
 "Current Affairs": [
  "Which Indian mission landed near the Moon's south pole in 2023?|Chandrayaan-3|Chandrayaan-2|Mangalyaan|Aditya-L1",
  "Which country hosted the G20 summit in 2023?|India|Indonesia|Brazil|Japan",
  "Which city hosted the 2024 Summer Olympics?|Paris|Los Angeles|Tokyo|Brisbane",
  "Who became UK Prime Minister in July 2024?|Keir Starmer|Rishi Sunak|Boris Johnson|Liz Truss",
  "Who was elected Pope in May 2025?|Leo XIV|Francis II|Benedict XVII|John Paul III",
  "Which company makes ChatGPT?|OpenAI|Google|Meta|Microsoft",
  "Who won the 2024 men's T20 World Cup?|India|South Africa|Australia|England",
  "Which country hosted the COP28 climate summit?|UAE|Egypt|Azerbaijan|Brazil"
 ],
 "Literature": [
  "Who wrote \"Pride and Prejudice\"?|Jane Austen|Charlotte Brontë|Emily Brontë|George Eliot",
  "Who wrote \"The God of Small Things\"?|Arundhati Roy|Jhumpa Lahiri|Kiran Desai|Anita Desai",
  "Sherlock Holmes was created by?|Arthur Conan Doyle|Agatha Christie|G. K. Chesterton|Wilkie Collins",
  "Which author wrote \"1984\"?|George Orwell|Aldous Huxley|Ray Bradbury|H. G. Wells",
  "\"Malgudi Days\" was written by?|R. K. Narayan|Ruskin Bond|Mulk Raj Anand|Raja Rao",
  "Which Shakespeare play features Shylock?|The Merchant of Venice|Othello|Twelfth Night|The Tempest",
  "Which poet won the 1913 Nobel Prize in Literature?|Rabindranath Tagore|W. B. Yeats|Rudyard Kipling|T. S. Eliot",
  "Captain Ahab hunts which whale?|Moby Dick|Monstro|Willy|Leviathan"
 ],
 "Mythology": [
  "Who is the Greek god of the sea?|Poseidon|Hades|Apollo|Ares",
  "In the Mahabharata, who was Arjuna's charioteer?|Krishna|Karna|Bhima|Shalya",
  "What is the name of Thor's hammer?|Mjolnir|Gungnir|Gram|Excalibur",
  "Which Egyptian god has a jackal's head?|Anubis|Horus|Thoth|Ra",
  "Who opened a forbidden jar releasing evils?|Pandora|Persephone|Medusa|Helen",
  "In the Ramayana, who carried the mountain with Sanjeevani?|Hanuman|Sugriva|Angada|Jatayu",
  "What is the Roman name for Zeus?|Jupiter|Mars|Neptune|Saturn",
  "The Minotaur lived in a labyrinth on which island?|Crete|Cyprus|Rhodes|Ithaca"
 ],
 "Personalities": [
  "Who was the first woman to win a Nobel Prize?|Marie Curie|Mother Teresa|Jane Addams|Rosalind Franklin",
  "Who was South Africa's first Black president?|Nelson Mandela|Desmond Tutu|Thabo Mbeki|Kofi Annan",
  "Who was the first Indian woman in space?|Kalpana Chawla|Sunita Williams|Sirisha Bandla|Ritu Karidhal",
  "Who painted the Mona Lisa?|Leonardo da Vinci|Michelangelo|Raphael|Donatello",
  "Who was known as the \"Missile Man of India\"?|A. P. J. Abdul Kalam|Vikram Sarabhai|Homi Bhabha|C. V. Raman",
  "Who was the first person to walk on the Moon?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|Michael Collins",
  "Who led the 1930 Salt March?|Mahatma Gandhi|Jawaharlal Nehru|Sardar Patel|Subhas Chandra Bose",
  "Which activist won the Nobel Peace Prize at 17?|Malala Yousafzai|Greta Thunberg|Nadia Murad|Kailash Satyarthi"
 ]
};
const sportsHardRows = [
 "text|Who is the only cricketer to score 400 in a Test innings?|Brian Lara|Matthew Hayden|Don Bradman|Virender Sehwag",
 "text|Who won the first modern Olympic marathon in 1896?|Spyridon Louis|Paavo Nurmi|Emil Zátopek|Jim Thorpe",
 "text|Which country won the first men's Hockey World Cup in 1971?|Pakistan|India|Netherlands|Australia",
 "text|Who scored the first ODI double century in men's cricket?|Sachin Tendulkar|Virender Sehwag|Rohit Sharma|Chris Gayle",
 "text|Which golfer holds the record of 18 men's major titles?|Jack Nicklaus|Tiger Woods|Walter Hagen|Ben Hogan",
 "connect|Born in Allahabad · Hockey · Berlin 1936. Who?|Dhyan Chand|Balbir Singh Sr.|Roop Singh|K. D. Jadhav",
 "connect|Leicester City · 5000-1 · Italian manager. Which season?|2015–16|2013–14|2017–18|2011–12",
 "connect|Ashes · Old Trafford · 1993 · \"Ball of the Century\". Who was bowled?|Mike Gatting|Graham Gooch|Mike Atherton|Alec Stewart",
 "connect|Romania · Montreal · a scoreboard showing 1.00. Who?|Nadia Comăneci|Olga Korbut|Nellie Kim|Larisa Latynina",
 "connect|Rumble · Jungle · 1974 · Kinshasa. Who lost?|George Foreman|Joe Frazier|Muhammad Ali|Sonny Liston",
 "order|Order these Cricket World Cup hosts, earliest first.|England, India–Pakistan, Australia–NZ, South Africa|India–Pakistan, England, Australia–NZ, South Africa|England, Australia–NZ, India–Pakistan, South Africa|England, India–Pakistan, South Africa, Australia–NZ",
 "order|Order these Olympic host cities, earliest first.|Seoul, Barcelona, Atlanta, Sydney|Barcelona, Seoul, Atlanta, Sydney|Seoul, Atlanta, Barcelona, Sydney|Seoul, Barcelona, Sydney, Atlanta",
 "order|Order these FIFA World Cup winners: 2006, 2010, 2014, 2018.|Italy, Spain, Germany, France|Spain, Italy, Germany, France|Italy, Germany, Spain, France|Italy, Spain, France, Germany",
 "order|Order by players per side, fewest first.|Basketball, Volleyball, Kabaddi, Football|Volleyball, Basketball, Kabaddi, Football|Basketball, Kabaddi, Volleyball, Football|Kabaddi, Basketball, Volleyball, Football",
 "order|Order these tennis majors through the calendar year.|Australian, French, Wimbledon, US|French, Australian, Wimbledon, US|Australian, Wimbledon, French, US|Australian, French, US, Wimbledon"
];

function buildQuestion(row, id, type) {
    const [question, ...options] = row.split("|");
    const correct = options[0];
    for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
    }
    return { id, type, question, options, answer: options.indexOf(correct) };
}

Object.entries(easyRows).forEach(([genre, rows]) => {
    quizzes[genre] = quizzes[genre] || { medium: [], hard: [] };
    quizzes[genre].easy = rows.map((r, i) => buildQuestion(r, `${genre}-easy-${i + 1}`, "text"));
});

quizzes.Sports.hard = sportsHardRows.map((r, i) => {
    const cut = r.indexOf("|");
    const type = { text: "expert", connect: "connect the clues", order: "put in order" }[r.slice(0, cut)];
    return buildQuestion(r.slice(cut + 1), `sports-hard-${i + 1}`, type);
});

const moreRows = {
 "Music": {
  "medium": [
   "Which raga is traditionally linked with rain?|Miyan ki Malhar|Bhairav|Yaman|Todi",
   "Who composed \"The Four Seasons\"?|Vivaldi|Bach|Mozart|Handel",
   "Which band released \"The Dark Side of the Moon\"?|Pink Floyd|Led Zeppelin|The Doors|Genesis",
   "Bismillah Khan was a master of which instrument?|Shehnai|Sarod|Flute|Sitar",
   "How many lines does a standard musical staff have?|5|4|6|7",
   "Which singer-songwriter won the 2016 Nobel Prize in Literature?|Bob Dylan|Leonard Cohen|Paul Simon|Joni Mitchell",
   "Which country did the band ABBA come from?|Sweden|Norway|Denmark|Netherlands",
   "Who is famous for the santoor?|Shivkumar Sharma|Hariprasad Chaurasia|Amjad Ali Khan|Vilayat Khan",
   "What is the Italian term for a gradual increase in loudness?|Crescendo|Staccato|Legato|Adagio",
   "Which composer continued writing after becoming deaf?|Beethoven|Chopin|Brahms|Schubert"
  ],
  "hard": [
   [
    "expert",
    "How many symphonies did Beethoven complete?|9|7|10|12"
   ],
   [
    "expert",
    "Who composed \"The Rite of Spring\"?|Stravinsky|Debussy|Prokofiev|Ravel"
   ],
   [
    "expert",
    "What was the first video MTV aired in 1981?|Video Killed the Radio Star|Thriller|Take On Me|Money for Nothing"
   ],
   [
    "expert",
    "How many melakarta ragas does Carnatic music have?|72|36|108|64"
   ],
   [
    "expert",
    "Which was Miles Davis's landmark 1959 album?|Kind of Blue|A Love Supreme|Time Out|Blue Train"
   ],
   [
    "connect the clues",
    "Salzburg · child prodigy · \"The Magic Flute\". Who?|Mozart|Haydn|Liszt|Salieri"
   ],
   [
    "connect the clues",
    "Seattle · left-handed · Woodstock anthem. Who?|Jimi Hendrix|Kurt Cobain|Eric Clapton|Carlos Santana"
   ],
   [
    "connect the clues",
    "Benares · sitar · George Harrison's teacher. Who?|Ravi Shankar|Vilayat Khan|Ali Akbar Khan|Nikhil Banerjee"
   ],
   [
    "connect the clues",
    "Kingston · reggae · \"Exodus\". Who?|Bob Marley|Peter Tosh|Jimmy Cliff|Toots Hibbert"
   ],
   [
    "connect the clues",
    "Indore · \"Nightingale\" · Bharat Ratna 2001. Who?|Lata Mangeshkar|Asha Bhosle|M. S. Subbulakshmi|Geeta Dutt"
   ],
   [
    "put in order",
    "Order these composers by birth.|Bach, Mozart, Beethoven, Chopin|Mozart, Bach, Beethoven, Chopin|Bach, Beethoven, Mozart, Chopin|Bach, Mozart, Chopin, Beethoven"
   ],
   [
    "put in order",
    "Order these formats by introduction.|Vinyl LP, Cassette, CD, MP3|Cassette, Vinyl LP, CD, MP3|Vinyl LP, CD, Cassette, MP3|Vinyl LP, Cassette, MP3, CD"
   ],
   [
    "put in order",
    "Order these Beatles albums by release.|Please Please Me, Revolver, Sgt. Pepper, Abbey Road|Please Please Me, Sgt. Pepper, Revolver, Abbey Road|Revolver, Please Please Me, Sgt. Pepper, Abbey Road|Please Please Me, Revolver, Abbey Road, Sgt. Pepper"
   ],
   [
    "put in order",
    "Order these voice types from lowest to highest.|Bass, Tenor, Alto, Soprano|Tenor, Bass, Alto, Soprano|Bass, Alto, Tenor, Soprano|Bass, Tenor, Soprano, Alto"
   ],
   [
    "put in order",
    "Order these note values from longest to shortest.|Semibreve, Minim, Crotchet, Quaver|Minim, Semibreve, Crotchet, Quaver|Semibreve, Crotchet, Minim, Quaver|Semibreve, Minim, Quaver, Crotchet"
   ]
  ]
 },
 "Food": {
  "medium": [
   "Which pulse is the base of traditional falafel in Egypt?|Fava beans|Lentils|Kidney beans|Soybeans",
   "Which plant gives us tapioca?|Cassava|Potato|Yam|Taro",
   "Which is the main grain in traditional risotto?|Arborio rice|Basmati rice|Barley|Couscous",
   "What gives turmeric its yellow colour?|Curcumin|Capsaicin|Carotene|Piperine",
   "Which country is the dish ceviche most associated with?|Peru|Spain|Portugal|Cuba",
   "Which milk is used for traditional Roquefort?|Sheep|Cow|Goat|Buffalo",
   "What is the main ingredient of miso?|Soybeans|Seaweed|Fish|Mushroom",
   "Which scale measures chilli heat?|Scoville|Brix|Richter|Kelvin",
   "Which of these is a French \"mother sauce\"?|Velouté|Pesto|Chimichurri|Tahini",
   "Mysore pak is mainly made with ghee, sugar and what?|Gram flour|Rice flour|Semolina|Wheat flour"
  ],
  "hard": [
   [
    "expert",
    "Which part of the plant is cinnamon?|Inner bark|Root|Seed|Flower bud"
   ],
   [
    "expert",
    "What is the Maillard reaction between?|Amino acids and sugars|Fats and acids|Starch and water|Salt and protein"
   ],
   [
    "expert",
    "Which country does the spice blend ras el hanout come from?|Morocco|Iran|Ethiopia|Turkey"
   ],
   [
    "expert",
    "Which acid mainly gives yoghurt its tang?|Lactic acid|Citric acid|Acetic acid|Malic acid"
   ],
   [
    "expert",
    "Which fish is traditionally dried to make katsuobushi?|Skipjack tuna|Salmon|Cod|Mackerel"
   ],
   [
    "connect the clues",
    "Naples · 1889 · queen · tomato, mozzarella, basil. Which dish?|Pizza Margherita|Caprese salad|Lasagne|Calzone"
   ],
   [
    "connect the clues",
    "Valencia · saffron · wide shallow pan. Which dish?|Paella|Jambalaya|Risotto|Biryani"
   ],
   [
    "connect the clues",
    "Fermented · cabbage · German name means \"sour herb\". What?|Sauerkraut|Kimchi|Coleslaw|Borscht"
   ],
   [
    "connect the clues",
    "Aztec drink · beans · once used as money. Which crop?|Cacao|Coffee|Vanilla|Maize"
   ],
   [
    "connect the clues",
    "Japan · raw fish · no rice. Which dish?|Sashimi|Nigiri|Maki|Onigiri"
   ],
   [
    "put in order",
    "Order by Scoville heat, mildest first.|Bell pepper, Jalapeño, Cayenne, Habanero|Jalapeño, Bell pepper, Cayenne, Habanero|Bell pepper, Cayenne, Jalapeño, Habanero|Bell pepper, Jalapeño, Habanero, Cayenne"
   ],
   [
    "put in order",
    "Order these steps of making bread.|Mix, Knead, Proof, Bake|Knead, Mix, Proof, Bake|Mix, Proof, Knead, Bake|Mix, Knead, Bake, Proof"
   ],
   [
    "put in order",
    "Order these sugar stages from coolest to hottest.|Thread, Soft ball, Hard crack, Caramel|Soft ball, Thread, Hard crack, Caramel|Thread, Hard crack, Soft ball, Caramel|Thread, Soft ball, Caramel, Hard crack"
   ],
   [
    "put in order",
    "Order these courses of a classic Western meal.|Appetiser, Soup, Main, Dessert|Soup, Appetiser, Main, Dessert|Appetiser, Main, Soup, Dessert|Appetiser, Soup, Dessert, Main"
   ],
   [
    "put in order",
    "Order by fat content, lowest first.|Skim milk, Whole milk, Double cream, Butter|Whole milk, Skim milk, Double cream, Butter|Skim milk, Double cream, Whole milk, Butter|Skim milk, Whole milk, Butter, Double cream"
   ]
  ]
 },
 "History": {
  "medium": [
   "The Battle of Plassey was fought in which year?|1757|1764|1857|1739",
   "Who founded the Maurya Empire?|Chandragupta Maurya|Ashoka|Bindusara|Chanakya",
   "Which treaty formally ended the First World War with Germany?|Versailles|Vienna|Westphalia|Tordesillas",
   "Constantinople fell to the Ottomans in which year?|1453|1492|1204|1517",
   "Who was the first woman to rule the Delhi Sultanate?|Razia Sultan|Nur Jahan|Chand Bibi|Rani Durgavati",
   "The Magna Carta was sealed in which year?|1215|1066|1348|1415",
   "Which Chinese dynasty followed the Yuan?|Ming|Qing|Song|Tang",
   "Hampi was the capital of which empire?|Vijayanagara|Chola|Maratha|Bahmani",
   "Who led the Bolshevik Revolution?|Lenin|Stalin|Trotsky|Kerensky",
   "In which year did the Jallianwala Bagh massacre occur?|1919|1920|1915|1930"
  ],
  "hard": [
   [
    "expert",
    "Which treaty of 1648 ended the Thirty Years' War?|Peace of Westphalia|Treaty of Utrecht|Peace of Augsburg|Treaty of Paris"
   ],
   [
    "expert",
    "Who was the last Mughal emperor?|Bahadur Shah II|Shah Alam II|Akbar II|Aurangzeb"
   ],
   [
    "expert",
    "The Rosetta Stone was found in which year?|1799|1822|1765|1848"
   ],
   [
    "expert",
    "Which Chola king sent a naval expedition against Srivijaya?|Rajendra I|Rajaraja I|Karikala|Kulottunga III"
   ],
   [
    "expert",
    "Which was the capital of the Byzantine Empire?|Constantinople|Ravenna|Antioch|Athens"
   ],
   [
    "connect the clues",
    "Macedon · Aristotle's pupil · Bucephalus. Who?|Alexander|Philip II|Ptolemy|Seleucus"
   ],
   [
    "connect the clues",
    "Corsica · emperor · Waterloo. Who?|Napoleon|Louis XIV|Wellington|Lafayette"
   ],
   [
    "connect the clues",
    "Kalinga · remorse · edicts. Who?|Ashoka|Harsha|Kanishka|Samudragupta"
   ],
   [
    "connect the clues",
    "Vesuvius · ash · AD 79. Which city?|Pompeii|Carthage|Troy|Sparta"
   ],
   [
    "connect the clues",
    "Sinhagad · Raigad · crowned 1674. Who?|Shivaji|Sambhaji|Bajirao I|Rana Pratap"
   ],
   [
    "put in order",
    "Order these Mughal emperors.|Babur, Humayun, Akbar, Jahangir|Babur, Akbar, Humayun, Jahangir|Humayun, Babur, Akbar, Jahangir|Babur, Humayun, Jahangir, Akbar"
   ],
   [
    "put in order",
    "Order these events.|French Revolution, Waterloo, 1857 Revolt, First World War|Waterloo, French Revolution, 1857 Revolt, First World War|French Revolution, 1857 Revolt, Waterloo, First World War|French Revolution, Waterloo, First World War, 1857 Revolt"
   ],
   [
    "put in order",
    "Order these Indian movements.|Non-Cooperation, Salt March, Quit India, Independence|Salt March, Non-Cooperation, Quit India, Independence|Non-Cooperation, Quit India, Salt March, Independence|Quit India, Non-Cooperation, Salt March, Independence"
   ],
   [
    "put in order",
    "Order these inventions.|Printing press, Steam engine, Telephone, Aeroplane|Steam engine, Printing press, Telephone, Aeroplane|Printing press, Telephone, Steam engine, Aeroplane|Printing press, Steam engine, Aeroplane, Telephone"
   ],
   [
    "put in order",
    "Order these dynasties of India.|Maurya, Gupta, Delhi Sultanate, Mughal|Gupta, Maurya, Delhi Sultanate, Mughal|Maurya, Delhi Sultanate, Gupta, Mughal|Maurya, Gupta, Mughal, Delhi Sultanate"
   ]
  ]
 },
 "Geography": {
  "medium": [
   "Which is the deepest lake in the world?|Baikal|Superior|Tanganyika|Caspian Sea",
   "What is the capital of Kazakhstan?|Astana|Almaty|Tashkent|Bishkek",
   "Which line roughly passes through the middle of India?|Tropic of Cancer|Equator|Tropic of Capricorn|Prime Meridian",
   "Which river flows through the most national capitals?|Danube|Rhine|Nile|Amazon",
   "The Atacama Desert is mainly in which country?|Chile|Argentina|Mexico|Bolivia",
   "Which strait separates Asia from North America?|Bering|Malacca|Hormuz|Davis",
   "Which is the largest island that is not a continent?|Greenland|New Guinea|Borneo|Madagascar",
   "Which African country was formerly called Abyssinia?|Ethiopia|Eritrea|Sudan|Somalia",
   "Loktak Lake is in which Indian state?|Manipur|Meghalaya|Assam|Tripura",
   "What is the capital of New Zealand?|Wellington|Auckland|Christchurch|Hamilton"
  ],
  "hard": [
   [
    "expert",
    "Which country has the most natural lakes?|Canada|Russia|Finland|United States"
   ],
   [
    "expert",
    "Which is the only sea without a land coastline?|Sargasso Sea|Coral Sea|Arabian Sea|Tasman Sea"
   ],
   [
    "expert",
    "Which country is completely surrounded by South Africa?|Lesotho|Eswatini|Botswana|Malawi"
   ],
   [
    "expert",
    "Which is the highest capital city, counting seats of government?|La Paz|Quito|Thimphu|Addis Ababa"
   ],
   [
    "expert",
    "Which pass connects Srinagar with Ladakh?|Zoji La|Nathu La|Rohtang|Shipki La"
   ],
   [
    "connect the clues",
    "Himalayan · no traffic lights in capital · Gross National Happiness. Where?|Bhutan|Nepal|Myanmar|Laos"
   ],
   [
    "connect the clues",
    "Fire · ice · Reykjavík. Where?|Iceland|Norway|Greenland|Finland"
   ],
   [
    "connect the clues",
    "Two coasts · canal · isthmus. Where?|Panama|Egypt|Costa Rica|Greece"
   ],
   [
    "connect the clues",
    "Thousands of islands · Java · Komodo. Where?|Indonesia|Philippines|Malaysia|Japan"
   ],
   [
    "connect the clues",
    "Delta · Sundarbans · Dhaka. Where?|Bangladesh|Vietnam|Thailand|Sri Lanka"
   ],
   [
    "put in order",
    "Order by area, largest first.|Russia, Canada, China, Brazil|Russia, China, Canada, Brazil|Canada, Russia, China, Brazil|Russia, Canada, Brazil, China"
   ],
   [
    "put in order",
    "Order these peaks, tallest first.|Everest, K2, Kangchenjunga, Lhotse|Everest, Kangchenjunga, K2, Lhotse|Everest, K2, Lhotse, Kangchenjunga|K2, Everest, Kangchenjunga, Lhotse"
   ],
   [
    "put in order",
    "Order these oceans, largest first.|Pacific, Atlantic, Indian, Arctic|Pacific, Indian, Atlantic, Arctic|Atlantic, Pacific, Indian, Arctic|Pacific, Atlantic, Arctic, Indian"
   ],
   [
    "put in order",
    "Order these cities north to south.|Delhi, Mumbai, Bengaluru, Kanyakumari|Mumbai, Delhi, Bengaluru, Kanyakumari|Delhi, Bengaluru, Mumbai, Kanyakumari|Delhi, Mumbai, Kanyakumari, Bengaluru"
   ],
   [
    "put in order",
    "Order these from west to east.|Lisbon, Cairo, Delhi, Tokyo|Cairo, Lisbon, Delhi, Tokyo|Lisbon, Delhi, Cairo, Tokyo|Lisbon, Cairo, Tokyo, Delhi"
   ]
  ]
 }
};

Object.entries(moreRows).forEach(([genre, levels]) => {
    quizzes[genre].medium = levels.medium.map((r, i) => buildQuestion(r, `${genre}-medium-${i + 1}`, "text"));
    quizzes[genre].hard = levels.hard.map(([type, r], i) => buildQuestion(r, `${genre}-hard-${i + 1}`, type));
});

/* Visual rounds: [Wikipedia article for the photo, row]. Medium = 5 text + 5 visual. */
const visualRows = {
 "Music": [
  [
   "Freddie_Mercury",
   "Which band did this singer front?|Queen|The Who|Genesis|Deep Purple"
  ],
  [
   "Sitar",
   "Who is most famous for popularising this instrument in the West?|Ravi Shankar|Zakir Hussain|Bismillah Khan|Shivkumar Sharma"
  ],
  [
   "A._R._Rahman",
   "For which film did this composer win two Oscars?|Slumdog Millionaire|Lagaan|127 Hours|Life of Pi"
  ],
  [
   "Bob_Marley",
   "Which genre is this artist most associated with?|Reggae|Blues|Funk|Calypso"
  ],
  [
   "Theremin",
   "How is this instrument normally played?|Without touching it|By blowing into it|With two bows|With foot pedals only"
  ]
 ],
 "Food": [
  [
   "Paella",
   "Which Spanish region does this dish come from?|Valencia|Andalusia|Galicia|Catalonia"
  ],
  [
   "Saffron",
   "Which country is the largest producer of this spice?|Iran|India|Spain|Turkey"
  ],
  [
   "Pitaya",
   "What kind of plant does this fruit grow on?|A cactus|A palm|A vine of the grape family|A mangrove"
  ],
  [
   "Baklava",
   "Which pastry is this dessert made with?|Filo|Puff|Choux|Shortcrust"
  ],
  [
   "Dosa_(food)",
   "Which pair forms the traditional batter for this dish?|Rice and urad dal|Wheat and chana dal|Ragi and moong dal|Semolina and toor dal"
  ]
 ],
 "History": [
  [
   "Rosetta_Stone",
   "Which writing system did this object help scholars decipher?|Egyptian hieroglyphs|Cuneiform|Linear B|Indus script"
  ],
  [
   "Colosseum",
   "Which emperor began building this structure?|Vespasian|Nero|Augustus|Hadrian"
  ],
  [
   "Napoleon",
   "Where did this ruler die in exile?|Saint Helena|Elba|Corsica|Malta"
  ],
  [
   "Terracotta_Army",
   "These figures guard the tomb of which ruler?|Qin Shi Huang|Kublai Khan|Emperor Wu of Han|Yongle Emperor"
  ],
  [
   "Machu_Picchu",
   "Who brought this site to wide international attention in 1911?|Hiram Bingham|Howard Carter|Heinrich Schliemann|Francisco Pizarro"
  ]
 ],
 "Geography": [
  [
   "Matterhorn",
   "This peak sits on the border of which two countries?|Switzerland and Italy|France and Italy|Austria and Switzerland|France and Switzerland"
  ],
  [
   "Table_Mountain",
   "Which city lies below this landform?|Cape Town|Durban|Rio de Janeiro|Windhoek"
  ],
  [
   "Uluru",
   "In which part of Australia is this landmark?|Northern Territory|Queensland|Western Australia|South Australia"
  ],
  [
   "Petra",
   "In which country is this site?|Jordan|Egypt|Lebanon|Oman"
  ],
  [
   "Salar_de_Uyuni",
   "In which country is this landscape?|Bolivia|Chile|Peru|Argentina"
  ]
 ]
};

Object.entries(visualRows).forEach(([genre, rows]) => {
    const visuals = rows.map(([wiki, r], i) => ({
        ...buildQuestion(r, `${genre}-visual-${i + 1}`, "image"),
        media: { type: "image", wiki }
    }));
    quizzes[genre].medium = [...quizzes[genre].medium.slice(0, 5), ...visuals];
});

/* Hard: no options. 5 typed photo answers, 5 typed clue answers, 5 tap-to-order. */
const hardPhotos = {
 "Sports": [
  [
   "Sepak_takraw",
   "Name this sport.",
   "Sepak takraw/takraw"
  ],
  [
   "Curling",
   "Name this sport.",
   "Curling"
  ],
  [
   "Brian_Lara",
   "Name this cricketer.",
   "Brian Lara"
  ],
  [
   "Jack_Nicklaus",
   "Name this golfer.",
   "Jack Nicklaus"
  ],
  [
   "Lacrosse",
   "Name this sport.",
   "Lacrosse"
  ]
 ],
 "Music": [
  [
   "Sarod",
   "Name this instrument.",
   "Sarod"
  ],
  [
   "Oud",
   "Name this instrument.",
   "Oud"
  ],
  [
   "Didgeridoo",
   "Name this instrument.",
   "Didgeridoo"
  ],
  [
   "Harpsichord",
   "Name this instrument.",
   "Harpsichord"
  ],
  [
   "Balalaika",
   "Name this instrument.",
   "Balalaika"
  ]
 ],
 "Food": [
  [
   "Rambutan",
   "Name this fruit.",
   "Rambutan"
  ],
  [
   "Kohlrabi",
   "Name this vegetable.",
   "Kohlrabi"
  ],
  [
   "Pierogi",
   "Name this dish.",
   "Pierogi/pierogies"
  ],
  [
   "Okonomiyaki",
   "Name this dish.",
   "Okonomiyaki"
  ],
  [
   "Star_anise",
   "Name this spice.",
   "Star anise"
  ]
 ],
 "History": [
  [
   "Angkor_Wat",
   "Name this monument.",
   "Angkor Wat"
  ],
  [
   "Chichen_Itza",
   "Name this ancient site.",
   "Chichen Itza"
  ],
  [
   "Persepolis",
   "Name this ancient city.",
   "Persepolis"
  ],
  [
   "Moai",
   "What are these statues called?",
   "Moai"
  ],
  [
   "Brandenburg_Gate",
   "Name this landmark.",
   "Brandenburg Gate"
  ]
 ],
 "Geography": [
  [
   "Ha_Long_Bay",
   "Name this bay.",
   "Ha Long Bay/Halong"
  ],
  [
   "Giant's_Causeway",
   "Name this rock formation.",
   "Giant's Causeway"
  ],
  [
   "Cappadocia",
   "Name this region.",
   "Cappadocia"
  ],
  [
   "Victoria_Falls",
   "Name this waterfall.",
   "Victoria Falls/Mosi oa Tunya"
  ],
  [
   "Mount_Kailash",
   "Name this mountain.",
   "Mount Kailash/Kailash/Kailas"
  ]
 ]
};
const extraSpellings = { "Cacao": ["cocoa"], "2015–16": ["2015-2016", "2015/16"] };

Object.entries(hardPhotos).forEach(([genre, photos]) => {
    const visuals = photos.map(([wiki, question, names], i) => ({
        id: `${genre}-hard-photo-${i + 1}`, type: "name the picture", input: "type",
        question, accept: names.split("/"), media: { type: "image", wiki }
    }));
    const hard = quizzes[genre].hard;

    const clues = hard.filter(q => q.type === "connect the clues").map(q => {
        const name = q.options[q.answer];
        return { id: q.id, type: q.type, input: "type", question: q.question,
                 accept: [name, ...(extraSpellings[name] || [])] };
    });

    const orders = hard.filter(q => q.type === "put in order").map(q => {
        const correct = q.options[q.answer].split(", ");
        const items = [...correct];
        while (items.join() === correct.join()) items.sort(() => Math.random() - 0.5);
        return { id: q.id, type: q.type, input: "order", question: q.question, items, correct };
    });

    quizzes[genre].hard = [...visuals, ...clues, ...orders];
});

const batchTwo = {
 "Chemistry": {
  "T": [
   "Which element has the highest electronegativity?|Fluorine|Oxygen|Chlorine|Nitrogen",
   "What is the common name of calcium oxide?|Quicklime|Slaked lime|Limestone|Gypsum",
   "Which gas is released when zinc reacts with hydrochloric acid?|Hydrogen|Oxygen|Chlorine|Carbon dioxide",
   "Who published the first widely recognised periodic table in 1869?|Mendeleev|Dalton|Lavoisier|Bohr",
   "What type of bond holds sodium chloride together?|Ionic|Covalent|Metallic|Hydrogen"
  ],
  "V": [
   "Bismuth|Which metal forms crystals like these?|Bismuth|Copper|Titanium|Gallium",
   "Bunsen_burner|Who is this laboratory equipment named after?|Robert Bunsen|Louis Pasteur|Michael Faraday|Justus von Liebig",
   "Sulfur|What is the atomic number of this element?|16|15|17|8",
   "Graphite|This mineral is a form of which element?|Carbon|Lead|Silicon|Tin",
   "Marie_Curie|Which element did this scientist name after her homeland?|Polonium|Radium|Francium|Germanium"
  ],
  "P": [
   "Erlenmeyer_flask|Name this piece of glassware.|Erlenmeyer flask/conical flask",
   "Burette|Name this laboratory instrument.|Burette/buret",
   "Dmitri_Mendeleev|Name this chemist.|Dmitri Mendeleev",
   "Fluorite|Name this mineral.|Fluorite/fluorspar",
   "Desiccator|Name this laboratory equipment.|Desiccator"
  ],
  "C": [
   "Lightest · most abundant in the universe · H. Name it.|Hydrogen",
   "Yellow-green gas · swimming pools · group 17. Name it.|Chlorine",
   "Liquid · non-metal · reddish-brown. Which element?|Bromine",
   "Filament · symbol W · very high melting point. Which element?|Tungsten/wolfram",
   "Noble gas · red-orange glow · signs. Which element?|Neon"
  ],
  "O": [
   "Order by atomic number, lowest first.|Lithium, Carbon, Sodium, Iron",
   "Order from most acidic to most basic.|Lemon juice, Black coffee, Pure water, Bleach",
   "Order by boiling point, lowest first.|Helium, Nitrogen, Oxygen, Water",
   "Order these atomic models, earliest first.|Dalton, Thomson, Rutherford, Bohr",
   "Order by reactivity, most reactive first.|Potassium, Magnesium, Iron, Gold"
  ]
 },
 "Physics": {
  "T": [
   "What is the SI unit of magnetic flux density?|Tesla|Weber|Henry|Gauss",
   "Which law relates voltage, current and resistance?|Ohm's law|Hooke's law|Boyle's law|Lenz's law",
   "Which particle mediates the electromagnetic force?|Photon|Gluon|Graviton|Neutrino",
   "Who proposed the uncertainty principle?|Heisenberg|Schrödinger|Bohr|Planck",
   "Which quantity is conserved in an elastic collision but not an inelastic one?|Kinetic energy|Momentum|Mass|Charge"
  ],
  "V": [
   "Newton's_cradle|This toy mainly demonstrates conservation of what?|Momentum and energy|Charge|Magnetism|Heat only",
   "Tesla_coil|What does this device mainly produce?|High-voltage electricity|X-rays|Steam|Ultrasound",
   "Albert_Einstein|For what did this scientist receive the Nobel Prize?|Photoelectric effect|General relativity|Special relativity|Brownian motion",
   "Prism_(optics)|What effect splits white light in this object?|Dispersion|Diffraction|Polarisation|Interference",
   "Van_de_Graaff_generator|What does this machine build up?|Static charge|Magnetic poles|Nuclear fuel|Sound waves"
  ],
  "P": [
   "Gyroscope|Name this device.|Gyroscope",
   "Oscilloscope|Name this instrument.|Oscilloscope",
   "Isaac_Newton|Name this scientist.|Isaac Newton",
   "Vernier_scale|Name the measuring scale or tool shown.|Vernier/vernier caliper/vernier scale",
   "C._V._Raman|Name this physicist.|C V Raman/Raman"
  ],
  "C": [
   "Leaning tower · telescope · Jupiter's moons. Who?|Galileo/Galileo Galilei",
   "Apple · Principia · calculus. Who?|Isaac Newton",
   "Bath · buoyancy · \"Eureka\". Who?|Archimedes",
   "Cat · box · wave equation. Who?|Schrödinger/Schrodinger/Erwin Schrödinger",
   "Change in pitch · passing siren. Which effect?|Doppler/Doppler effect"
  ],
  "O": [
   "Order by wavelength, longest first.|Radio, Infrared, Ultraviolet, Gamma",
   "Order by mass, lightest first.|Electron, Proton, Neutron, Alpha particle",
   "Order by speed of sound, slowest first.|Air, Water, Steel, Diamond",
   "Order these breakthroughs.|Newton's Principia, Electromagnetic induction, Special relativity, Higgs boson detection",
   "Order by size, smallest first.|Quark, Nucleus, Atom, Molecule"
  ]
 },
 "Movies & Cinema": {
  "T": [
   "Who directed \"Seven Samurai\"?|Akira Kurosawa|Yasujiro Ozu|Kenji Mizoguchi|Hayao Miyazaki",
   "Which film won the first Best Picture Oscar?|Wings|Sunrise|The Jazz Singer|Metropolis",
   "Who composed the score of \"Star Wars\"?|John Williams|Hans Zimmer|Ennio Morricone|James Horner",
   "What is the Hitchcock term for an object that drives the plot?|MacGuffin|Red herring|Cameo|Montage",
   "Which film gave us the line-up of Jai and Veeru?|Sholay|Deewaar|Don|Zanjeer"
  ],
  "V": [
   "Alfred_Hitchcock|Which film did this director make?|Psycho|The Shining|Chinatown|Network",
   "Clapperboard|What is this mainly used to synchronise?|Picture and sound|Lights and camera|Actors and stunts|Colour and focus",
   "Satyajit_Ray|Which trilogy is this director famous for?|Apu|Elements|Calcutta|Partition",
   "Charlie_Chaplin|Which character made this performer famous?|The Tramp|The General|The Kid Brother|Mr. Hulot",
   "Hayao_Miyazaki|Which studio did this filmmaker co-found?|Studio Ghibli|Toei|Pixar|Madhouse"
  ],
  "P": [
   "Christopher_Nolan|Name this director.|Christopher Nolan",
   "Steven_Spielberg|Name this director.|Steven Spielberg",
   "Zoetrope|Name this early animation device.|Zoetrope",
   "Akira_Kurosawa|Name this director.|Akira Kurosawa",
   "Meryl_Streep|Name this actor.|Meryl Streep"
  ],
  "C": [
   "Iceberg · 1997 · eleven Oscars. Which film?|Titanic",
   "Red pill · bullet time · 1999. Which film?|The Matrix/Matrix",
   "Cricket · tax · Champaner. Which film?|Lagaan",
   "Corleone · offer · 1972. Which film?|The Godfather/Godfather",
   "Dreams · spinning top. Which film?|Inception"
  ],
  "O": [
   "Order these films by release.|Jaws, E.T., Jurassic Park, Avatar",
   "Order these Indian films by release.|Mother India, Sholay, Lagaan, RRR",
   "Order these Nolan films.|Memento, The Dark Knight, Interstellar, Oppenheimer",
   "Order these stages of filmmaking.|Development, Pre-production, Shooting, Editing",
   "Order these cinema milestones.|Silent films, Talkies, Widescreen CinemaScope, Fully computer-animated features"
  ]
 },
 "Technology": {
  "T": [
   "What does DNS translate domain names into?|IP addresses|MAC addresses|Port numbers|File paths",
   "Who is often credited with the first published computer program?|Ada Lovelace|Grace Hopper|Alan Turing|Charles Babbage",
   "Which data structure is last in, first out?|Stack|Queue|Heap|Tree",
   "What did ARPANET lead to?|The internet|GPS|Bluetooth|The transistor",
   "What does GPU stand for?|Graphics Processing Unit|General Program Unit|Graphical Power Utility|Global Processing Unit"
  ],
  "V": [
   "Floppy_disk|Which company introduced this storage medium?|IBM|Apple|Sony|Intel",
   "Punched_card|Which loom inventor's cards inspired this medium?|Jacquard|Arkwright|Hargreaves|Cartwright",
   "Raspberry_Pi|What is this device?|Single-board computer|Graphics card|Network switch|Sound card",
   "Ada_Lovelace|Whose Analytical Engine did this person write about?|Charles Babbage|Alan Turing|George Boole|Blaise Pascal",
   "QR_code|Which Japanese company created this?|Denso Wave|Sony|Toshiba|Panasonic"
  ],
  "P": [
   "Abacus|Name this calculating tool.|Abacus",
   "Vacuum_tube|Name this electronic component.|Vacuum tube/valve",
   "Alan_Turing|Name this computing pioneer.|Alan Turing",
   "Motherboard|Name this computer part.|Motherboard/mainboard",
   "Enigma_machine|Name this machine.|Enigma/Enigma machine"
  ],
  "C": [
   "Penguin mascot · open source · Torvalds. Which kernel?|Linux",
   "Short range · 2.4 GHz · named after a Viking king. What?|Bluetooth",
   "1947 · Bell Labs · tiny switch. Which invention?|Transistor",
   "Cupertino · garage · co-founder with Wozniak. Who?|Steve Jobs",
   "Snake · indentation · Guido. Which language?|Python"
  ],
  "O": [
   "Order these storage units, smallest first.|Kilobyte, Megabyte, Gigabyte, Terabyte",
   "Order these launches.|World Wide Web, Google, Facebook, iPhone",
   "Order these technologies.|Vacuum tube, Transistor, Integrated circuit, Microprocessor",
   "Order these storage media by introduction.|Punched card, Magnetic tape, Floppy disk, USB flash drive",
   "Order by speed, fastest first.|CPU register, Cache, RAM, Hard disk"
  ]
 },
 "Gaming": {
  "T": [
   "Which was the first commercially successful arcade video game?|Pong|Pac-Man|Asteroids|Breakout",
   "Who created Tetris?|Alexey Pajitnov|Shigeru Miyamoto|Sid Meier|Hideo Kojima",
   "In chess, what is the special king and rook move called?|Castling|En passant|Gambit|Fork",
   "Which company made the Genesis console?|Sega|Atari|Nintendo|NEC",
   "What does NPC stand for?|Non-player character|New play control|Network player client|Non-paid content"
  ],
  "V": [
   "Game_Boy|In which year was this handheld first released?|1989|1985|1993|1996",
   "Atari_2600|Which company made this console?|Atari|Magnavox|Coleco|Mattel",
   "Rubik's_Cube|Who invented this puzzle?|Ernő Rubik|Alexey Pajitnov|Sam Loyd|John Conway",
   "Shigeru_Miyamoto|Which series did this designer create?|The Legend of Zelda|Metal Gear|Final Fantasy|Sonic",
   "Mahjong|In which country did this game originate?|China|Japan|Korea|Mongolia"
  ],
  "P": [
   "Joystick|Name this controller.|Joystick",
   "Carrom|Name this board game.|Carrom",
   "Backgammon|Name this board game.|Backgammon",
   "Arcade_cabinet|What is this gaming machine's housing called?|Arcade cabinet/cabinet",
   "Shogi|Name this board game.|Shogi"
  ],
  "C": [
   "Blocks · Soviet · falling lines. Which game?|Tetris",
   "Blocks · Creeper · Mojang. Which game?|Minecraft",
   "Plumber · mushroom · Nintendo. Who?|Mario",
   "Chess · Norwegian · champion from 2013. Who?|Magnus Carlsen",
   "Yellow circle · ghosts · 1980. Which game?|Pac-Man"
  ],
  "O": [
   "Order these consoles by release.|Atari 2600, NES, PlayStation, Nintendo Switch",
   "Order these games by release.|Pong, Pac-Man, Tetris, Minecraft",
   "Order chess pieces by usual value, lowest first.|Pawn, Knight, Rook, Queen",
   "Order these PlayStation eras.|PlayStation, PlayStation 2, PlayStation 3, PlayStation 4",
   "Order these Legend of Zelda games.|The Legend of Zelda, Ocarina of Time, Breath of the Wild, Tears of the Kingdom"
  ]
 }
};

Object.entries(batchTwo).forEach(([genre, b]) => {
    const tag = (level, i) => `${genre}-${level}-${i + 1}`;
    const photo = wiki => ({ type: "image", wiki });

    quizzes[genre].medium = [
        ...b.T.map((r, i) => buildQuestion(r, tag("medium", i), "text")),
        ...b.V.map((r, i) => {
            const cut = r.indexOf("|");
            return { ...buildQuestion(r.slice(cut + 1), tag("visual", i), "image"), media: photo(r.slice(0, cut)) };
        })
    ];

    quizzes[genre].hard = [
        ...b.P.map((r, i) => {
            const [wiki, question, names] = r.split("|");
            return { id: tag("photo", i), type: "name the picture", input: "type",
                     question, accept: names.split("/"), media: photo(wiki) };
        }),
        ...b.C.map((r, i) => {
            const [question, names] = r.split("|");
            return { id: tag("clue", i), type: "connect the clues", input: "type",
                     question, accept: names.split("/") };
        }),
        ...b.O.map((r, i) => {
            const [question, list] = r.split("|");
            const correct = list.split(", ");
            const items = [...correct];
            while (items.join() === correct.join()) items.sort(() => Math.random() - 0.5);
            return { id: tag("order", i), type: "put in order", input: "order", question, items, correct };
        })
    ];
});

const batchThree = {
 "Geopolitics": {
  "T": [
   "Which strait links the Persian Gulf to the Gulf of Oman?|Hormuz|Bab-el-Mandeb|Malacca|Bosphorus",
   "What did the Schengen Agreement chiefly remove?|Internal border checks|Separate currencies|National armies|Income taxes",
   "Which country is NOT in the Quad?|South Korea|India|Japan|Australia",
   "Which treaty created the European Union?|Maastricht|Rome|Lisbon|Schengen",
   "Which article of the NATO treaty covers collective defence?|Article 5|Article 2|Article 10|Article 51"
  ],
  "V": [
   "Korean_Demilitarized_Zone|This zone roughly follows which parallel?|38th|17th|49th|26th",
   "United_Nations_Headquarters|Which organ with veto members meets here?|Security Council|World Court|NATO Council|European Council",
   "Suez_Canal|Which leader nationalised this waterway in 1956?|Nasser|Sadat|Mubarak|Faisal",
   "Berlin_Wall|Which war did this structure symbolise?|Cold War|First World War|Korean War|Crimean War",
   "Flag_of_Nepal|Which two large countries border this flag's nation?|India and China|India and Pakistan|China and Russia|China and Mongolia"
  ],
  "P": [
   "Flag_of_Bhutan|Name the country with this flag.|Bhutan",
   "Flag_of_Brazil|Name the country with this flag.|Brazil",
   "Flag_of_Mozambique|Name the country with this flag.|Mozambique",
   "Kofi_Annan|Name this former UN Secretary-General.|Kofi Annan",
   "Angela_Merkel|Name this former chancellor.|Angela Merkel"
  ],
  "C": [
   "Oil cartel · 1960 · Vienna headquarters. Name it.|OPEC",
   "Island nation · Malacca Strait · city-state. Name it.|Singapore",
   "1955 · Indonesia · Asian-African conference. Which city?|Bandung",
   "Neutral · Geneva · joined the UN in 2002. Which country?|Switzerland",
   "Horn of Africa · foreign military bases · Bab-el-Mandeb. Which country?|Djibouti"
  ],
  "O": [
   "Order these founding events.|League of Nations, United Nations, NATO, European Union",
   "Order these UN Secretaries-General.|Trygve Lie, U Thant, Kofi Annan, António Guterres",
   "Order these events.|Cuban Missile Crisis, Fall of the Berlin Wall, Soviet dissolution, Brexit",
   "Order these countries by population, largest first.|India, United States, Brazil, Japan",
   "Order these organisations by founding.|Commonwealth of Independent States, World Trade Organization, Shanghai Cooperation Organisation, African Union"
  ]
 },
 "Current Affairs": {
  "T": [
   "Which country took over the G20 presidency for 2025?|South Africa|Brazil|India|United States",
   "Who won the 2024 US presidential election?|Donald Trump|Kamala Harris|Joe Biden|Ron DeSantis",
   "Which city hosted Expo 2025?|Osaka|Dubai|Riyadh|Busan",
   "Which country joined NATO in 2024?|Sweden|Finland|Ukraine|Austria",
   "Who won the 2024 Nobel Prize in Literature?|Han Kang|Jon Fosse|Annie Ernaux|Haruki Murakami"
  ],
  "V": [
   "Chandrayaan-3|Which organisation ran this mission?|ISRO|NASA|JAXA|ESA",
   "James_Webb_Space_Telescope|Mainly which light does this observatory study?|Infrared|X-ray|Gamma ray|Radio",
   "Notre-Dame_de_Paris|In which month of 2024 did this reopen after its fire?|December|April|July|September",
   "Keir_Starmer|Which party does this leader head?|Labour|Conservative|Liberal Democrats|Reform UK",
   "Claudia_Sheinbaum|This leader became president of which country in 2024?|Mexico|Argentina|Chile|Colombia"
  ],
  "P": [
   "Narendra_Modi|Name this leader.|Narendra Modi",
   "Donald_Trump|Name this leader.|Donald Trump",
   "Elon_Musk|Name this business leader.|Elon Musk",
   "Neeraj_Chopra|Name this athlete.|Neeraj Chopra",
   "Gukesh_Dommaraju|Name this chess champion.|Gukesh Dommaraju/D Gukesh/Gukesh"
  ],
  "C": [
   "Chips · AI boom · Jensen Huang. Which company?|Nvidia",
   "2024 · Sheikh Hasina left · interim leader, Nobel laureate. Who?|Muhammad Yunus",
   "Astronaut · Axiom-4 · Indian on the ISS in 2025. Who?|Shubhanshu Shukla",
   "Amazon city · Brazil · COP30. Which city?|Belém",
   "Cricket · 2025 · first IPL title after 18 seasons. Which team?|Royal Challengers Bengaluru/RCB/Royal Challengers Bangalore"
  ],
  "O": [
   "Order these events.|COVID-19 pandemic declared, Chandrayaan-3 landing, Paris Olympics, Expo 2025 opening",
   "Order these G20 hosts.|Indonesia, India, Brazil, South Africa",
   "Order these UK Prime Ministers.|Theresa May, Boris Johnson, Liz Truss, Rishi Sunak",
   "Order these COP host cities.|Glasgow, Sharm El Sheikh, Dubai, Baku",
   "Order these Summer Olympic hosts.|London, Rio de Janeiro, Tokyo, Paris"
  ]
 },
 "Literature": {
  "T": [
   "Who wrote \"One Hundred Years of Solitude\"?|Gabriel García Márquez|Jorge Luis Borges|Isabel Allende|Mario Vargas Llosa",
   "Which novel begins \"Call me Ishmael\"?|Moby-Dick|Treasure Island|Lord Jim|Robinson Crusoe",
   "Who wrote \"Gitanjali\"?|Tagore|Premchand|Sarojini Naidu|Bankim Chandra",
   "Which is the invented language in \"1984\"?|Newspeak|Nadsat|Esperanto|Parseltongue",
   "Who wrote \"Midnight's Children\"?|Salman Rushdie|Vikram Seth|Amitav Ghosh|V. S. Naipaul"
  ],
  "V": [
   "William_Shakespeare|In which town was this writer born?|Stratford-upon-Avon|Oxford|Canterbury|York",
   "Mark_Twain|What was this author's real name?|Samuel Clemens|Charles Dodgson|Eric Blair|William Porter",
   "Franz_Kafka|Which story by this author has a man become an insect?|The Metamorphosis|The Trial|The Castle|Amerika",
   "Premchand|Which novel did this writer author?|Godaan|Gitanjali|Devdas|Anandamath",
   "Virginia_Woolf|Which novel did this author write?|Mrs Dalloway|Middlemarch|Emma|Rebecca"
  ],
  "P": [
   "Jane_Austen|Name this author.|Jane Austen",
   "Charles_Dickens|Name this author.|Charles Dickens",
   "Leo_Tolstoy|Name this author.|Leo Tolstoy/Tolstoy",
   "Oscar_Wilde|Name this author.|Oscar Wilde",
   "R._K._Narayan|Name this author.|R K Narayan/Narayan"
  ],
  "C": [
   "Wizard school · scar · Rowling. Which character?|Harry Potter",
   "Windmills · La Mancha · squire Sancho. Who?|Don Quixote",
   "Monster · scientist · Mary Shelley. Which novel?|Frankenstein",
   "Hobbit · ring · Oxford professor. Which author?|J R R Tolkien/Tolkien",
   "Danish prince · skull · ghost. Which play?|Hamlet"
  ],
  "O": [
   "Order these authors by birth.|Shakespeare, Austen, Dickens, Orwell",
   "Order these books by publication.|Don Quixote, Frankenstein, Dracula, The Hobbit",
   "Order these epics and works by age.|Iliad, Aeneid, Divine Comedy, Paradise Lost",
   "Order these Harry Potter books.|Philosopher's Stone, Chamber of Secrets, Prisoner of Azkaban, Goblet of Fire",
   "Order these from shortest form to longest.|Haiku, Sonnet, Short story, Novel"
  ]
 },
 "Mythology": {
  "T": [
   "Who is the Norse trickster god?|Loki|Odin|Baldr|Freyr",
   "Who was Karna's biological mother?|Kunti|Madri|Gandhari|Radha",
   "Which river did the Greek dead cross with Charon?|Styx|Lethe|Nile|Tiber",
   "Who is the Egyptian goddess of magic and wife of Osiris?|Isis|Hathor|Bastet|Nut",
   "Which bird is Vishnu's mount?|Garuda|Peacock|Swan|Owl"
  ],
  "V": [
   "Ganesha|What is this deity's mount?|Mouse|Bull|Lion|Swan",
   "Medusa|Who beheaded this figure?|Perseus|Theseus|Heracles|Achilles",
   "Great_Sphinx_of_Giza|In Greek legend, what did this kind of creature pose?|Riddles|Curses|Wagers|Songs",
   "Trojan_Horse|Who is credited with this stratagem?|Odysseus|Achilles|Hector|Paris",
   "Nataraja|Which god is shown in this form?|Shiva|Vishnu|Brahma|Indra"
  ],
  "P": [
   "Anubis|Name this Egyptian god.|Anubis",
   "Ganesha|Name this deity.|Ganesha/Ganesh/Ganapati",
   "Pegasus|Name this mythical creature.|Pegasus",
   "Centaur|Name this mythical creature.|Centaur",
   "Garuda|Name this divine being.|Garuda"
  ],
  "C": [
   "Heel · Troy · river dip. Who?|Achilles",
   "Wax wings · sun · sea. Who?|Icarus",
   "Bow · exile · Ayodhya. Who?|Rama/Ram/Shri Ram",
   "One eye · ravens · Asgard. Who?|Odin",
   "Golden touch · king · Phrygia. Who?|Midas"
  ],
  "O": [
   "Order Vishnu's avatars.|Matsya, Kurma, Varaha, Narasimha",
   "Order these Ramayana events.|Exile, Abduction of Sita, Bridge to Lanka, Defeat of Ravana",
   "Order these Mahabharata events.|Dice game, Forest exile, Year in disguise, Kurukshetra war",
   "Order these Greek generations.|Uranus, Cronus, Zeus, Apollo",
   "Order the four yugas.|Satya, Treta, Dvapara, Kali"
  ]
 },
 "Personalities": {
  "T": [
   "Who was the first person in space?|Yuri Gagarin|Alan Shepard|John Glenn|Neil Armstrong",
   "Who founded the Red Cross movement?|Henry Dunant|Florence Nightingale|Clara Barton|Alfred Nobel",
   "Who was the first woman Prime Minister in the world?|Sirimavo Bandaranaike|Indira Gandhi|Golda Meir|Margaret Thatcher",
   "Who chaired the drafting committee of India's Constitution?|B. R. Ambedkar|Rajendra Prasad|Nehru|Sardar Patel",
   "Who won Nobel Prizes in both Chemistry and Peace?|Linus Pauling|Marie Curie|John Bardeen|Frederick Sanger"
  ],
  "V": [
   "Florence_Nightingale|In which war did this nurse become famous?|Crimean War|Boer War|First World War|American Civil War",
   "Martin_Luther_King_Jr.|Which speech is this leader famous for?|I Have a Dream|Tryst with Destiny|The Gettysburg Address|Blood, Toil, Tears and Sweat",
   "Frida_Kahlo|Which country was this artist from?|Mexico|Spain|Cuba|Peru",
   "Srinivasa_Ramanujan|Which Cambridge mathematician brought him to England?|G. H. Hardy|Bertrand Russell|Alan Turing|Isaac Barrow",
   "Amelia_Earhart|Which ocean did this aviator vanish over?|Pacific|Atlantic|Indian|Arctic"
  ],
  "P": [
   "Mahatma_Gandhi|Name this leader.|Mahatma Gandhi/Gandhi/Gandhiji",
   "Nelson_Mandela|Name this leader.|Nelson Mandela",
   "Abraham_Lincoln|Name this president.|Abraham Lincoln",
   "Swami_Vivekananda|Name this monk.|Swami Vivekananda",
   "Mother_Teresa|Name this humanitarian.|Mother Teresa/Teresa"
  ],
  "C": [
   "Dynamite · Swedish · prizes. Who?|Alfred Nobel",
   "Apple · Pixar · black turtleneck. Who?|Steve Jobs",
   "Lamp · phonograph · Menlo Park. Who?|Thomas Edison",
   "Boxing · Manipur · six world titles. Who?|Mary Kom",
   "Sprinter · \"Flying Sikh\" · Rome 1960. Who?|Milkha Singh"
  ],
  "O": [
   "Order these people by birth.|Newton, Lincoln, Gandhi, Mandela",
   "Order these Indian Prime Ministers.|Jawaharlal Nehru, Lal Bahadur Shastri, Indira Gandhi, Morarji Desai",
   "Order these US presidents.|Washington, Lincoln, Roosevelt, Kennedy",
   "Order these space firsts by person.|Gagarin, Tereshkova, Armstrong, Rakesh Sharma",
   "Order these scientists by birth.|Galileo, Darwin, Curie, Hawking"
  ]
 }
};

Object.entries(batchThree).forEach(([genre, b]) => {
    const tag = (level, i) => `${genre}-${level}-${i + 1}`;
    const photo = wiki => ({ type: "image", wiki });

    quizzes[genre].medium = [
        ...b.T.map((r, i) => buildQuestion(r, tag("medium", i), "text")),
        ...b.V.map((r, i) => {
            const cut = r.indexOf("|");
            return { ...buildQuestion(r.slice(cut + 1), tag("visual", i), "image"), media: photo(r.slice(0, cut)) };
        })
    ];

    quizzes[genre].hard = [
        ...b.P.map((r, i) => {
            const [wiki, question, names] = r.split("|");
            return { id: tag("photo", i), type: "name the picture", input: "type",
                     question, accept: names.split("/"), media: photo(wiki) };
        }),
        ...b.C.map((r, i) => {
            const [question, names] = r.split("|");
            return { id: tag("clue", i), type: "connect the clues", input: "type",
                     question, accept: names.split("/") };
        }),
        ...b.O.map((r, i) => {
            const [question, list] = r.split("|");
            const correct = list.split(", ");
            const items = [...correct];
            while (items.join() === correct.join()) items.sort(() => Math.random() - 0.5);
            return { id: tag("order", i), type: "put in order", input: "order", question, items, correct };
        })
    ];
});
