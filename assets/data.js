/* Web3Forms access key: form submissions are emailed to the site owner. Empty = not set up yet. */
window.FORM_KEY = "6fd47c03-a55a-491c-83a4-a62cd1d1dbad";
/* Doon Dekho — content.
   Every photo has a key (e.g. "bazaar").
   TO USE YOUR OWN PHOTO: save it as images/<key>.jpg (e.g. images/bazaar.jpg)
   and add the key to LOCAL_PHOTOS below, e.g. ["bazaar","momos"].
   Keys not listed here load the free Unsplash photo instead. */
window.LOCAL_PHOTOS = [];

window.PHOTOS = {
  /* free photos from Wikimedia Commons: src = image, credit/lic/link = required attribution */
  "w-pacific": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Pacific_Mall%2C_Dehradun.jpg/1280px-Pacific_Mall%2C_Dehradun.jpg", "mw": 5464, "h": 34, "credit": "Pacificgroup21", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:Pacific_Mall,_Dehradun.jpg"},
  "w-asan": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Asan_Barrage_%28June_2017%29.jpg/1280px-Asan_Barrage_%28June_2017%29.jpg", "mw": 4096, "h": 34, "credit": "Sagarpcgupta", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:Asan_Barrage_(June_2017).jpg"},
  "w-kalsi": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/0051823_Major_rock_edict_of_Asoka%2C_Kalsi_Uttarakhand_299.jpg/1280px-0051823_Major_rock_edict_of_Asoka%2C_Kalsi_Uttarakhand_299.jpg", "mw": 4451, "h": 34, "credit": "Ms Sarah Welch", "lic": "CC0", "link": "https://commons.wikimedia.org/wiki/File:0051823_Major_rock_edict_of_Asoka,_Kalsi_Uttarakhand_299.jpg"},
  "w-jabarkhet": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Bandarpunch_from_Second_Jabarkhet_%285284637786%29.jpg/1280px-Bandarpunch_from_Second_Jabarkhet_%285284637786%29.jpg", "mw": 3818, "h": 34, "credit": "Paul Hamilton", "lic": "CC BY-SA 2.0", "link": "https://commons.wikimedia.org/wiki/File:Bandarpunch_from_Second_Jabarkhet_(5284637786).jpg"},
  "w-oilmuseum": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Subir_Raha_Oil_Museum_Front.jpg/1280px-Subir_Raha_Oil_Museum_Front.jpg", "mw": 3592, "h": 34, "credit": "Subir Raha Oil Museum", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:Subir_Raha_Oil_Museum_Front.jpg"},
  "w-ima": {"src": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Indian_Military_Academy%2C_Dehradun%2C_Uttrakhand%2C_India.jpg", "mw": 960, "h": 34, "credit": "Srinath G M", "lic": "CC BY-SA 3.0", "link": "https://commons.wikimedia.org/wiki/File:Indian_Military_Academy,_Dehradun,_Uttrakhand,_India.jpg"},
  "w-wii": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Wildlife_institute_of_India_Board.jpg/1280px-Wildlife_institute_of_India_Board.jpg", "mw": 4000, "h": 34, "credit": "Gannu03", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:Wildlife_institute_of_India_Board.jpg"},
  "w-gehu": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/GEHU_Dehradun_Campus.jpg/1280px-GEHU_Dehradun_Campus.jpg", "mw": 1800, "h": 34, "credit": "GEHU", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:GEHU_Dehradun_Campus.jpg"},
  "w-mussoorie-road": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/View_from_Dehradun_mussoorie_road.jpg/1280px-View_from_Dehradun_mussoorie_road.jpg", "mw": 4000, "h": 34, "credit": "ArmouredCyborg", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:View_from_Dehradun_mussoorie_road.jpg"},
  "w-fri": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Forest_Research_Institute_in_Dehradun_54.jpg/1280px-Forest_Research_Institute_in_Dehradun_54.jpg", "mw": 4000, "h": 30, "credit": "DesiBoy101", "lic": "CC BY 4.0", "link": "https://commons.wikimedia.org/wiki/File:Forest_Research_Institute_in_Dehradun_54.jpg"},
  "w-mindrolling": {"src": "https://upload.wikimedia.org/wikipedia/commons/6/64/View_of_stupas_Mindrolling_monastery_Dehradun.jpg", "mw": 1280, "h": 40, "credit": "Prashanthns", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:View_of_stupas_Mindrolling_monastery_Dehradun.jpg"},
  "w-robbers": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Amazing_view_of_Robber_Cave_Dehradun_Uttarakhand_India.jpg/1280px-Amazing_view_of_Robber_Cave_Dehradun_Uttarakhand_India.jpg", "mw": 1920, "h": 30, "credit": "Daniel Romanson", "lic": "CC0", "link": "https://commons.wikimedia.org/wiki/File:Amazing_view_of_Robber_Cave_Dehradun_Uttarakhand_India.jpg"},
  "w-paltan": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Paltan_Bazaar_-_Dehradun_%285274608071%29.jpg/1280px-Paltan_Bazaar_-_Dehradun_%285274608071%29.jpg", "mw": 3791, "h": 340, "credit": "Paul Hamilton", "lic": "CC BY-SA 2.0", "link": "https://commons.wikimedia.org/wiki/File:Paltan_Bazaar_-_Dehradun_(5274608071).jpg"},
  "w-paltan2": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Paltan_Bazar_Dehradun_05.jpg/1280px-Paltan_Bazar_Dehradun_05.jpg", "mw": 4160, "h": 20, "credit": "ArmouredCyborg", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:Paltan_Bazar_Dehradun_05.jpg"},
  "w-maldevta": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Song_River_Maldevta_Dehradun.jpg/1280px-Song_River_Maldevta_Dehradun.jpg", "mw": 4000, "h": 160, "credit": "Leo Ashford", "lic": "CC BY 4.0", "link": "https://commons.wikimedia.org/wiki/File:Song_River_Maldevta_Dehradun.jpg"},
  "w-darbar": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Brother_Balaun%27s_Gate%2C_Guru_Ram_Rai_Darbar%2C_Dehradun.jpg/1280px-Brother_Balaun%27s_Gate%2C_Guru_Ram_Rai_Darbar%2C_Dehradun.jpg", "mw": 3960, "h": 25, "credit": "Kuldeepburjbhalaike", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:Brother_Balaun%27s_Gate,_Guru_Ram_Rai_Darbar,_Dehradun.jpg"},
  "w-khalanga": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Anglo_Nepali_war.jpg/1280px-Anglo_Nepali_war.jpg", "mw": 4160, "h": 120, "credit": "Rajeshbahuguna.in", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:Anglo_Nepali_war.jpg"},
  "w-zoo": {"src": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Malsi_deer_park_dehradun_zoo.png", "mw": 1208, "h": 100, "credit": "Dbudakoti", "lic": "CC0", "link": "https://commons.wikimedia.org/wiki/File:Malsi_deer_park_dehradun_zoo.png"},
  "w-clock": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/The_Dehradun_Clock_Tower.jpg/1280px-The_Dehradun_Clock_Tower.jpg", "mw": 3808, "h": 220, "credit": "Aditya Oberai", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:The_Dehradun_Clock_Tower.jpg"},
  "w-tapkeshwar": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Shiv_tapkeshwar_temple.jpg/1280px-Shiv_tapkeshwar_temple.jpg", "mw": 4608, "h": 45, "credit": "Jassimehra", "lic": "CC BY-SA 3.0", "link": "https://commons.wikimedia.org/wiki/File:Shiv_tapkeshwar_temple.jpg"},
  "w-sahastradhara": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Ropeway_sahastradhara.jpg/1280px-Ropeway_sahastradhara.jpg", "mw": 8192, "h": 170, "credit": "Krishnav25", "lic": "CC0", "link": "https://commons.wikimedia.org/wiki/File:Ropeway_sahastradhara.jpg"},
  "w-doonu": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Playground_at_Doon_University%2C_Uttarakhand.jpg/1280px-Playground_at_Doon_University%2C_Uttarakhand.jpg", "mw": 2048, "h": 30, "credit": "YoloSCIS", "lic": "CC0", "link": "https://commons.wikimedia.org/wiki/File:Playground_at_Doon_University,_Uttarakhand.jpg"},
  "w-geu": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Aerial_view_of_graphic_era_university.jpg/1280px-Aerial_view_of_graphic_era_university.jpg", "mw": 4074, "h": 110, "credit": "Ujjwalpachori94", "lic": "CC BY-SA 3.0", "link": "https://commons.wikimedia.org/wiki/File:Aerial_view_of_graphic_era_university.jpg"},
  "w-dit": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/DIT_University_Administrative_Block.jpg/1280px-DIT_University_Administrative_Block.jpg", "mw": 3264, "h": 200, "credit": "DIT University", "lic": "CC BY-SA 3.0", "link": "https://commons.wikimedia.org/wiki/File:DIT_University_Administrative_Block.jpg"},
  "w-wihg": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Wadia_institute_of_geology.jpg/1280px-Wadia_institute_of_geology.jpg", "mw": 3456, "h": 20, "credit": "Kranshz", "lic": "CC BY-SA 3.0", "link": "https://commons.wikimedia.org/wiki/File:Wadia_institute_of_geology.jpg"},
  "w-ignfa": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Indira_Gandhi_National_Forest_Academy%2C_Dehradun.jpg/1280px-Indira_Gandhi_National_Forest_Academy%2C_Dehradun.jpg", "mw": 2118, "h": 200, "credit": "Soumya Gupta2706", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:Indira_Gandhi_National_Forest_Academy,_Dehradun.jpg"},
  "w-mussoorie-dusk": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Himalayas_at_dusk_from_Mussoorie%2C_Uttarakhand.jpg/1280px-Himalayas_at_dusk_from_Mussoorie%2C_Uttarakhand.jpg", "mw": 2688, "h": 25, "credit": "Nagesh Kamath", "lic": "CC BY-SA 2.0", "link": "https://commons.wikimedia.org/wiki/File:Himalayas_at_dusk_from_Mussoorie,_Uttarakhand.jpg"},
  "w-mussoorie-mall": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Mussoorie_view_from_Mall_road_07.JPG/1280px-Mussoorie_view_from_Mall_road_07.JPG", "mw": 4608, "h": 200, "credit": "Harshanh", "lic": "CC BY-SA 3.0", "link": "https://commons.wikimedia.org/wiki/File:Mussoorie_view_from_Mall_road_07.JPG"},
  "w-plumcake": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Plum_cake_08_ies.jpg/1280px-Plum_cake_08_ies.jpg", "mw": 2048, "h": 20, "credit": "Frank Vincentz", "lic": "CC BY-SA 3.0", "link": "https://commons.wikimedia.org/wiki/File:Plum_cake_08_ies.jpg"},
  "w-doonschool": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/The_Main_Gate_of_The_Doon_School.jpg/1280px-The_Main_Gate_of_The_Doon_School.jpg", "mw": 4640, "h": 220, "credit": "Aditya Oberai", "lic": "CC BY-SA 4.0", "link": "https://commons.wikimedia.org/wiki/File:The_Main_Gate_of_The_Doon_School.jpg"},
  "hero-valley":    {u:"1660791601899-f79f14cc427d", h:140},
  "hero-forest":    {u:"1705512569253-522db79bc19e", h:120},
  "hero-cafe":      {u:"1511081692775-05d0f180a065", h:30},
  "hero-market":    {u:"1770129157442-5f080cacf11c", h:20},
  "valley-hills":   {u:"1660791601872-2dffd57dfac9", h:110},
  "fri":            {u:"1757494792285-c7032f9918eb", h:15},
  "clock-tower":    {u:"1695722099520-564bb36a3a6b", h:25},
  "river":          {u:"1705512569253-522db79bc19e", h:160},
  "sahastradhara":  {u:"1606586593596-5308e16d0a48", h:170},
  "mountain":       {u:"1585032317668-2da731001cf3", h:100},
  "aerial":         {u:"1625973937402-2a4d12bff645", h:210},
  "ropeway":        {u:"1584900364818-b43aad8115d2", h:130},
  "rajpur-road":    {u:"1590351742170-8737ea2e8ce8", h:60},
  "monastery":      {u:"1620930989106-fe34819a9b96", h:35},
  "horses":         {u:"1682423168768-3a7b9d103ab7", h:90},
  "forest":         {u:"1587977308714-359924162d27", h:120},
  "corridor":       {u:"1550918873-fa384ac606e6", h:220},
  "momos":          {u:"1647999019630-dabe1a837693", h:28},
  "momos-2":        {u:"1738608084602-f9543952188e", h:18},
  "food-stall":     {u:"1611854064186-d8dccbccb031", h:8},
  "street-cook":    {u:"1552912470-ee2e96439539", h:12},
  "bazaar":         {u:"1770129157442-5f080cacf11c", h:340},
  "cafe-bulbs":     {u:"1511081692775-05d0f180a065", h:32},
  "cafe-plants":    {u:"1776703808255-42a98f22547f", h:70},
  "cafe-latte":     {u:"1542372147193-a7aca54189cd", h:26},
  "cafe-signs":     {u:"1501339847302-ac426a4a7cbb", h:200},
  "cafe-benches":   {u:"1758945185175-3d54780cd8d0", h:45},
  "cafe-reading":   {u:"1535688391459-479d308104f8", h:300},
  "bakery":         {u:"1568254183919-78a4f43a2877", h:36},
  "rusk":           {u:"1558961363-fa8fdf82db35", h:30},
  "bread":          {u:"1599819055803-717bba43890f", h:34},
  "chai":           {u:"1573784540576-21ddeff9479b", h:22},
  "rice":           {u:"1568347355280-d33fdf77d42a", h:48},
  "honey":          {u:"1587049352851-8d4e89133924", h:40},
  "honey-2":        {u:"1613548058193-1cd24c1bebcf", h:44},
  "cups":           {u:"1560228022-f1a3298022e9", h:200},
  "barber":         {u:"1503951914875-452162b0f3f1", h:25},
  "barbershop":     {u:"1781455793310-8427c96454c7", h:30},
  "salon":          {u:"1634449571010-02389ed0f9b0", h:330},
  "salon-2":        {u:"1761839256791-6a93f89fb8b0", h:300},
  "dog":            {u:"1552053831-71594a27632d", h:45},
  "dog-2":          {u:"1534361960057-19889db9621e", h:100},
  "corgi":          {u:"1772606270537-6eb199b55aed", h:50},
  "yoga":           {u:"1518611012118-696072aa579a", h:160},
  "gym":            {u:"1554284126-aa88f22d8b74", h:220},
  "run":            {u:"1607962837359-5e7e89f86776", h:120},
  "hotel-room":     {u:"1702255489644-392758161f1f", h:30},
  "bedroom":        {u:"1765464184843-105e144bd54b", h:40},
  "cabin":          {u:"1595368062392-a189a24c0cf8", h:200},
  "tailor":         {u:"1633655442356-ab2dbc69c772", h:20},
  "sewing":         {u:"1536867520774-5b4f2628a69b", h:210}
};

window.HERO_SLIDES = [
  {img:"hero-valley", cap:"The Doon Valley", sub:"Between the Shivaliks and the Himalaya"},
  {img:"w-robbers", cap:"Robber’s Cave", sub:"Guchhupani · 8 km from the city"},
  {img:"hero-cafe",   cap:"Rajpur Road", sub:"Cafés, bakeries and old bungalows"},
  {img:"w-paltan2", cap:"Paltan Bazaar", sub:"The old market after dark"}
];

window.AREAS = ["Rajpur Road","Paltan Bazaar","Clock Tower","Chakrata Road","Sahastradhara Road","Dalanwala","Clement Town","Mussoorie Road","Selaqui"];
window.CATS = {cafe:"Cafés",street:"Street food",shop:"Shopping",place:"Places",school:"Schools",gem:"Hidden gems"};

window.PLACES = [
 {id:1,s:"bakeries",n:"Ellora’s Melting Moments",c:"cafe",a:"Rajpur Road",p:"₹₹",img:"bakery",f:1,d:"A decades-old Dehradun bakery, loved for its rusks, cheese straws and plum cake. Locals carry boxes of it to relatives across the country.",best:"Morning",tip:"Buy the rusks to take home and the cheese straws to eat right away."},
 {id:2,s:"restaurants",n:"Kalsang Friends Corner",c:"cafe",a:"Rajpur Road",p:"₹₹",img:"momos-2",d:"Tibetan kitchen serving thukpa, thenthuk, shapta and steamed momos. Busy on weekend evenings.",best:"Dinner",tip:"Order the thenthuk on a cold evening."},
 {id:5,s:"markets",n:"Paltan Bazaar",c:"shop",a:"Paltan Bazaar",p:"₹",img:"w-paltan",d:"The old market that runs down from the Clock Tower: woollens, spices, basmati, shoes and plenty of bargaining.",best:"Late afternoon",tip:"Park outside and walk in. The lanes are narrow."},
 {id:9,s:"attractions",n:"Forest Research Institute",aka:"FRI",seo:"FRI Dehradun: Timings and Entry Fee 2026",km:"about 7 km from the Clock Tower",hours:"Two visitor sessions: 10 am to 1:30 pm and 1:30 to 5 pm",fee:"₹100 per Indian visitor per session; the museums are ₹150 extra for Indian adults (rates from 25 May 2026)",checked:"5 Nov 2026",src:[["FRI visitor circular, reported by Dehradun Wants (29 May 2026)", "https://www.dehradunwants.com/new-on-dehradunwants/fri-dehradun-reopens-for-tourists-after-4-months-entry-fees-increased-new-security-rules-in-place"], ["FRI visitor guide citing the circular (Oct 2026)", "https://www.starfishhomestays.com/blog/fri-dehradun-visitor-guide"], ["Forest Research Institute, Wikipedia", "https://en.wikipedia.org/wiki/Forest_Research_Institute_(India)"]],c:"place",a:"Chakrata Road",p:"Entry fee",img:"w-fri",f:1,d:"A grand colonial-era building set in a huge forest campus, with museums on forestry and wood. One of the city’s most photographed landmarks.",best:"Morning",tip:"Give yourself two hours. The campus is bigger than it looks."},
 {id:10,s:"spiritual",n:"Mindrolling Monastery",aka:"Buddha Temple",seo:"Mindrolling Monastery (Buddha Temple), Dehradun",km:"about 10 km south of the city centre, near ISBT",hours:"Winter: about 9 am to 12 noon and 1:30 to 6 pm. Summer: about 8 am to 12 noon and 2 to 7 pm",fee:"Free",checked:"7 Dec 2026",src:[["Holidify, Mindrolling Monastery", "https://www.holidify.com/places/dehradun/mindrolling-monastery-sightseeing-1702.html"], ["Incredible India, Mindrolling Monastery", "https://www.incredibleindia.gov.in/en/uttarakhand/dehradun/mindrolling-monastery"], ["Wikipedia, Mindrolling Monastery", "https://en.wikipedia.org/wiki/Mindroling_Monastery"]],c:"place",a:"Clement Town",p:"Free",img:"w-mindrolling",d:"A tall stupa, prayer halls and quiet gardens in Clement Town, with a small Tibetan market outside. The monastery was re-established here in 1965, and the Great Stupa opened in 2002.",best:"Late afternoon",tip:"It closes for a break around midday, so go after 1:30 pm in winter. Dress modestly and follow the photo signs inside the shrine rooms."},
 {id:11,s:"nature",n:"Sahastradhara",aka:"Sahasradhara",seo:"Sahastradhara Dehradun: Distance, Ropeway and Tips",km:"about 14 km from the city",fee:"Free to see the springs and falls; the ropeway and amusement rides charge separately",checked:"5 Nov 2026",src:[["Dehradun Nagar Nigam", "https://nndehradun.uk.gov.in/?p=8217"], ["Holidify, picnic spots in Dehradun", "https://www.holidify.com/pages/picnic-spots-in-dehradun-809.html"]],c:"place",a:"Sahastradhara Road",p:"Free",img:"w-sahastradhara",d:"Sulphur springs, caves and a ropeway, about 14 km from the city centre.",best:"Before noon",tip:"Wear footwear that can get wet."},
 {id:15,s:"markets",n:"Clement Town Tibetan market",seo:"Clement Town Tibetan Market, Dehradun: What to Buy",c:"shop",a:"Clement Town",p:"₹",img:"cafe-benches",d:"Prayer flags, singing bowls, incense and small cafés near the monastery.",best:"Evening",tip:"Pair it with a monastery visit."},

 /* public places added from research, Oct 2026 — descriptions are original; check details before adding timings or fees */
 {id:16,s:"nature",n:"Shikhar Falls",seo:"Shikhar Falls Dehradun: How to Reach and Best Time",km:"about 13 km from the city, via Rajpur",hours:"Daylight hours; there's no gate",fee:"Free",checked:"7 Dec 2026",src:[["Holidify, Shikhar Falls", "https://holidify.com/places/dehradun/shikhar-falls-sightseeing-1258993.html"], ["Travel in Devbhoomi, Shikhar Falls trek", "https://travelindevbhoomi.in/2021/06/13/shikhar-falls-trek-dehradun"]],c:"place",a:"Kairwan Gaon, Rajpur",p:"Free",img:"forest",d:"A small waterfall in the forest above Rajpur, reached by a walk of about 1 km from Kairwan village in Rajpur. The water comes down a tributary of the Rispana river. Quiet on weekdays and at its best after the monsoon.",best:"After monsoon, in the morning",tip:"Wear shoes with grip. The last stretch of the path can be slippery."},
 {id:17,s:"nature",n:"Maldevta",km:"about 13 km from the Clock Tower",checked:"9 Nov 2026",src:[["Uttarakhand Guide, Maldevta","https://uttarakhandguide.com/?p=9193"],["Travel in Devbhoomi, Maldevta canal walk","https://travelindevbhoomi.in/2021/04/17/maldevta-kalanga-canal-walk"]],seo:"Maldevta Dehradun: How to Reach, Best Time and Tips",c:"place",a:"Maldevta Road",p:"Public place",img:"w-maldevta",d:"A riverside valley east of the city where families come for picnics, river walks and the drive through farmland and hills.",best:"Winter afternoons",tip:"Go on a weekday and carry your own snacks and water."},
 {id:18,s:"nature",n:"Jharipani Falls",c:"place",a:"Jharipani, Mussoorie road",p:"Public place",img:"mountain",d:"A waterfall on the old road up to Mussoorie, reached by a short walk down from Jharipani. A good stop on a slow drive up the hills.",best:"Monsoon and autumn",tip:"Combine it with a stop at Jharipani's roadside tea stalls."},
 {id:19,s:"nature",n:"Mossy Falls",c:"place",a:"Barlowganj, Mussoorie road",p:"Public place",img:"sahastradhara",d:"A shaded forest waterfall near Barlowganj, named for the moss on the surrounding rocks. Cool even in summer.",best:"Summer mornings",tip:"The walk is through forest. Go with a friend and leave before dark."},
 {id:20,s:"spiritual",n:"Prakasheshwar Mahadev Temple",aka:"Shiv Mandir, Mussoorie Road",seo:"Prakasheshwar Mahadev Temple (Shiv Mandir), Mussoorie Road",fee:"Free. The temple doesn't accept donations",checked:"7 Dec 2026",src:[["Thrillophilia, Shiv Mandir Mussoorie Road", "https://thrillophilia.com/attractions/shiv-mandir"], ["Yatradham, Prakasheshwar Mahadev Temple", "https://temple.yatradham.org/temple/prakasheshwar-mahadev-temple"]],c:"place",a:"Mussoorie Road, near Kuthal Gate",p:"Free",img:"monastery",d:"A Shiva temple on the road up to Mussoorie, near Kuthal Gate, and a popular stop for travellers heading into the hills. It's known for a crystal Shivling and for not accepting any donations, so there's no donation box and no prasad stalls.",best:"Morning",tip:"Stop on your way up to Mussoorie, when traffic is lighter."},
 {id:21,s:"spiritual",n:"Santala Devi Temple",c:"place",a:"Purkal Gaon",p:"Public place",img:"mountain",d:"A hilltop temple to the west of the city, reached by an uphill walk with views back over the valley.",best:"Early morning",tip:"Carry water for the climb and dress for the weather on the hill."},
 {id:22,s:"spiritual",n:"Chandrabani Temple",c:"place",a:"Chandrabani",p:"Public place",img:"forest",d:"A temple set in the green, forested hills on the southern edge of Dehradun, away from the city noise.",best:"Morning",tip:"Pair it with a drive along the Chandrabani forest road."},
 {id:23,s:"spiritual",n:"Darbar Sahib (Jhanda Sahib)",c:"place",a:"Jhanda Mohalla",p:"Public place",img:"w-darbar",d:"The historic darbar of Guru Ram Rai in the old city, closely tied to the founding of Dehradun. Its yearly Jhanda Mela draws large crowds.",best:"Evening",tip:"Dress modestly and cover your head inside the complex."},
 {id:24,s:"attractions",n:"Ghanta Ghar (Clock Tower)",seo:"Ghanta Ghar Dehradun (Clock Tower): Directions and Parking",aka:"Clock Tower, Ghantaghar",sdesc:"Ghanta Ghar, Dehradun's Clock Tower, where Rajpur Road meets Paltan Bazaar. Google Maps directions, where to park and the best time to go.",c:"place",a:"Clock Tower",p:"Public place",img:"w-clock",d:"The city's best-known landmark, where Rajpur Road, Paltan Bazaar and the old city meet. Everything in Dehradun is measured from here.",best:"Evening lights",tip:"Park away from the chowk and walk in. Traffic is heavy all day."},
 {id:25,s:"attractions",n:"Khalanga War Memorial",seo:"Khalanga War Memorial, Nalapani, Dehradun",c:"place",a:"Nalapani, Sahastradhara Road",p:"Public place",img:"w-khalanga",d:"A memorial to the 1814 battle of Nalapani between Gorkha and British forces, set in the hills above the Sahastradhara road.",best:"Morning",tip:"Read about the battle before you go, it makes the visit far more interesting."},
 {id:26,s:"attractions",n:"Dehradun Zoo",aka:"Malsi Deer Park",seo:"Dehradun Zoo (Malsi Deer Park): Timings, Closed Day, Tips",km:"about 10 km from the city, on the Mussoorie road",hours:"About 10 am to 5 pm, Tuesday to Sunday. Closed on Mondays",fee:"A small entry ticket for adults and a lower one for children. Published rates differ between sources, so check at the counter. The aquarium, cactus garden and zip line are ticketed separately, and parking is paid",checked:"7 Dec 2026",src:[["Trawell, Malsi Deer Park timings", "https://www.trawell.in/uttarakhand/dehradun/malsi-deer-park"], ["Tour My India, Malsi Deer Park", "https://www.tourmyindia.com/states/uttarakhand/malsi-deer-park-dehradun.html"], ["Holidify, Dehradun Zoo", "https://www.holidify.com/places/dehradun/malsi-deer-park-sightseeing-1701.html"]],c:"place",a:"Malsi, Mussoorie Road",p:"Entry fee",img:"w-zoo",d:"A green zoo and nature park at Malsi on the Mussoorie road, with shaded walks and animal enclosures. Easy with children.",best:"Weekday morning",tip:"It's shut on Mondays, so don't plan a Monday trip. Pets aren't allowed inside, and the separate aquarium and zip line tickets are sold at the gate."},
{id:171,s:"malls",n:"Pacific Mall",c:"place",a:"Rajpur Road",p:"Free entry",img:"w-pacific",d:"Dehradun's best-known mall, on Rajpur Road, with a PVR multiplex, a food court and branded stores. Busy on weekend evenings.",best:"Weekday afternoon",checked:"5 Nov 2026",src:[["Holidify, malls in Dehradun", "https://holidify.com/pages/malls-in-dehradun-1930.html"], ["District, PVR Pacific Mall Rajpur Road", "https://www.district.in/movies/pvr-pacific-mall-main-rajpur-road-dehradun-in-dehradun-CD1023497"]],sourced:1,public:1},
{id:172,s:"malls",n:"Crossroads Mall",c:"place",a:"Old Survey Road, Karanpur",p:"Free entry",img:"aerial",d:"A compact mall at 1 Old Survey Road with a multiplex, a food court, a gaming zone and a kids' play area.",hours:"Generally 11 am to 11 pm",checked:"5 Nov 2026",src:[["Housing.com, Crossroads Mall", "https://housing.com/news/crossroads-mall-explore-the-best-shopping-and-entertainment-hub-in-dehradun"], ["Holidify, malls in Dehradun", "https://holidify.com/pages/malls-in-dehradun-1930.html"]],sourced:1,public:1},
{id:173,s:"parks",n:"Gandhi Park",c:"place",a:"Rajpur Road, near the Clock Tower",p:"Public park",img:"forest",d:"One of Dehradun's oldest parks, opposite Astley Hall, with walking and jogging paths, a children's play area and a small toy train.",hours:"7 am to 7 pm",best:"Early morning or evening",checked:"5 Nov 2026",src:[["Ghughuti, Gandhi Park Dehradun", "https://ghughuti.org/gandhi-park-dehradun-5-best-things-to-do-timings-how-to-reach/"]],sourced:1,public:1},
{id:174,s:"parks",n:"Anand Van",keepIndex:1,c:"place",a:"Jhajra",p:"Entry fee",img:"forest",seo:"Anand Van Dehradun: Entry Fee, Timings and Activities",d:"A 50-acre urban forest park in the Jhajra forest range with a 3 km cycling track, walking and acupressure tracks, about 82 labelled medicinal and aromatic plants, tree huts and rope activities: zip line ₹50, commando net ₹50, Burma bridge ₹40, tyre net ₹20, bamboo ladder ₹20, tree hut ₹50, or ₹150 for all. Parking is ₹20 for two-wheelers and ₹50 for cars; phone photos are free, and a camera costs ₹50 to ₹200.",tip:"Fees come from a 2020 guide and may have gone up; carry cash.",km:"about 14 km from Dehradun railway station",hours:"9:30 am to 4:30 pm",fee:"Adults ₹50, children 10 to 15 ₹20, under 10 free; activities cost extra",best:"Weekend morning",checked:"5 Nov 2026",src:[["Tour My India, Anand Van", "https://www.tourmyindia.com/blog/anand-van-dehradun/"], ["Outlook Traveller, things to do in Dehradun with kids", "https://www.outlooktraveller.com/destinations/india/8-unique-things-to-do-in-dehradun-with-kids"]],sourced:1,public:1},
{id:175,s:"parks",n:"Fun 'N' Food Kingdom",c:"place",a:"Kohlupani, Prem Nagar",p:"Ticketed",img:"river",d:"An amusement and water park on the Prem Nagar side of the city, popular for school trips and summer days out.",fee:"Listed at ₹600 for adults and ₹500 for children",checked:"5 Nov 2026",src:[["Thrillophilia, places to visit in Dehradun", "https://thrillophilia.com/destinations/dehradun/places-to-visit"], ["Thrillophilia, Fun 'N' Food Kingdom", "https://www.thrillophilia.com/attractions/fun-n-food-kingdom"]],sourced:1,public:1},
{id:176,s:"parks",n:"Fun Valley",c:"place",a:"Haridwar Road, 28th km",p:"Ticketed",img:"river",d:"A water and amusement park on the Haridwar road, about half an hour out of the city.",hours:"9 am to 6 pm",checked:"5 Nov 2026",src:[["Thrillophilia, places to visit in Dehradun", "https://thrillophilia.com/destinations/dehradun/places-to-visit"]],sourced:1,public:1},
{id:177,s:"nature",n:"Asan Conservation Reserve",c:"place",a:"Asan Barrage, Dehradun–Paonta road",p:"Public place",img:"w-asan",d:"The wetland at Asan Barrage, Uttarakhand's first Ramsar site, where migratory ducks such as ruddy shelduck arrive every winter.",best:"November to March, early morning",checked:"5 Nov 2026",src:[["WWF India, Asan Conservation Reserve", "https://www.wwfindia.org/news_facts/feature_stories/asan_conservation_reserve/"], ["The Tribune, ruddy shelduck at Asan", "https://www.tribuneindia.com/news/archive/community/more-ruddy-shelduck-arrive-at-asan-conservation-reserve-41348"]],sourced:1,public:1},
{id:178,s:"spiritual",n:"Tapovan Temple",c:"place",a:"Tapovan",p:"Free",img:"monastery",d:"A quiet temple area on the edge of the city, about 5 km from the centre, with a riverside setting.",km:"about 5 km from the city",hours:"6 am to 8 pm",fee:"No entry fee",checked:"5 Nov 2026",src:[["Thrillophilia, places to visit in Dehradun", "https://thrillophilia.com/destinations/dehradun/places-to-visit"]],sourced:1,public:1},
{id:179,s:"nature",n:"Jabarkhet Nature Reserve",c:"place",a:"Mussoorie–Dhanaulti road",p:"Entry fee",img:"w-jabarkhet",d:"A private forest reserve above Mussoorie with guided trails, wildflowers and birdlife. A good half-day trip from Dehradun.",hours:"Sunrise to sunset",fee:"Listed at ₹350 per adult",checked:"5 Nov 2026",src:[["Thrillophilia, places to visit in Dehradun", "https://thrillophilia.com/destinations/dehradun/places-to-visit"]],sourced:1,public:1},
{id:180,s:"attractions",n:"Ashoka Rock Edict, Kalsi",c:"place",a:"Kalsi, Chakrata road",p:"Free",img:"w-kalsi",d:"A boulder inscribed with Emperor Ashoka's edicts in the Brahmi script, at Kalsi near the Yamuna on the road to Chakrata.",checked:"5 Nov 2026",src:[["Trawell, Kalsi", "https://www.trawell.in/uttarakhand/dehradun/kalsi"], ["Outlook Traveller, Kalsi", "https://www.outlooktraveller.com/explore/weekend-breaks/kalsi-a-weekend-getaway-from-delhi"]],sourced:1,public:1},
{"id": 181, "s": "cafes", "n": "Rising Dough", "c": "food", "a": "Rajpur Road, opposite Meedo Plaza", "p": "₹₹", "img": "bakery", "d": "A café and bakery on Rajpur Road with a long menu, known for its cheesecake, apple pie and cappuccino at fair prices.", "best": "Weekday afternoon", "tip": "Timings change; call ahead before a special trip.", "checked": "9 Nov 2026", "src": [["TravelTriangle, cafes in Dehradun", "https://traveltriangle.com/blog/cafes-in-dehradun/"], ["UPES blog, cafes in Dehradun", "https://blog.upes.ac.in/top-seven-cafes-for-students-to-visit-in-dehradun"]], "sourced": 1, "public": 1},
{"id": 182, "s": "cafes", "n": "Eddie's Patisserie", "c": "food", "a": "Yamuna Colony, Chakrata Road", "p": "₹₹", "img": "cafe-latte", "d": "A bakery café on Chakrata Road with outdoor seating, known for hazelnut pastry, mud cake and hot chocolate brownie.", "best": "Weekday afternoon", "tip": "Listed as closed on Tuesdays; check before you go.", "checked": "9 Nov 2026", "src": [["TravelTriangle, cafes in Dehradun", "https://traveltriangle.com/blog/cafes-in-dehradun/"], ["UPES blog, cafes in Dehradun", "https://blog.upes.ac.in/top-seven-cafes-for-students-to-visit-in-dehradun"]], "sourced": 1, "public": 1},
{"id": 183, "s": "cafes", "n": "Café Razzmatazz", "c": "food", "a": "Pritam Road, Dalanwala", "p": "₹₹", "img": "cafe-plants", "d": "A café in an old bungalow near Race Course with garden seating, coffees, soups, pastas and lemon tarts.", "best": "Weekday afternoon", "tip": "Timings change; call ahead before a special trip.", "checked": "9 Nov 2026", "src": [["TravelTriangle, cafes in Dehradun", "https://traveltriangle.com/blog/cafes-in-dehradun/"], ["UPES blog, cafes in Dehradun", "https://blog.upes.ac.in/top-seven-cafes-for-students-to-visit-in-dehradun"]], "sourced": 1, "public": 1},
{"id": 184, "s": "cafes", "n": "Café Marigold", "c": "food", "a": "Shehanshahi Ashram, Old Mussoorie Road, Rajpur", "p": "₹₹", "img": "cafe-benches", "d": "A café inside the Shehanshahi Ashram grounds on Old Mussoorie Road, with outdoor seating, herbal teas and all-day breakfast.", "best": "Morning", "tip": "Timings change; call ahead before a special trip.", "checked": "9 Nov 2026", "src": [["TravelTriangle, cafes in Dehradun", "https://traveltriangle.com/blog/cafes-in-dehradun/"], ["UPES blog, cafes in Dehradun", "https://blog.upes.ac.in/top-seven-cafes-for-students-to-visit-in-dehradun"]], "sourced": 1, "public": 1},
{"id": 185, "s": "cafes", "n": "Chhaya Café", "c": "food", "a": "Birgirwali, Rajpur", "p": "₹₹", "img": "cafe-signs", "d": "A small café in Rajpur, at the top end of Rajpur Road, serving pizzas and sandwiches.", "best": "Weekday afternoon", "tip": "Timings change; call ahead before a special trip.", "checked": "9 Nov 2026", "src": [["TravelTriangle, cafes in Dehradun", "https://traveltriangle.com/blog/cafes-in-dehradun/"]], "sourced": 1, "public": 1},
{"id": 186, "s": "cafes", "n": "Eltham Bakery & Coffee House", "c": "food", "a": "Pacific Hills, Rajpur Road", "p": "₹₹", "img": "bread", "d": "A bakery and coffee house at Pacific Hills near the Mussoorie diversion, open from early morning, known for caramel pudding and biscotti.", "best": "Breakfast", "tip": "Timings change; call ahead before a special trip.", "checked": "9 Nov 2026", "src": [["TravelTriangle, cafes in Dehradun", "https://traveltriangle.com/blog/cafes-in-dehradun/"]], "sourced": 1, "public": 1},
{"id": 187, "s": "cafes", "n": "Krazy For Coffee", "c": "food", "a": "Mee Market, Garhi Cantt", "p": "₹₹", "img": "cafe-reading", "d": "A café opposite the RIMC gate in Garhi Cantt with burgers, pizzas and lattes. Handy after a visit to Tapkeshwar Temple.", "best": "Weekday afternoon", "tip": "Timings change; call ahead before a special trip.", "checked": "9 Nov 2026", "src": [["TravelTriangle, cafes in Dehradun", "https://traveltriangle.com/blog/cafes-in-dehradun/"]], "sourced": 1, "public": 1},
{"id": 188, "s": "cafes", "n": "Waffles & Crepes", "c": "food", "a": "EC Road, Dalanwala", "p": "₹₹", "img": "cafe-bulbs", "d": "A dessert café on EC Road for waffles, crepes and pancakes.", "best": "Evening", "tip": "Timings change; call ahead before a special trip.", "checked": "9 Nov 2026", "src": [["TravelTriangle, cafes in Dehradun", "https://traveltriangle.com/blog/cafes-in-dehradun/"]], "sourced": 1, "public": 1},
{"id": 189, "s": "cafes", "n": "The Mudcup Cafe", "c": "food", "a": "Rajpur Road, Kairwan Gaon", "p": "₹₹", "img": "cups", "d": "A café on upper Rajpur Road known for pancakes, cappuccino and masala chai.", "best": "Morning", "tip": "Timings change; call ahead before a special trip.", "checked": "9 Nov 2026", "src": [["TravelTriangle, cafes in Dehradun", "https://traveltriangle.com/blog/cafes-in-dehradun/"]], "sourced": 1, "public": 1},
{"id": 190, "s": "malls", "n": "Centrio Mall", "seo": "Centrio Mall, Vijay Colony, Dehradun", "c": "place", "a": "Rabindranath Tagore Marg, Vijay Colony", "p": "Free entry", "img": "aerial", "d": "A mall near the Cantonment area with a PVR multiplex on the top floor, a food court and branded fashion stores.", "best": "Weekday afternoon", "checked": "9 Nov 2026", "src": [["Jaypee Hotels, malls in Dehradun", "https://www.jaypeehotels.com/blog/malls-in-dehradun-for-shopping-food-entertainment-and-more"], ["District, PVR Centrio", "https://www.district.in/movies/pvr-centrio-unison-mall-dehradun-in-dehradun-CD1023496"]], "sourced": 1, "public": 1},
{"id": 191, "s": "malls", "n": "Mall of Dehradun", "c": "place", "a": "Mohkampur Khurd, Haridwar Road", "p": "Free entry", "img": "aerial", "d": "Uttarakhand's largest mall, opened by Pacific Group in June 2024 on Haridwar Road, with a PVR INOX multiplex, a hotel on site and a food court that gives space to Uttarakhand food.", "best": "Weekday afternoon", "tip": "It is on the Haridwar Road side of the city, so allow extra time from Rajpur Road.", "checked": "9 Nov 2026", "src": [["Construction World, Uttarakhand's largest mall opens", "https://constructionworld.in/policy-updates-and-economic-news/uttarakhands-largest-mall-opens-in-dehradun/56583"], ["District, PVR Mall of Dehradun", "https://www.district.in/movies/pvr-mall-of-dehradun-in-dehradun-CD1040152"]], "sourced": 1, "public": 1},
{"id": 192, "s": "hotels", "n": "Four Banyans Spirit and Nature Resort", "c": "place", "a": "Seraki, Maldevta", "p": "₹₹₹", "img": "cabin", "d": "A nature resort with tents on the banks of the Song river at Maldevta, with meditation sessions and village walks and cycling nearby.", "best": "October to March", "tip": "Book ahead for weekends.", "checked": "9 Nov 2026", "src": [["TravelTriangle, Sahastradhara resorts", "https://traveltriangle.com/blog/sahastradhara-resorts/"]], "sourced": 1, "public": 1},
{"id": 193, "s": "hotels", "n": "River Song Resort", "c": "place", "a": "Bandawali, Sahastradhara", "p": "₹₹", "img": "cabin", "d": "Cottages near Sahastradhara with an in-house restaurant, indoor games and a bonfire area.", "best": "October to March", "checked": "9 Nov 2026", "src": [["TravelTriangle, Sahastradhara resorts", "https://traveltriangle.com/blog/sahastradhara-resorts/"]], "sourced": 1, "public": 1},
{"id": 194, "s": "nature", "n": "Dhanaulti", "seo": "Dhanaulti from Dehradun: Distance, Snow Season and Tips", "c": "place", "a": "Mussoorie–Chamba road", "p": "Public place", "img": "mountain", "km": "about 59 km from Dehradun", "d": "A small hill station at about 2,286 m, 24 km beyond Mussoorie, with the Amber and Dhara eco parks and Surkanda Devi temple nearby. One of the nearest places to Dehradun that gets snow in winter.", "best": "December to February for snow", "tip": "After fresh snow the road can close for hours; check local news before you drive.", "checked": "9 Nov 2026", "src": [["Wikipedia, Dhanaulti", "https://en.wikipedia.org/wiki/Dhanaulti"], ["Holidify, hill stations near Dehradun", "https://holidify.com/collections/hill-stations-near-dehradun"]], "sourced": 1, "public": 1},
{"id": 195, "s": "nature", "n": "Kanatal", "seo": "Kanatal from Dehradun: Distance, Snow and Camping", "c": "place", "a": "Chamba–Mussoorie road", "p": "Public place", "img": "forest", "km": "about 78 km from Dehradun", "d": "A hilltop village on the Chamba–Mussoorie road, 38 km past Mussoorie, known for camping. Heavy winter snow often blocks the roads here.", "best": "October to February", "checked": "9 Nov 2026", "src": [["Wikipedia, Kanatal", "https://en.wikipedia.org/wiki/Kanatal"]], "sourced": 1, "public": 1},
{"id": 196, "s": "nature", "n": "Chakrata", "seo": "Chakrata from Dehradun: Distance, Snow and Places to See", "c": "place", "a": "via Kalsi", "p": "Public place", "img": "valley-hills", "km": "about 89 km from Dehradun", "d": "A cantonment hill town north-west of Dehradun, reached via Kalsi, known for Tiger Falls, Deoban and the Budher caves. It gets snow in winter.", "best": "December to February for snow", "tip": "It is an Army cantonment; carry ID and follow the signboards.", "checked": "9 Nov 2026", "src": [["Holidify, hill stations near Dehradun", "https://holidify.com/collections/hill-stations-near-dehradun"], ["Tribune, Chakrata and Dhanaulti get snow", "https://www.tribuneindia.com/news/archive/features/chakrata-dhanaulti-areas-get-snow-697450"]], "sourced": 1, "public": 1},
{"id": 198, "s": "attractions", "n": "Rashtrapati Niketan", "keepIndex": 1, "c": "place", "a": "Rajpur Road", "p": "Book online", "img": "forest", "aka": "President's Retreat, Rashtrapati Ashiana", "seo": "Rashtrapati Niketan Dehradun: Timings, Booking, What to See", "hours": "10 am to 5 pm, closed Mondays", "d": "The President's 21-acre retreat on Rajpur Road, used as a summer camp for the Governor General's Bodyguard from 1838 and a Presidential Retreat since 1976. Open to the public since July 2025, with guided tours of the heritage building, the stables and horses of the President's Bodyguard, lily and rockery ponds, a rose garden, a cafeteria and a souvenir shop.", "best": "October to March", "tip": "Book on the Rashtrapati Bhavan visit website before you go.", "checked": "10 Nov 2026", "src": [["Rashtrapati Bhavan visit booking", "https://visit.rashtrapatibhavan.gov.in/visit/rashtrapati-niketan-dehradun/zY"], ["President of India press release, June 2025", "https://presidentofindia.nic.in/press_releases/president-india-graces-opening-rashtrapati-tapovan-and-rashtrapati-niketan-public"]], "sourced": 1, "public": 1},
{"id": 199, "s": "nature", "n": "Rashtrapati Tapovan", "c": "place", "a": "Rajpur Road", "p": "Public place", "img": "forest", "seo": "Rashtrapati Tapovan Dehradun: Forest Walk on Rajpur Road", "d": "A 19-acre forest estate of the President on Rajpur Road, open to the public since June 2025. It has natural bamboo groves and native woodland, with 117 plant species, 52 butterfly species and 41 bird species recorded.", "best": "Early morning for birds and butterflies", "tip": "Timings and entry rules aren't published widely; check the Rashtrapati Bhavan visit site first.", "checked": "10 Nov 2026", "src": [["President of India press release, June 2025", "https://presidentofindia.nic.in/press_releases/president-india-graces-opening-rashtrapati-tapovan-and-rashtrapati-niketan-public"]], "sourced": 1, "public": 1},
{"id": 200, "s": "parks", "n": "MDDA Park", "c": "place", "a": "Kairwan Gaon, Rajpur Road", "p": "₹10 entry", "img": "aerial", "aka": "Rajpur Park", "km": "about 11 km from the railway station", "hours": "10 am to 9 pm", "fee": "₹10 per person", "d": "A park run by the development authority at Kairwan Gaon on upper Rajpur Road, with mountain views, fountains that are lit after sunset and a small aquarium.", "best": "Evening, for the fountains", "checked": "10 Nov 2026", "src": [["Trawell, MDDA Park", "https://trawell.in/uttarakhand/dehradun/mdda-park"]], "sourced": 1, "public": 1},
{"id": 201, "s": "attractions", "n": "Zonal Anthropological Museum", "c": "place", "a": "near FRI, Chakrata Road (NH-72)", "p": "Public place", "img": "w-fri", "hours": "10 am to 1 pm and 2 to 5 pm; closed Sundays, second Saturdays and public holidays", "d": "A museum set up in 1971 by the Anthropological Survey of India, about 500 m from FRI. Its displays cover human origins and the customs of the early people of the Himalayan foothills.", "best": "Weekday, combined with FRI", "checked": "10 Nov 2026", "src": [["Trawell, Zonal Anthropological Museum", "https://www.trawell.in/uttarakhand/dehradun/zonal-anthropological-museum"]], "sourced": 1, "public": 1},
{"id": 202, "s": "spiritual", "n": "Ramakrishna Ashrama", "seo": "Ramakrishna Ashrama, Rajpur Road, Dehradun", "c": "place", "a": "168/169 Rajpur Road, Kishanpur", "p": "Public place", "img": "monastery", "aka": "Ramakrishna Mission Ashrama", "d": "A Ramakrishna Mission ashrama at Kishanpur, started as a retreat in 1916 and part of the Belur Math order since 1934. Swami Vivekananda visited Dehradun in 1890 and 1897. The ashrama also runs the Vivekananda Netralaya eye hospital.", "best": "Morning", "tip": "Office hours are 10 am to 4 pm, Monday to Saturday. Phone 0135 273 4355.", "checked": "10 Nov 2026", "src": [["Ramakrishna Ashrama Dehradun, history", "https://dehradun.rkmm.org/history"]], "sourced": 1, "public": 1},
 {id:27,s:"attractions",n:"Subir Raha Oil Museum",c:"place",a:"Kaulagarh",p:"Public place",img:"w-oilmuseum",d:"A museum at ONGC on the story of oil and gas exploration in India. Unusual, and good for curious students.",best:"Weekday",tip:"Confirm visiting hours by phone before you go."},
 {id:28,s:"markets",n:"Indira Market",seo:"Indira Market Dehradun: Shops, Parking and Directions",aka:"Indra Market",sdesc:"Indira Market (Indra Market), by the Clock Tower: clothes, shoes and bags at bazaar prices, where to park, the new MDDA parking complex and directions.",c:"shop",a:"Darshan Lal Chowk",p:"₹",img:"bazaar",d:"A busy central market for clothes, shoes, accessories and everyday shopping, a short walk from the Clock Tower. MDDA is rebuilding part of it as a new commercial complex with three levels of basement parking for about 1,050 cars; in February 2026 the basements of blocks C and D were finished and the upper floors were going up.",checked:"18 Nov 2026",src:[["Indian Masterminds, Indira Market redevelopment (Feb 2026)","https://indianmasterminds.com/news/pushkar-singh-dhami-dehradun-indira-market-aadhat-bazaar-tehsil-parking-187159/"]],best:"Late afternoon",tip:"Bargain politely. Prices often have room to move."},
 {id:29,s:"markets",n:"Tibetan Market, Parade Ground",c:"shop",a:"Parade Ground",p:"₹",img:"cafe-benches",d:"Rows of stalls opposite the Parade Ground selling winter jackets, woollens, bags and shoes. Busiest in the cold months.",best:"Winter",tip:"Come in October and November for the best winter stock."},
 /* businesses from research, Oct 2026 — u:1 = not yet verified (shows "Claim this listing"), g = Google place ID for exact directions */
 {"id":30,"s":"street-food","n":"Sethi's chole Katlambe","c":"food","a":"Chowk","p":"","img":"food-stall","d":"Sethi's chole Katlambe is a street food spot in Chowk, Dehradun.","u":1,"g":"ChIJOdEMh3spCTkRQGad4RYExpA"},
 {"id":31,"s":"street-food","n":"Mama Ji Katlambe Chole Wale","c":"food","a":"Paltan Bazaar","p":"","img":"street-cook","d":"A street food spot in the Paltan Bazaar area of Dehradun.","u":1,"g":"ChIJQce_iNwpCTkR_yg8ft0rc84"},
 {"id":32,"s":"street-food","n":"Sethi bun tikki","c":"food","a":"Paltan Bazaar","p":"","img":"momos","d":"Sethi bun tikki is a street food spot based in Paltan Bazaar.","u":1,"g":"ChIJO2h3cSopCTkRx4TIPjTGn64"},
 {"id":33,"s":"street-food","n":"Vicky Kashyap's Dwarka Bun Tikki","c":"food","a":"Dalanwala","p":"","img":"food-stall","d":"Vicky Kashyap's Dwarka Bun Tikki is a street food spot in Dalanwala, Dehradun.","u":1,"g":"ChIJr13wB1gpCTkRMYB57wa6TlQ"},
 {"id":34,"s":"street-food","n":"Chetan Swadisht Kachori","c":"food","a":"Khurbura Mohalla","p":"","img":"street-cook","d":"A street food spot in the Khurbura Mohalla area of Dehradun.","u":1,"g":"ChIJo8XkkOopCTkR6fk6K1otkVs"},
 {"id":35,"s":"street-food","n":"Ratan Lal Khasta Chole","c":"food","a":"Paltan Bazaar","p":"","img":"momos","d":"Ratan Lal Khasta Chole is a street food spot based in Paltan Bazaar.","u":1,"g":"ChIJe5mWSsApCTkR8gVc2uxvQBU"},
 {"id":36,"s":"cafes","n":"Slake Cafe","c":"food","a":"Kishanpur","p":"","img":"cafe-bulbs","d":"Slake Cafe is a café in Kishanpur, Dehradun.","u":1,"g":"ChIJsdE-5A3XCDkRJ8dbtk0_M40"},
 {"id":37,"s":"cafes","n":"AMA Cafe","c":"food","a":"Kishanpur","p":"","img":"cafe-latte","d":"A café in the Kishanpur area of Dehradun.","u":1,"g":"ChIJpRiCTgHXCDkRvnVEyFeFC3o"},
 {"id":38,"s":"cafes","n":"KOI - From The House of AKIO","c":"food","a":"Kishanpur","p":"","img":"cafe-signs","d":"KOI - From The House of AKIO is a café based in Kishanpur.","u":1,"g":"ChIJBel7YrHXCDkRg_yCaxpdnaU"},
 {"id":39,"s":"cafes","n":"Café De Piccolo","c":"food","a":"Kishanpur","p":"","img":"cafe-plants","d":"Café De Piccolo is a café in Kishanpur, Dehradun.","u":1,"g":"ChIJXwhovcMpCTkRqo90YQ5U3uc"},
 {"id":40,"s":"restaurants","n":"Rumours","c":"food","a":"Jakhan","p":"","img":"momos-2","d":"A restaurant in the Jakhan area of Dehradun.","u":1,"g":"ChIJSUuydDTXCDkR46DJ7U5QVEc"},
 {"id":41,"s":"cafes","n":"Blooms café","c":"food","a":"Rajpur","p":"","img":"cafe-benches","d":"Blooms café is a café based in Rajpur.","u":1,"g":"ChIJ_7A2eMrXCDkRIYO5QKtCeGU"},
 {"id":42,"s":"bakeries","n":"Old Bakary House","c":"food","a":"Raipur","p":"","img":"bakery","d":"Old Bakary House is a bakery in Raipur, Dehradun.","u":1,"g":"ChIJeS2EJpMpCTkRrflA7iz9vpU"},
 {"id":43,"s":"bakeries","n":"Old Friends Bakers and Cafe / 100 % Eggless / Best Bakery / Customized Cakes / Cake Shop","c":"food","a":"Majra","p":"","img":"rusk","d":"A bakery in the Majra area of Dehradun.","u":1,"g":"ChIJK-7AY5grCTkRDjsPewzXZY0"},
 {"id":44,"s":"restaurants","n":"Uss Da Dhaba Premium","c":"food","a":"bakral gaon","p":"","img":"cafe-benches","d":"Uss Da Dhaba Premium is a restaurant based in bakral gaon.","u":1,"g":"ChIJmRDT-NkpCTkRAkWniazF9sw"},
 {"id":45,"s":"restaurants","n":"Dhaba Singh Darbar","c":"food","a":"Prem Nagar","p":"","img":"food-stall","d":"Dhaba Singh Darbar is a restaurant in Prem Nagar, Dehradun.","u":1,"g":"ChIJQc1lcdnVCDkRA0nOHSYwDgg"},
 {"id":46,"s":"restaurants","n":"Uss Da Dhaba","c":"food","a":"Race Course","p":"","img":"momos-2","d":"A restaurant in the Race Course area of Dehradun.","u":1,"g":"ChIJaQIHh5YpCTkRqbSa4XIu1Co"},
 {"id":47,"s":"restaurants","n":"Yellow Hills Uttarakhandi and Multi Cuisine Restaurant","c":"food","a":"Ajabpur Khurd","p":"","img":"cafe-benches","d":"Yellow Hills Uttarakhandi and Multi Cuisine Restaurant is a restaurant based in Ajabpur Khurd.","u":1,"g":"ChIJ68RhZ-gpCTkRuhY-4NrvI1M"},
 {"id":48,"s":"restaurants","n":"Asli Pappu Dhaba Dehradun","c":"food","a":"Malsi","p":"","img":"food-stall","d":"Asli Pappu Dhaba Dehradun is a restaurant in Malsi, Dehradun.","u":1,"g":"ChIJZTHebADXCDkRQIN4cps3R9A"},
 {"id":49,"s":"restaurants","n":"USS DA DHABA PREMIUM (SAHASTRDHARA)","c":"food","a":"Chironwali","p":"","img":"momos-2","d":"A restaurant in the Chironwali area of Dehradun.","u":1,"g":"ChIJeTjqlGUpCTkRrGk9dTCbGLY"},
 {"id":50,"s":"markets","n":"DAKRA BAZAAR MARKET","c":"shop","a":"Garhi Cantt","p":"","img":"bazaar","d":"DAKRA BAZAAR MARKET is a market based in Garhi Cantt.","u":1,"g":"ChIJExE5STDXCDkRNfssniDH9l8"},
 {"id":51,"s":"local-produce","n":"Pahadi Store, Dehradun","c":"shop","a":"Ballupur","p":"","img":"rice","d":"Pahadi Store, Dehradun is a shop for pahadi and local produce in Ballupur, Dehradun.","u":1,"g":"ChIJE9X46vwrCTkR1bJUNhwrdfA"},
 {"id":52,"s":"local-produce","n":"Pahadi Store, Dehradun","c":"shop","a":"Doon University Campus","p":"","img":"honey","d":"A shop for pahadi and local produce in the Doon University Campus area of Dehradun.","u":1,"g":"ChIJtYweqREpCTkRP8yRwEeikb0"},
 {"id":53,"s":"local-produce","n":"PAHADI ORGANIC HUB","c":"shop","a":"Ajabpur Khurd","p":"","img":"honey-2","d":"PAHADI ORGANIC HUB is a shop for pahadi and local produce based in Ajabpur Khurd.","u":1,"g":"ChIJU1BqRkMpCTkRJ-6HpTjeVgs"},
 {"id":54,"s":"local-produce","n":"Pahadi brothers organic","c":"shop","a":"Ajabpur Kalan","p":"","img":"rice","d":"Pahadi brothers organic is a shop for pahadi and local produce in Ajabpur Kalan, Dehradun.","u":1,"g":"ChIJXaQ2ef4pCTkR8Pnd7pPLTB4"},
 {"id":55,"s":"clothing","n":"Himalayan Weavers Dehradun","c":"shop","a":"Rajpur","p":"","img":"tailor","d":"A clothing and woollens shop in the Rajpur area of Dehradun.","u":1,"g":"ChIJHfv4es_QCDkRKCGeEo-CK14"},
 {"id":56,"s":"clothing","n":"Urvashi Wool House","c":"shop","a":"Paltan Bazaar","p":"","img":"sewing","d":"Urvashi Wool House is a clothing and woollens shop based in Paltan Bazaar.","u":1,"g":"ChIJvzaLx5QpCTkRhRyY4P7MzlY"},
 {"id":57,"s":"clothing","n":"Bareilly Wool Bhandar","c":"shop","a":"Paltan Bazaar","p":"","img":"tailor","d":"Bareilly Wool Bhandar is a clothing and woollens shop in Paltan Bazaar, Dehradun.","u":1,"g":"ChIJDVIRvZQpCTkR0UKtqSAjpuE"},
 {"id":58,"s":"clothing","n":"Tandon Wool House","c":"shop","a":"Rajender Nagar","p":"","img":"sewing","d":"A clothing and woollens shop in the Rajender Nagar area of Dehradun.","u":1,"g":"ChIJ9YxRPvkpCTkRDQJaSyvm36c"},
 {"id":59,"s":"books-gifts","n":"The English Book Depot","c":"shop","a":"Chukkuwala","p":"","img":"cafe-reading","d":"The English Book Depot is a bookshop based in Chukkuwala.","u":1,"g":"ChIJ7R86mcEpCTkRksAYIP--Ey4"},
 {"id":60,"s":"books-gifts","n":"Book World","c":"shop","a":"Karanpur","p":"","img":"cafe-reading","d":"Book World is a bookshop in Karanpur, Dehradun.","u":1,"g":"ChIJjXS8OcEpCTkRTV90mNsSCmg"},
 {"id":61,"s":"books-gifts","n":"Amar Book Depot","c":"shop","a":"Paltan Bazaar","p":"","img":"cafe-reading","d":"A bookshop in the Paltan Bazaar area of Dehradun.","u":1,"g":"ChIJtXdbUnopCTkRBJ--zBTqYgw"},
 {"id":62,"s":"books-gifts","n":"Crossword, Unison Mall, Dehradun","c":"shop","a":"Shakti Colony","p":"","img":"cafe-reading","d":"Crossword, Unison Mall, Dehradun is a bookshop based in Shakti Colony.","u":1,"g":"ChIJlxq3xO8pCTkRBeHIejBXcfI"},
 {"id":63,"s":"books-gifts","n":"Ramesh Book Depot","c":"shop","a":"Paltan Bazaar","p":"","img":"cafe-reading","d":"Ramesh Book Depot is a bookshop in Paltan Bazaar, Dehradun.","u":1,"g":"ChIJ4T7Bt5QpCTkR9AcQeOveBPw"},
 {"id":64,"s":"salons","n":"Looks Divine Unisex Salon and Academy","c":"place","a":"Laxman Chowk","p":"","img":"salon","d":"A salon in the Laxman Chowk area of Dehradun.","u":1,"g":"ChIJ_9iLJgApCTkRAxbd5Zc9BoA"},
 {"id":65,"s":"salons","n":"9 Star Unisex Salon","c":"place","a":"Indra Nagar Colony","p":"","img":"salon-2","d":"9 Star Unisex Salon is a salon based in Indra Nagar Colony.","u":1,"g":"ChIJDZq4EDQrCTkRV_3gAxwh4vM"},
 {"id":66,"s":"salons","n":"Afreen Unisex Salon","c":"place","a":"Race Course","p":"","img":"salon","d":"Afreen Unisex Salon is a salon in Race Course, Dehradun.","u":1,"g":"ChIJe03Eu7UpCTkRSEz23QpB1w8"},
 {"id":67,"s":"salons","n":"MT Unisex Salon","c":"place","a":"Dharampur","p":"","img":"salon-2","d":"A salon in the Dharampur area of Dehradun.","u":1,"g":"ChIJ6fFDGRgpCTkR1aIFVjiWUi8"},
 {"id":68,"s":"salons","n":"Colour Hair Launge Unisex Salon","c":"place","a":"Race Course","p":"","img":"salon","d":"Colour Hair Launge Unisex Salon is a salon based in Race Course.","u":1,"g":"ChIJv_g4TJkrCTkR80mDSUh0D3Y"},
 {"id":69,"s":"barbers","n":"Shaan Salon","c":"place","a":"Balliwala","p":"","img":"barber","d":"Shaan Salon is a barber shop in Balliwala, Dehradun.","u":1,"g":"ChIJQ7ailnAqCTkRX9rca2RkVLc"},
 {"id":70,"s":"barbers","n":"BOMBAY BARBER SHOP","c":"place","a":"Bhandari Bagh","p":"","img":"barbershop","d":"A barber shop in the Bhandari Bagh area of Dehradun.","u":1,"g":"ChIJT7_3bmXXCDkReHEMMqLhZSs"},
 {"id":71,"s":"barbers","n":"GENTLEMALE MEN'S SALON","c":"place","a":"Dharampur","p":"","img":"barber","d":"GENTLEMALE MEN'S SALON is a barber shop based in Dharampur.","u":1,"g":"ChIJZWbXFEIpCTkR9u9pUJA3n4g"},
 {"id":72,"s":"barbers","n":"IT'S YOUR'S SALON","c":"place","a":"Chukkuwala","p":"","img":"barbershop","d":"IT'S YOUR'S SALON is a barber shop in Chukkuwala, Dehradun.","u":1,"g":"ChIJYc4HQIIpCTkR3Hmb0J-Awe8"},
 {"id":73,"s":"spas","n":"Royal Spa & Salon || Spa In Dehradun","c":"place","a":"Dalanwala","p":"","img":"salon","d":"A spa and wellness centre in the Dalanwala area of Dehradun.","u":1,"g":"ChIJVWzNSV0pCTkRjPZ9a4QFd-M"},
 {"id":74,"s":"spas","n":"Sparsh Spa & Salon","c":"place","a":"Majra","p":"","img":"bedroom","d":"Sparsh Spa & Salon is a spa and wellness centre based in Majra.","u":1,"g":"ChIJLzd7vCMrCTkRrViZvNliJ68"},
 {"id":75,"s":"spas","n":"The Perfect Spa in Dehradun","c":"place","a":"Ajabpur Kalan","p":"","img":"salon","d":"The Perfect Spa in Dehradun is a spa and wellness centre in Ajabpur Kalan, Dehradun.","u":1,"g":"ChIJ1clggSQpCTkRrHm6RBYP8xw"},
 {"id":76,"s":"spas","n":"BLISS SPA & WELLNESS CENTRE","c":"place","a":"Race Course","p":"","img":"bedroom","d":"A spa and wellness centre in the Race Course area of Dehradun.","u":1,"g":"ChIJi4DuXHkpCTkRpqXDuhgrfrs"},
 {"id":77,"s":"makeup","n":"The Glam House by Muskan Painuly(Best makeup artist in Dehradun)","c":"place","a":"Ajabpur Khurd","p":"","img":"salon-2","d":"The Glam House by Muskan Painuly(Best makeup artist in Dehradun) is a makeup studio based in Ajabpur Khurd.","u":1,"g":"ChIJy8ytT34pCTkRO3hb-9DIiiY"},
 {"id":78,"s":"makeup","n":"Tanisha Semwal Makeup Studio & Academy","c":"place","a":"Dharampur","p":"","img":"barbershop","d":"Tanisha Semwal Makeup Studio & Academy is a makeup studio in Dharampur, Dehradun.","u":1,"g":"ChIJy4mDdgApCTkRDUYSOPIu2E4"},
 {"id":79,"s":"makeup","n":"Makeup Glam Salon & Academy","c":"place","a":"Dalanwala","p":"","img":"salon-2","d":"A makeup studio in the Dalanwala area of Dehradun.","u":1,"g":"ChIJpZACkA4rCTkRQyCOzoUd6Vs"},
 {"id":80,"s":"makeup","n":"Allure Makeup Studio","c":"place","a":"Dharampur","p":"","img":"barbershop","d":"Allure Makeup Studio is a makeup studio based in Dharampur.","u":1,"g":"ChIJH0EvDT4pCTkRRf7YGkfb2sc"},
 {"id":81,"s":"pet-shops","n":"The Pet Nation","c":"place","a":"Patel Nagar","p":"","img":"corgi","d":"The Pet Nation is a pet shop in Patel Nagar, Dehradun.","u":1,"g":"ChIJU8YSYl4rCTkRZAiJWL7VsZE"},
 {"id":82,"s":"pet-shops","n":"Bark for love pet shop and kennel dehradun uttarakhand","c":"place","a":"Ballupur","p":"","img":"dog","d":"A pet shop in the Ballupur area of Dehradun.","u":1,"g":"ChIJi4VXDa0pCTkR9mIbKBb8J5A"},
 {"id":83,"s":"pet-shops","n":"Pure and Sure Dog Kennel Dehradun","c":"place","a":"Laxman Chowk","p":"","img":"corgi","d":"Pure and Sure Dog Kennel Dehradun is a pet shop based in Laxman Chowk.","u":1,"g":"ChIJwf7ov4spCTkRJsRpznMsbWU"},
 {"id":84,"s":"pet-shops","n":"Bark N Bite Pet Shop","c":"place","a":"Khurbura Mohalla","p":"","img":"dog","d":"Bark N Bite Pet Shop is a pet shop in Khurbura Mohalla, Dehradun.","u":1,"g":"ChIJVy0Fd5IpCTkR_tWsStki8l4"},
 {"id":85,"s":"vets","n":"PetCuro Hospital & Surgery (V Care Pet Clinic)","c":"place","a":"Race Course","p":"","img":"dog-2","d":"A veterinary clinic in the Race Course area of Dehradun.","u":1,"g":"ChIJlwuFCc7XCDkR9uX1s9RihN0"},
 {"id":86,"s":"vets","n":"Alpha-Vets Pet Clinic","c":"place","a":"Kaonli","p":"","img":"dog","d":"Alpha-Vets Pet Clinic is a veterinary clinic based in Kaonli.","u":1,"g":"ChIJTc-Nq0srCTkRjLDnebX0-bg"},
 {"id":87,"s":"vets","n":"Pet Medics Veterinary Care & Diagnostic Centre","c":"place","a":"Rajender Nagar","p":"","img":"dog-2","d":"Pet Medics Veterinary Care & Diagnostic Centre is a veterinary clinic in Rajender Nagar, Dehradun.","u":1,"g":"ChIJF3jFGL4pCTkRWrl5ZJwWNy4"},
 {"id":88,"s":"vets","n":"PET+ Complete Veterinary Care & Pet Dermatology Centre","c":"place","a":"Race Course","p":"","img":"dog","d":"A veterinary clinic in the Race Course area of Dehradun.","u":1,"g":"ChIJd55_-9YpCTkRQBdSmCKuAuc"},
 {"id":89,"s":"pet-shops","n":"Oh My Pets - Pet Store","c":"place","a":"Kanwali","p":"","img":"corgi","d":"Oh My Pets - Pet Store is a pet shop based in Kanwali.","u":1,"g":"ChIJlx4LpBwrCTkRsPYEClGJIQw"},
 {"id":90,"s":"pet-grooming","n":"Happy Tails pet grooming salon","c":"place","a":"Rajender Nagar","p":"","img":"dog","d":"Happy Tails pet grooming salon is a pet grooming service in Rajender Nagar, Dehradun.","u":1,"g":"ChIJMRTQsoYrCTkRbdqj23C18-I"},
 {"id":91,"s":"pet-grooming","n":"GROOMING TALES","c":"place","a":"Danda Lakhond","p":"","img":"corgi","d":"A pet grooming service in the Danda Lakhond area of Dehradun.","u":1,"g":"ChIJibTZIG_XCDkRF8SbkoMzNng"},
 {"id":92,"s":"gyms","n":"Narsimha Gym & Fitness Dehradun","c":"place","a":"Laxman Chowk","p":"","img":"gym","d":"Narsimha Gym & Fitness Dehradun is a gym based in Laxman Chowk.","u":1,"g":"ChIJ1W3pVVspCTkR9_y0x7AVW8s"},
 {"id":93,"s":"gyms","n":"Iconic Luxury Gyms, Dehradun","c":"place","a":"Pul","p":"","img":"run","d":"Iconic Luxury Gyms, Dehradun is a gym in Pul, Dehradun.","u":1,"g":"ChIJx5bn-3gpCTkRqSADzia_T_0"},
 {"id":94,"s":"gyms","n":"BHARAT GYMS","c":"place","a":"Laxman Chowk","p":"","img":"gym","d":"A gym in the Laxman Chowk area of Dehradun.","u":1,"g":"ChIJA3aWyMwpCTkRU4ATjrycqE8"},
 {"id":95,"s":"gyms","n":"Fitness Solutions","c":"place","a":"Laxman Chowk","p":"","img":"run","d":"Fitness Solutions is a gym based in Laxman Chowk.","u":1,"g":"ChIJRab-howpCTkRelpYiVCXFzM"},
 {"id":96,"s":"yoga","n":"Soulasana Yogshala","c":"place","a":"Laxman Chowk","p":"","img":"yoga","d":"Soulasana Yogshala is a yoga studio in Laxman Chowk, Dehradun.","u":1,"g":"ChIJR_wG-yApCTkRP7RpXsM4CD4"},
 {"id":97,"s":"yoga","n":"ASHTANGA YOGA AND WELLNESS CENTER","c":"place","a":"Mohit Nagar","p":"","img":"yoga","d":"A yoga studio in the Mohit Nagar area of Dehradun.","u":1,"g":"ChIJ0Zkg5BkqCTkRH_ryerWKl3Q"},
 {"id":98,"s":"yoga","n":"Kewalya Yoga & Ayurveda Studio","c":"place","a":"Chowk","p":"","img":"yoga","d":"Kewalya Yoga & Ayurveda Studio is a yoga studio based in Chowk.","u":1,"g":"ChIJQUPps0UpCTkRGbWIoVDpnGE"},
 {"id":99,"s":"yoga","n":"IN Yoga Studio","c":"place","a":"Race Course","p":"","img":"yoga","d":"IN Yoga Studio is a yoga studio in Race Course, Dehradun.","u":1,"g":"ChIJUxMSSY0pCTkRzph4dmtq3m8"},
 {"id":100,"s":"coaching","n":"VIJAY ACADEMY DEHRADUN","c":"place","a":"Chironwali","p":"","img":"corridor","d":"A coaching institute in the Chironwali area of Dehradun.","u":1,"g":"ChIJXyQAus4pCTkR6EnD58XfNpA"},
 {"id":101,"s":"coaching","n":"Mahendra's Institute - Dehradun for Banking SSC State Exam Railway Teaching and CUET","c":"place","a":"Bhandari Bagh","p":"","img":"corridor","d":"Mahendra's Institute - Dehradun for Banking SSC State Exam Railway Teaching and CUET is a coaching institute based in Bhandari Bagh.","u":1,"g":"ChIJv83fB4glDzkRdQeud8UpiPc"},
 {"id":102,"s":"coaching","n":"TIME - A leading National Coaching for CAT in Doon","c":"place","a":"Race Course","p":"","img":"corridor","d":"TIME - A leading National Coaching for CAT in Doon is a coaching institute in Race Course, Dehradun.","u":1,"g":"ChIJN67xOcEpCTkRjWC0I-LAfmE"},
 {"id":103,"s":"coaching","n":"CHOICE COACHING INSTITUTE","c":"place","a":"Kaulagarh","p":"","img":"corridor","d":"A coaching institute in the Kaulagarh area of Dehradun.","u":1,"g":"ChIJdUNvbCTVCDkR8szrx-yUsOw"},
 {"id":104,"s":"nature","n":"Junu Waterfall","c":"place","a":"Kyar Kuli Bhatta","p":"","img":"forest","d":"Junu Waterfall is a nature spot based in Kyar Kuli Bhatta.","u":1,"g":"ChIJpdrHzErRCDkRXKoiz1KtLN4"},
 {"id":105,"s":"spiritual","n":"Shri Sanatan Dharam Mandir","c":"place","a":"Dharampur","p":"","img":"monastery","d":"Shri Sanatan Dharam Mandir is a temple in Dharampur, Dehradun.","u":1,"g":"ChIJM_Cg_qcpCTkR29vdMGg_3Pk"},
 {"id":106,"s":"spiritual","n":"Bala Sundari Mandir","c":"place","a":"Jakhan","p":"","img":"mountain","d":"A temple in the Jakhan area of Dehradun.","u":1,"g":"ChIJrzaTE9LXCDkRfvfQ86B2Igw"},
 {"id":107,"s":"nature","n":"Hidden paradise","c":"place","a":"Malsi","p":"","img":"mountain","d":"Hidden paradise is a nature spot based in Malsi.","u":1,"g":"ChIJLRd3DZDXCDkRn9X-OTmg8qU"},
 {"id":108,"s":"nature","n":"City forest Dehradun","c":"place","a":"Gujrara Mansingh","p":"","img":"river","d":"City forest Dehradun is a nature spot in Gujrara Mansingh, Dehradun.","u":1,"g":"ChIJhYPJZgDXCDkRF5wR4f1LnHU"},
 {"id":109,"s":"hotels","n":"Clarks Inn Express, Dehradun","c":"place","a":"Karanpur","p":"","img":"hotel-room","d":"A hotel in the Karanpur area of Dehradun.","u":1,"g":"ChIJ05jRVeQpCTkRwMeWWQu3VZQ"},
 {"id":110,"s":"hotels","n":"Ramada by Wyndham","c":"place","a":"Khurbura Mohalla","p":"","img":"bedroom","d":"Ramada by Wyndham is a hotel based in Khurbura Mohalla.","u":1,"g":"ChIJd-GSSfgpCTkRjsoP09V3I-U"},
 {"id":111,"s":"hotels","n":"Fairfield by Marriott Dehradun","c":"place","a":"Malsi","p":"","img":"hotel-room","d":"Fairfield by Marriott Dehradun is a hotel in Malsi, Dehradun.","u":1,"g":"ChIJG2p_WvrXCDkRO3uD4MN708w"},
 {"id":112,"s":"hotels","n":"Sterling Marbella Dehradun","c":"place","a":"Hathibarkala Salwala","p":"","img":"bedroom","d":"A hotel in the Hathibarkala Salwala area of Dehradun.","u":1,"g":"ChIJHSdwyHYpCTkRMDNCOZLJYqE"},
 {"id":113,"s":"pg-hostels","n":"Unitas Home – Girls & Boys PG/Hostel","c":"place","a":"Patthri Bagh","p":"","img":"bedroom","d":"Unitas Home – Girls & Boys PG/Hostel is a PG and hostel based in Patthri Bagh.","u":1,"g":"ChIJUbhQ1c8pCTkRyuZyIP3VW2k"},
 {"id":114,"s":"pg-hostels","n":"Vicky Singh PG HOSTEL for BOYS","c":"place","a":"Karanpur","p":"","img":"bedroom","d":"Vicky Singh PG HOSTEL for BOYS is a PG and hostel in Karanpur, Dehradun.","u":1,"g":"ChIJi0zb_p8pCTkRAOBqTS-ef8c"},
 {"id":115,"s":"pg-hostels","n":"NITIN PG / Hostel","c":"place","a":"Ballupur","p":"","img":"bedroom","d":"A PG and hostel in the Ballupur area of Dehradun.","u":1,"g":"ChIJnfJr7P8rCTkRMBkd-E7Bi6Y"},
 {"id":116,"s":"tailors","n":"Kay Sons Tailor","c":"place","a":"Paltan Bazaar","p":"","img":"tailor","d":"Kay Sons Tailor is a tailor based in Paltan Bazaar.","u":1,"g":"ChIJ_Wi25rApCTkRdntwyMRg6NM"},
 {"id":117,"s":"tailors","n":"ANU LADIES FASHION","c":"place","a":"Jhanda Mohalla","p":"","img":"sewing","d":"ANU LADIES FASHION is a tailor in Jhanda Mohalla, Dehradun.","u":1,"g":"ChIJ0Tz1Qj0rCTkRkEULRVJSIAg"},
 {"id":118,"s":"tailors","n":"VIKAS TAILORS","c":"place","a":"Patel Nagar","p":"","img":"tailor","d":"A tailor in the Patel Nagar area of Dehradun.","u":1,"g":"ChIJP_ccrcIpCTkRO3cgG16zIdI"},
 {"id":119,"s":"events","n":"Photoklicker Photography-Best Wedding and Pre Wedding Photographers in Dehradun","c":"place","a":"Race Course","p":"","img":"cafe-signs","d":"Photoklicker Photography-Best Wedding and Pre Wedding Photographers in Dehradun is a photography studio based in Race Course.","u":1,"g":"ChIJm6m_GnApCTkRZJ19YROSMgU"},
 {"id":120,"s":"events","n":"Shri Ram Wedding Photography","c":"place","a":"Kedar Puram","p":"","img":"hotel-room","d":"Shri Ram Wedding Photography is a photography studio in Kedar Puram, Dehradun.","u":1,"g":"ChIJceve7R8pCTkRg3KWTW8T6Ds"},
 {"id":121,"s":"events","n":"THE WEDDING ARCHIES by Prashant & Tejasvi","c":"place","a":"Race Course","p":"","img":"cafe-signs","d":"A photography studio in the Race Course area of Dehradun.","u":1,"g":"ChIJwxMwneopCTkR6JTqN7W9xic"},
 {"id":122,"s":"libraries","n":"Work and Study Co.","c":"place","a":"Vijay Park Extension","p":"","img":"cafe-reading","d":"Work and Study Co. is a library and study space based in Vijay Park Extension.","u":1,"g":"ChIJCX4x6lkrCTkRtk8zRcw6aMU"},
 {"id":123,"s":"libraries","n":"Eklavya Modern Library","c":"place","a":"Kaonli","p":"","img":"corridor","d":"Eklavya Modern Library is a library and study space in Kaonli, Dehradun.","u":1,"g":"ChIJLTbtI8UrCTkR0PPP_QrP0Ss"},
 {"id":124,"s":"libraries","n":"Lakshya Library","c":"place","a":"Kaonli","p":"","img":"cafe-reading","d":"A library and study space in the Kaonli area of Dehradun.","u":1,"g":"ChIJkWngNjcrCTkReGz8eteIGyA"},
 /* education — t = institution type, gov = government-run, est = year founded, web = official website. Checked Oct 2026. */
 {"id":125,"s":"universities","n":"Doon University","c":"edu","a":"Kedarpur","p":"","img":"w-doonu","d":"Undergraduate, postgraduate and doctoral programmes across sciences, social sciences, management, languages and more.","t":"State university · Government","gov":1,"est":"2005","web":"https://www.doonuniversity.org","g":"ChIJKwehvzkpCTkRq4o-P68U9DY"},
 {"id":126,"s":"universities","n":"Veer Madho Singh Bhandari Uttarakhand Technical University","c":"edu","a":"Sudhowala, Chakrata Road","p":"","img":"fri","d":"The state’s technical university, which affiliates engineering, pharmacy and management colleges across Uttarakhand.","t":"State technical university · Government","gov":1,"web":"https://uktech.ac.in"},
 {"id":127,"s":"universities","n":"HNB Uttarakhand Medical Education University","c":"edu","a":"Dehradun","p":"","img":"corridor","d":"The state university for medical, nursing and paramedical education in Uttarakhand.","t":"State medical university · Government","gov":1,"est":"2014"},
 {"id":128,"s":"universities","n":"Uttarakhand Ayurved University","c":"edu","a":"Harrawala","p":"","img":"fri","d":"Programmes in Ayurveda, yoga and allied health sciences.","t":"State university · Government","gov":1,"est":"2009"},
 {"id":129,"s":"universities","n":"Forest Research Institute (Deemed University)","c":"edu","a":"Chakrata Road","p":"","img":"w-fri","d":"Postgraduate and doctoral programmes in forestry, environment and related sciences, on the historic FRI campus. Deemed university status since 1991.","t":"Deemed university · Government","gov":1,"est":"1906"},
 {"id":130,"s":"universities","n":"Graphic Era (Deemed to be University)","c":"edu","a":"Bell Road, Clement Town","p":"","img":"w-geu","d":"Engineering, computer applications, management, sciences and more. Deemed university status since 2008.","t":"Deemed university · Private","gov":0,"est":"1993","web":"https://www.geu.ac.in"},
 {"id":131,"s":"universities","n":"Swami Rama Himalayan University","c":"edu","a":"Jolly Grant","p":"","img":"corridor","d":"Medical, nursing, engineering, management and allied health programmes. Deemed university status since 2007.","t":"Deemed university · Private","gov":0,"est":"1989"},
 {"id":132,"s":"universities","n":"UPES","c":"edu","a":"Bidholi, Prem Nagar","p":"","img":"fri","d":"Engineering, computer science, law, business, design, health sciences and more.","t":"Private university","gov":0,"est":"2003","web":"https://www.upes.ac.in","g":"ChIJNRd8DYnUCDkRPI4jTDKu0yI"},
 {"id":133,"s":"universities","n":"Graphic Era Hill University","c":"edu","a":"Clement Town","p":"","img":"w-gehu","d":"Engineering, management, computer applications, sciences and humanities.","t":"Private university","gov":0,"web":"https://www.gehu.ac.in","g":"ChIJ88zAP8orCTkR7tskjN4AmdE"},
 {"id":134,"s":"universities","n":"Uttaranchal University","c":"edu","a":"Prem Nagar","p":"","img":"fri","d":"Law, engineering, management, pharmacy, agriculture and more.","t":"Private university","gov":0,"est":"2013","web":"https://uudoon.in","g":"ChIJt-8EImHVCDkRcXKwVx4x714"},
 {"id":135,"s":"universities","n":"DIT University","c":"edu","a":"Mussoorie Diversion Road","p":"","img":"w-dit","d":"Engineering, architecture, computing, management and sciences.","t":"Private university","gov":0,"est":"2013","web":"https://www.dituniversity.edu.in","g":"ChIJpSjxAwbXCDkRhHl5x_m4mzU"},
 {"id":136,"s":"universities","n":"The ICFAI University, Dehradun","c":"edu","a":"Selaqui","p":"","img":"fri","d":"Law, management, technology and other programmes.","t":"Private university","gov":0,"est":"2003","g":"ChIJn5DQmdopCTkRcVYnBNqPaU4"},
 {"id":137,"s":"universities","n":"IMS Unison University","c":"edu","a":"Mussoorie Diversion Road","p":"","img":"corridor","d":"Management, law, mass communication, hospitality and more.","t":"Private university","gov":0,"est":"2013","g":"ChIJm6wROA_XCDkRTXKqRzqZNPk"},
 {"id":138,"s":"universities","n":"Shri Guru Ram Rai University","c":"edu","a":"Patel Nagar","p":"","img":"fri","d":"Medical and health sciences, nursing, sciences, humanities, commerce and more.","t":"Private university","gov":0,"est":"2017","g":"ChIJm4Crlf4rCTkRHbZITTV13HI"},
 {"id":139,"s":"universities","n":"Dev Bhoomi Uttarakhand University","c":"edu","a":"Manduwala, Chakrata Road","p":"","img":"corridor","d":"Engineering, management, pharmacy, hospitality and more.","t":"Private university","gov":0,"g":"ChIJq5KkMKLVCDkRWZEc_cZQgkE"},
 {"id":140,"s":"universities","n":"Jigyasa University (formerly Himgiri Zee University)","c":"edu","a":"Sherpur, Chakrata Road","p":"","img":"fri","d":"Undergraduate and postgraduate programmes across several streams.","t":"Private university","gov":0,"est":"2003","g":"ChIJhVADqHwqDzkR1nXPUfR94Kk"},
 {"id":141,"s":"universities","n":"Tulas University","c":"edu","a":"Dhoolkot, Chakrata Road","p":"","img":"corridor","d":"Engineering, management, computer applications and more.","t":"Private university","gov":0,"g":"ChIJdYJTdPopCTkR4x1pjEJXtzw"},
 {"id":142,"s":"universities","n":"Shivalik University","c":"edu","a":"Sherpur, Shimla Bypass Road","p":"","img":"fri","d":"Undergraduate and postgraduate programmes.","t":"Private university","gov":0,"g":"ChIJe6awlXAqDzkRmWLive9ULww"},
 {"id":143,"s":"colleges","n":"D.A.V. (P.G.) College","c":"edu","a":"Karanpur","p":"","img":"fri","d":"One of Dehradun’s oldest and largest degree colleges, offering undergraduate and postgraduate courses in arts, science and commerce.","t":"Government-aided college","gov":1,"web":"http://davpgcollege.in/","g":"ChIJsa3P18gpCTkRGYZEHhQ8mvU"},
 {"id":144,"s":"colleges","n":"D.B.S. (P.G.) College","c":"edu","a":"Karanpur Road","p":"","img":"corridor","d":"Undergraduate and postgraduate courses in arts, science and commerce.","t":"Government-aided college","gov":1,"web":"https://dbscollegedehradun.in","g":"ChIJt1etwcspCTkR7MPGs167M8Y"},
 {"id":145,"s":"colleges","n":"M.K.P. (P.G.) College","c":"edu","a":"New Road, Race Course","p":"","img":"fri","d":"A women’s college offering undergraduate and postgraduate courses.","t":"Government-aided women’s college","gov":1,"web":"https://mkpcollege.in","g":"ChIJM_KiL74pCTkRD3-LhuOjpxc"},
 {"id":146,"s":"colleges","n":"SGRR University, Pathribagh Campus","c":"edu","a":"Patthri Bagh","p":"","img":"corridor","d":"Campus of Shri Guru Ram Rai University offering undergraduate and postgraduate courses.","t":"University campus · Private","gov":0,"g":"ChIJ4Ywhjm0pCTkRGlsESf6le9U"},
 {"id":147,"s":"colleges","n":"D.D. College","c":"edu","a":"Garhi Cantt","p":"","img":"fri","d":"Undergraduate courses.","t":"Private college","gov":0,"g":"ChIJBUXAdI_VCDkREHE4YaJM7EM"},
 {"id":148,"s":"medical","n":"Government Doon Medical College","c":"edu","a":"Patel Nagar","p":"","img":"corridor","d":"The state government medical college in Dehradun, with the Doon Hospital as its teaching hospital.","t":"Government medical college","gov":1},
 {"id":149,"s":"medical","n":"Himalayan Institute of Medical Sciences","c":"edu","a":"Jolly Grant","p":"","img":"corridor","d":"Medical college and hospital of Swami Rama Himalayan University.","t":"Private medical college","gov":0},
 {"id":150,"s":"medical","n":"SGRR Institute of Medical & Health Sciences","c":"edu","a":"Patel Nagar","p":"","img":"corridor","d":"Medical college attached to Shri Mahant Indiresh Hospital and Shri Guru Ram Rai University.","t":"Private medical college","gov":0},
 {"id":151,"s":"engineering","n":"Government Polytechnic, Dehradun","c":"edu","a":"Dehradun","p":"","img":"fri","d":"Diploma programmes in engineering and technology.","t":"Government polytechnic","gov":1},
 {"id":152,"s":"engineering","n":"Institute of Technology & Management (ITM)","c":"edu","a":"Chakrata Road","p":"","img":"corridor","d":"Technology, management and computer application courses.","t":"Private college","gov":0,"g":"ChIJI1YwaPApCTkRh52lkH5dBE4"},
 {"id":153,"s":"engineering","n":"JB Institute of Technology (JBIT)","c":"edu","a":"Shankarpur, Chakrata Road","p":"","img":"fri","d":"Engineering, management and allied courses.","t":"Private engineering college","gov":0,"g":"ChIJTWS4-XkpDzkRANanUmwMGXU"},
 {"id":154,"s":"engineering","n":"Doon College of Management and Technology","c":"edu","a":"Nehru Colony","p":"","img":"corridor","d":"Management and technology courses.","t":"Private college","gov":0,"g":"ChIJnb2-YQI7CTkRu1WYkgi1Vmc"},
 {"id":155,"s":"engineering","n":"HIT Dehradun","c":"edu","a":"Haridwar Road, Nehru Colony","p":"","img":"fri","d":"Management, hotel management, BBA, BCA, IT and allied courses.","t":"Private college","gov":0,"g":"ChIJMWAR2qYpCTkR43ypJD4Qx-Y"},
 {"id": 156, "s": "institutes", "n": "Indian Military Academy", "keepIndex": 1, "c": "edu", "a": "Prem Nagar, Chakrata Road", "p": "", "img": "w-ima", "d": "The Indian Army's officer training academy, founded in 1932 on the former Railway College campus. Its main building, Chetwode Hall, is named after Field Marshal Sir Philip Chetwode, who opened the academy. The campus has a museum and a war memorial, but entry needs special permission; the public is let in on GC day, the cadets' graduation day.", "t": "Government · Indian Army", "gov": 1, "est": "1932", "aka": "IMA, Chetwode Hall", "seo": "Indian Military Academy Dehradun: Can You Visit IMA?", "km": "about 7 km from the railway station", "best": "Passing-out parade season", "tip": "Don't stop or take photos at the gates; it is a military area.", "checked": "10 Nov 2026", "src": [["Trawell, IMA and Chetwode Hall", "https://trawell.in/uttarakhand/dehradun/indian-military-academy-chetwode-hall"]], "sourced": 1, "public": 1},
 {"id":157,"s":"institutes","n":"Wildlife Institute of India","c":"edu","a":"Chandrabani","p":"","img":"w-wii","d":"National institute for wildlife research, training and conservation.","t":"Government research institute","gov":1,"web":"https://wii.gov.in"},
 {"id":158,"s":"institutes","n":"Wadia Institute of Himalayan Geology","c":"edu","a":"General Mahadeo Singh Road","p":"","img":"w-wihg","d":"National institute for research on the geology of the Himalaya.","t":"Government research institute","gov":1},
 {"id":159,"s":"institutes","n":"CSIR–Indian Institute of Petroleum","c":"edu","a":"Mohkampur, Haridwar Road","p":"","img":"fri","d":"National laboratory for petroleum and energy research.","t":"Government research institute · CSIR","gov":1},
 {"id":160,"s":"institutes","n":"Indian Institute of Remote Sensing","c":"edu","a":"Kalidas Road","p":"","img":"forest","d":"ISRO’s institute for training and research in remote sensing and geospatial technology.","t":"Government institute · ISRO","gov":1,"web":"https://www.iirs.gov.in"},
 {"id":161,"s":"institutes","n":"Indira Gandhi National Forest Academy","c":"edu","a":"New Forest, Chakrata Road","p":"","img":"w-ignfa","d":"Training academy for officers of the Indian Forest Service.","t":"Government training academy","gov":1},
 {"id": 162, "s": "street-food", "n": "Tandon Snacks", "c": "food", "a": "Rajpur", "p": "₹₹", "img": "momos", "d": "A small, much-talked-about momo shop in Rajpur market at the top of Rajpur Road. Momos are made fresh and weekend evenings mean a wait. Evenings only; listed as closed on Tuesdays.", "u": 1, "g": "ChIJmTWtn57XCDkRsjC1Mbg7b3g"},
 {"id": 163, "s": "street-food", "n": "Nanu's Fast Food", "c": "food", "a": "Rajpur", "p": "₹", "img": "momos-2", "d": "An evening momo counter a few doors from Tandon's in Rajpur market. It often runs out, so go early. Listed as closed on Tuesdays.", "u": 1, "g": "ChIJ2TtZFVXXCDkRLikN8Lren-w"},
 {"id": 164, "s": "restaurants", "n": "Lhasa Tibet Kitchen", "c": "food", "a": "Rajpur Road", "p": "₹₹", "img": "momos", "d": "A sit-down Tibetan kitchen on Rajpur Road for momos, thukpa and noodles, with a second branch in Kulhan on the Sahastradhara side. Open from late morning to late night.", "u": 1, "g": "ChIJ3XXkZcTXCDkRc_Kc64iIywo"},
 {"id": 165, "s": "street-food", "n": "Hungry Eye", "c": "food", "a": "Garhi Cantt", "p": "₹₹", "img": "momos-2", "d": "A small momo place near the Garhi Cantt chowk, known for jhol momo. Dishes sell out by early evening, so regulars order ahead. Listed as closed on Tuesdays.", "u": 1, "g": "ChIJ3_NqfHPXCDkR5KVbn0ZGUfw"},
 {"id": 166, "s": "street-food", "n": "Wok This Way", "c": "food", "a": "Garhi Cantt", "p": "₹₹", "img": "momos", "d": "A tiny momo and noodle place on Shaheed Durgamal Road, opposite Uttarakhand Gramin Bank. Closes early, so think late lunch or tea time. Listed as closed on Sundays.", "u": 1, "g": "ChIJffh_UgbWCDkR0fVI-vw76nU"},
 {"id": 167, "s": "street-food", "n": "Negi Fast Food", "c": "food", "a": "Clement Town", "p": "₹", "img": "food-stall", "d": "A daytime momo shop in Lane 1C on Buddha Temple Road, near Mindrolling Monastery. Fresh momos and quick service; shuts by early evening.", "u": 1, "g": "ChIJR2t7v6UrCTkReeVTdU-F6Kk"},
 {"id": 168, "s": "street-food", "n": "Choeden Restaurant and Fast Food", "c": "food", "a": "Subhash Nagar", "p": "₹", "img": "momos-2", "d": "A small Tibetan place at Char Khamba on the Clement Town side, with momos and shapale. Short menu and very little seating. Listed as closed on Sundays.", "u": 1, "g": "ChIJNVFdVQIrCTkRDlN7AQnMgco"},
 {"id": 169, "s": "street-food", "n": "8 Momoz", "c": "food", "a": "GMS Road", "p": "₹₹", "img": "momos", "d": "An evening momo place in Ophir Tower on GMS Road, with a long menu that also covers rolls, chaap and snacks. Popular with students living around GMS Road and Ballupur.", "u": 1, "g": "ChIJt-vIbX0rCTkRfWS8VVYarIs"},
 {"id": 170, "s": "street-food", "n": "Mama Momo", "c": "food", "a": "Vasant Vihar", "p": "₹₹", "img": "food-stall", "d": "A neighbourhood momo shop in Indra Nagar Colony, Vasant Vihar, serving steamed and jhol momos plus chowmein. Limited seating; busy in the evenings.", "u": 1, "g": "ChIJO_04-BUqCTkRAtLu5eFzkw0"}
];

window.GEMS = [
 {n:"Robber’s Cave",aka:"Guchhupani or Gucchupani",seo:"Robber's Cave (Guchhupani) Dehradun: Timings and Tips",hours:"About 7 am to 6 pm",fee:"About ₹35 per person, cash. Parking about ₹20 for a two-wheeler and ₹30 for a car",checked:"7 Dec 2026",src:[["Outlook Traveller, Robbers Cave", "https://www.outlooktraveller.com/destinations/india/why-robbers-cave-is-one-of-the-best-places-to-visit-in-dehradun"], ["Trawell, Robber's Cave", "https://www.trawell.in/uttarakhand/dehradun/robbers-cave-gachhupani"], ["Holidify, picnic spots in Dehradun", "https://www.holidify.com/pages/picnic-spots-in-dehradun-809.html"]],alt:"Guchhupani · 8 km",img:"w-robbers",d:"A narrow river gorge where the stream vanishes underground and returns. Walk it barefoot.",best:"8 am",tip:"Arrive early. The tea stalls at the entrance open around nine.",post:"robbers-cave-guide"},
 {n:"Tapkeshwar Temple",alt:"Garhi Cantt · cave shrine",img:"w-tapkeshwar",aka:"Tapkeshwar Mahadev",hours:"About 6 am to 7 pm (open day and night in Shravan)",checked:"9 Nov 2026",fee:"Free",km:"about 6.5 km from the city",src:[["Wikipedia, Tapkeshwar Temple","https://en.wikipedia.org/wiki/Tapkeshwar_Temple"], ["Dehradun Nagar Nigam, Tapkeshwar Temple","https://nndehradun.uk.gov.in/places-centres/tapkeshwar-temple/"]],d:"Water drips onto the Shivling inside a cave by the river.",best:"Morning",tip:"Visit on a weekday to avoid queues."},
 {n:"Lachhiwala",alt:"22 km · forest pools",img:"mountain",d:"Shallow forest pools and sal trees, best for a quiet weekday picnic.",best:"Weekday",tip:"Carry your own food and take your trash back."},
 {n:"Mussoorie road views",alt:"Up to 2,000 m",img:"w-mussoorie-road",d:"The drive up past Kolhukhet for the clearest views over the valley.",best:"Winter morning",tip:"Clear skies after rain give the best views."},
 {n:"Malsi foothills",alt:"700 m · deer park",img:"w-zoo",d:"Gentle slopes and shaded walks on the way to Mussoorie.",best:"Afternoon",tip:"Stop at a roadside Maggi point on the way back."}
];

window.HOODS = [
 {n:"Rajpur Road",d:"Cafés, bakeries and old bungalows",img:"rajpur-road"},
 {n:"Paltan Bazaar",d:"The old market and street food",img:"w-paltan2"},
 {n:"Clock Tower",d:"The heart of the city",img:"w-clock"},
 {n:"Sahastradhara Road",d:"Rivers, springs and Maggi points",img:"sahastradhara"},
 {n:"Clement Town",d:"Monastery and Tibetan quarter",img:"aerial"}
];

window.SCHOOLS = [
 {n:"The Doon School",img:"w-doonschool",a:"Chakrata Road",board:"IB / ISC",type:"Boarding",g:"Boys",d:"Founded in 1935 on the Chandbagh estate."},
 {n:"Welham Girls’ School",a:"Dalanwala",board:"ICSE / ISC",type:"Boarding",g:"Girls",d:"One of India’s best-known girls’ boarding schools."},
 {n:"Welham Boys’ School",a:"Dalanwala",board:"CBSE",type:"Boarding",g:"Boys",d:"Boarding school in central Dehradun."},
 {n:"Selaqui International School",a:"Selaqui",board:"CBSE",type:"Boarding",g:"Co-ed",d:"Large residential campus west of the city."},
 {n:"St. Joseph’s Academy",a:"Rajpur Road",board:"ICSE / ISC",type:"Day",g:"Boys",d:"Long-established day school on Rajpur Road."},
 {n:"Rashtriya Indian Military College (RIMC)",a:"Garhi Cantt",board:"CBSE",type:"Boarding",g:"Boys",d:"Founded in 1922, run by the Ministry of Defence; prepares cadets for the armed forces."},
 {n:"The Asian School",a:"Vasant Vihar",board:"CBSE",type:"Day & boarding",g:"Co-ed",est:2000,d:"A co-educational CBSE school at Asian Acres in Vasant Vihar, with both day and boarding places, founded in 2000.",checked:"5 Nov 2026",src:[["Careers360, top 10 schools in Dehradun", "https://school.careers360.com/articles/top-10-schools-in-dehradun"], ["Uniapply, best schools in Dehradun", "https://www.uniapply.com/blog/?p=2580"]]},
 {n:"Ecole Globale International Girls’ School",a:"Horawala, near Sahaspur",board:"CBSE / Cambridge",type:"Day & boarding",g:"Girls",est:2012,d:"A girls’ day-cum-boarding school at Horawala near Sahaspur, offering both CBSE and Cambridge (CAIE) curricula. Founded in 2012.",checked:"5 Nov 2026",src:[["Careers360, top 10 schools in Dehradun", "https://school.careers360.com/articles/top-10-schools-in-dehradun"]],sourced:1,public:1},
 {n:"The Indian Public School",a:"Rajawala, via Prem Nagar",board:"CBSE",type:"Boarding",g:"Co-ed",est:2001,d:"A co-educational CBSE boarding school at Mrityunjay Dham, Rajawala, reached via Prem Nagar. Founded in 2001.",checked:"5 Nov 2026",src:[["Careers360, top 10 schools in Dehradun", "https://school.careers360.com/articles/top-10-schools-in-dehradun"]],sourced:1,public:1},
 {n:"Him Jyoti School",a:"Gujrada, Sahastradhara Road",board:"CBSE",type:"Boarding",g:"Girls",est:2005,d:"A CBSE boarding school for girls at the 7 km milestone on Sahastradhara Road, Gujrada. Founded in 2005.",checked:"5 Nov 2026",src:[["Careers360, top 10 schools in Dehradun", "https://school.careers360.com/articles/top-10-schools-in-dehradun"]],sourced:1,public:1},
 {n:"Vantage Hall Girls’ Residential School",a:"Doonga",type:"Boarding",g:"Girls",est:2014,d:"A girls’ residential school on the Yellow Brick Road at Doonga, on the western edge of Dehradun. Founded in 2014.",checked:"5 Nov 2026",src:[["Careers360, top 10 schools in Dehradun", "https://school.careers360.com/articles/top-10-schools-in-dehradun"]],sourced:1,public:1},
 {n:"Doon International School, Riverside Campus",seo:"Doon International School, Riverside Campus, Dehradun",a:"Pondha",board:"CBSE / Cambridge",type:"Day & boarding",g:"Co-ed",est:2015,d:"The Riverside campus of Doon International School at Pondha: co-educational, day-cum-boarding, CBSE and Cambridge. Founded in 2015.",checked:"5 Nov 2026",src:[["Careers360, top 10 schools in Dehradun", "https://school.careers360.com/articles/top-10-schools-in-dehradun"]],sourced:1,public:1},
 {n:"Delhi Public School, Dehradun",a:"Kalagaon, Sahastradhara Road",type:"Day",g:"Co-ed",est:2008,d:"The Dehradun branch of Delhi Public School, a co-educational school at Kalagaon off Sahastradhara Road, opened in 2008.",checked:"5 Nov 2026",src:[["Careers360, top 10 schools in Dehradun", "https://school.careers360.com/articles/top-10-schools-in-dehradun"]],sourced:1,public:1},
 {n:"Army Public School, Clement Town",a:"Clement Town",board:"CBSE",type:"Day",g:"Co-ed",est:1980,d:"A co-educational CBSE school in the Clement Town cantonment, run for the families of army personnel and others. Founded in 1980.",checked:"5 Nov 2026",src:[["Careers360, top 10 schools in Dehradun", "https://school.careers360.com/articles/top-10-schools-in-dehradun"]],sourced:1,public:1},
 {n:"Oak Grove School",a:"Jharipani",board:"CBSE",type:"Day & boarding",g:"Co-ed",est:1888,d:"One of the oldest schools in the Doon area, on the hillside at Jharipani below Mussoorie. CBSE, day and boarding, founded in 1888.",checked:"5 Nov 2026",src:[["Uniapply, best schools in Dehradun", "https://www.uniapply.com/blog/?p=2580"]],sourced:1,public:1},
 {n:"Woodstock School",a:"Landour, Mussoorie",board:"IB",type:"Boarding",g:"Co-ed",est:1854,d:"An international co-educational boarding school at Landour above Mussoorie, teaching the IB. Founded in 1854.",checked:"5 Nov 2026",src:[["Uniapply, best schools in Dehradun", "https://www.uniapply.com/blog/?p=2580"]],sourced:1,public:1},
 {n:"The Doon Global School",a:"Jhajra, Chakrata Road",board:"CBSE",type:"Day & boarding",g:"Co-ed",d:"A co-educational CBSE school at Jhajra on the Chakrata road, with day and boarding places.",checked:"5 Nov 2026",src:[["Uniapply, best schools in Dehradun", "https://www.uniapply.com/blog/?p=2580"]],sourced:1,public:1},
 {n:"Convent of Jesus and Mary, Waverley",a:"Waverley, Mussoorie",type:"Day & boarding",g:"Girls",est:1845,d:"A historic girls’ school at Waverley in Mussoorie with day and residential places, founded in 1845.",checked:"5 Nov 2026",src:[["Careers360, top 10 schools in Dehradun", "https://school.careers360.com/articles/top-10-schools-in-dehradun"]],sourced:1,public:1}
];

window.SHOP = [
 {id:"s1",n:"Doon Basmati Rice",m:"Valley farms · 1 kg",p:240,img:"rice"},
 {id:"s2",n:"Wild Litchi Honey",m:"Raipur apiary · 500 g",p:420,img:"honey"},
 {id:"s3",n:"Bakery Rusk Tin",m:"Old-style bakery · 400 g",p:260,img:"rusk"},
 {id:"s4",n:"Pahadi Masala Chai",m:"Hill blend · 250 g",p:320,img:"chai"},
 {id:"s5",n:"Raw Forest Honey",m:"Shivalik foragers · 250 g",p:360,img:"honey-2"},
 {id:"s6",n:"Stoneware Chai Cups",m:"Local studio · set of 4",p:899,img:"cups"},
 {id:"s7",n:"Mandua Sourdough",m:"Finger-millet loaf",p:180,img:"bread"},
 {id:"s8",n:"Doon Valley Print",m:"A3 art print",p:599,img:"valley-hills"}
];

/* Blog posts. Body blocks: {p}, {h}, {q} quote, {tip}, {img, cap} */
window.POSTS = [
 {slug:"48-hours-in-dehradun",desc:"A two-day Dehradun itinerary: Rajpur Road bakeries, the Forest Research Institute, Paltan Bazaar, Robber's Cave at 8 am and sunset on the Mussoorie road.",seo:"48 Hours in Dehradun: A 2-Day Itinerary (2026)",t:"48 hours in Dehradun",cat:"Guides",min:8,date:"20 Oct 2026",img:"hero-valley",
  ex:"A weekend plan: bakeries for breakfast, a river gorge before lunch, momos by the Clock Tower and the view from the Mussoorie road at sunset.",
  body:[
   {p:"You can cross Dehradun in half an hour, but most of what's worth seeing sits just off the main roads: a river gorge, a monastery, a bakery that has made the same rusks for decades. This is how we'd fit it into two days."},
   {h:"Day one: the city"},
   {p:"Start on Rajpur Road with tea and something baked. Walk north while the road is still quiet, then take an auto to the Forest Research Institute. Give the campus at least two hours. Everyone photographs the main building, but the walks between the museums are what most people end up talking about."},
   {img:"fri",cap:"The forest campus is best in the morning, before the tour groups."},
   {p:"Head back towards the Clock Tower for a late lunch, then spend the afternoon in Paltan Bazaar. Buy basmati and woollens, eat a bun-tikki, and finish with momos from one of the carts near Ghanta Ghar."},
   {q:"Leave room in the plan. The best stops are rarely on the main road."},
   {h:"Day two: water and hills"},
   {p:"Leave early for Robber’s Cave. By 8 am you will have the gorge almost to yourself. On the way back, stop at Tapkeshwar Temple, then rest through the afternoon in a Rajpur Road café."},
   {p:"Before dark, drive up the Mussoorie road for the view back over the valley. On a clear evening the whole city is lit up below you."},
   {tip:"Plan the hills for the morning after rain. The air is clearest then and the views go all the way to the plains."}
  ]},
 {slug:"rajpur-road-walk",desc:"Walk Rajpur Road from the Clock Tower to Rajpur village, about 9 km: bakeries, old bungalows, Tibetan kitchens, and when to go to avoid the traffic.",seo:"Rajpur Road Dehradun on Foot: Cafés, Bakeries and Sights",t:"Rajpur Road, end to end, on foot",cat:"Walks",min:6,date:"14 Oct 2026",img:"rajpur-road",
  ex:"Nine kilometres from the Clock Tower to the foot of the Mussoorie road. Bakeries, Tibetan kitchens and old bungalows on the way.",
  body:[
   {p:"Rajpur Road runs about nine kilometres from the Clock Tower to Rajpur village, where the old bridle path to Mussoorie begins. It's the city's main street and its café strip, and it climbs gently most of the way. Start early and walk north."},
   {h:"The busy stretch"},
   {p:"The first two kilometres are showrooms, banks and bakeries. Stop for rusks or cheese straws, then keep going. Traffic thins out after Dilaram Chowk."},
   {h:"Bungalows and kitchens"},
   {p:"The middle of the road is where Dehradun still looks like old Dehradun: deep verandas, tall trees and gates with brass name plates. Tibetan kitchens and small cafés sit between them."},
   {img:"cafe-latte",cap:"Plenty of places to stop for coffee along the way."},
   {q:"Walking up takes most of a morning. Take a shared cab back down."},
   {h:"The finish"},
   {p:"At Rajpur the road narrows and the hills close in. Have a last chai, then take a shared cab back down."},
   {tip:"Walk on a weekday morning. Weekend afternoons bring heavy traffic to the lower half."}
  ]},
 {slug:"paltan-bazaar-food",desc:"What to eat in Paltan Bazaar after 6 pm: bun-tikki from the thelas, momos near Ghanta Ghar, kulhad chai, and a few tips for an evening food walk.",seo:"Paltan Bazaar Street Food: Bun Tikki, Momos and Chai",t:"A bun-tikki crawl through Paltan Bazaar",cat:"Food",min:4,date:"8 Oct 2026",img:"food-stall",
  ex:"The thelas come out after 6 pm. What to eat first, where to find the momos, and where to finish with chai.",
  body:[
   {p:"Paltan Bazaar gets busy after 6 pm, when the thelas come out. The market runs downhill from the Clock Tower in a tangle of lanes, and the food follows the crowds."},
   {h:"Start with bun-tikki"},
   {p:"Bun-tikki is the local favourite: a soft bun split open, a crisp potato tikki, onions and green chutney. It's cheap, and most people end up ordering a second one."},
   {h:"Then momos"},
   {p:"Walk back up towards Ghanta Ghar for momos. Most people order steamed; fried is for when you're not counting. Judge a cart by its red chutney."},
   {img:"momos",cap:"Steamed or fried, the chutney is the deciding factor."},
   {q:"Go hungry and keep some change in your pocket."},
   {p:"Finish with a kulhad of chai and a slow walk through the woollens lanes."},
   {tip:"Most carts take UPI now, but keep some cash for the smaller stalls."}
  ]},
 {slug:"choosing-school-dehradun",desc:"Choosing a school in Dehradun: compare CBSE, ICSE and IB, decide between day school and boarding, and ask for the full annual cost in writing.",seo:"Day School or Boarding? How to Choose a School in Dehradun",t:"Day school or boarding? Choosing a school in Dehradun",cat:"Schools",min:7,date:"1 Oct 2026",img:"corridor",
  ex:"Dehradun has some of India's best-known schools. How to compare boards, campuses and fees before you visit.",
  body:[
   {p:"Dehradun has some of India’s best-known boarding schools and many strong day schools. Start with the board, then think about distance and cost. Compare campuses last."},
   {h:"Start with the board"},
   {p:"CBSE, ICSE/ISC and IB lead to different styles of teaching and assessment. Decide which suits your child before you compare campuses."},
   {h:"Then distance and boarding"},
   {p:"A day school close to home means more time as a family. Boarding gives a child more structure and more independence. Think about which one your child would be happier in."},
   {q:"Visit in term time. An empty campus tells you very little."},
   {h:"Ask about the full cost"},
   {p:"Fee structures differ a lot. Ask for the full annual cost in writing, including boarding, uniforms, trips and activities."},
   {tip:"Talk to parents of current students. They'll tell you things the brochure leaves out."}
  ]},
 {slug:"robbers-cave-guide",desc:"Robbers Cave (Guchhupani) is a river gorge about 8 km from Dehradun. Arrive by 8 am to beat the crowds, and wear sandals: the water is ankle to knee deep.",seo:"Robbers Cave Dehradun (Guchhupani): Best Time and Tips",t:"Robber’s Cave, before the crowds",cat:"Hidden gems",min:5,date:"24 Sep 2026",img:"river",
  ex:"A narrow river gorge eight kilometres from the city. Go at 8 am and you’ll have it almost to yourself.",
  body:[
   {p:"Guchhupani, better known as Robber’s Cave, is a narrow river gorge about 8 km from the city centre. The stream disappears underground and comes back up further along, and the rock walls close in overhead."},
   {h:"When to go"},
   {p:"Arrive by 8 am. By late morning the gorge fills with families and school groups."},
   {img:"sahastradhara",cap:"The cold water is the best part on a summer morning."},
   {h:"What to wear"},
   {p:"Wear sandals you don’t mind getting wet and roll up your trousers. The water is ankle to knee deep in most places."},
   {q:"Walk to the far end. Most people turn back halfway."},
   {tip:"The tea stalls at the entrance open around nine. Have breakfast there on the way out."}
  ]},
 {slug:"litchi-season",desc:"Dehradun litchis ripen from late May to June. Where to buy them fresh from orchards around Rajpur, Raipur and Vikasnagar, and how to pick the best trees.",seo:"Dehradun Litchi Season: When and Where to Buy (2026)",t:"Litchi season: when and where",cat:"Seasonal",min:3,date:"18 Sep 2026",img:"valley-hills",
  ex:"Late May to June, the orchards turn red. How to buy the best Dehradun litchis straight from the tree.",
  body:[
   {p:"Dehradun litchis ripen from late May to June. For a few weeks the orchards around the city turn red, and the fruit sellers move to every corner."},
   {h:"Where to buy"},
   {p:"Orchards around Rajpur, Raipur and Vikasnagar sell at the gate in good years. The fruit is sweeter and fresher than anything in the market."},
   {q:"Buy them on the branch, eat them the same day."},
   {tip:"Ask the orchard owner which trees are the oldest. They usually give the best fruit."}
  ]}
];

/* ---------------------------------------------------------------------
   SECTIONS → SUB-CATEGORIES
   Every place above has s:"<sub-category id>". Add new sub-categories here
   and they appear on the Explore pages automatically.
   --------------------------------------------------------------------- */
window.SECTIONS = [
 {id:"food",name:"Food & Drink",img:"momos",blurb:"Street carts, bakeries, cafés and family kitchens, from the lanes around Paltan Bazaar to the cafés up Rajpur Road.",subs:[
   {id:"street-food",name:"Street food",img:"food-stall",intro:"Dehradun's street food runs on chole katlamba, bun tikki and momos, and a lot of it is in the lanes around Paltan Bazaar and the Clock Tower. Most stalls do their best business in the evening and some sell out early."},
   {id:"cafes",name:"Cafés",img:"cafe-bulbs",intro:"Most of Dehradun's cafés are on Rajpur Road, with a few more in Dalanwala and towards Mussoorie. Weekday mornings are the quiet time if you want a table to work at; weekend evenings fill up."},
   {id:"bakeries",name:"Bakeries & desserts",img:"bakery",intro:"Dehradun is known for its rusks, and the older bakeries still bake them every day along with cheese straws, puffs and, around Christmas, plum cake. Most people pick up a box to take home."},
   {id:"restaurants",name:"Restaurants & dhabas",img:"momos-2",intro:"Sit-down meals across the city, from Tibetan kitchens and family restaurants to roadside dhabas on the highway out of town."}]},
 {id:"shopping",name:"Shopping",img:"bazaar",blurb:"Old bazaars, pahadi produce, woollens and small shops worth the detour.",subs:[
   {id:"markets",name:"Markets & bazaars",img:"bazaar",intro:"Paltan Bazaar, Indira Market and the Tibetan markets are where Dehradun does its everyday shopping, for clothes, spices, utensils and winter woollens. Mornings are calmer than evenings."},
   {id:"local-produce",name:"Pahadi & local produce",img:"rice",intro:"Pahadi pulses, honey, ghee, Doon basmati and other produce from Uttarakhand's hill districts. These are the shops locals buy from, and the easiest place to pick up gifts to carry home."},
   {id:"clothing",name:"Clothing & woollens",img:"tailor",intro:"Woollens, ethnic wear and everyday clothes, from the winter stalls in the Tibetan markets to old family shops in the bazaars."},
   {id:"books-gifts",name:"Books & gifts",img:"cafe-reading",intro:"Bookshops, stationers and gift stores around Dehradun, for school books, a paperback for the train or a present at short notice."},
   {id:"malls",name:"Malls & cinemas",img:"aerial",intro:"Dehradun's malls and multiplex cinemas, most of them on Rajpur Road. Useful on a rainy afternoon or when you want food, a film and parking in one place."}]},
 {id:"grooming",name:"Grooming & Beauty",img:"salon",blurb:"Salons, barbers, spas and makeup artists across the city.",subs:[
   {id:"salons",name:"Salons",img:"salon-2",intro:"Hair and beauty salons across Dehradun, from neighbourhood parlours to larger salons on the main roads."},
   {id:"barbers",name:"Barbers",img:"barber",intro:"Barbers and men's grooming studios around the city, for a quick haircut or a proper shave."},
   {id:"spas",name:"Spas & wellness",img:"salon",intro:"Spas, massage and wellness centres in Dehradun for a slow afternoon or recovery after a trek."},
   {id:"makeup",name:"Makeup artists",img:"barbershop",intro:"Makeup artists for weddings, parties and photo shoots in Dehradun. Book early in the wedding season."}]},
 {id:"pets",name:"For Pets",img:"dog",blurb:"Pet shops, vets, groomers and cafés that welcome your dog.",subs:[
   {id:"pet-shops",name:"Pet shops",img:"corgi",intro:"Pet shops for food, toys, beds and supplies, several of them with grooming or boarding attached."},
   {id:"vets",name:"Vets & pet clinics",img:"dog-2",intro:"Veterinary clinics and pet hospitals in Dehradun. Save the number of the one nearest you before you need it, and ask whether they handle emergencies."},
   {id:"pet-grooming",name:"Pet grooming",img:"dog",intro:"Pet groomers for baths, haircuts and nail trims, in a salon or at your home."},
   {id:"pet-friendly",name:"Pet-friendly cafés",img:"cafe-plants",intro:"Cafés and places in Dehradun that welcome dogs. Call ahead to check, since policies change."}]},
 {id:"health",name:"Health & Fitness",img:"yoga",blurb:"Gyms, yoga studios and the best places to run in the valley.",subs:[
   {id:"gyms",name:"Gyms",img:"gym",intro:"Gyms and fitness studios across Dehradun, from neighbourhood gyms to larger clubs with trainers and classes."},
   {id:"yoga",name:"Yoga & meditation",img:"yoga",intro:"Yoga studios and meditation centres in Dehradun, for drop-in classes or a longer course."},
   {id:"running",name:"Running & sports",img:"run",intro:"Places to run, cycle and play sport in the valley, from early-morning road loops to public grounds."}]},
 {id:"education",name:"Education",img:"fri",blurb:"Dehradun’s schools, universities, colleges, national institutes, coaching centres and study spaces, with the type of each institution clearly marked.",subs:[
   {id:"schools",name:"Schools",img:"fri",intro:"Dehradun's boarding schools take students from across India and abroad, and the city also has CBSE, ICSE and state board day schools. Each listing shows the board, the type of school and the area."},
   {id:"universities",name:"Universities",img:"corridor",intro:"Government, private and deemed universities in and around Dehradun. Each one is marked by type, so you can tell a state university from a private one before you look further."},
   {id:"colleges",name:"Degree colleges",img:"fri",intro:"Degree colleges for arts, science, commerce and law in Dehradun, including the older government-aided colleges in the city centre."},
   {id:"medical",name:"Medical & health sciences",img:"corridor",intro:"Medical, nursing, pharmacy and health science colleges in Dehradun, with the type of each institution marked."},
   {id:"engineering",name:"Engineering & management",img:"fri",intro:"Engineering, technology and management institutes in Dehradun, most of them on the city's edges where campuses have more room."},
   {id:"institutes",name:"National institutes & academies",img:"forest",intro:"National institutes and training academies are a big part of what makes Dehradun unusual for a city its size, among them FRI, the Wildlife Institute of India, IIRS and the Indian Military Academy."},
   {id:"coaching",name:"Coaching & tuition",img:"corridor",intro:"Coaching centres for school subjects and for competitive exams such as defence, banking, SSC and entrance tests. Attend a demo class before you pay for a full course."},
   {id:"libraries",name:"Libraries & study spaces",img:"cafe-reading",intro:"Self-study libraries and quiet reading rooms with desks, Wi-Fi and fixed hours, popular with students preparing for exams. Visit at the time you plan to study to check how busy it gets."}]},
 {id:"places",name:"Places to Visit",img:"monastery",blurb:"Landmarks, temples, waterfalls and quieter spots that locals go to on weekends.",subs:[
   {id:"attractions",name:"Landmarks",img:"fri",intro:"The places most visitors end up at, from the Clock Tower and the Forest Research Institute to Robber's Cave and the zoo. Check timings and entry fees on each page before you go."},
   {id:"hidden-gems",name:"Hidden gems",img:"river",intro:"Quieter spots that rarely make the usual lists: small temples, forest walks and viewpoints that locals go to on a free weekend."},
   {id:"spiritual",name:"Temples & monasteries",img:"monastery",intro:"Temples, gurdwaras and monasteries in Dehradun, from Tapkeshwar's cave shrine to the stupa at Mindrolling Monastery in Clement Town."},
   {id:"nature",name:"Nature & waterfalls",img:"sahastradhara",intro:"Waterfalls, rivers and forest trails within easy reach of the city. Many of them are at their best after the monsoon and get crowded on weekends."},
   {id:"parks",name:"Parks & family fun",img:"forest",intro:"Parks, play areas and family outings in Dehradun, for an evening walk or a full day out with children."}]},
 {id:"stays",name:"Stays",img:"hotel-room",blurb:"Hotels, homestays and PGs for visitors and students.",subs:[
   {id:"hotels",name:"Hotels",img:"hotel-room",intro:"Hotels in Dehradun for visitors, wedding guests and families passing through on the way to Mussoorie."},
   {id:"homestays",name:"Homestays",img:"cabin",intro:"Homestays in and around Dehradun, for a quieter stay with a local family."},
   {id:"pg-hostels",name:"PGs & hostels",img:"bedroom",intro:"PGs and hostels for students and young professionals. Visit in daylight, ask what the rent covers and get the terms in writing."}]},
 {id:"services",name:"Services",img:"tailor",blurb:"Tailors, repair services, photographers and event planners around Dehradun.",subs:[
   {id:"tailors",name:"Tailors",img:"tailor",intro:"Tailors for alterations, school uniforms and stitched outfits across Dehradun."},
   {id:"home-services",name:"Home services & repairs",img:"sewing",intro:"Electricians, plumbers, carpenters and repair services around the city."},
   {id:"events",name:"Events & photographers",img:"cafe-signs",intro:"Photographers, decorators and event planners for weddings, birthdays and functions in Dehradun."}]}
];

/* ---------------------------------------------------------------------
   ADS
   Ad spaces appear on the home page, Explore pages, Journal and articles.
   Each space shows one ad from this list whose "slots" include that space:
     banner  = wide strip between sections
     infeed  = a card mixed into listings (looks like a listing, marked Sponsored)
     article = strip inside blog articles
   When nobody has paid for a space, the "house" ads below invite businesses
   to advertise. To add a paid ad, copy one and change it, for example:
   {id:"cafe-xyz", slots:["banner","infeed"], sponsor:"Café XYZ", title:"20% off this weekend",
    text:"Rajpur Road · Open 9 am to 11 pm", cta:"See the offer", url:"https://instagram.com/cafexyz", img:"cafe-latte"},
   --------------------------------------------------------------------- */
window.ADS = [
 {id:"house-advertise",house:true,slots:["banner","article"],sponsor:"Doon Dekho",title:"Put your business in front of Dehradun",
  text:"Banner and featured spots for cafés, salons, shops, schools and events. Seen by locals and visitors every day.",cta:"Advertise with us",action:"biz:partner",img:"cafe-plants"},
 {id:"house-listed",house:true,slots:["banner","infeed","article"],sponsor:"Doon Dekho",title:"Run a café, salon or shop?",
  text:"Get your business on Doon Dekho and get found by people searching in your area.",cta:"Get listed",action:"biz:list",img:"barbershop"},
 {id:"house-admissions",house:true,slots:["edu"],sponsor:"Doon Dekho",title:"Admissions season: reach Dehradun’s parents and students",
  text:"Feature your school, college or coaching centre with an Admissions Open badge, enquiry form and banner across the Education section.",cta:"See admission packages",action:"biz:partner",img:"corridor"},
 {id:"house-pets",house:true,slots:["infeed"],sponsor:"Doon Dekho",title:"Pet shop or vet in Dehradun?",
  text:"Be one of the first in our new For Pets section.",cta:"Get listed",action:"biz:list",img:"corgi"}
];

/* Journal posts published 23 Oct – 2 Nov 2026 (newest first) */
window.NEW_POSTS = [
{"slug": "christmas-plum-cake-dehradun", "t": "Christmas Plum Cake in Dehradun: Ellora's and the Old Bakeries of Paltan Bazaar", "seo": "Plum Cake in Dehradun: Ellora's and the Old Bakeries (2026)", "desc": "Where to buy Christmas plum cake in Dehradun: Ellora's on Rajpur Road since 1953, plus Sunrise Bakers and Grand Bakers in Paltan Bazaar. What to buy, and when.", "cat": "Food", "min": 5, "date": "30 Nov 2026", "img": "w-plumcake", "ex": "Ellora's since 1953, and two Paltan Bazaar bakeries nearly as old. Where Doon buys its Christmas cake, and how to send one home.", "sec": "food", "sub": "bakeries", "body": [{"p": "In Dehradun, Christmas means plum cake, and plum cake usually means one of a few old bakeries. Ellora's on Rajpur Road has been baking since 1953. Two more in Paltan Bazaar, Sunrise Bakers and Grand Bakers, opened in 1956 and 1963. Between them they cover most of what a Doon family buys in December: a cake for home, a box of rusks, and a few packets of biscuits to send to relatives in Delhi or further away."},{"h": "Why Dehradun has so many old bakeries"},{"p": "Dehradun grew up as a British-era town, with a cantonment and boarding schools, and tea-time baking has been part of life here for a long time. Rusks, biscuits and cake became everyday buys, and a handful of bakeries from the 1950s and 60s are still in business."},{"h": "Ellora's, Rajpur Road (since 1953)"},{"p": "Ellora's was started on Rajpur Road in 1953 by Shri Krishan Lal Gulati, who opened it after more than a decade in the Indian Army. According to <a href=\"https://thebetterindia.com/food/dehradun-bakery-elloras-stick-jaws-plum-cakes-iconic-spots-and-restaurants-10501012\" target=\"_blank\" rel=\"noopener nofollow\">The Better India</a>, his grandsons now run it as the third generation, and the bakery still uses wood-fired ovens and doesn't add preservatives. That last part matters at Christmas: the cakes taste fresher, but they're meant to be eaten within their natural shelf life, not kept for months."},{"p": "For a lot of people in Doon, Christmas cake simply means an Ellora's plum cake. While you're there, the bakery is just as well known for its stick jaws toffee and pista biscuits, and both make good additions to a gift box."},{"p": "Expect the shop to be busiest in the days just before Christmas. Go earlier in the month, or earlier in the day, if you want an easy visit."},{"img": "w-plumcake", "cap": "Plum cake is what most Doon homes buy for Christmas."},{"h": "The old bakeries of Paltan Bazaar"},{"p": "Two of the city's oldest bakeries are in and around Paltan Bazaar, a short walk from the Clock Tower. If you're already shopping in the bazaar, stop at both."},{"h3": "Sunrise Bakers, Ghosi Gali (since 1956)"},{"p": "Sunrise Bakers is in Ghosi Gali near Darshan Lal Chowk, in the Paltan Bazaar area, and has been baking since 1956. <a href=\"https://www.outlooktraveller.com/explore/food-and-drink/3-of-the-oldest-bakeries-in-dehradun\" target=\"_blank\" rel=\"noopener nofollow\">Outlook Traveller</a> singles out its butter pista biscuits, which are reason enough to find the lane."},{"h3": "Grand Bakers, Paltan Bazaar (since 1963)"},{"p": "Grand Bakers opened in Paltan Bazaar in 1963 and is best known for its rusks. Cake rusk, saunf rusk and milk rusk are all on the shelf, along with coconut and walnut biscuits. If you're buying rusks to carry home, this is the place to stock up."},{"img": "w-paltan", "cap": "Paltan Bazaar, home to two of Dehradun's oldest bakeries."},{"p": "A good half-day plan covers all three: walk from the Clock Tower into Paltan Bazaar for Sunrise and Grand, then take an auto up Rajpur Road to Ellora's and finish with a coffee nearby. For more on what to buy, read our guide to Dehradun's bakeries and the famous rusk."},{"h": "Can't come to Dehradun? Order online"},{"p": "Ellora's takes orders online. Its website, elloras.in, has an option for delivery within Dehradun through Zomato and Swiggy, and a separate pan-India delivery option with its own national delivery number. If you want to send a Doon plum cake to family in another city, start there, and order well before Christmas, since courier timelines stretch in the last week of December."},{"h": "Tips for buying plum cake in December"},{"ul": ["Don't leave it to the last day or two before Christmas. Earlier in the week, and earlier in the day, is a safer bet.", "If you need several cakes as gifts, call ahead and ask whether you can place an order.", "Plum cake travels much better than cream cakes, so it's the right choice if you're carrying it on a train or flight.", "Pick up a box of rusks while you're there. It's the most Dehradun gift there is, and it keeps for weeks in an airtight tin."]},{"faq": [["Where can I buy plum cake in Dehradun?", "Ellora's on Rajpur Road is the most famous place for plum cake in Dehradun. The old bakeries in Paltan Bazaar, Sunrise Bakers and Grand Bakers, are also worth a visit."],["How old is Ellora's bakery in Dehradun?", "Ellora's has been on Rajpur Road since 1953. It was started by Shri Krishan Lal Gulati and is now run by the third generation of his family."],["Does Ellora's deliver outside Dehradun?", "Yes. Ellora's website, elloras.in, has a pan-India delivery option, and local delivery in Dehradun through Zomato and Swiggy."],["What is Ellora's famous for?", "Plum cake at Christmas, stick jaws toffee and pista biscuits. It bakes in wood-fired ovens without preservatives."],["Which is the best bakery in Dehradun?", "Ellora's is the best known. For rusks and biscuits, Grand Bakers and Sunrise Bakers in Paltan Bazaar have been around almost as long."]]},{"h": "Find more on Doon Dekho"},{"p": "Ellora's is listed on Doon Dekho with directions, along with the city's other bakeries. Browse Explore → Food & Drink → Bakeries & desserts.", "cta": {"href": "/explore/food/bakeries/", "label": "Browse Bakeries"}}]},
{"slug": "new-year-dehradun-mussoorie", "t": "New Year's Eve in Dehradun and Mussoorie: An Honest Local Guide", "seo": "New Year Party in Dehradun or Mussoorie? Local Guide 2026", "desc": "New Year party in Dehradun or a night in Mussoorie? A local's honest guide to 31 December: traffic on the hill road, where locals go, and getting home safely.", "cat": "Events", "min": 6, "date": "30 Nov 2026", "img": "w-mussoorie-mall", "ex": "City or hill? What 31 December is really like in Doon, how the Mussoorie road works that night, and where locals go.", "sec": "places", "sub": "attractions", "body": [{"p": "Search for New Year in Dehradun or Mussoorie and you'll mostly find package sellers: a hotel room, a \"gala dinner\", a DJ night, all at December prices. What you won't find is anyone telling you what the night is really like, whether the drive up the hill is worth it, or where people who live here actually go."},{"p": "So here's the local version."},{"h": "The big choice: stay in Dehradun or go up to Mussoorie"},{"p": "Almost everyone in Doon on 31 December ends up asking this. Mussoorie has the cold, the lights on the hills and the Mall Road crowd. Dehradun has the cafés on Rajpur Road, hotel parties, house parties, and a short ride home."},{"p": "Our honest answer: unless you already have a hotel booked in Mussoorie and plan to stay the night, celebrate in Dehradun. The party isn't the problem in Mussoorie. The road is. It's a winding hill road, thousands of people want to drive up it on the same evening, and coming back down after midnight in the cold is the worst part of the night."},{"p": "If you do have a room up there, Mussoorie on New Year's Eve can be a lot of fun. Just go up early and don't plan on driving back the same night."},{"h": "Getting up and back on 31 December"},{"p": "Every year around New Year, Dehradun Police put out a traffic plan for Mussoorie with fixed routes, diversions and parking. The 2025 plan came out on 30 December, so watch for this year's around the same time."},{"p": "In earlier years the rules have been strict. Police have checked vehicles at Kuthal Gate, at the foot of the Mussoorie road, and on some New Year's Eves only tourists with confirmed hotel bookings were allowed up. Heavy vehicles have also been kept off the Mussoorie road on 31 December and 1 January. Rules change from year to year, so carry your hotel booking confirmation on your phone either way."},{"p": "When the main road jams on busy weekends, police have diverted Mussoorie traffic through the Kimadi and Hathipaon route, with parking at King Craig and near Hathipaon, and local taxis for the last stretch into town. Something similar may happen on New Year's Eve, so be ready to park lower down and take a cab."},{"p": "The safest plan: reach Mussoorie by the afternoon of the 31st, park at your hotel, walk everywhere that night, and drive down late on the 1st, once the crowd has thinned."},{"img": "w-mussoorie-dusk", "cap": "The view from Mussoorie at dusk. On the 31st, get up the hill before it gets dark."},{"h": "Where to go in Dehradun"},{"p": "Most of the city's New Year's Eve plans fall into three kinds."},{"p": "<b>Rajpur Road cafés and restaurants.</b> The cafés around Kishanpur and further up Rajpur Road get busy on the 31st, and many run special menus or ticketed nights. Book a table early if you want one, and expect fixed-price menus. Our guide to the best cafés on Rajpur Road is a good starting point."},{"p": "<b>Hotel parties.</b> The bigger hotels in the city hold ticketed New Year's Eve parties with dinner and a DJ. Compare what's included before you pay: some prices cover dinner and drinks, others only entry."},{"p": "<b>House parties.</b> For a lot of Dehradun locals, New Year means a bonfire, food and friends at someone's home. It's cheaper, warmer, and nobody has to drive far."},{"p": "New events get added to <a href=\"https://www.district.in/events/upcoming-events-in-dehradun\" target=\"_blank\" rel=\"noopener nofollow\">District's Dehradun page</a> all through December, so check it in the last ten days of the month for what's on this year."},{"h": "Where to go in Mussoorie"},{"p": "goSTOPS Mussoorie has a ticketed New Year's Eve event near the Clock Tower on 31 December 2026, <a href=\"https://www.district.in/events/nye-edit-2027-the-ultimate-new-year-eve-at-gostops-mussoorie-clock-tower-dec31-2026-buy-tickets\" target=\"_blank\" rel=\"noopener nofollow\">listed on District</a>. If you want a hostel-style party with other travellers, that's one option. Mall Road itself turns into a big street crowd around midnight, which is fun for an hour if you don't mind being shoulder to shoulder in the cold. Many hotels in Mussoorie also run their own New Year dinners for guests."},{"h": "A quiet New Year"},{"p": "Not everyone wants a party, and Dehradun is a good city for a quiet New Year. Have an early dinner somewhere you like, light a bonfire with family or a few friends, and be home before the roads get busy. If you want the city lights view from the Mussoorie road, go on the 30th or the 2nd instead. On the 31st itself, the road isn't worth it."},{"p": "A warm bowl of thukpa or a plate of momos on a cold night is also a fine way to end the year. Our momos guide has places across the city."},{"h": "Staying safe on the night"},{"ul": ["Book a cab in advance, or agree on a sober driver before the night starts. App cabs can be hard to find after midnight.", "Don't drink and drive. It's dangerous on any road, worse on hill roads, and illegal.", "Dress for real cold. Late-night temperatures drop close to freezing in the valley and lower in Mussoorie.", "Keep your phone charged, with your hotel booking and a local taxi number saved."]},{"faq": [["Is Mussoorie crowded on New Year?", "Yes, very. Mall Road and the road up from Dehradun are among the busiest places in the region on 31 December. Hotels fill up, and police often bring in special traffic rules."],["Can I go to Mussoorie on New Year's Eve without a hotel booking?", "In some past years, police allowed only tourists with confirmed hotel bookings to drive up, with checks at Kuthal Gate. Check this year's Dehradun Police traffic plan, which usually comes out a day or two before the 31st."],["Is the Mussoorie road open on New Year's Eve?", "It usually stays open for cars, but with diversions, parking limits and checks, and heavy vehicles have been kept off it on 31 December and 1 January in past years."],["Where can I find New Year parties in Dehradun?", "District's Dehradun page lists ticketed events through December. Rajpur Road cafés and the city's bigger hotels are the usual options."],["Is there a New Year event in Mussoorie in 2026?", "Yes. goSTOPS Mussoorie has a ticketed New Year's Eve event near the Clock Tower on 31 December 2026, listed on District."]]},{"h": "Find more on Doon Dekho"},{"p": "Planning the rest of your month? Our Christmas and New Year guide covers churches and the Mussoorie carnival, or browse Explore → Food & Drink for dinner ideas.", "cta": {"href": "/explore/food/", "label": "Browse Food & Drink"}}]},
{"slug": "cafes-near-clock-tower-dehradun", "noindex": 1, "t": "Cafes Near Clock Tower and Paltan Bazaar, Dehradun", "seo": "Cafes Near Clock Tower Dehradun: Coffee, Snacks, Bakeries", "desc": "Cafes near Clock Tower in Dehradun: where to sit for coffee, snacks or a meal around Paltan Bazaar and lower Rajpur Road, plus the old bakeries nearby.", "cat": "Food", "min": 5, "date": "16 Nov 2026", "img": "clock-tower", "ex": "The old centre of Doon has more sweet shops than coffee shops. Where to sit down when you've been walking Paltan Bazaar all afternoon.", "sec": "food", "sub": "cafes", "body": [{"p": "Cafes near Clock Tower in Dehradun are fewer than you'd expect. The city's café strip starts further up Rajpur Road, past Dilaram Chowk, and the streets around the tower belong to cloth shops, sweet shops, banks and the bakeries that have been here since the 1950s. Still, if you've spent an afternoon in Paltan Bazaar and need to sit down, there are a handful of places within a short walk."}, {"p": "We haven't reviewed these places ourselves yet. The hours and prices below come from their listings on EazyDiner and district.in, and listings in this part of town go out of date quickly. Check before you go, especially on Sundays and holidays."}, {"h": "The Clock Tower, briefly"}, {"p": "Ghanta Ghar (Clock Tower) stands where Rajpur Road, Chakrata Road and the Paltan Bazaar lanes meet. It's six-sided, with a clock on each face. Lala Sher Singh built it in memory of his father, Lala Balbir Singh, and Sarojini Naidu inaugurated it in 1953. Most people use it as the meeting point for a day in the old town, and every place below is described from there."}, {"h": "Cafes near Clock Tower Dehradun: where to sit"}, {"h3": "Just Cafe, Rajpur Road at the Clock Tower"}, {"p": "The closest proper café to the tower. It's listed at 32 Rajpur Road, opposite the post office, and the menu covers coffee, desserts, pizza, pasta, momos and Chinese. Reviews keep coming back to the cheese garlic bread and the cappuccino. EazyDiner lists it as open 11 am to 11 pm, about ₹300 for two, with air conditioning and no parking of its own."}, {"h3": "Barista, Rajpur Road"}, {"p": "A Barista branch is listed at 15A Rajpur Road, in the same building as the English Book Depot, a little way up from the tower. It's the place to go if you want a predictable chain coffee and a quiet corner, or a coffee after browsing books. Its listing has very few ratings, so confirm it's open before making a special trip."}, {"h3": "Paltan Cafe & Restaurant, Chakrata Road"}, {"p": "Despite the name, this is more of a restaurant than a café, with Chinese and North Indian food. It's at 35 Chakrata Road, near the Clock Tower on the Connaught Place side. Listed hours are 10 am to 11 pm and it's about ₹500 for two. It has only a few ratings online, so we can't say much more about it yet."}, {"h3": "Kwik Bite Centre, Gandhi Road"}, {"p": "A snack place rather than somewhere to linger. Its listing puts it on Gandhi Road beside Allahabad Bank, at the Paltan Bazaar end, and the menu runs from pizza and momos to dosa. It's listed as open 10:30 am to 9:30 pm and about ₹300 for two. Good for a quick plate between shops."}, {"h3": "Haldiram's, Chakrata Road"}, {"p": "If you're with family and want something everyone will eat, the Haldiram's in City Centre Plaza near Prabhat Talkies on Chakrata Road is a safe choice. It's listed as open 9 am to 11 pm, about ₹400 for two, which makes it one of the later options here along with Just Cafe."}, {"h3": "Kumar Vegetarian, Rajpur Road"}, {"p": "For a full sit-down meal rather than coffee, Kumar Vegetarian at 15B Rajpur Road serves North and South Indian food. It opens at 11 am. It's the priciest place on this list, listed at around ₹1,000 for two."}, {"img": "bazaar", "cap": "Paltan Bazaar runs down from the Clock Tower. Most of the places to eat are at its edges, not inside the lanes."}, {"h": "The old bakeries near the Clock Tower"}, {"p": "This part of town is better known for bakeries than cafés, and most of them are for buying, not sitting. They're worth knowing about because this is what people from Dehradun carry home."}, {"ul": ["<b>Ellora's Melting Moments</b>, 29 Rajpur Road. Founded in 1953 by Krishan Lal Gulati, and the first Ellora's you reach going from the Clock Tower up Rajpur Road. It's known for stick jaws, plum cake, pista biscuits and rusks, and also sells puffs, patties and cold coffee. district.in lists it as 8 am to 5 pm.", "<b>Sunrise Bakers</b>, Ghosi Gali, Darshan Lal Chowk. Founded in 1956 by Harnam Singh Jolly. Known for butter pista biscuits and rusks.", "<b>Grand Bakers</b>, 151/1 Paltan Bazaar. Known for cake rusk, saunf rusk and milk rusk."]}, {"tip": "Ellora's is listed as closing at 5 pm, earlier than the cafés. If you want to carry rusks or plum cake home, go there first and do the bazaar afterwards."}, {"h": "Getting there and parking"}, {"p": "Parking around the Clock Tower is hard, and the lanes of Paltan Bazaar are too narrow to drive into comfortably. Park on the edge of the market and walk. An underground car park for about 390 vehicles between Parade Ground and Gandhi Park has been proposed, but as of May 2026 it was still under review, so don't count on it yet."}, {"p": "Gandhi Park, next to the tower on Rajpur Road, is useful if you have children with you. It's free to enter and open from 5 to 9 am and 4 to 6:30 pm, so it fits an evening walk before or after a snack."}, {"h": "If you want a longer café afternoon"}, {"p": "Walk or take an auto up Rajpur Road. The cafés become more frequent after Dilaram Chowk and cluster around Kishanpur. Our Rajpur Road café guide covers that stretch, and our city-wide café list covers Dalanwala and Chakrata Road."}, {"faq": [["Are there any cafes near Clock Tower in Dehradun?", "Yes, a few. Just Cafe is on Rajpur Road opposite the post office at the Clock Tower, and a Barista branch is listed at 15A Rajpur Road. Most of Dehradun's cafés are further up Rajpur Road."], ["Where can I eat near Paltan Bazaar?", "Kwik Bite Centre on Gandhi Road is at the Paltan Bazaar end for quick snacks. Haldiram's and Paltan Cafe & Restaurant are on Chakrata Road near the Clock Tower for a sit-down meal."], ["Which old bakeries are near the Clock Tower?", "Ellora's Melting Moments on Rajpur Road, Sunrise Bakers at Darshan Lal Chowk and Grand Bakers in Paltan Bazaar. All three are known for rusks and biscuits."], ["Who built the Clock Tower in Dehradun?", "Lala Sher Singh built it in memory of his father, Lala Balbir Singh. It was inaugurated by Sarojini Naidu in 1953."], ["Where should I park to visit Paltan Bazaar?", "Park on the edge of the market and walk in. The lanes are narrow, and there is no large public car park at the Clock Tower yet."]]}, {"h": "Find more on Doon Dekho"}, {"p": "See every café we list in Dehradun, with directions, on one page.", "cta": {"href": "/explore/food/cafes/", "label": "Browse Cafés"}}]},
{"slug": "things-to-do-in-dehradun-at-night", "noindex": 1, "t": "Things to Do in Dehradun at Night", "seo": "Things to Do in Dehradun at Night: Where to Go After Dark", "desc": "Things to do in Dehradun at night: evening markets, malls and late films, cafés, bars that shut at 11 pm, winter carnival nights and how to get home safely.", "cat": "Places", "min": 5, "date": "16 Nov 2026", "img": "rajpur-road", "ex": "Dehradun is a city that eats early and goes home. What's still open after dark, what closes before you'd think, and how to plan an evening.", "sec": "places", "sub": "attractions", "body": [{"p": "Things to do in Dehradun at night come down to a short list: walk an evening market, eat, watch a film at a mall, or sit in a café or bar on Rajpur Road until closing. This isn't a late city. Markets and malls are listed as closing around 10 pm, bars are expected to close at 11 pm, and in winter it's dark before 6. Knowing that in advance makes for a better evening than finding a shutter down at 9:30."}, {"p": "Opening hours in this guide come from listings and city guides, and they often disagree with each other. Use them to plan, then check with the place before you set out."}, {"h": "When it gets dark"}, {"p": "In mid-November the sun sets in Dehradun at about 5:20 pm and it's fully dark by about 5:45. By the end of November sunset is a few minutes earlier. Nights are cold from December: IMD's long-term averages put the mean minimum for December at about 7°C, and the district's own figures go as low as 4°C. Carry a jacket even if the afternoon was warm."}, {"h": "Evening markets"}, {"p": "Ghanta Ghar (Clock Tower) is lit up at night and is the natural place to start. Paltan Bazaar runs down from it and stays open into the evening. Listings give closing times anywhere from 10 to 11 pm, so aim to be there by 7 or 8 if you want to shop rather than just walk."}, {"p": "Indira Market, at Darshan Lal Chowk, is busiest in the evening, according to the TripXL guide, which lists it as open until about 9:15 pm. It's a good place to eat cheaply after Paltan."}, {"h": "Films and malls"}, {"p": "The malls are the easiest late-evening plan, especially with children or in bad weather. Pacific Mall on Rajpur Road and Centrio Mall both have PVR cinemas, and guides list the malls as open from about 10 or 11 am to 10 pm. Funky Island, the bowling and games area inside Pacific Mall, is listed as open until 11 pm. Check the PVR app for show timings if you want a late film."}, {"img": "cafe-bulbs", "cap": "Rajpur Road is where most of Dehradun's evening cafés and bars are."}, {"h": "Things to do in Dehradun at night: cafés and bars"}, {"p": "Rajpur Road is where most people go after dark. The cafés cluster around Kishanpur and further up towards Rajpur, and several of the bars and lounges in city guides are on the same road. Our Rajpur Road café guide has the details on which places suit a group, a date or a quiet coffee."}, {"p": "For bars, plan around 11 pm. In November 2024 the Chief Minister told the Dehradun district administration to act against bars and pubs operating after 11 pm, with penalties up to cancelling the licence, and enforcement of closing times came up again in 2026. Some guides still list bars as open until midnight. Don't build a plan on that."}, {"h": "Eating late"}, {"p": "Plan dinner earlier than you would in a big city, because several well-known places are listed as closing before 10. Two examples: Kumar Sweets & Restaurant on Sahastradhara Road is listed until about 9:45 pm, and Tibet Kitchen (Didi Momo's) near Gandhi Park on Rajpur Road until 8:30 pm. On Rajpur Road and in the old town, a few cafés and family restaurants are listed until 11 pm. If you're coming back from a day trip at 10, order in or eat on the way."}, {"h": "What isn't open at night"}, {"p": "Several places people ask about close early, so don't save them for the evening:"}, {"ul": ["Gandhi Park, next to the Clock Tower: open 5 to 9 am and 4 to 6:30 pm.", "Robbers Cave (Guchhupani): listed as open 7 am to 6 pm.", "Sahastradhara and Maldevta: go in daylight. Both rivers rise quickly after rain in the hills.", "Bakeries such as Ellora's Melting Moments on Rajpur Road: listed as closing at 5 pm."]}, {"h": "Winter nights: the Winterline Carnival"}, {"p": "If you're here at the end of December, the Winterline Carnival in Mussoorie is the main evening event nearby. The Ministry of Culture describes it as an annual festival from about 25 to 29 or 30 December, with campfire nights, music and a food festival. The 2025 edition ran from 24 to 29 December. Dates for 2026 hadn't been announced when we wrote this. The drive back down is in the dark, so either stay the night in Mussoorie or have someone else drive."}, {"tip": "save 112 in your phone before you go out. It's the 24-hour emergency number in Uttarakhand, and Dehradun Police have told women stuck without transport at night to call it."}, {"h": "Getting home safely"}, {"p": "Book a cab or auto before the place you're in closes, not after. Women can also use the Gaura Shakti section of the Uttarakhand Police app, which gives direct contact with a designated woman police officer and an SOS button. If you drive out of the city at night, towards Mussoorie for example, take the hill road slowly."}, {"faq": [["Is there nightlife in Dehradun?", "A small amount. Most of it is cafés, lounges and bars on Rajpur Road. Bars are expected to close at 11 pm, and most shops close by about 10 pm."], ["What time do bars close in Dehradun?", "11 pm. The state government has ordered action against bars and pubs that stay open later, so don't rely on older listings that say midnight."], ["What can I do in Dehradun in the evening with family?", "Walk Paltan Bazaar and see the Clock Tower lit up, eat at Indira Market, or watch a film at Pacific Mall or Centrio Mall. Gandhi Park is open until 6:30 pm."], ["Is Dehradun safe at night?", "Stick to busy areas such as Rajpur Road and the old town, arrange your ride home before places close, and call 112 in an emergency. Women can use the Gaura Shakti feature in the Uttarakhand Police app."], ["What time does it get dark in Dehradun in winter?", "Around 5:45 pm in mid to late November, a few minutes after sunset at about 5:20 pm."]]}, {"h": "Find more on Doon Dekho"}, {"p": "See Dehradun's sights, markets and day trips with directions on one page.", "cta": {"href": "/explore/places/attractions/", "label": "Browse Attractions"}}]},
{"slug": "pahadi-food-in-dehradun", "t": "Pahadi Food in Dehradun: What to Try and Where to Eat", "seo": "Pahadi Food in Dehradun: 10 Dishes and Where to Find Them", "desc": "Pahadi food in Dehradun: kafuli, phaanu, chainsoo, mandua roti, jhangora kheer and bal mithai explained, plus where to eat them and where to buy the grains.", "cat": "Food", "min": 6, "date": "13 Nov 2026", "img": "rice", "ex": "Uttarakhand turns 26 today. A short guide to the Garhwali and Kumaoni dishes worth ordering, and where in Doon to look for them.", "sec": "food", "sub": "restaurants", "body": [{"p": "Pahadi food in Dehradun is harder to find than momos or bun tikki, which is odd for the capital of Uttarakhand. The city's best-known street food is chole katlamba, bun tikki and momos. The food of the Garhwal and Kumaon hills is cooked at home, at weddings and in a small number of restaurants. If you only eat out on Rajpur Road, you could live here for years without trying it."}, {"p": "Uttarakhand turned 26 on 9 November, its Foundation Day. The state was formed on 9 November 2000 as Uttaranchal, carved out of Uttar Pradesh, and was renamed Uttarakhand from 1 January 2007. That seemed like a good excuse to write down what to order."}, {"h": "The pahadi food to try in Dehradun"}, {"p": "Hill cooking is built around what grows on terraced fields: millets such as mandua (finger millet) and jhangora (barnyard millet), local lentils like gahat (horse gram) and bhatt (black soybean), and greens. Mustard oil, ghee and jakhiya, a small seed that crackles in hot oil a bit like cumin, do most of the seasoning."}, {"h3": "1. Kafuli"}, {"p": "A thick green curry of spinach and fenugreek leaves, ground and cooked with a little rice paste so it holds together. It's traditionally made in an iron kadhai. In Garhwal some families call it dhapdi. Eat it with rice or mandua roti."}, {"h3": "2. Phaanu"}, {"p": "Lentils, usually gahat, soaked for hours, ground and simmered slowly into a thick gravy. It's served with plain rice."}, {"h3": "3. Chainsoo"}, {"p": "Whole urad dal is dry-roasted first, then ground and cooked with jakhiya, cumin and garlic. The roasting gives it a nutty taste, and the dal comes out thick."}, {"h3": "4. Bhatt ki churkani"}, {"p": "Bhatt, the black soybean grown in the hills, coarsely ground and cooked in rice water with jakhiya, turmeric and green chillies."}, {"h3": "5. Dubuk"}, {"p": "Rajma or bhatt cooked with very little water and few spices, so the flavour of the bean carries the dish."}, {"h3": "6. Aloo ke gutke"}, {"p": "Boiled hill potatoes, cut into chunks and fried in mustard oil with red chilli, turmeric and jakhiya. It's the easiest pahadi dish to start with if you're new to the food."}, {"h3": "7. Mandua roti"}, {"p": "Roti made from finger millet flour, dark brown and a little dense. It's usually eaten hot with ghee or white butter, alongside kafuli or a dal. Mandua flour is also the base for gahat parathas, which are stuffed with cooked gahat."}, {"h3": "8. Jhangora ki kheer"}, {"p": "Kheer made with barnyard millet instead of rice, cooked in full-fat milk with sugar or jaggery and cardamom."}, {"h3": "9. Arsa"}, {"p": "A sweet made from rice and jaggery, shaped into small rounds and fried in mustard oil."}, {"h3": "10. Bal mithai and singori"}, {"p": "Two sweets from Kumaon, both made with khoya. Bal mithai is a brown slab of roasted khoya coated in tiny white sugar balls. Singori is khoya wrapped in a maalu leaf and folded into a cone. Both are linked with Almora."}, {"img": "rice", "cap": "Millets and hill rice are the base of most pahadi meals."}, {"h": "Where to eat pahadi food in Dehradun"}, {"p": "Pahadi restaurants in Dehradun open and close more often than the city's older food places, and online listings for them are often out of date. Doon Dekho hasn't eaten at the places below yet, so treat this as a list to call, not a recommendation. Check that they're open and ask what's on the menu that day before you go."}, {"ul": ["<b>Kaafal</b>, Sahastradhara Road near the IT Park. Its menu has had a pahadi thali, mandua roti, kafuli with jakhiya tadka, aloo gutke, chainsoo, arsa and buransh (rhododendron) squash.", "<b>Pahadi Rasoi</b>, listed in Ballupur and Jakhan as a Garhwali kitchen.", "<b>Yellow Hills Uttarakhandi and Multi Cuisine Restaurant</b>, Ajabpur Khurd.", "<b>Pyari Pahadan Restro</b>, listed at Kargi Chowk and Morowala."]}, {"p": "If you're eating out, pahadi thalis are the easiest way in. You get two or three of the dishes above in small portions with rice and mandua roti, and you'll know what to order next time."}, {"tip": "if you're in Mussoorie for the Winterline Carnival at the end of December, the carnival has had pahadi food stalls in recent years, with kafuli, chainsoo, aloo ke gutke and mandua breads."}, {"h": "Where to buy pahadi ingredients"}, {"p": "To cook at home, you need the grains and lentils first. Mandua flour, jhangora, gahat, bhatt and red rice are sold at the city's pahadi produce shops. Doon Dekho lists Pahadi Store, Dehradun in Ballupur and near the Doon University campus, PAHADI ORGANIC HUB in Ajabpur Khurd and Pahadi brothers organic in Ajabpur Kalan. We haven't visited these yet either, so call ahead if you want something specific. The produce section of Doon Dekho's local shops listing has more."}, {"p": "Gahat and bhatt need long soaking, often overnight, so buy a day before you plan to cook."}, {"h": "A simple way to start"}, {"p": "If you've never eaten pahadi food, order aloo ke gutke, kafuli with rice and a mandua roti, and finish with jhangora kheer. That gets you the potatoes, the greens, the millets and a sweet in one meal."}, {"faq": [["What is the most famous pahadi food of Uttarakhand?", "There isn't one dish, but kafuli, phaanu, chainsoo, aloo ke gutke, mandua roti and jhangora kheer come up in almost every list. For sweets, bal mithai and singori from Kumaon are the best known."], ["Where can I eat pahadi food in Dehradun?", "A few restaurants serve it, including Kaafal on Sahastradhara Road near the IT Park and places listed as Pahadi Rasoi in Ballupur and Jakhan. Call ahead, because pahadi restaurants in the city change often."], ["What is kafuli made of?", "Spinach and fenugreek leaves, ground and cooked with rice paste, usually seasoned with jakhiya and cooked in an iron kadhai."], ["When is Uttarakhand Foundation Day?", "9 November. The state was formed on 9 November 2000 as Uttaranchal and was renamed Uttarakhand from 1 January 2007. It turned 26 in 2026."], ["Where can I buy mandua flour in Dehradun?", "At pahadi produce shops such as Pahadi Store in Ballupur and PAHADI ORGANIC HUB in Ajabpur Khurd. Call to check stock first."]]}]},
{"slug": "maldevta-vs-sahastradhara", "t": "Maldevta vs Sahastradhara: Which One Should You Visit?", "seo": "Maldevta vs Sahastradhara: Which Is Better for Your Trip?", "desc": "Maldevta and Sahastradhara are 9 km apart on the east side of Dehradun. How they differ on crowds, cost, things to do and who each one suits.", "cat": "Places", "min": 3, "date": "10 Nov 2026", "img": "w-maldevta", "ex": "Maldevta and Sahastradhara are 9 km apart on the east side of Dehradun. How they differ on crowds, cost, things to do and who each one suits.", "sec": "places", "sub": "nature", "body": [{"p": "Maldevta and Sahastradhara are the two river spots on the east side of Dehradun, and people often ask which one to go to. They're only about 9 km apart, so you can do both in one afternoon. But they're quite different places, and if you only have time for one, the choice depends on what you want from the day."}, {"h": "Quick comparison"}, {"ul": ["Distance from Dehradun: Sahastradhara is about 14 km. Maldevta is about 13 km from the Clock Tower.", "Entry: Both are free. At Sahastradhara the ropeway and rides cost extra. At Maldevta you only pay for food or a stay.", "Main attraction: Sahastradhara has dripping caves and sulphur pools. Maldevta has the Song river, the old canal and its aqueduct.", "Crowds: Sahastradhara is busy by late morning on weekends. Maldevta is quieter, though the river banks fill up on Sundays.", "Facilities: Sahastradhara has rides, a ropeway and a row of food stalls. Maldevta has a few riverside shacks.", "Time needed: Half a day for Sahastradhara, two to four hours for Maldevta."]}, {"h": "Go to Sahastradhara if"}, {"p": "You want something to do, not just somewhere to sit. The caves where water drips from the rock are the reason the place is famous, and the sulphur pools below are where most people get in the water. The ropeway and small rides give children something to do. There are stalls selling Maggi, pakoras, corn and chai right by the springs, so you don't need to plan food."}, {"p": "It's the better choice for first-time visitors to Dehradun, or for a family outing where everyone wants something different."}, {"h": "Go to Maldevta if"}, {"p": "You want a slower afternoon by the water. The Song river is wide and shallow in most months, and people spread a sheet under the trees and stay for hours. There are no rides and no ticket counters."}, {"p": "Maldevta also has something Sahastradhara doesn't: a piece of Dehradun's history. The Kalanga canal still runs here, and you can walk across the aqueduct that Proby Cautley built in the 1840s and follow the canal to Do Naali, where the channels meet. Near the bridge there's an old water mill that locals brought back into use a few years ago."}, {"p": "It's the better choice if you've already seen Sahastradhara, if you want to avoid crowds, or if you'd like to stay the night at one of the riverside resorts."}, {"h": "Doing both in one day"}, {"p": "Start at Sahastradhara early, before 10 am, when the caves and pools are still quiet. By the time the crowds arrive, drive the 9 km to Maldevta and spend the afternoon by the river. Eat at the stalls at Sahastradhara or carry a packed lunch, because Maldevta has only small shacks."}, {"h": "Safety at both"}, {"p": "Both rivers rise quickly after rain in the hills. In the monsoon, stay out of the water and follow any closures. The rocks at Sahastradhara are always wet, so wear footwear with grip."}, {"h": "Frequently asked questions"}, {"faq": [["Which is better, Maldevta or Sahastradhara?", "Sahastradhara has more to do, with the caves, sulphur pools, ropeway and rides. Maldevta is quieter and better for a slow afternoon by the river. If you have time, do both in one day."], ["How far is Maldevta from Sahastradhara?", "About 9 km."], ["Is there an entry fee at Maldevta or Sahastradhara?", "No. Both are free to enter. At Sahastradhara the ropeway and rides are ticketed separately."], ["Which is better for kids?", "Sahastradhara, because of the ropeway, rides and food stalls. Keep children out of the water after rain at both places."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Read our full guides to Maldevta and Sahastradhara for directions, food and where to stay.", "cta": {"href": "/explore/places/nature/", "label": "Browse Nature"}}]},
{"slug": "mall-of-dehradun", "t": "Mall of Dehradun: Stores, PVR, Food and How to Get There", "seo": "Mall of Dehradun: Shops List, PVR, Timezone, Timings", "desc": "Uttarakhand's largest mall, on Haridwar Road. Which brands are there, the PVR INOX multiplex, Timezone, the food court, the Lemon Tree hotel and directions.", "cat": "Shopping", "min": 3, "date": "10 Nov 2026", "img": "aerial", "ex": "Uttarakhand's largest mall, on Haridwar Road. Which brands are there, the PVR INOX multiplex, Timezone, the food court, the Lemon Tree hotel and directions.", "sec": "shopping", "sub": "malls", "body": [{"p": "Mall of Dehradun opened on 1 June 2024 on Haridwar Road, at Mohkampur Khurd on the southern side of the city. Pacific Group, which also runs Pacific Mall on Rajpur Road, calls it the largest shopping destination in Uttarakhand, with over 10 lakh square feet of built-up space. It's aimed at shoppers from Haridwar, Rishikesh, Roorkee and Saharanpur as well as Dehradun."}, {"h": "Stores and brands"}, {"p": "These are brands named in Pacific Group's launch announcement and on the brands' own store pages. Stores open and close, so check a brand's store locator before making a special trip."}, {"ul": ["Department and fashion stores: Lifestyle, Westside, Pantaloons and Homecentre.", "Premium and international brands: Lacoste, Guess, Gant and Onitsuka Tiger.", "Beauty: Nykaa Luxe.", "Electronics: Croma."]}, {"h": "Cinema and entertainment"}, {"p": "The PVR INOX multiplex is on the second floor. Timezone, on the fourth floor, has an arcade, bowling, VR and spin cars, and is open from 11 am to 10 pm every day, which makes the mall an easy outing with children."}, {"h": "Food"}, {"p": "The food court gives space to Uttarakhand food, which is unusual for a mall food court."}, {"h": "Hotel on site"}, {"p": "There's a Lemon Tree hotel on the same premises. It's useful if you're coming from out of town to shop or catch a film and want to stay the night."}, {"h": "How to get there"}, {"p": "The mall is on Haridwar Road, on the way out of the city towards Doiwala and Rishikesh. From the Clock Tower, take Haridwar Road south. If you're coming from Rajpur Road or the Mussoorie side, leave extra time for the drive across town."}, {"p": "For anyone living in Doiwala, Rishikesh Road or the Haridwar Road colonies, it's the closest big mall. If you live on the north side of the city, Pacific Mall on Rajpur Road is closer and has many of the same kinds of stores."}, {"h": "Mall of Dehradun vs Pacific Mall"}, {"p": "Mall of Dehradun is newer and much bigger, with more premium international brands, Croma and the Lemon Tree hotel. Pacific Mall is closer for most people in the city, and it has Shoppers Stop and Lifestyle. Both have PVR cinemas."}, {"h": "Frequently asked questions"}, {"faq": [["Where is Mall of Dehradun?", "On Haridwar Road at Mohkampur Khurd, on the southern side of Dehradun."], ["When did Mall of Dehradun open?", "On 1 June 2024."], ["Is there a PVR at Mall of Dehradun?", "Yes, a PVR INOX multiplex on the second floor."], ["Which brands are at Mall of Dehradun?", "Lifestyle, Westside, Pantaloons, Homecentre, Lacoste, Guess, Gant, Onitsuka Tiger, Nykaa Luxe, Croma and Timezone are among the brands named at launch. Check a brand's store locator before you go."], ["Is there a hotel at Mall of Dehradun?", "Yes, a Lemon Tree hotel on the same premises."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Mall of Dehradun has its own page on Doon Dekho with directions. Read our guide to all the malls in Dehradun, or browse Explore → Shopping → Malls & cinemas.", "cta": {"href": "/explore/shopping/malls/", "label": "Browse Malls"}}]},
{"slug": "pacific-mall-dehradun", "t": "Pacific Mall Dehradun: Stores, PVR, Funky Island and Parking", "seo": "Pacific Mall Dehradun: Stores, PVR, Kids Zone and Parking", "desc": "Pacific Mall Dehradun on Rajpur Road, Jakhan: the big stores, the five-screen PVR, the Funky Island play centre, the food court, timings and parking.", "cat": "Shopping", "min": 3, "date": "10 Nov 2026", "img": "w-pacific", "ex": "Pacific Mall on Rajpur Road, Jakhan: the big stores, the five-screen PVR, the Funky Island play centre, the food court and parking.", "sec": "shopping", "sub": "malls", "body": [{"p": "Pacific Mall is on Rajpur Road at Jakhan, and for most people on the north side of Dehradun it's the nearest big mall. It's Pacific Group's first mall in the city; the much larger Mall of Dehradun on Haridwar Road is its second. Pacific Mall has around 1.2 lakh square feet of space and more than 120 stores."}, {"h": "Stores"}, {"p": "The big names are Shoppers Stop and Lifestyle, with brands like Levi's, Nike and Puma alongside. Stores change from time to time, so check a brand's store locator before making a special trip."}, {"h": "Cinema"}, {"p": "The PVR has five screens. It's the most convenient multiplex for anyone living on Rajpur Road, Jakhan, Kishanpur or the Mussoorie side."}, {"h": "Funky Island, for kids"}, {"p": "Funky Island is an indoor family entertainment centre in the mall. It has a 7D experience, bumper cars, 9D virtual reality rides, arcade games, a soft play area and party zones. Tickets start at ₹750, entry is for ages 4 and above, and it's open from about 11 am to 10:30 pm. Prices change, so check before you go."}, {"h": "Food"}, {"p": "There's a large food court with the usual chains. Rajpur Road also has some of the city's best-known cafés within a short drive, so if you want a proper sit-down meal, you have options outside the mall too."}, {"h": "Parking and timings"}, {"p": "The mall has parking for cars and two-wheelers. Most Dehradun malls are open from around 10 or 11 am to 10 pm."}, {"h": "Pacific Mall vs Mall of Dehradun"}, {"p": "Pacific Mall is closer for most of the city and easier for a quick trip or a film. Mall of Dehradun is bigger, with more international brands, Croma and a hotel on site, but it's on Haridwar Road on the far side of town."}, {"h": "Frequently asked questions"}, {"faq": [["Where is Pacific Mall in Dehradun?", "On Rajpur Road at Jakhan."], ["How many screens does the PVR at Pacific Mall have?", "Five."], ["Is there a kids' play area at Pacific Mall?", "Yes. Funky Island has bumper cars, VR rides, arcade games and a soft play area, for ages 4 and above."], ["Does Pacific Mall have parking?", "Yes, for cars and two-wheelers."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Pacific Mall has its own page on Doon Dekho with directions. Read our guide to all the malls in Dehradun, or browse the Rajpur Road cafés nearby.", "cta": {"href": "/explore/shopping/malls/", "label": "Browse Malls"}}]},
{"slug": "can-you-visit-ima-dehradun", "t": "Can You Visit IMA Dehradun? Chetwode Hall, the Museum and the Passing Out Parade", "seo": "Can You Visit IMA Dehradun? Rules and Passing Out Parade", "desc": "The Indian Military Academy isn't open like a tourist spot. What you can see in Dehradun, when the public is let in, and how the passing out parade works.", "cat": "Places", "min": 3, "date": "10 Nov 2026", "img": "w-ima", "ex": "The Indian Military Academy isn't open like a tourist spot. What you can see in Dehradun, when the public is let in, and how the passing out parade works.", "sec": "places", "sub": "attractions", "body": [{"p": "The Indian Military Academy is on the Dehradun–Chakrata road, about 7 km from the railway station. It trains officers for the Indian Army, and its main building, Chetwode Hall, is one of the most photographed in the city. On TripAdvisor it's one of the top-rated sights in Dehradun. But IMA is a working military academy, not a tourist attraction, and that changes how you can visit."}, {"h": "Can the public go inside IMA?"}, {"p": "Not on a normal day. You need special permission to enter the campus. The public is let in on GC day, the graduation day for gentleman cadets. The passing out parade is watched by the cadets' families and guests."}, {"p": "From the road, you can see the academy's gates and some of its buildings as you drive along Chakrata Road. Don't stop at the gates or take photos there; it's a military area."}, {"h": "A short history"}, {"p": "IMA was founded in 1932 on the campus of the former Railway College. Chetwode Hall is named after Field Marshal Sir Philip Chetwode, who was Commander-in-Chief of India at the time and inaugurated the academy."}, {"p": "The campus has a museum, a war memorial and an 18-hole golf course. These are inside the campus, so they're only open to those with permission."}, {"h": "The passing out parade"}, {"p": "The passing out parade is held on the Chetwode Building drill square, usually in June and December. The June 2026 parade was on 13 June, with President Droupadi Murmu as the reviewing officer. The December 2025 parade commissioned 491 cadets, including cadets from friendly foreign countries."}, {"p": "The parade starts early, around 7:30 am, and families travel from across the country to watch."}, {"h": "If you can't get in"}, {"p": "The Doon School, FRI and the Zonal Anthropological Museum are all close by on the same side of the city. FRI has six museums and a 450-hectare campus that you can visit with a ticket. The Zonal Anthropological Museum is about 500 m from FRI."}, {"h": "Frequently asked questions"}, {"faq": [["Can I visit IMA Dehradun?", "Not without special permission. The public is allowed in on GC day, the cadets' graduation day."], ["When is the IMA passing out parade?", "Usually in June and December. The June 2026 parade was held on 13 June."], ["Can I watch the IMA passing out parade?", "Families and guests of the cadets attend. Check the academy's official announcements for access."], ["How far is IMA from Dehradun railway station?", "About 7 km, along the Chakrata road."], ["What can I see near IMA?", "FRI and the Zonal Anthropological Museum are close by, and both are open to the public."]]}, {"h": "Find more on Doon Dekho"}, {"p": "IMA, FRI and the Zonal Anthropological Museum each have their own page on Doon Dekho. Read our FRI visitor guide for fees and timings.", "cta": {"href": "/explore/places/attractions/", "label": "Browse Attractions"}}]},
{"slug": "jhanda-mela-dehradun", "t": "Jhanda Mela Dehradun 2027: Date, History and What Happens", "seo": "Jhanda Mela Dehradun 2027: Date, History and Flag Ceremony", "desc": "Dehradun's oldest fair, at Guru Ram Rai Darbar Sahib, starts five days after Holi. When it falls in 2027, the story behind it and the flag-raising ceremony.", "cat": "Events", "min": 3, "date": "10 Nov 2026", "img": "w-darbar", "ex": "Dehradun's oldest fair, at Guru Ram Rai Darbar Sahib, starts five days after Holi. When it falls in 2027, the story behind it and the flag-raising ceremony.", "sec": "places", "sub": "spiritual", "body": [{"p": "The Jhanda Mela is the fair that Dehradun grew up around. It's held every year at Guru Ram Rai's Darbar Sahib in the old city, and it marks his arrival in the valley in the 1670s. Lakhs of people come for the first day, many of them from Punjab, Haryana, Rajasthan, Uttar Pradesh and Himachal Pradesh."}, {"h": "When is Jhanda Mela in 2027?"}, {"p": "The mela begins on the fifth day after Holi, the Panchami of Chaitra Krishna Paksha. Holi falls on Monday, 22 March 2027, so the Jhanda Mela should begin in the last week of March. Darbar Sahib announces the exact date closer to the time, so check before you plan around it."}, {"h": "The story behind it"}, {"p": "Guru Ram Rai was the elder son of Guru Har Rai, the seventh Sikh Guru. He reached the Doon valley in 1675 and set up his camp, his \"dera\", here. The fair began the following year, on his birthday. The camp is where the name comes from: \"Dera Dun\" became Dehradun."}, {"p": "Guru Ram Rai also started a community kitchen at the Darbar so that no visitor went hungry. The langar still runs during the mela. Darbar Sahib is the seat of the Udasin sect, and Mahant Devendra Das has headed it since 2000."}, {"h": "The flag ceremony"}, {"p": "The centre of the mela is the Jhanda Ji, a flag on a pole about 100 feet tall in the Darbar Sahib courtyard. On the first day, the old flag is brought down. Devotees bathe the pole with milk, curd, ghee, Ganga water and honey. Then it's dressed in fresh covers, called gilaaf, and raised again."}, {"p": "The pole carries about 60 covers: 20 of velvet, 40 of cotton and a single darshani gilaaf. Pilgrims offer them as thanks or to fulfil a wish, and the chance to offer the darshani gilaaf is booked years ahead. The Tribune reported one devotee from Punjab who had booked it 25 years earlier."}, {"h": "The fair"}, {"p": "The main ceremony is on the first day, and the mela continues for several days after, with crowds through the old city around Jhanda Bazaar."}, {"h": "Visiting tips"}, {"p": "Go early on the first day if you want to see the flag raised. The crowds build quickly through the morning."}, {"p": "Roads around Darbar Sahib and the Clock Tower are heavily congested during the mela. Park well away and walk, or take an auto."}, {"p": "Take off your shoes where asked inside Darbar Sahib."}, {"h": "Frequently asked questions"}, {"faq": [["When is Jhanda Mela 2027?", "It begins five days after Holi. With Holi on 22 March 2027, the mela should start in the last week of March. Check Darbar Sahib's announcement for the exact date."], ["Where is Jhanda Mela held?", "At Guru Ram Rai Darbar Sahib in the old city of Dehradun, near Jhanda Bazaar."], ["Why is Jhanda Mela celebrated?", "It marks Guru Ram Rai's arrival in the Doon valley in 1675 and is held around his birthday."], ["How long does Jhanda Mela last?", "The main flag ceremony is on the first day, and the fair continues for several days after."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Darbar Sahib has its own page on Doon Dekho with directions. Read our guide to temples in Dehradun, or Holi in Dehradun for the week before.", "cta": {"href": "/place/darbar-sahib-jhanda-sahib/", "label": "See Darbar Sahib"}}]},
{"slug": "holi-in-dehradun", "t": "Holi in Dehradun 2027: Date, Where to Celebrate and What to Know", "seo": "Holi in Dehradun 2027: Date and Where to Celebrate", "desc": "Holi falls on 22 March 2027, with Holika Dahan the evening before. Where people in Dehradun celebrate, safety tips and what follows: the Jhanda Mela.", "cat": "Events", "min": 3, "date": "10 Nov 2026", "img": "w-clock", "ex": "Holi falls on 22 March 2027, with Holika Dahan the evening before. Where people in Dehradun celebrate, safety tips and what follows: the Jhanda Mela.", "sec": "food", "sub": "bakeries", "body": [{"p": "Holi in 2027 falls on Monday, 22 March. Holika Dahan, the bonfire the night before, is on Sunday, 21 March, after sunset. In Dehradun the day is mostly celebrated at home and in the colonies, with neighbours, colours and gujiya, and the Jhanda Mela follows a few days later."}, {"h": "Holi 2027 dates"}, {"ul": ["Holika Dahan (Chhoti Holi): Sunday, 21 March 2027, in the evening after sunset.", "Holi (Dhulandi, the day of colours): Monday, 22 March 2027."]}, {"p": "The Purnima tithi begins at 6:21 pm on 21 March and ends at 4:13 pm on 22 March."}, {"h": "How Dehradun celebrates"}, {"p": "Holika Dahan bonfires are lit in mohallas and colony grounds across the city on the evening before Holi. The next morning is for colours. Most of the playing happens in residential colonies and on the streets outside homes."}, {"p": "Hotels, resorts and clubs in and around the city usually hold Holi parties with music and colours. Tickets go on sale in the weeks before; check event listing sites and the hotels' own pages."}, {"p": "For sweets, order gujiya from a bakery or sweet shop a few days ahead."}, {"h": "A local tradition"}, {"p": "A Dehradun theatre group, Hamari Pehchan, starts its yearly Holi performance at Tapkeshwar Temple in Garhi Cantt."}, {"h": "Safety tips"}, {"p": "Use dry, skin-safe colours, and oil your skin and hair before you go out."}, {"p": "Don't throw colour or water at people who don't want to play, especially on the main roads."}, {"p": "Don't drink and drive. Police checking is strict on Holi."}, {"p": "Keep pets indoors. Colours and loud noise upset them."}, {"h": "After Holi: the Jhanda Mela"}, {"p": "Five days after Holi, Guru Ram Rai Darbar Sahib holds the Jhanda Mela, Dehradun's oldest fair. In 2027 it should begin in the last week of March. Read our Jhanda Mela guide for what happens and when."}, {"h": "Frequently asked questions"}, {"faq": [["When is Holi in 2027?", "Monday, 22 March 2027. Holika Dahan is on the evening of Sunday, 21 March."], ["Where can I celebrate Holi in Dehradun?", "In your colony with neighbours, or at Holi parties held by hotels, resorts and clubs. Check event listing sites in the weeks before."], ["What happens after Holi in Dehradun?", "The Jhanda Mela at Guru Ram Rai Darbar Sahib begins five days after Holi."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Read our guides to the Jhanda Mela and to Dehradun's bakeries for gujiya and sweets.", "cta": {"href": "/explore/food/bakeries/", "label": "Browse Bakeries"}}]},
{"slug": "running-in-dehradun", "t": "Running in Dehradun: Routes, Tracks, Trails and Races", "seo": "Running in Dehradun: Best Routes, Tracks and Races", "desc": "Where to run in Dehradun: Rajpur Road, Gandhi Park, the synthetic track at Raipur, the trails above Rajpur, and the city's marathons and ultra runs.", "cat": "Fitness", "min": 4, "date": "9 Nov 2026", "img": "run", "ex": "Where to run in Dehradun: Rajpur Road, Gandhi Park, the synthetic track at Raipur, the trails above Rajpur, and the city's marathons and ultra runs.", "sec": "health", "sub": "running", "body": [{"p": "Dehradun sits in the Doon Valley between the Himalayan foothills and the Shivalik range. For a runner that means you can pick a flat loop in the city or a climb that starts at the edge of town. The city now has a race calendar of its own too, from a full marathon in October to a 75 km uphill ultra in spring."}, {"h": "Road routes in the city"}, {"h3": "Rajpur Road"}, {"p": "Rajpur Road runs north from the Clock Tower towards Rajpur and the foot of the Mussoorie hills, gaining height as it goes. The lower half, past the malls and cafés, is busy with traffic from mid-morning, so run it early. The upper end beyond Jakhan has less traffic. Out to Rajpur and back makes a long run with a steady climb on the way out and an easy return."}, {"h3": "Old Mussoorie Road"}, {"p": "From Rajpur, Old Mussoorie Road heads up past Café Marigold and Sai Mandir. It's narrower than Rajpur Road, so watch for vehicles on the bends."}, {"h3": "Cantonment roads"}, {"p": "Garhi Cantt and Clement Town are cantonment areas with their own road network away from the city centre. Follow the signboards and don't enter areas marked as restricted."}, {"h": "Parks and tracks"}, {"h3": "Gandhi Park, Rajpur Road"}, {"p": "Gandhi Park, near the Clock Tower, has paths for walking and jogging and is open from 7 am to 7 pm. The loops are short, so it suits easy runs and drills more than long distance."}, {"h3": "Maharana Pratap Sports College, Raipur"}, {"p": "The sports college at Raipur has a 400 m synthetic track. Public access isn't clear, so ask at the gate before you plan track sessions there."}, {"h": "Trails above the city"}, {"p": "The hills above Rajpur and around Mussoorie have trails for runners who are comfortable climbing. Trail Run Project lists several:"}, {"ul": ["The Rajpur–Jharipani trail, also called the Kipling Trail, about 4.7 km", "The Upper Rispana Gorge circuit, about 6.3 km with roughly 430 m of climb and descent", "The Jabarkhet–Kolti Nala–Landour Cemetery route, about 7.7 km", "The Old Potato Trail, about 9.6 km", "The Mussoorie Urban Trail, about 9.9 km"]}, {"p": "Run the trails in daylight, carry water and tell someone your route."}, {"h": "Races in Dehradun"}, {"p": "The Sarmang Dehradun Marathon is listed by AIMS, the international association of marathons. Its 2026 edition was held on 4 October, with a 51 km ultra, the marathon, half marathon, 10 km, 5 km and 2 km, all starting before sunrise."}, {"p": "The Dehradun Ultra Run is a 75 km uphill course on the city's outskirts. Its second edition, in March 2025, had about 500 runners, up from 150 the year before, according to ThePrint."}, {"p": "There are also half marathons and 10K runs through the year, including the Dehradun Half Marathon and the Dehradun Navy Half Marathon. Dates change every year, so check race listing sites before you plan your training."}, {"h": "When to run in Dehradun"}, {"p": "October to March is the best season. Winter mornings are cold and often foggy, so wear something bright if you're on the road before full light. From April to June, finish before the sun gets high. In the monsoon, keep to the roads and stay off the trails after heavy rain."}, {"h": "A few practical points"}, {"p": "Street dogs are common on early-morning roads. Slowing to a walk usually works better than running past."}, {"p": "Carry water on Rajpur Road and the hill routes, especially before shops open."}, {"p": "For women running alone, the busier stretches of Rajpur Road and the parks are a better choice before sunrise than empty side roads."}, {"h": "Frequently asked questions"}, {"faq": [["Where can I run in Dehradun?", "Rajpur Road for a long run with a climb, Gandhi Park for short easy loops, the Raipur sports college track for speed work if access is allowed, and the trails above Rajpur for hill running."], ["Is there a running track in Dehradun?", "Yes. Maharana Pratap Sports College in Raipur has a 400 m synthetic track. Check public access at the gate."], ["When is the Dehradun marathon?", "The Sarmang Dehradun Marathon was held on 4 October in 2026. Check the organiser's page for next year's date."], ["What is the best time of year to run in Dehradun?", "October to March. Summer runs need a very early start."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Browse Explore → Health & Fitness for gyms and yoga studios in Dehradun.", "cta": {"href": "/explore/health/", "label": "Browse Health & Fitness"}}]},
{"slug": "maldevta-dehradun-guide", "t": "Maldevta, Dehradun: How to Get There, What to Do and Where to Eat", "seo": "Maldevta Dehradun: Distance, How to Reach, Things to Do", "desc": "Maldevta is about 13 km from the Clock Tower, where the Song river meets the Sahastradhara stream. How to get there, the canal walk, food shacks and stays.", "cat": "Places", "min": 4, "date": "9 Nov 2026", "img": "w-maldevta", "ex": "Maldevta is about 13 km from the Clock Tower, where the Song river meets the Sahastradhara stream. How to get there, the canal walk, food shacks and stays.", "sec": "places", "sub": "nature", "body": [{"p": "Maldevta is the riverside valley east of Dehradun where the Song river and the stream from Sahastradhara meet. It's about 13 km from the Clock Tower and around 18 km from ISBT, and on a free afternoon most of the city seems to know the way. On weekends the river banks fill up with families, and Maggi and momo shacks open along the water."}, {"h": "How to get to Maldevta"}, {"p": "Take Sahastradhara Road out of the city and turn towards Raipur, then follow the road to Maldevta. By car it's 40 to 45 minutes from ISBT, a little less from the Clock Tower if traffic is kind. Shared autos and local buses run from Dehradun, but a scooter or a cab is easier if you want to stop along the way."}, {"p": "The newer direct road from Dehradun to Dhanaulti also passes through Maldevta."}, {"h": "What to do at Maldevta"}, {"p": "Sit by the river. That's the honest answer for most visitors. The Song is wide and shallow in most months, and people spread a sheet under the trees and stay the afternoon. Don't go into the water after rain, when the river rises fast."}, {"p": "The canal walk is the part most guides miss. Dehradun's old canal system still runs here. The Kalanga canal takes water from the Song, the Sahastradhara stream and the Bandal river, and a short detour off the main road brings you to the aqueduct where the canal crosses the Sahastradhara stream. Proby Cautley, the British engineer who later worked on the Upper Ganga Canal at Haridwar, built the first aqueduct on the Kalanga canal in the 1840s. You can walk across it and follow the canal to Do Naali, where the channels from Sahastradhara and the Song meet. Do Naali is busy on weekends and has its own tea and Maggi stalls."}, {"p": "Near the bridge there's an old water mill (gharat) that locals brought back into use a few years ago."}, {"p": "The temple by the canal gives the place its name. One local explanation is that \"mal\" means goods, because the valley sat on an old trade route."}, {"p": "If you like birds, come early. The river edge and the fields on either side are good for a slow morning walk with binoculars."}, {"h": "Where to eat"}, {"p": "Don't expect restaurants. Maldevta is a place for masala Maggi, momos, bread pakoda and chai from the riverside shacks, and that's most of the fun. If you want a proper meal, eat on Sahastradhara Road on the way back, or carry a packed lunch."}, {"p": "Carry your own water, and take your plastic back with you. The banks get messy after a busy Sunday."}, {"h": "Where to stay"}, {"p": "There are a few stays along the river if you want to make a night of it. Four Banyans Spirit and Nature Resort, at Seraki, has tents on the Song river with meditation sessions and village walks. Maldevta Farms is a farm stay with breakfast. Prices change with the season, so check before you book."}, {"h": "Best time to visit Maldevta"}, {"p": "October to March is the most comfortable. Winter afternoons are warm in the sun and the river is low. Summer mornings work if you leave early. In the monsoon (July to September) the valley is at its greenest, but paths get slippery and the river can rise without warning."}, {"h": "Combine it with"}, {"p": "Sahastradhara is about 9 km away, so the two make an easy half day. Robber's Cave and Tapkeshwar Temple are on the other side of the city, so keep them for a different day."}, {"h": "Frequently asked questions"}, {"faq": [["How far is Maldevta from Dehradun?", "About 13 km from the Clock Tower and 18 km from ISBT, roughly 40 to 45 minutes by car."], ["Is there an entry fee at Maldevta?", "No. It's an open riverside area. You only pay for food, parking where it's charged, or a stay."], ["Can you swim at Maldevta?", "People paddle in the shallows, but the river rises quickly after rain. Stay out of the water in the monsoon and after any heavy shower in the hills."], ["What is the best time to visit Maldevta?", "October to March. Weekday mornings are the quietest."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Maldevta, Sahastradhara and the resorts nearby all have their own pages on Doon Dekho, with directions. Browse Explore → Places to Visit → Nature.", "cta": {"href": "/explore/places/nature/", "label": "Browse Nature"}}]},
{"slug": "snowfall-near-dehradun", "t": "Snowfall Near Dehradun: Where and When to See Snow", "seo": "Snowfall Near Dehradun: Dhanaulti, Chakrata, Kanatal", "desc": "Snowfall near Dehradun: Dhanaulti, Chakrata, Kanatal and Mussoorie, how far each one is from the city, which months to go and what to check before you drive.", "cat": "Places", "min": 3, "date": "9 Nov 2026", "img": "mountain", "ex": "The nearest places to Dehradun that get snow, how far each one is, which months to go and what to check before you drive up.", "sec": "places", "sub": "nature", "body": [{"p": "Dehradun itself doesn't get snow. The valley is too low, and winter here means foggy mornings and sunny afternoons. But within two hours of the city there are hills that do get snow most winters, and every December a lot of us start checking the weather for Dhanaulti and Chakrata."}, {"p": "These are the four places people from Doon usually drive to, with distances from Dehradun."}, {"h": "Dhanaulti, about 59 km"}, {"p": "Dhanaulti sits at about 2,286 m on the Mussoorie–Chamba road, 24 km past Mussoorie. It's the most common snow trip from Dehradun because it's close. The Amber and Dhara eco parks are about 200 m apart and are pleasant to walk through when they're white. Surkanda Devi temple is close by if you want to add a climb. Winter temperatures run from about 7°C down to -1°C."}, {"h": "Chakrata, about 89 km"}, {"p": "Chakrata is an Army cantonment town north-west of Dehradun, reached through Kalsi. It's further and the road is slower, but it's quieter than the Mussoorie side. News reports from past winters mention snowfall around Chakrata in December. Tiger Falls, Deoban and the Budher caves are the usual sights. It is a cantonment, so carry ID and follow the signboards."}, {"h": "Kanatal, about 78 km"}, {"p": "Kanatal is on the Chamba–Mussoorie road, 38 km beyond Mussoorie and 18 km from Chamba. It's mostly known for camping. Heavy snowfall in winter often blocks the roads here, which is worth knowing before you plan a day trip. Winter temperatures range from about -5°C to 10°C."}, {"h": "Mussoorie, about 32 km"}, {"p": "Mussoorie is the closest and the easiest, but it gets less snow than Dhanaulti and it doesn't come every year. Landour, above the town, has the better chance. If snow is forecast, Mussoorie fills up fast, so go on a weekday if you can."}, {"p": "When does it snow near Dehradun?"}, {"p": "Most snow falls between late December and February. Dates change every year and depend on western disturbances, so there is no fixed week to book. Watch the IMD forecast and local news from mid-December. Winter rain in Dehradun usually comes with snow in the higher hills."}, {"h": "Before you drive up"}, {"p": "After a fresh snowfall, roads to Dhanaulti and Kanatal can close for hours. Police sometimes stop vehicles until the road is cleared."}, {"p": "Leave early. Traffic piles up on the Mussoorie side on snow weekends, and you want to be coming back down before dark when the road freezes."}, {"p": "Carry warm layers, gloves and a spare pair of socks. Your shoes will get wet."}, {"p": "If you're not used to driving on snow, park where the snow starts and walk, or hire a local taxi."}, {"p": "Fill up with fuel in Dehradun before you start."}, {"h": "Frequently asked questions"}, {"faq": [["Which is the nearest place to Dehradun for snowfall?", "Mussoorie is the closest at about 32 km, but Dhanaulti, about 59 km away, gets snow more reliably."], ["When is the best time to see snow near Dehradun?", "Late December to February. Check the forecast and local news before you go, because snowfall dates change every year."], ["Does Dehradun get snow?", "No. The city is in the valley and doesn't get snow. The nearest snow is in the hills above Mussoorie."], ["Is it safe to drive to Dhanaulti in snow?", "The road can close after heavy snow, and it freezes after dark. Go early, come down before sunset, and don't push on if police have stopped traffic."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Dhanaulti, Kanatal and Chakrata each have their own page on Doon Dekho with distance and tips. Browse Explore → Places to Visit → Nature.", "cta": {"href": "/explore/places/nature/", "label": "Browse Nature"}}]},
{"slug": "best-cafes-in-dehradun", "t": "Best Cafes in Dehradun: Where to Go Beyond Rajpur Road", "seo": "Best Cafes in Dehradun 2026: A City-Wide Local Guide", "desc": "Cafes across Dehradun, from Rajpur Road to Dalanwala, Chakrata Road and Garhi Cantt, with what each one is known for. A local guide, nobody paid to be on it.", "cat": "Food", "min": 3, "date": "9 Nov 2026", "img": "hero-cafe", "ex": "Cafes across Dehradun, from Rajpur Road to Dalanwala, Chakrata Road and Garhi Cantt, with what each one is known for. A local guide, nobody paid to be on it.", "sec": "food", "sub": "cafes", "body": [{"p": "Search for cafes in Dehradun and most of what comes up is written by a cafe about itself. This list is different. Nobody paid to be on it, and it covers the whole city, not just the stretch of Rajpur Road that every list repeats. We already have a separate guide to the Rajpur Road cafes, so this one spends more time in Dalanwala, Chakrata Road and Garhi Cantt."}, {"p": "Timings and menus in Dehradun cafes change often. Treat the dishes below as what each place is known for, and check opening hours before you set out."}, {"h": "Rajpur and Old Mussoorie Road"}, {"p": "Café Marigold is inside the Shehanshahi Ashram grounds on Old Mussoorie Road. It has a brick interior, a big outdoor seating area and all-day breakfast, and it's one of the calmest places in the city to sit with a book."}, {"p": "Café De Piccolo, near Sai Mandir on Old Mussoorie Road, is the one people go to for Italian food and the view."}, {"p": "Chhaya Café is a small place in Birgirwali at the top of Rajpur Road, for pizza and sandwiches after a walk."}, {"p": "The Mudcup Cafe on upper Rajpur Road does pancakes, cappuccino and masala chai, and opens early enough for breakfast."}, {"h": "Rajpur Road, lower end"}, {"p": "Rising Dough, opposite Meedo Plaza, is a café and bakery with a long menu and fair prices. Its cheesecake and apple pie are what regulars order."}, {"p": "Kalsang AMA Café on Rajpur Road is one of the older cafés in the city, with Tibetan, Thai and continental food and a lot of baked things. The thukpa is a good winter order."}, {"p": "Eltham Bakery & Coffee House at Pacific Hills opens early, so it works for a breakfast stop on the way up to Mussoorie. The caramel pudding is the usual recommendation."}, {"h": "Dalanwala and Race Course"}, {"p": "Café Razzmatazz is in an old bungalow on Pritam Road near Race Course, with garden seating away from the traffic. Go for coffee and lemon tart, or the soups in winter."}, {"p": "Waffles & Crepes on EC Road is a dessert stop for waffles, crepes and pancakes."}, {"h": "Chakrata Road"}, {"p": "Eddie's Patisserie in Yamuna Colony is a bakery café with outdoor seating. Hazelnut pastry and mud cake are the reason to go. It has been listed as closed on Tuesdays, so check before you go."}, {"h": "Garhi Cantt"}, {"p": "Krazy For Coffee, in Mee Market opposite the RIMC gate, does burgers, pizzas and lattes. If you're visiting Tapkeshwar Temple, it's a short ride away."}, {"h": "How to pick"}, {"p": "For a long, quiet sit, choose Café Marigold or Café Razzmatazz. For breakfast, Eltham or The Mudcup. With a group of friends and a budget, Rising Dough or Waffles & Crepes. On weekday afternoons you'll usually get a table without waiting."}, {"h": "Frequently asked questions"}, {"faq": [["Which is the best cafe in Dehradun?", "It depends on what you want. Café Marigold and Café Razzmatazz are the calmest, Rising Dough is the best value, and Café De Piccolo has the view."], ["Which cafes in Dehradun are good for breakfast?", "Eltham Bakery & Coffee House at Pacific Hills and The Mudcup Cafe on upper Rajpur Road both open early. Café Marigold serves breakfast all day."], ["Are there good cafes outside Rajpur Road?", "Yes. Café Razzmatazz and Waffles & Crepes are in Dalanwala, Eddie's Patisserie is on Chakrata Road, and Krazy For Coffee is in Garhi Cantt."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Every café here has its own page on Doon Dekho with directions. Browse Explore → Food → Cafes, or read our guide to the Rajpur Road cafés.", "cta": {"href": "/explore/food/cafes/", "label": "Browse Cafes"}}]},
{"slug": "christmas-new-year-in-dehradun", "t": "Christmas and New Year in Dehradun 2026: Churches, Cafes and the Mussoorie Carnival", "seo": "Christmas and New Year in Dehradun 2026: What to Do", "desc": "Midnight mass at Dehradun's churches, bakeries for Christmas cake, the Winterline Carnival in Mussoorie and quieter ways to spend New Year's Eve in Doon.", "cat": "Food", "min": 4, "date": "9 Nov 2026", "img": "bakery", "ex": "Midnight mass at Dehradun's churches, bakeries for Christmas cake, the Winterline Carnival in Mussoorie and quieter ways to spend New Year's Eve in Doon.", "sec": "food", "sub": "bakeries", "body": [{"p": "December in Dehradun is cold in the mornings and sunny by noon, and the roads fill with visitors on their way up to Mussoorie. Christmas here is smaller than in Mussoorie or Landour, but the churches hold midnight mass and the old bakeries do a steady trade in plum cake. This guide covers Christmas Eve, Christmas Day and New Year's Eve, in town and up the hill."}, {"h": "Christmas in Dehradun"}, {"h3": "Churches and midnight mass"}, {"p": "St. Francis Church and St. John's Church are two of the churches where special masses are held at Christmas, according to past newspaper reports. Midnight mass on 24 December is the main service. Most churches welcome visitors, but go early, sit at the back and keep your phone away during the service."}, {"p": "Mass timings are put up on church notice boards in the week before Christmas. Check those rather than relying on last year's times."}, {"h3": "Christmas cake"}, {"p": "Dehradun's old bakeries are the reason a lot of people here buy Christmas cake at all. Ellora's Melting Moments on Rajpur Road is the best-known name, and Quality Bakery near the Clock Tower is another old favourite. Order plum cake a few days ahead, because the popular ones sell out close to the 25th. Our bakeries guide has more names."}, {"h3": "Cafes for Christmas Day"}, {"p": "For a slow Christmas afternoon, Café Marigold on Old Mussoorie Road and Café Razzmatazz near Race Course both have outdoor seating, which is pleasant in the December afternoon sun. Our cafés guide lists more across the city."}, {"h": "Christmas in Mussoorie and Landour"}, {"p": "If you want the full Christmas feeling, drive up. Mussoorie is about 32 km from Dehradun, and Landour, above it, has the old churches and the quiet lanes people come for. The road gets heavy traffic in the last week of December, so leave early and come back before dark."}, {"p": "The Winterline Carnival in Mussoorie usually runs from 26 to 30 December. The 2025 edition opened on 24 December and closed on 30 December, with folk performances, street art, food stalls and evening concerts on Mall Road, which is closed to vehicles during the carnival. Check the 2026 dates closer to the time; the schedule is usually announced in mid-December."}, {"p": "The winterline itself is a band of colour along the horizon at sunset, seen from Mussoorie between mid-October and January. Gun Hill, Lal Tibba and Camel's Back Road are the usual places to watch it, around 5:15 to 6 pm."}, {"h": "New Year's Eve in Dehradun"}, {"p": "Most New Year's Eve parties in Dehradun are at hotels and clubs. Tickets usually go on sale in December. If you prefer something quieter, book a table at a café or restaurant for an early dinner and be home before the roads fill up."}, {"p": "The Mussoorie road is the busiest it gets all year on 31 December. Police often put traffic restrictions in place on the way up. If you're going to Mussoorie for New Year, book your stay well ahead and check the traffic advisories issued by Dehradun Police before you leave."}, {"p": "Don't drink and drive. Checking is strict on New Year's Eve."}, {"h": "A December day plan"}, {"ul": ["Morning: plum cake and coffee at a Rajpur Road bakery.", "Afternoon: sit in the sun at a café in Rajpur or Dalanwala, or walk the Tibetan Market near the Parade Ground for winter jackets.", "Evening: midnight mass on Christmas Eve, or drive up to Mussoorie early enough to catch the winterline."]}, {"h": "Frequently asked questions"}, {"faq": [["Where can I attend midnight mass in Dehradun?", "St. Francis Church and St. John's Church have held special Christmas masses in past years. Check the church notice board for this year's timings."], ["What are the dates of the Mussoorie Winterline Carnival?", "It usually runs from 26 to 30 December. In 2025 it ran from 24 to 30 December. Check the official announcement for 2026."], ["Where can I buy Christmas cake in Dehradun?", "Ellora's Melting Moments on Rajpur Road and Quality Bakery near the Clock Tower are the two best-known names. Order a few days ahead."], ["Is it a good idea to drive to Mussoorie on New Year's Eve?", "Only if you have a booking and leave early. Traffic is heavy and police often restrict vehicles on the way up."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Our bakeries, cafés and markets guides list everything mentioned here with directions. Browse Explore → Food.", "cta": {"href": "/explore/food/bakeries/", "label": "Browse Bakeries"}}]},
{"slug": "malls-in-dehradun", "t": "Malls in Dehradun: Shops, Cinemas, Food Courts and Parking", "seo": "Malls in Dehradun 2026: Cinemas, Food Courts, Parking", "desc": "Malls in Dehradun compared: Pacific Mall, Mall of Dehradun, Centrio and Crossroads. Where each one is, which cinema it has, the food courts and parking.", "cat": "Shopping", "min": 3, "date": "9 Nov 2026", "img": "w-pacific", "ex": "The four main malls in Dehradun, where each one is, which cinema it has, what's in the food court and how parking works.", "sec": "shopping", "sub": "malls", "body": [{"p": "Dehradun has four malls that most people actually go to. Two belong to the same company, and they are on opposite sides of the city. Which one you pick usually comes down to where you live and which cinema is showing the film you want."}, {"h": "Pacific Mall, Rajpur Road"}, {"p": "Pacific Mall in Jakhan, on Rajpur Road, is the Pacific Group's first mall in Dehradun. It has a five-screen PVR, a large food court and big stores such as Shoppers Stop and Lifestyle, along with brands like Levi's and Nike. There's parking for cars and two-wheelers in the building."}, {"p": "It's busiest on weekend evenings. If you're coming from the Mussoorie side, it's the most convenient."}, {"h": "Mall of Dehradun, Haridwar Road"}, {"p": "Mall of Dehradun is the newer and much bigger one, opened by the same Pacific Group in June 2024. It's at Mohkampur Khurd on Haridwar Road, on the southern side of the city. With over 10 lakh square feet of built-up space it's the largest mall in Uttarakhand. The PVR INOX multiplex is on the second floor. The food court gives space to Uttarakhand food, and there's a Lemon Tree hotel on the same premises."}, {"p": "If you live in Doiwala, Rishikesh Road or the Haridwar Road colonies, this is the closer mall. From Rajpur Road it's a long drive across town, so plan for the traffic."}, {"h": "Centrio Mall, Tagore Marg"}, {"p": "Centrio is on Rabindranath Tagore Marg in Vijay Colony, near the Cantonment side of the city. The PVR is on the fourth floor, and the stores include Lifestyle, Westside and Adidas. The food court is called FoodRio."}, {"h": "Crossroads Mall, Old Survey Road"}, {"p": "Crossroads, at 1 Old Survey Road in Karanpur, is compact. It has a multiplex, a food court, a gaming zone and a kids' play area, and valet parking. It's open roughly 11 am to 11 pm, which is a little later than the others."}, {"p": "Which mall should you go to?"}, {"p": "For the biggest choice of shops, go to Mall of Dehradun or Pacific Mall. For a quick film in the city centre, Centrio or Crossroads. With small children, Crossroads has a play area and is easy to get around."}, {"h": "Timings and parking"}, {"p": "Most malls in Dehradun open around 10 or 11 am and close around 10 or 11 pm. All four have parking on site."}, {"h": "Frequently asked questions"}, {"faq": [["Which is the biggest mall in Dehradun?", "Mall of Dehradun on Haridwar Road. It opened in June 2024 and is the largest mall in Uttarakhand."], ["Which malls in Dehradun have a PVR?", "Pacific Mall on Rajpur Road, Mall of Dehradun on Haridwar Road and Centrio Mall on Tagore Marg all have PVR multiplexes."], ["What are mall timings in Dehradun?", "Roughly 10 am to 10 pm. Crossroads Mall is open until about 11 pm."], ["Is there parking at Pacific Mall?", "Yes, for cars and two-wheelers."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Each mall has its own page on Doon Dekho with directions. Browse Explore → Shopping → Malls & cinemas.", "cta": {"href": "/explore/shopping/malls/", "label": "Browse Malls"}}]},
{"slug": "weekend-trips-from-dehradun", "t": "Weekend Trips from Dehradun Within 100 km", "seo": "Places Near Dehradun Within 100 km: Weekend Trips", "desc": "Mussoorie, Dhanaulti, Kanatal, Chakrata, Kalsi, Rishikesh and Haridwar: how far each is from Dehradun, what to do there and whether it works as a day trip.", "cat": "Places", "min": 3, "date": "9 Nov 2026", "img": "w-mussoorie-road", "ex": "Mussoorie, Dhanaulti, Kanatal, Chakrata, Kalsi, Rishikesh and Haridwar: how far each is from Dehradun, what to do there and whether it works as a day trip.", "sec": "places", "sub": "nature", "body": [{"p": "One good thing about living in Dehradun is how much is close by. You can be in the hills in an hour, on the Ganga in about the same, and back home for dinner. This list covers the places within roughly 100 km that people here actually go to on weekends, with the distance from Dehradun and whether a day trip is enough."}, {"h": "Up the hills"}, {"h3": "Mussoorie, about 32 km"}, {"p": "The obvious one. Mall Road, Camel's Back Road, Kempty Falls and Lal Tibba in Landour. A day trip works if you leave early, but weekend traffic on the Mussoorie road is heavy, so give yourself extra time coming down. From mid-October to January, stay till sunset at Gun Hill or Lal Tibba to see the winterline."}, {"h3": "Dhanaulti, about 59 km"}, {"p": "24 km past Mussoorie, at about 2,286 m. The Amber and Dhara eco parks, Surkanda Devi temple close by, and snow in most winters. It's a long day trip. An overnight stay makes it easier, especially in winter."}, {"h3": "Kanatal, about 78 km"}, {"p": "On the Chamba–Mussoorie road, 38 km beyond Mussoorie. People go for camping and for a quiet night away from Mussoorie's crowds. Heavy snow can block the roads in winter. Stay the night."}, {"h3": "Chakrata, about 89 km"}, {"p": "An Army cantonment town north-west of Dehradun, reached through Kalsi. Tiger Falls, Deoban and the Budher caves are the main sights. The road is slow and winding, so this is a weekend trip, not a day trip. Carry ID."}, {"h": "Closer to home"}, {"h3": "Kalsi, on the Chakrata road"}, {"p": "Kalsi, near the Yamuna on the way to Chakrata, has a boulder inscribed with Emperor Ashoka's edicts in the Brahmi script. It makes a good half-day trip on its own or a stop on the road to Chakrata."}, {"h3": "Asan Barrage, on the Dehradun–Paonta road"}, {"p": "The wetland at Asan was Uttarakhand's first Ramsar site. From November to March it fills with migratory ducks. Go early in the morning with binoculars."}, {"h3": "Maldevta, about 13 km, and Sahastradhara, about 14 km"}, {"p": "Both are close to the city but feel like an outing. Maldevta is for sitting by the Song river and the old canal walk. Sahastradhara has the sulphur springs and the ropeway. They are about 9 km apart and fit into one afternoon."}, {"h": "Down to the Ganga"}, {"h3": "Rishikesh, about 40 km"}, {"p": "Ram Jhula, the Ganga aarti at Triveni Ghat and rafting in season. A day trip is enough if you're not rafting."}, {"h3": "Haridwar, about 50 km"}, {"p": "Har Ki Pauri and the evening Ganga aarti are the reason to go. The aarti is at sunset, so arrive early to find a spot on the ghat. A day trip is enough."}, {"h": "How to choose"}, {"p": "With one free day and no car, take a bus to Rishikesh or Mussoorie. Buses run to both from Dehradun. With a car and a long weekend, go to Chakrata or Kanatal. For snow, Dhanaulti is the nearest dependable bet, between late December and February."}, {"h": "Frequently asked questions"}, {"faq": [["Which places can I visit near Dehradun in one day?", "Mussoorie, Rishikesh, Haridwar, Kalsi, Maldevta and Sahastradhara all work as day trips. Dhanaulti is possible in a long day."], ["What is the best hill station near Dehradun for a weekend?", "Chakrata or Kanatal if you want quiet, Mussoorie if you want shops and cafés."], ["How far is Chakrata from Dehradun?", "About 89 km, via Kalsi. The hill section is slow, so leave early."], ["Which hill station near Dehradun gets snow?", "Dhanaulti, Kanatal and Chakrata get snow in most winters. Mussoorie gets it less often."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Most places in this guide have their own page on Doon Dekho with distance and directions. Read our guide to snowfall near Dehradun for the winter trips.", "cta": {"href": "/explore/places/nature/", "label": "Browse Nature"}}]},
{"slug": "best-schools-in-dehradun", "t": "Best Schools in Dehradun: Boarding and Day Schools Compared", "seo": "Best Schools in Dehradun 2026: Boarding and Day Schools", "desc": "Dehradun's best-known boarding and day schools by board, gender and area, from The Doon School and Welham to newer CBSE and Cambridge campuses.", "cat": "Education", "min": 4, "date": "9 Nov 2026", "img": "w-doonschool", "ex": "Dehradun's best-known boarding and day schools by board, gender and area, from The Doon School and Welham to newer CBSE and Cambridge campuses.", "sec": "education", "sub": "schools", "body": [{"p": "Dehradun has been a school town for a long time. Families from across India send their children here to board, and families who live here have a long list of day schools to choose from. The hard part isn't finding a good school. It's narrowing the list down to the two or three that fit your child, your budget and the board you want."}, {"p": "This guide groups the best-known schools by type. It doesn't rank them, because \"best\" depends on the child. For each school you'll find the board, whether it's for boys, girls or both, and where it is. Fees and admission dates change every year, so check those on each school's own website."}, {"h": "The old boarding schools"}, {"p": "The Doon School, on Chakrata Road, is a boys' boarding school founded in 1935 on the old Chandbagh estate. It teaches the IB and ISC."}, {"p": "Welham Girls' School in Dalanwala is a girls' boarding school following ICSE and ISC. Welham Boys' School, also in Dalanwala, is a boys' boarding school on the CBSE board."}, {"p": "Rashtriya Indian Military College (RIMC) in Garhi Cantt was founded in 1922 and is run by the Ministry of Defence. It's a boys' boarding school that prepares cadets for the armed forces, with admission through its own entrance exam."}, {"p": "Up the hill, Woodstock School at Landour (founded 1854) is a co-educational IB boarding school, Convent of Jesus and Mary, Waverley (1845) is a girls' day and residential school in Mussoorie, and Oak Grove School at Jharipani (1888) is a co-ed CBSE school with day and boarding places."}, {"h": "Newer boarding and day-cum-boarding schools"}, {"p": "Selaqui International School is a co-educational CBSE boarding school with a large campus at Selaqui, west of the city."}, {"p": "The Asian School in Vasant Vihar (2000) is co-ed, CBSE, with day and boarding places."}, {"p": "The Indian Public School at Rajawala, reached via Prem Nagar (2001), is a co-ed CBSE boarding school."}, {"p": "Him Jyoti School on Sahastradhara Road (2005) is a CBSE boarding school for girls."}, {"p": "Ecole Globale International Girls' School at Horawala near Sahaspur (2012) is a girls' school with day and boarding places that offers both CBSE and Cambridge."}, {"p": "Vantage Hall Girls' Residential School at Doonga (2014) is a girls' residential school on the western edge of the city."}, {"p": "Doon International School's Riverside campus at Pondha (2015) is co-ed, day and boarding, with CBSE and Cambridge."}, {"p": "The Doon Global School at Jhajra on Chakrata Road is co-ed and CBSE, with day and boarding places."}, {"h": "Day schools in the city"}, {"p": "St. Joseph's Academy on Rajpur Road is a long-established boys' day school on the ICSE and ISC boards."}, {"p": "Delhi Public School, Dehradun, at Kalagaon off Sahastradhara Road (2008), is a co-educational day school."}, {"p": "Army Public School, Clement Town (1980), is a co-ed CBSE school in the cantonment, run mainly for the families of army personnel."}, {"h": "How to choose a school in Dehradun"}, {"p": "Start with the board. The IB and Cambridge schools suit families who may move abroad, while CBSE is the common choice for Indian entrance exams."}, {"p": "Then decide between boarding and day. Several schools above take both, which gives you room to change later."}, {"p": "Look at where the school is. Selaqui, Horawala and Pondha are a long way from Rajpur Road at school-run hours. For a day scholar, a long bus ride each way adds up over a school year."}, {"p": "Visit before you apply. Many schools hold open days or campus tours in the months before admissions open. Ask about class size, the hostel and what a normal day looks like."}, {"p": "Our separate guide to choosing a school in Dehradun goes through these questions in more detail."}, {"h": "Frequently asked questions"}, {"faq": [["Which is the best boarding school in Dehradun?", "The Doon School, Welham Boys' and Welham Girls' are the best known, but the right choice depends on your child, the board and your budget."], ["Which schools in Dehradun are co-educational?", "Selaqui International, The Asian School, The Indian Public School, Doon International School (Riverside), The Doon Global School, Delhi Public School and Army Public School are all co-ed."], ["Are there IB schools in Dehradun?", "Yes. The Doon School teaches the IB, and Woodstock School in Landour is an IB school."], ["Which schools in Dehradun offer Cambridge?", "Ecole Globale International Girls' School and Doon International School (Riverside campus) offer Cambridge alongside CBSE."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Every school here has its own page on Doon Dekho with its board, area and directions. Browse Explore → Education → Schools.", "cta": {"href": "/explore/education/schools/", "label": "Browse Schools"}}]},
{"slug": "tapkeshwar-temple-dehradun", "t": "Tapkeshwar Temple, Dehradun: Timings, Legend and Mahashivratri Mela", "seo": "Tapkeshwar Temple Dehradun: Timings and Shivratri Mela", "desc": "Tapkeshwar Mahadev, a Shiva cave temple on the Tons river in Garhi Cantt where water drips onto the shivling. Timings, the legend, Shivratri mela, directions.", "cat": "Places", "min": 3, "date": "9 Nov 2026", "img": "w-tapkeshwar", "ex": "Tapkeshwar Mahadev, a Shiva cave temple on the Tons river in Garhi Cantt where water drips onto the shivling. Timings, the legend, Shivratri mela, directions.", "sec": "places", "sub": "spiritual", "body": [{"p": "Tapkeshwar Mahadev is the cave temple on the bank of the Tons river in Garhi Cantt, about 6.5 km from Dehradun railway station. Water drips from the rock onto the shivling inside the cave, and that's where the name comes from: \"tapak\" means a drop of water."}, {"h": "The legend"}, {"p": "The cave is called Drona Cave, after Dronacharya, the teacher of the Pandavas and Kauravas in the Mahabharata, who is believed to have lived and meditated here. The story people tell is about his son Ashwatthama. Drona was too poor to buy a cow, and there was no milk for the baby. Ashwatthama prayed to Shiva, and milk began to drip from the cave roof onto the shivling. Today it's water that drips, and devotees see the same story in it."}, {"h": "What you'll see"}, {"p": "The main shivling is inside the natural cave, under the temple. The temple has two shivlings, both believed to be swayambhu (self-formed). Water from the cave roof drips onto the linga, flows away underground and comes out as a stream near the temple. There are cool sulphur springs nearby, and many pilgrims bathe in them before going in for darshan."}, {"p": "Shoes come off before darshan, so wear sandals you can slip off easily."}, {"h": "Timings"}, {"p": "The temple is open roughly 6 am to 7 pm every day, according to Wikipedia. Other listings give a midday break, so if you're coming from far, go in the morning. During Shravan the temple stays open day and night."}, {"h": "Mahashivratri mela at Tapkeshwar"}, {"p": "Mahashivratri is the biggest day of the year here. A mela runs for more than a week around the festival, the temple is decorated with lights and flowers, and the temple trust serves mahaprasad (a free meal) to devotees. Thousands come for darshan and for the ceremony of Shiva and Parvati's wedding."}, {"p": "In 2027, Mahashivratri falls on Saturday, 6 March. Expect long queues that day and the night before. If you want darshan without the crowd, go a few days earlier or after, on a weekday morning."}, {"p": "A local theatre group, Hamari Pehchan, also begins its yearly Holi performance at the temple."}, {"h": "How to get to Tapkeshwar Temple"}, {"p": "The temple is in Garhi Cantt, on the western side of the city. An auto or cab from the Clock Tower or the railway station is the easiest way."}, {"h": "Nearby"}, {"p": "Krazy For Coffee opposite the RIMC gate and two small momo places near the Garhi Cantt chowk are a short ride away if you want to eat after darshan. The Forest Research Institute is also on this side of the city, so the two can go together in one morning."}, {"h": "Frequently asked questions"}, {"faq": [["What are Tapkeshwar Temple's timings?", "Roughly 6 am to 7 pm daily. During Shravan it stays open day and night."], ["When is the Tapkeshwar mela in 2027?", "Around Mahashivratri, which is on Saturday, 6 March 2027. The mela runs for more than a week."], ["Why is it called Tapkeshwar?", "\"Tapak\" means a drop of water in Hindi. Water drips from the cave roof onto the shivling."], ["How far is Tapkeshwar Temple from Dehradun railway station?", "About 6.5 km."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Tapkeshwar Temple has its own page on Doon Dekho with directions. Browse Explore → Places to Visit → Temples & monasteries, or read our guide to temples in Dehradun.", "cta": {"href": "/explore/places/spiritual/", "label": "Browse Temples"}}]},
{"slug": "fri-dehradun-visitor-guide", "t": "FRI Dehradun Visitor Guide 2026: New Entry Fees, Sessions and Museums", "seo": "FRI Dehradun 2026: Entry Fee, Timings and Museums", "desc": "FRI Dehradun reopened on 25 May 2026 with new fees: ₹100 per session and ₹150 for the museums. Timings, vehicle charges, the six museums and tips.", "cat": "Places", "min": 6, "date": "5 Nov 2026", "img": "w-fri", "ex": "The Forest Research Institute reopened in May 2026 with new rules and higher fees. This is what a visit costs now and how to plan it.", "sec": "places", "sub": "attractions", "body": [{"p": "FRI Dehradun, the Forest Research Institute on Chakrata Road, closed to visitors at the end of January 2026 for repairs and new security arrangements. It reopened on 25 May 2026 with two visitor sessions a day and new entry fees. Most travel sites still show the old ₹20 ticket, so if you're planning a visit, go by the figures below."}, {"h": "FRI Dehradun entry fee in 2026"}, {"p": "These rates come from FRI's visitor circular, in force from 25 May 2026, as reported by Dehradun Wants and in a visitor guide that cites the circular:"}, {"ul": ["Campus entry: ₹100 per Indian visitor, valid for one session (it used to be about ₹20)", "Foreign nationals: ₹1,000 per person", "Museums: ₹150 extra for Indian adults, ₹1,500 for foreign adults", "School groups: ₹30 per child for the museums", "College groups: ₹50 per student for the museums", "Vehicles: ₹50 for a scooter, ₹100 for an auto, ₹150 for a car or taxi"]}, {"p": "The fine for going in without a ticket is ₹1,000 per person, so buy one at the gate even if you only plan to walk through."}, {"h": "Timings: the two visitor sessions"}, {"p": "Visitors can now come in for one of two sessions: 10 am to 1:30 pm, or 1:30 to 5 pm. The ₹100 ticket covers a single session, so if you walk in at 1 pm you only get half an hour before the morning session ends. Get there at 10 am or 1:30 pm to make the most of it."}, {"p": "There's no fixed weekly holiday, but FRI does close at short notice for convocations, official visits and events. If you're coming from out of town, check FRI's website or call before you leave."}, {"img": "w-fri", "cap": "The main building of the Forest Research Institute, designed by C. G. Blomfield."}, {"h": "What you'll see"}, {"p": "The institute started as the Forest School of Dehradun in 1878 and became the Imperial Forest Research Institute in 1906. The main building, designed by C. G. Blomfield and opened in 1929, combines Greco-Roman columns with red-brick colonial arches. Around it is a campus of about 450 hectares, with the outer Himalaya behind."}, {"p": "There are six museums inside, each covering a different part of forestry:"}, {"ul": ["Pathology: tree diseases and the fungi behind them", "Social Forestry: how villages plant and manage trees", "Silviculture: how forests are grown and cared for", "Timber: Indian woods and what they're used for", "Non-Wood Forest Products: resins, gums, bamboo and medicinal plants", "Entomology: insects, including the ones that damage trees"]}, {"h": "How to reach FRI"}, {"p": "FRI is about 7 km from the Clock Tower along Chakrata Road. The simplest way is an auto or cab from the Clock Tower. If you're driving, remember to budget for the vehicle charge."}, {"h": "Tips for a visit"}, {"ul": ["Wear comfortable shoes, because the campus is huge.", "Keep your ticket on you until you leave.", "If you're paying for the museums too, start with them and walk the campus after, so you're not rushing them at the end of your session."]}, {"h": "Frequently asked questions"}, {"faq": [["What is the FRI Dehradun entry fee in 2026?", "₹100 per Indian visitor per session, plus ₹150 for adults who want to see the museums. Vehicle charges are ₹50 to ₹150. These rates apply from 25 May 2026."], ["What are FRI Dehradun's timings?", "There are two visitor sessions: 10 am to 1:30 pm and 1:30 to 5 pm. FRI can close at short notice for official events, so check before a long trip."], ["Is FRI Dehradun open on Sundays?", "Under the current rules FRI has no fixed weekly closing day, but it does close for convocations and official visits. Check the FRI website before you go."], ["How far is FRI from the Clock Tower?", "About 7 km, along Chakrata Road."], ["How many museums are there at FRI?", "Six: Pathology, Social Forestry, Silviculture, Timber, Non-Wood Forest Products and Entomology."]]}, {"h": "Find more on Doon Dekho"}, {"p": "FRI has its own page on Doon Dekho with directions and the latest fees. For more ideas, browse Explore → Places to Visit → Landmarks."}]},
{"slug": "sahastradhara-dehradun-guide", "t": "Sahastradhara, Dehradun: Sulphur Springs, Caves and the Ropeway", "seo": "Sahastradhara Dehradun: How to Reach, Ropeway and Tips", "desc": "Sahastradhara is about 14 km from Dehradun: sulphur springs, dripping limestone caves and a ropeway. How to get there, what it costs and when to go.", "cat": "Places", "min": 5, "date": "5 Nov 2026", "img": "w-sahastradhara", "ex": "The 'thousand-fold spring' 14 km from the city: what's actually there, how to reach it and how to avoid the weekend crush.", "sec": "places", "sub": "nature", "body": [{"p": "Sahastradhara is Dehradun's most searched place to visit, and also its most crowded on a Sunday. The name means 'thousand-fold spring'. Water seeps out of limestone overhangs along the Baldi river and drips down in hundreds of thin streams, and the springs here carry sulphur."}, {"p": "It's about 14 km from the city, according to the Dehradun Nagar Nigam, along Sahastradhara Road. Plan on half a day."}, {"h": "What there is to do at Sahastradhara"}, {"h3": "The dripping caves"}, {"p": "The main sight is a row of shallow caves and rock shelves where water drips constantly from the ceiling. It's what gives the place its name. The rock is slippery, so go slowly."}, {"h3": "The sulphur springs"}, {"p": "The river below the caves has pools fed by sulphur springs. Many visitors bathe in them because sulphur water has long been believed to be good for the skin. Whether or not it does anything, the water is cold and the pools get crowded by late morning."}, {"h3": "The ropeway"}, {"p": "There is also a ropeway with views over the valley. It is ticketed separately, and prices change, so check at the counter."}, {"h3": "Rides and the river stalls"}, {"p": "Around the springs there are small amusement rides and a line of stalls selling Maggi, pakoras, corn and chai. Seeing the springs and caves is free; the ropeway and rides cost extra."}, {"img": "w-sahastradhara", "cap": "The sulphur pools along the Baldi river at Sahastradhara."}, {"h": "How to reach Sahastradhara from Dehradun"}, {"p": "Take Sahastradhara Road east from the city, past the IT Park. By car or bike it takes 30 to 45 minutes from the Clock Tower depending on traffic. Autos and cabs will take you there; agree the return fare before you set off if you want them to wait."}, {"p": "Parking near the springs fills up on weekends and holidays, so arrive early."}, {"h": "When to go"}, {"ul": ["Before noon on a weekday is the calmest time.", "Summer (April to June) is when the water feels best and the crowds are biggest.", "In the monsoon the river rises fast. Stay out of the water after heavy rain and follow any closures.", "In winter the springs are quiet and cold. The caves are still worth the drive."]}, {"h": "What to carry"}, {"ul": ["Footwear that can get wet. The rocks around the caves are always damp.", "A change of clothes and a towel if you plan to get into the pools.", "A bag for your wet things and any rubbish. Bins are few."]}, {"p": "If you want a quieter river spot, Maldevta in the Raipur area is a good alternative. Robber's Cave (Guchhupani) is on the other side of the city, so it's easier on a separate morning."}, {"h": "Frequently asked questions"}, {"faq": [["How far is Sahastradhara from Dehradun?", "About 14 km from the city, along Sahastradhara Road. Allow 30 to 45 minutes from the Clock Tower."], ["Is there an entry fee at Sahastradhara?", "It's free to see the springs and caves. The ropeway and amusement rides are ticketed separately."], ["Can you bathe at Sahastradhara?", "Yes, many visitors bathe in the sulphur pools. Avoid the river after heavy rain, when the water rises quickly."], ["What is the best time to visit Sahastradhara?", "A weekday morning. Weekends and summer holidays are very crowded by midday."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Sahastradhara has its own page on Doon Dekho with directions. For more river spots, browse Explore → Places to Visit → Nature & waterfalls."}]},
{"slug": "places-to-visit-in-dehradun-with-kids", "t": "Places to Visit in Dehradun with Kids: Parks, Zoo and Day Outs", "seo": "Places to Visit in Dehradun with Kids (2026)", "desc": "Anand Van's zip line, the zoo at Malsi, Gandhi Park's toy train, FRI's museums and two amusement parks: places in Dehradun for kids, with timings and fees.", "cat": "Places", "min": 6, "date": "5 Nov 2026", "img": "w-zoo", "ex": "Ten places in and around Dehradun that work for children, with the timings and fees you'll want to know before you pack the car.", "sec": "places", "sub": "parks", "body": [{"p": "Places to visit in Dehradun with kids come in two kinds. Some are free, easy and right in town. Others are half-day trips that need a car and a packed lunch. This list has both, with the timings and fees published as of November 2026. Fees do change, so use them as a rough guide."}, {"h": "In the city"}, {"h3": "1. Gandhi Park, Rajpur Road"}, {"p": "One of the city's oldest parks, opposite Astley Hall and about half a kilometre from the Clock Tower. There's a children's play area with swings and slides, a small toy train, walking paths and a food kiosk. It's open from 7 am to 7 pm. If you're already shopping around the Clock Tower, this is the easiest place to let the kids run around for an hour."}, {"h3": "2. Forest Research Institute (FRI)"}, {"p": "FRI has six museums, including an insect museum and a timber museum that are a good fit for kids. Campus entry is ₹100 per person per session, and school groups pay ₹30 per child for the museums. There are two sessions, 10 am to 1:30 pm and 1:30 to 5 pm. Doon Dekho has a full FRI guide."}, {"h3": "3. Mindrolling Monastery, Clement Town"}, {"p": "Locals call it the Buddha Temple. You can climb several floors of the tall stupa, with murals inside and a view from the top. Entry is free, and there's a small Tibetan market outside."}, {"h": "Nature and animals"}, {"h3": "4. Anand Van, Jhajra"}, {"p": "A 50-acre urban forest park in the Jhajra forest range, about 14 km from the railway station. Along with walking paths and a 3 km cycling track, it has rope activities: a zip line (₹50), commando net (₹50), Burma bridge (₹40), tyre net (₹20), bamboo ladder (₹20) and a tree hut (₹50), or all of them for ₹150 as a combo. Entry is ₹50 for adults and ₹20 for children aged 10 to 15. Under 10s go free. It's open from 9:30 am to 4:30 pm."}, {"h3": "5. Dehradun Zoo (Malsi Deer Park)"}, {"p": "The zoo at Malsi, about 10 km from the city on the Mussoorie road, used to be Malsi Deer Park. The walking paths between the enclosures are shaded, and most families spend one to two hours here. It's open roughly 10 am to 5 pm and closed on Mondays."}, {"h3": "6. Sahastradhara"}, {"p": "The sulphur springs and dripping caves, 14 km out of town, are fun for older kids who don't mind getting wet. There's a ropeway and some small rides too. Go on a weekday morning, and keep little ones away from the river after rain."}, {"h3": "7. Robber's Cave (Guchhupani)"}, {"p": "A narrow gorge where you walk through water that's ankle to knee deep, and children love it. It's about 8 km from the city and open from around 7 am to 6 pm. Go early, and pack sandals and a change of clothes."}, {"img": "w-zoo", "cap": "The zoo at Malsi, on the road up to Mussoorie."}, {"h": "Amusement and water parks"}, {"h3": "8. Fun 'N' Food Kingdom, Prem Nagar"}, {"p": "An amusement and water park at Kohlupani, on the Prem Nagar side of the city. Tickets were listed at ₹600 for adults and ₹500 for children. Plan a full day for it. It's a favourite for school trips."}, {"h3": "9. Fun Valley, Haridwar Road"}, {"p": "A water and amusement park at the 28th km on the Haridwar road, open from 9 am to 6 pm. It's an easy stop if you're driving towards Rishikesh anyway."}, {"h3": "10. Asan Barrage (for older children)"}, {"p": "The wetland at Asan, on the Dehradun-Paonta road, was Uttarakhand's first Ramsar site. From November to March it fills up with migratory ducks, ruddy shelduck among them. Take binoculars and go early in the morning. It suits kids who can stay patient and quiet for an hour."}, {"h": "Tips for a day out with kids"}, {"ul": ["Go to outdoor places before noon if you can. In summer the afternoons get hot, and at weekends they get crowded.", "Check the weekly off before you leave. The zoo, for example, is shut on Mondays.", "For Robber's Cave and Sahastradhara, pack spare clothes and a towel.", "Carry some cash for small entry fees and activity tickets."]}, {"h": "Frequently asked questions"}, {"faq": [["Which is the best place in Dehradun for kids?", "It depends on the kids. Anand Van suits active children, the zoo at Malsi suits younger ones, and Gandhi Park is free and central."], ["Is Dehradun Zoo open on Monday?", "No. The zoo is closed on Mondays and open roughly 10 am to 5 pm on other days."], ["What is the entry fee at Anand Van?", "₹50 for adults and ₹20 for children aged 10 to 15. Children under 10 get in free. Rope activities cost extra."], ["Are there water parks in Dehradun?", "Yes. Fun 'N' Food Kingdom in Prem Nagar and Fun Valley on the Haridwar road both have water parks."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Every place in this guide has its own page on Doon Dekho, with directions and sources. Browse Explore → Places to Visit → Parks & family fun for the full list."}]},
{"slug": "diwali-shopping-in-dehradun", "t": "Diwali Shopping in Dehradun: Markets, Sweets and Gifts", "seo": "Diwali Shopping in Dehradun 2026: Markets and Gifts", "desc": "Diwali shopping in Dehradun for 2026: which bazaar to go to for what, the Paltan Bazaar vehicle rules, where to park, and gifts that actually come from Doon.", "cat": "Shopping", "min": 5, "date": "2 Nov 2026", "img": "bazaar", "ex": "Which bazaar to go to for what, the festive traffic rules around Paltan Bazaar, and gifts that come from Doon rather than a mall.", "sec": "shopping", "sub": "markets", "body": [{"p": "Most of Dehradun does its Diwali shopping in one small corner of the city. Paltan Bazaar, Moti Bazaar, Hanuman Chowk and Dhamawala are all within walking distance of the Clock Tower, and in the week before the festival it feels like half the valley is squeezed into those lanes."}, {"p": "This guide covers where to go for what, how this year's festive traffic rules work, and what to buy if you want gifts that are actually from here."}, {"h": "Diwali 2026 dates"}, {"p": "The five days fall like this in 2026:"}, {"ul": ["Dhanteras: Friday, 6 November", "Choti Diwali: Saturday, 7 November", "Diwali and Lakshmi Puja: Sunday, 8 November", "Govardhan Puja: Monday, 9 November", "Bhai Dooj: Tuesday, 10 November"]}, {"p": "Diwali falls on a Sunday this year, and most shops in Paltan Bazaar are normally shut on Sundays. Some will open for the festival, but your usual shop might not be one of them. Try to finish your shopping by Saturday evening."}, {"h": "Paltan Bazaar traffic rules this festive season"}, {"p": "The district administration has made Paltan Bazaar vehicle-free from 11 am to 7 pm for the festive season. According to the city's traders' association, the rule started on 27 October and covers Moti Bazaar and Hanuman Chowk too. Cars, three-wheelers and loading vehicles are stopped at the entry points, but two-wheelers can go in. Shopkeepers can load and unload only before 11 am and after 7 pm."}, {"p": "Walking the bazaar is much easier this way. The catch is that you can't pull up outside a shop, load a carton of diyas and drive off. Park outside and carry what you buy, or ask the shop to hold your bags until the evening."}, {"p": "Last Diwali, the traffic police listed Gandhi Inter College and CNI School as parking for Paltan Bazaar shoppers, along with the MDDA complex at Ghanta Ghar and the multi-storey parking at Kanak Chowk. This year's list may be different, so check the Dehradun Police announcements before you head out."}, {"tip": "if you can, go before 11 am on a weekday. The lanes are quieter, and the shopkeeper has time to show you more than the first three things on the shelf."}, {"h": "Where to go for Diwali shopping in Dehradun"}, {"h3": "Paltan Bazaar: clothes, dry fruits and the main festive buying"}, {"p": "Paltan Bazaar starts at Ghanta Ghar (the Clock Tower) and is the oldest market in the city. It has most of what a household needs for Diwali: new clothes, dry fruits, spices, Doon basmati, gift boxes and decorations. From Dhanteras onwards it's also the most crowded place in Dehradun, so walk in with a list or you'll walk out without half of it."}, {"img": "w-paltan2", "cap": "The lanes off Paltan Bazaar get busiest from Dhanteras onwards."}, {"h3": "Dhamawala: utensils and jewellery for Dhanteras"}, {"p": "On Dhanteras, a lot of families buy something in metal, whether that's a steel or brass utensil, a silver coin or a piece of jewellery. In Dehradun, people go to the Dhamawala section for this, towards the railway station end of the bazaar. It will be packed on 6 November."}, {"h3": "Moti Bazaar and Hanuman Chowk"}, {"p": "Moti Bazaar has wholesale-style shops, which helps if you're buying the same gift for a lot of people. It also has the city's best-known chole katlamba, so plan your food break here (our street food guide has the details). Near the Hanuman temple at Hanuman Chowk, Chetan Pooriwala serves puri sabzi, which is reason enough to start your shopping morning there."}, {"h3": "Indira Market"}, {"p": "Near Darshan Lal Chowk, Indira Market has everyday clothes, shoes and bags at reasonable prices. If you just need a new kurta for Lakshmi Puja and don't want to fight the Paltan Bazaar crowd, it's the calmer choice."}, {"h3": "Tibetan Market, Parade Ground"}, {"p": "Diwali comes right as the winter stock arrives. The stalls at the Tibetan Market near the Parade Ground sell jackets, sweaters, caps and gloves, and with a Doon winter on the way, a good jacket is a gift that will actually get used."}, {"h": "Gifts that come from Dehradun"}, {"p": "You can get dry fruit boxes and chocolate hampers anywhere. If you want a gift that's actually from Doon, try one of these."}, {"ul": ["<b>Rusks or cake rusk from an old bakery.</b> Ellora's Melting Moments on Rajpur Road is the famous name, and Quality Bakery is near the Clock Tower. Our bakeries guide has more.", "<b>Doon basmati</b>, from Paltan Bazaar. Most elders will be happier with a small bag of good basmati than another box of sweets.", "<b>Pahadi produce</b>: honey, gahat, rajma, mandua flour and pahadi salt. Pahadi Store, Dehradun has branches in Ballupur and on the Doon University campus, and PAHADI ORGANIC HUB is in Ajabpur Khurd. Put three or four of these in a basket and you have a better hamper than most ready-made ones.", "<b>Handloom.</b> Himalayan Weavers Dehradun in Old Rajpur sells handloom shawls and stoles. For shawls, the older woollen shops in Paltan Bazaar, like Urvashi Wool House and Bareilly Wool Bhandar, are worth a look too.", "<b>A book.</b> The English Book Depot is one of the city's best-known bookshops, and Moti Bazaar has several book depots."]}, {"img": "honey", "cap": "Pahadi honey and pulses make a good Diwali hamper."}, {"h": "Sweets"}, {"p": "Every part of Dehradun has its own halwai, and most families already have a favourite. If you're ordering gift boxes in bulk, place the order a few days ahead, because the popular shops are at their busiest on Choti Diwali and Diwali itself. Buy fresh milk sweets close to when you'll give them, since they don't keep long. If you're sending a box out of town, kaju katli and other dry sweets travel better."}, {"h": "A simple Diwali shopping plan"}, {"p": "Start at Hanuman Chowk around 10 am with puri sabzi. Walk up through Moti Bazaar and Paltan Bazaar for clothes, dry fruits and decorations while the vehicle ban keeps the lanes clear, and stop for chole katlamba on the way. Leave Dhamawala for last if you're buying utensils or jewellery, then finish at a bakery near the Clock Tower for rusks to take home. The Tibetan Market deserves its own evening."}, {"h": "Tips before you go"}, {"ul": ["Carry a cloth bag or two, since you'll be walking with everything you buy.", "Most shops take UPI, but keep some cash for small stalls.", "Bargaining is normal in Paltan Bazaar, Indira Market and the Tibetan Market. It isn't done in branded showrooms.", "Keep your phone and wallet in a front pocket in the crowded lanes."]}, {"h": "Frequently asked questions"}, {"faq": [["Which is the best market for Diwali shopping in Dehradun?", "Paltan Bazaar, starting at the Clock Tower. With Moti Bazaar, Hanuman Chowk and Dhamawala right next to it, you can buy clothes, dry fruits, decorations, utensils and jewellery in one walk."], ["Can I drive into Paltan Bazaar during Diwali 2026?", "Not between 11 am and 7 pm. The festive rule keeps cars, three-wheelers and loading vehicles out of Paltan Bazaar during those hours. According to the traders' association, two-wheelers are allowed."], ["When is Dhanteras in 2026?", "Friday, 6 November. Diwali and Lakshmi Puja are on Sunday, 8 November."], ["Where can I buy utensils and jewellery for Dhanteras in Dehradun?", "In the Dhamawala section of Paltan Bazaar, towards the railway station end."], ["What local gifts can I buy in Dehradun?", "Bakery rusks, Doon basmati, pahadi honey and pulses, and handloom shawls."]]}, {"h": "Find more on Doon Dekho"}, {"p": "Every market and shop in this guide is listed on Doon Dekho with directions. Browse Explore → Shopping to plan your route.", "cta": {"href": "/explore/shopping/markets/", "label": "Browse Markets"}}]},
{
"slug": "best-momos-in-dehradun",
"t": "Best Momos in Dehradun: 10 Places, Area by Area",
"seo": "Best Momos in Dehradun: 10 Places Locals Go To (2026)",
"desc": "Steamed, fried and jhol momos at 10 places across Dehradun, from Tandon's in Rajpur market to Clement Town's Tibetan cafés, with timings and weekly offs.",
"cat": "Food",
"min": 6,
"date": "2 Nov 2026",
"img": "momos",
"ex": "Ten momo places sorted by area, from the Rajpur market counters to Clement Town's Tibetan shops, with hours and weekly offs.",
"sec": "food",
"sub": "street-food",
"body": [
{
"p": "Every Dehradun family has a momo place they're loyal to, and most of them think the others are overrated. That is fair enough, because momos in Doon are everywhere: Tibetan kitchens, college-side shacks, carts outside the Clock Tower and tiny counters that open at 3 pm and run out by 7."
},
{
"p": "This list sticks to ten places, sorted by area, so you can pick the one closest to you instead of crossing the city in traffic for a plate of steamed veg."
},
{
"h": "First, what to order"
},
{
"p": "Most places in Dehradun do some version of these:"
},
{
"ul": [
"<b>Steamed:</b> the default. Veg, chicken, paneer, sometimes mutton or pork.",
"<b>Fried:</b> steamed momos deep-fried until crisp.",
"<b>Kothey:</b> pan-fried on one side, so the base is crisp and the top stays soft.",
"<b>Jhol momo:</b> momos sitting in a thin, sour-spicy soup made from the chutney. Nepali in origin, and the best thing to eat in December.",
"<b>Chilli momo:</b> tossed in a hot, sticky chilli sauce like chilli paneer.",
"<b>Afghani:</b> momos in a creamy, mildly spiced gravy, sometimes finished in a tandoor."
]
},
{
"p": "The red chutney matters more than people admit. A place with a good chutney can get away with average momos. The opposite never works."
},
{
"h": "Rajpur market (upper Rajpur Road)"
},
{
"p": "The small main market in Rajpur, at the top end of Rajpur Road near Dhakpatti, has two of the city's best-known momo counters a few shops apart. If you're coming back from Shikhar Falls or a drive towards Mussoorie, plan to stop here."
},
{
"h3": "1. Tandon Snacks"
},
{
"p": "Probably the most talked-about momo shop in Dehradun right now, partly thanks to food YouTubers. It's a small place, the momos are made fresh, and on weekend evenings you'll wait. Parking is on the roadside, so come on a two-wheeler if you can."
},
{
"p": "<b>Hours:</b> evenings, roughly 3 to 10 pm. Closed Tuesdays."
},
{
"h3": "2. Nanu's Fast Food"
},
{
"p": "A couple of doors down from Tandon's in the same market, and every Rajpur regular has an opinion on which one is better. Nanu's is an evening-only counter and it runs out of momos, so don't turn up at 8:45 expecting a full menu."
},
{
"p": "<b>Hours:</b> roughly 5 to 9 pm. Closed Tuesdays."
},
{
"tip": "since Tandon's and Nanu's share a weekly off, Tuesday is the wrong day to plan a Rajpur momo run."
},
{
"h3": "3. Lhasa Tibet Kitchen"
},
{
"p": "A proper sit-down Tibetan kitchen, with one branch on Rajpur Road in Rajpur and another in Kulhan on the Sahastradhara side. Come here when you want a full meal with thukpa or noodles and somewhere to sit for an hour, rather than a quick plate standing at a counter."
},
{
"p": "<b>Hours:</b> roughly 10:30 am to 11 pm."
},
{
"h": "Best momos in Dehradun across the city"
},
{
"h3": "4. Kalsang"
},
{
"p": "Kalsang is the name most people in Doon say first when you ask about Tibetan food. There are now a few outlets: the original on Rajpur Road (opposite Osho), one in the MDDA complex opposite the GPO at the Clock Tower, and one in the Mall of Dehradun. The menu goes well beyond momos, with thukpa, thenthuk and shapta, plus Korean and Thai dishes. It's a restaurant rather than a momo stall, so prices are higher, but it's the safest pick for a family dinner."
},
{
"p": "<b>Good for:</b> a sit-down meal, a group with mixed orders, a cold evening."
},
{
"img": "momos-2",
"cap": "Steamed momos with red chutney, the default order across Dehradun."
},
{
"p": "More Rajpur Road picks are in our café guide."
},
{
"h": "Garhi Cantt"
},
{
"p": "Two small momo places sit almost next to each other here, near the chowk in Garhi Cantt. If you're visiting Tapkeshwar temple, they're a short ride away."
},
{
"h3": "5. Hungry Eye"
},
{
"p": "A small place near the Garhi Cantt chowk with a loyal crowd, many of whom pre-order because dishes sell out by early evening. Seating is limited."
},
{
"p": "<b>Hours:</b> roughly 2:30 to 8:30 pm. Closed Tuesdays."
},
{
"h3": "6. Wok This Way"
},
{
"p": "On Shaheed Durgamal Road, opposite the Uttarakhand Gramin Bank. The menu is short and the place is tiny, about enough seating for one large group. It closes early by Dehradun standards, so think of it as a late-lunch or tea-time stop."
},
{
"p": "<b>Hours:</b> from 12:30 pm, closing between 7 and 8 pm. Closed Sundays."
},
{
"h": "Clement Town"
},
{
"p": "Clement Town has a big Tibetan community around Mindrolling Monastery, and the momo shops here are cheap, busy and very no-frills."
},
{
"h3": "7. Negi Fast Food, Buddha Temple Road"
},
{
"p": "In Lane 1C on Buddha Temple Road, near Mindrolling. This is a daytime place that shuts by early evening, so it fits neatly into a monastery visit. Expect fresh momos, quick service and basic seating."
},
{
"p": "<b>Hours:</b> daytime only, closing around 5 to 6 pm."
},
{
"h3": "8. Choeden Restaurant and Fast Food"
},
{
"p": "At Char Khamba in Subhash Nagar, on the Clement Town side. A small Tibetan place with a short menu and very little seating, so you may wait for a table. It's one of the cheaper options on this list."
},
{
"p": "<b>Hours:</b> check before going. Closed Sundays."
},
{
"p": "Pair either of these with our temples guide, which covers Mindrolling."
},
{
"h": "West Dehradun (GMS Road and Vasant Vihar)"
},
{
"h3": "9. 8 Momoz, GMS Road"
},
{
"p": "In Ophir Tower on GMS Road, Mohit Nagar. An evening place with a long menu that goes beyond momos into rolls, chaap and snacks. Handy if you live on the GMS Road or Ballupur side, and popular with students in the PGs around there."
},
{
"p": "<b>Hours:</b> roughly 5 to 10:30 pm."
},
{
"h3": "10. Mama Momo, Vasant Vihar"
},
{
"p": "In Indra Nagar Colony, Vasant Vihar. A neighbourhood momo shop with steamed, jhol and other styles plus chowmein. Seating is limited and it gets busy in the evenings."
},
{
"p": "<b>Hours:</b> roughly 1 to 10 pm."
},
{
"h": "Quick picks"
},
{
"ul": [
"<b>For a sit-down Tibetan meal:</b> Kalsang or Lhasa Tibet Kitchen.",
"<b>For the famous ones:</b> Tandon Snacks and Nanu's in Rajpur market.",
"<b>For a cheap daytime plate:</b> Negi Fast Food or Choeden in Clement Town.",
"<b>After 9 pm:</b> Kalsang, Lhasa or 8 Momoz. Most of the small counters have shut by then."
]
},
{
"h": "Tips before you go"
},
{
"ul": [
"Check the weekly off. Tandon's, Nanu's and Hungry Eye were all listed as closed on Tuesdays when we wrote this, and Wok This Way and Choeden on Sundays.",
"The small counters sell out. If a place closes at 8, getting there at 7:30 is a gamble.",
"Carry cash as well as UPI for the smaller shops.",
"Ask for extra chutney. Most places will give it, and it's half the reason you came."
]
},
{
"h": "Frequently asked questions"
},
{
"faq": [
[
"Which place has the best momos in Dehradun?",
"Tandon Snacks and Nanu's in Rajpur market get talked about most, and Kalsang is the most famous sit-down Tibetan restaurant. The best one for you depends on which side of the city you live on, which is why this list is sorted by area."
],
[
"Where can I find Tibetan food in Dehradun?",
"Kalsang (Rajpur Road, Clock Tower and Mall of Dehradun), Lhasa Tibet Kitchen (Rajpur and Kulhan), and the small Tibetan shops in Clement Town near Mindrolling Monastery."
],
[
"What is jhol momo?",
"Momos served in a thin, sour and spicy soup made from the chutney. The dish is Nepali, and many momo places in Dehradun now serve it."
],
[
"Which momo places are open late in Dehradun?",
"The sit-down restaurants (Kalsang, Lhasa Tibet Kitchen) and 8 Momoz stay open until about 10:30 or 11 pm. Most small counters close between 6 and 9 pm."
]
]
},
{
"h": "Find more on Doon Dekho"
},
{
"p": "Every place in this guide is on Doon Dekho with directions. Browse Explore → Food & Drink → Street food, and see our full guide to street food in Dehradun for katlamba, bun tikki and the rest.",
"cta": {
"href": "/explore/food/street-food/",
"label": "Browse Street food"
}
}
]
},
{
"slug": "best-street-food-in-dehradun",
"t": "Best Street Food in Dehradun: 10 Places Locals Swear By",
"seo": "Dehradun Famous Food: Best Street Food and Where to Eat It",
"desc": "From chole katlamba in Moti Bazaar to bun tikki in Dalanwala and momos at the Clock Tower: the street food in Dehradun that locals actually queue for.",
"cat": "Food",
"min": 4,
"date": "27 Oct 2026",
"img": "food-stall",
"ex": "From chole katlamba in Moti Bazaar to bun tikki in Dalanwala and momos at the Clock Tower: the street food in Dehradun that locals actually queue for.",
"sec": "food",
"sub": "street-food",
"body": [
{
"p": "Dehradun doesn't really advertise its food. There's no famous food street with neon boards and no celebrity stalls. The good stuff is in the narrow lanes behind the Clock Tower, in small shops that have been frying the same thing for decades, and in carts that only show up after 5 pm."
},
{
"p": "This is the list we'd give a friend visiting for the weekend. Go hungry, carry some cash along with UPI, and be ready to walk."
},
{
"h": "Why Dehradun street food tastes the way it does"
},
{
"p": "A lot of the city's classic food came with Punjabi families who settled here after Partition. That's why chole katlamba, a very Punjabi breakfast, is the dish most people in Doon grew up on. Add the Tibetan community's momos, pahadi snacks and good old North Indian bun tikki, and you get a food scene that feels local but tastes of half of North India."
},
{
"h": "1. Sethi's Chole Katlambe, Moti Bazaar"
},
{
"p": "If you try only one thing on this list, make it chole katlamba. A katlamba is a big, flaky, layered bread fried until crisp, served with mildly spiced chole. Sethi's, in the Moti Bazaar lanes near Paltan Bazaar, is one of the best-known names for it."
},
{
"p": "It's a breakfast and lunch place, so go in the morning. The shop is small and usually packed. That's part of it."
},
{
"img": "w-paltan2",
"cap": "The lanes around Paltan Bazaar hold most of the city's classic street food."
},
{
"h": "2. Mama Ji Katlambe Chole Wale, near Purani Sabzi Mandi"
},
{
"p": "Ask anyone in Dehradun about katlamba and you'll eventually get the Sethi's versus Mama Ji argument. The only fair way to settle it is to try both. Mama Ji is in the lanes near the old vegetable market, close enough that you can walk from one to the other on the same morning."
},
{
"h": "3. Sethi Bun Tikki, Moti Bazaar"
},
{
"p": "Bun tikki is Dehradun's favourite evening snack: a soft bun split open, a crisp aloo tikki inside, onion and green chutney. Simple, cheap, and very hard to eat just one. Sethi Bun Tikki is a short walk from the katlamba shops, so you can cover all of Moti Bazaar in one food walk."
},
{
"h": "4. Vicky Kashyap's Dwarka Bun Tikki, Dalanwala"
},
{
"p": "Away from the old city, this stall near Dwarka Store in Dalanwala has its own loyal crowd. If you live on the eastern side of the city, it saves you a trip through Paltan Bazaar traffic."
},
{
"h": "5. Ratan Lal Khasta Chole, Hanuman Chowk"
},
{
"p": "Khasta is crisp, flaky dough served with spicy chole, and Ratan Lal's near Hanuman Chowk has been a favourite for a long time. Pair it with a walk through the old bazaar."
},
{
"h": "6. Chetan Swadisht Kachori, near the railway station"
},
{
"p": "Arriving or leaving by train? Hot kachori with sabzi near the station road is the most Dehradun way to start or end a trip."
},
{
"img": "momos",
"cap": "Evening momo carts are everywhere around the Clock Tower."
},
{
"h": "7. Momos around the Clock Tower"
},
{
"p": "Between the Tibetan community and how close we are to the hills, momos are everywhere in Doon. The evening carts around Ghanta Ghar and Paltan Bazaar are the classic place to eat them. Steamed is the default, fried is for when you've given up on the diet, and the red chutney decides whether a cart is good or not."
},
{
"h": "8. Tibetan food on Rajpur Road"
},
{
"p": "If you want to sit down, the Tibetan kitchens along Rajpur Road serve thukpa, thenthuk and momos. Kalsang is the best-known name, and a bowl of thukpa there on a cold evening is hard to beat."
},
{
"h": "9. Maggi and pakoda by the river"
},
{
"p": "A very Dehradun weekend plan: drive out to Sahastradhara or Maldevta and eat masala Maggi, bread pakoda and cutting chai at a riverside stall. Honestly, you're there for the river more than the food, and that's fine."
},
{
"h": "10. Bakery stops for rusks and cheese straws"
},
{
"p": "Not street food exactly, but no Dehradun food walk is complete without a bakery stop. The city is famous for its rusks, and the old bakeries on Rajpur Road and around town still sell them by the box. It's the best edible souvenir you can take home. More in our guide to bakeries in Dehradun."
},
{
"h": "A simple street food walk"
},
{
"p": "Start in the morning at the Moti Bazaar katlamba shops. If you still have room, walk over to Ratan Lal for khasta chole. Spend the afternoon shopping in Paltan Bazaar (our shopping guide has the details), then come back in the evening for bun tikki and momos around the Clock Tower. Finish with chai."
},
{
"h": "Tips before you go"
},
{
"ul": [
"Go early for breakfast dishes. Katlamba and chole shops often sell out or shut by afternoon.",
"Park outside the old city and walk in. The lanes are narrow and parking is a headache.",
"Most shops take UPI now, but keep some cash for the smaller carts.",
"Not used to spice? Ask for the chutney on the side.",
"Weekends are crowded. Weekday mornings are much calmer."
]
},
{
"h": "Frequently asked questions"
},
{
"faq": [
[
"What is the most famous street food of Dehradun?",
"Chole katlamba and bun tikki are the two dishes locals mention most, followed closely by momos."
],
[
"Where is the best area for street food in Dehradun?",
"The lanes around Paltan Bazaar, Moti Bazaar and the Clock Tower have the most classic street food in one place."
],
[
"Is Dehradun street food good for vegetarians?",
"Yes. Most of the classics, including katlamba, bun tikki, kachori and khasta chole, are vegetarian."
],
[
"What time should I go for street food in Dehradun?",
"Mornings for chole katlamba and kachori. Evenings for bun tikki and momos."
]
]
},
{
"h": "Find more on Doon Dekho"
},
{
"p": "Every place in this guide is listed on Doon Dekho with directions. Browse Explore → Food & Drink → Street food and save your favourites to plan your own food walk.",
"cta": {
"href": "/explore/food/street-food/",
"label": "Browse Street food"
}
}
]
},
{
"slug": "best-cafes-rajpur-road-dehradun",
"t": "Best Cafés on Rajpur Road, Dehradun: Where to Go and What to Order",
"seo": "Best Cafes on Rajpur Road, Dehradun: What to Order",
"desc": "A local's guide to cafés in Dehradun's Rajpur Road: quiet work spots, date-night places, Tibetan kitchens and the old bakeries worth a stop on the way.",
"cat": "Food",
"min": 3,
"date": "27 Oct 2026",
"img": "cafe-bulbs",
"ex": "A local's guide to cafés in Dehradun's Rajpur Road: quiet work spots, date-night places, Tibetan kitchens and the old bakeries worth a stop on the way.",
"sec": "food",
"sub": "cafes",
"body": [
{
"p": "If you ask someone in Doon where to grab coffee, nine times out of ten the answer is somewhere on Rajpur Road. It runs from the Clock Tower almost to the foot of the Mussoorie hills, and on the way it picks up most of the cafés in Dehradun. Some are loud and full of college groups, some are quiet enough to work in, some have a view of the hills, and some are tucked away on first floors you'd walk right past."
},
{
"p": "Here's how to pick one, depending on the kind of afternoon you want."
},
{
"h": "How Rajpur Road is laid out"
},
{
"p": "The lower end, near the Clock Tower and Astley Hall, is busy and commercial: banks, showrooms and the old bakeries. The cafés really start after Dilaram Chowk and bunch up around Kishanpur and the stretch near the Sai Mandir. Keep going towards Rajpur village and the road gets greener and quieter."
},
{
"p": "Planning to try more than one place? Park once around Kishanpur and walk. You'll spend less time hunting for parking and more time eating."
},
{
"img": "cafe-latte",
"cap": "Rajpur Road's cafés are at their calmest on weekday mornings."
},
{
"h": "Slake Café, Old Mussoorie Road side"
},
{
"p": "One of the best-known names on the upper stretch. The menu leans Italian and there's plenty of seating, which makes it a safe bet for a long lunch with a group."
},
{
"p": "<b>Good for:</b> weekend lunches, groups."
},
{
"h": "AMA Café, Kishanpur"
},
{
"p": "Relaxed and popular, and it works whether you want just coffee or a full meal. It fills up in the evening, so go mid-afternoon if you'd like a quieter table."
},
{
"p": "<b>Good for:</b> catching up with friends, a first visit to Dehradun."
},
{
"h": "KOI, from the house of AKIO"
},
{
"p": "On a first floor further up Rajpur Road, KOI is more of an evening place, with a café-and-bar feel. Good for a date or a dinner where you make a bit of an effort."
},
{
"p": "<b>Good for:</b> evenings, date night."
},
{
"h": "Café De Piccolo, near Sai Mandir"
},
{
"p": "A smaller café near the Sai Mandir stretch. Good for coffee and dessert when you don't want a big meal."
},
{
"p": "<b>Good for:</b> coffee breaks, short visits."
},
{
"h": "Blooms Café, near Sai Mandir"
},
{
"p": "In the same cluster as Piccolo, so it's easy to do both in one afternoon."
},
{
"p": "<b>Good for:</b> café hopping, casual meals."
},
{
"img": "cafe-plants",
"cap": "Garden seating is the reason many people choose one café over another."
},
{
"h": "Kalsang, for Tibetan food"
},
{
"p": "Rajpur Road is also home to Dehradun's best-known Tibetan kitchens, and Kalsang is the classic: thukpa, thenthuk, momos and shapta. On a cold winter evening, nothing on this road beats a bowl of thenthuk."
},
{
"p": "<b>Good for:</b> winter evenings, comfort food, a cheaper meal."
},
{
"h": "The old bakeries on lower Rajpur Road"
},
{
"p": "Before or after the cafés, stop at one of the old bakeries near the Clock Tower end of the road. Dehradun is known for rusks, cheese straws and plum cake, and this is where locals buy them by the box to carry to relatives in other cities. Our guide to bakeries in Dehradun has more."
},
{
"h": "So which café should you pick?"
},
{
"p": "<b>Working on a laptop:</b> go on a weekday morning to one of the smaller, quieter cafés, and ask about Wi- Fi before you settle in."
},
{
"ul": [
"<b>A date:</b> KOI in the evening, or any café with outdoor seating around sunset.",
"<b>Lunch with family:</b> Slake or AMA.",
"<b>Cheap and filling:</b> the Tibetan kitchens.",
"<b>Gifts to take home:</b> the old bakeries."
]
},
{
"h": "Tips for café hopping on Rajpur Road"
},
{
"ul": [
"Weekends after 5 pm get busy. Book ahead if the place takes bookings, or just go earlier.",
"Parking is easier on the side lanes than on Rajpur Road itself.",
"Walk between cafés. The road is pleasant on foot, especially in winter.",
"Many cafés have rooftop or first-floor seating. Ask for it if you want a view."
]
},
{
"h": "Frequently asked questions"
},
{
"faq": [
[
"Which is the best area for cafés in Dehradun?",
"Rajpur Road, especially the stretch around Kishanpur and the Sai Mandir, has the biggest cluster of cafés in the city."
],
[
"Are there work-friendly cafés in Dehradun?",
"Yes. The smaller cafés on Rajpur Road are quiet on weekday mornings. Check the Wi-Fi and their laptop policy before you settle in."
],
[
"What food is Rajpur Road famous for?",
"Tibetan food like momos and thukpa, bakery classics like rusks and cheese straws, and a growing number of modern cafés."
]
]
},
{
"h": "Find more on Doon Dekho"
},
{
"p": "All the cafés in this guide are listed on Doon Dekho with directions. Open Explore → Food & Drink → Cafés to see them on one page and save your favourites.",
"cta": {
"href": "/explore/food/cafes/",
"label": "Browse Cafés"
}
}
]
},
{
"slug": "waterfalls-near-dehradun",
"t": "Waterfalls Near Dehradun: 7 to Visit and How to Reach Them",
"seo": "Waterfalls Near Dehradun: 7 Spots and How to Reach (2026)",
"desc": "Sahastradhara, Robber's Cave, Shikhar Falls, Maldevta, Jharipani and Mossy Falls: the best waterfalls near Dehradun, when to go and how to get there.",
"cat": "Nature",
"min": 4,
"date": "26 Oct 2026",
"img": "w-robbers",
"ex": "Sahastradhara, Robber's Cave, Shikhar Falls, Maldevta, Jharipani and Mossy Falls: the best waterfalls near Dehradun, when to go and how to get there.",
"sec": "places",
"sub": "nature",
"body": [
{
"p": "Dehradun sits in a valley fed by streams coming down from the Mussoorie hills. Once the monsoon arrives, there is water everywhere. Some of it falls through the forest, some of it runs through caves and gorges, and some of it just spreads out into shallow river beds where families set up for the afternoon."
},
{
"p": "Here are the waterfalls and water spots near Dehradun worth the drive, with how to get there and when to go."
},
{
"h": "Read this first"
},
{
"p": "Waterfalls look their best in and just after the monsoon. That is also when they're most dangerous. Rocks get slippery, water levels rise very fast, and paths can wash away overnight. Go in daylight, stay out of fast-moving water, and skip the trip entirely after very heavy rain. No photo is worth it."
},
{
"h": "1. Sahastradhara"
},
{
"p": "The most famous water spot near Dehradun. The name roughly means \"thousand-fold spring\", and the place is known for its sulphur springs, small caves where water drips from the rock, and a stretch of river that draws big crowds every weekend."
},
{
"p": "<b>How to reach:</b> drive or take a cab along Sahastradhara Road, about 14 km from the city centre."
},
{
"p": "<b>Best time:</b> weekday mornings, outside peak monsoon."
},
{
"img": "w-maldevta",
"cap": "Maldevta, on the Song river east of the city."
},
{
"h": "2. Robber's Cave (Guchhupani)"
},
{
"p": "Not a waterfall exactly. It's a narrow river gorge where you walk through cold, shallow water between tall rock walls. At one point the stream disappears underground and comes back further along, which is half the fun. On a hot May afternoon, there's nowhere better to be in Dehradun."
},
{
"p": "<b>How to reach:</b> about 8 km from the city centre, via Anarwala."
},
{
"p": "<b>Best time:</b> early morning, before the crowds. Wear sandals you don't mind getting wet."
},
{
"h": "3. Shikhar Falls"
},
{
"p": "A quieter forest waterfall above Rajpur, near Kairwan Gaon. You walk a short way from the road, and within a few minutes it feels like you've left the city, even though you're barely out of it."
},
{
"p": "<b>How to reach:</b> drive towards Rajpur and follow the village road towards Kairwan Gaon, then walk."
},
{
"p": "<b>Best time:</b> just after the monsoon, when the falls are full but the path has dried out a bit."
},
{
"h": "4. Maldevta"
},
{
"p": "East of the city, Maldevta is a riverside valley with picnic spots, farmland and a small waterfall nearby. This is where Doon families drive on a Sunday with a flask of chai and not much of a plan."
},
{
"p": "<b>How to reach:</b> take Maldevta Road from Raipur."
},
{
"p": "<b>Best time:</b> winter afternoons, or the monsoon if you want everything green."
},
{
"img": "w-sahastradhara",
"cap": "Sahastradhara's sulphur springs and stepped pools."
},
{
"h": "5. Jharipani Falls"
},
{
"p": "On the old road up to Mussoorie, near Jharipani. A short walk down from the road takes you to a waterfall in the forest. It's a good stop if you're driving up to Mussoorie slowly and don't want to go straight to the crowds."
},
{
"p": "<b>How to reach:</b> drive towards Mussoorie via Jharipani."
},
{
"p": "<b>Best time:</b> monsoon and autumn."
},
{
"h": "6. Mossy Falls"
},
{
"p": "Near Barlowganj on the Mussoorie side, named after the moss-covered rocks around it. It's shaded and cool even in summer."
},
{
"p": "<b>How to reach:</b> from Barlowganj, a forest walk leads down to the falls."
},
{
"p": "<b>Best time:</b> summer mornings. Go with company and leave well before dark."
},
{
"h": "7. Kempty Falls (a full day trip)"
},
{
"p": "Beyond Mussoorie, Kempty is the most famous waterfall in the region. It's busy and very commercial, so don't expect peace and quiet. But if you have a full day and you're already going to Mussoorie, it fits in."
},
{
"p": "<b>How to reach:</b> via Mussoorie, roughly a two-hour drive from Dehradun depending on traffic."
},
{
"h": "What to carry"
},
{
"p": "Shoes or sandals with real grip. Flip-flops on wet rock are a bad idea."
},
{
"p": "A change of clothes and a small towel. You will get wetter than you plan to."
},
{
"p": "Water and snacks, and a bag to bring your trash back. These spots stay nice only if we keep them that way."
},
{
"p": "A dry bag or a zip pouch for your phone."
},
{
"h": "Frequently asked questions"
},
{
"faq": [
[
"Which is the closest waterfall to Dehradun?",
"Robber's Cave and Shikhar Falls are both close to the city. Sahastradhara is about 14 km away."
],
[
"When is the best time to visit waterfalls near Dehradun?",
"From the end of the monsoon to early winter, roughly September to November. The water is still flowing, and the paths are safer than in peak monsoon."
],
[
"Is it safe to swim at waterfalls near Dehradun?",
"It's best not to. Currents and water levels can change very quickly, especially during the monsoon."
]
]
},
{
"h": "Find more on Doon Dekho"
},
{
"p": "Open Explore → Places to Visit → Nature & waterfalls for directions to every spot in this guide. Planning a full trip? See our list of things to do in Dehradun.",
"cta": {
"href": "/explore/places/nature/",
"label": "Browse Nature spots"
}
}
]
},
{
"slug": "things-to-do-in-dehradun",
"t": "20 Things to Do in Dehradun (That Locals Actually Do)",
"seo": "20 Things to Do in Dehradun (2026): A Local's List",
"desc": "Katlamba in Moti Bazaar, a cold walk through Robber's Cave, FRI, Rajpur Road cafés and city lights from the Mussoorie road. 20 things to do in Dehradun.",
"cat": "Guides",
"min": 5,
"date": "26 Oct 2026",
"img": "w-fri",
"ex": "Katlamba in Moti Bazaar, a cold walk through Robber's Cave, FRI, Rajpur Road cafés and city lights from the Mussoorie road. 20 things to do in Dehradun.",
"sec": "places",
"sub": "attractions",
"body": [
{
"p": "Most lists of things to do in Dehradun stop after FRI, Robber's Cave and Sahastradhara, then send you up to Mussoorie. Those three are on this list too. But the reason people who move here never want to leave has more to do with small things: a plate of chole katlamba at 8 in the morning, a slow walk up Rajpur Road, chai at a riverside stall with your feet in cold water."
},
{
"p": "So this list mixes both. The famous places, and the everyday stuff we actually do on a free Sunday."
},
{
"h": "Landmarks and a bit of history"
},
{
"p": "<b>1. Spend a morning at the Forest Research Institute.</b> The red-brick building on Chakrata Road is the photo everyone takes, and it really is that big. The campus around it is huge and quiet, with old trees and long roads that are lovely to walk. Give it at least two hours, and go inside the museums if you have time."
},
{
"p": "<b>2. Stand under Ghanta Ghar.</b> The Clock Tower is where Rajpur Road, Paltan Bazaar and the old city meet. It is not a place you visit so much as a place you keep passing through, but it's worth stopping once to look around. Everything in old Dehradun is measured from here."
},
{
"p": "<b>3. Visit the Khalanga War Memorial.</b> It marks the battle of Nalapani, fought in 1814 between Gorkha and British forces. Most visitors skip it, which is a shame, because it tells you something about the valley that the cafés don't."
},
{
"p": "<b>4. See Darbar Sahib in Jhanda Mohalla.</b> The darbar of Guru Ram Rai is tied to the founding of the city, and his dera is where the name Dehradun comes from. If you can, time your visit with the Jhanda Mela, when the old city fills up."
},
{
"img": "w-clock",
"cap": "Ghanta Ghar, the Clock Tower at the centre of the old city."
},
{
"h": "Water and forest"
},
{
"p": "<b>5. Walk through the river at Robber's Cave.</b> Locals call it Guchhupani. You walk upstream through cold, shallow water between tall rock walls, and the stream disappears underground and comes back further along. Go early, before the crowds, and wear sandals you don't mind soaking."
},
{
"p": "<b>6. Spend a morning at Sahastradhara.</b> Known for its sulphur springs and the small caves where water drips from the rock. Weekends get very crowded, so a weekday morning is a different experience."
},
{
"p": "<b>7. Walk to Shikhar Falls.</b> A short forest walk above Rajpur, and it feels much further from the city than it is."
},
{
"p": "<b>8. Drive out to Maldevta.</b> A riverside valley east of the city. This is the classic Sunday plan: a flask of chai, some snacks, a spot by the water, nothing else."
},
{
"p": "<b>9. Spend a slow afternoon at Lachhiwala.</b> Forest, shallow pools and plenty of shade."
},
{
"p": "Read our full guide to waterfalls near Dehradun before you go, especially in the monsoon."
},
{
"h": "Food"
},
{
"p": "<b>10. Eat chole katlamba in Moti Bazaar for breakfast.</b> If you only eat one Dehradun dish, make it this one. Go early, because the shops sell out."
},
{
"p": "<b>11. Have bun tikki in the evening.</b> Around Paltan Bazaar or in Dalanwala, whichever side of the city you're on."
},
{
"p": "<b>12. Warm up with thukpa on Rajpur Road.</b> The Tibetan kitchens here are the best thing about a cold December evening."
},
{
"p": "<b>13. Take home a box of rusks.</b> Every Doon family does this when visiting relatives. Buy from one of the old bakeries."
},
{
"p": "More in our guide to street food in Dehradun."
},
{
"h": "Walks and views"
},
{
"p": "<b>14. Walk Rajpur Road from Dilaram Chowk towards Rajpur.</b> Stop at a café or two on the way. In winter, this is one of the nicest walks in the city."
},
{
"p": "<b>15. Drive up the Mussoorie road at sunset.</b> Pull over somewhere safe a little way up and watch the city lights come on below. On a clear evening it's the best view in Dehradun, and it costs nothing."
},
{
"p": "<b>16. Visit Mindrolling Monastery in Clement Town.</b> The tall stupa and the gardens are very calm, even on busy days. Climb the stupa for the view."
},
{
"img": "w-mindrolling",
"cap": "The Great Stupa at Mindrolling Monastery, Clement Town."
},
{
"h": "Shopping"
},
{
"p": "<b>17. Get lost in Paltan Bazaar.</b> Woollens, spices, Doon basmati and a bit of everything else. Bargain politely."
},
{
"p": "<b>18. Buy a winter jacket at the Tibetan Market.</b> The stalls near the Parade Ground are at their best when the winter stock arrives."
},
{
"p": "<b>19. Pick up pahadi products.</b> Honey, rajma, millet flour and handicrafts from the hills, from one of the city's pahadi stores."
},
{
"h": "One day trip"
},
{
"p": "<b>20. Go up to Mussoorie for the day.</b> Stop at Jharipani or Mossy Falls on the way up instead of rushing straight to Mall Road."
},
{
"h": "A few things that will make your trip easier"
},
{
"p": "Weekdays are far calmer than weekends at every popular spot on this list. If you can only come on a weekend, go early."
},
{
"p": "October to February is the most comfortable time to walk around. The monsoon makes the waterfalls beautiful, but some roads and paths become risky after heavy rain."
},
{
"p": "Traffic around the Clock Tower gets heavy, so plan your day by area rather than by attraction. FRI and Robber's Cave are on the west and north side, Sahastradhara and Maldevta are east, Mindrolling is south. Doing them in random order means a lot of time in a cab."
},
{
"h": "Frequently asked questions"
},
{
"faq": [
[
"What is Dehradun famous for?",
"The Forest Research Institute, its schools, basmati rice, rusks and old bakeries, and its spot at the foot of the Mussoorie hills."
],
[
"How many days are enough for Dehradun?",
"Two days covers the main sights without rushing. Add a third if you want a Mussoorie day trip. Short on time? Try our one day in Dehradun itinerary."
],
[
"What is the best time to visit Dehradun?",
"October to March for pleasant weather. July to September if you want the waterfalls at full flow, but be careful on wet paths."
]
]
},
{
"h": "Find more on Doon Dekho"
},
{
"p": "Every place on this list is on Doon Dekho with directions. Start at Explore and pick a section.",
"cta": {
"href": "/explore/places/attractions/",
"label": "Browse Attractions"
}
}
]
},
{
"slug": "dehradun-shopping-guide",
"t": "Dehradun Shopping Guide: Paltan Bazaar, Indira Market and Where Locals Really Shop",
"seo": "Dehradun Markets for Shopping: Paltan Bazaar, Indira Market",
"desc": "Paltan Bazaar, Indira Market, the Tibetan Market and pahadi stores: a local's guide to shopping in Dehradun, what to bring home and how to bargain well.",
"cat": "Shopping",
"min": 3,
"date": "25 Oct 2026",
"img": "w-paltan",
"ex": "Paltan Bazaar, Indira Market, the Tibetan Market and pahadi stores: a local's guide to shopping in Dehradun, what to bring home and how to bargain well.",
"sec": "shopping",
"sub": "markets",
"body": [
{
"p": "Dehradun has malls, but that's not really where the city shops. The good stuff is in the old bazaars, the seasonal markets and small shops that have served the same families for two or three generations. Your mother probably bought your school sweater from one of them."
},
{
"p": "Here's where to go and what's worth bringing home."
},
{
"h": "Paltan Bazaar"
},
{
"p": "Paltan Bazaar starts at the Clock Tower and runs down from there. It's the oldest and busiest market in the city, and it has a bit of everything: clothes, shoes, woollens, spices, dry fruits, basmati rice and household stuff. Expect narrow lanes, crowds and a lot of noise."
},
{
"p": "<b>What to buy:</b> woollens in winter, spices, Doon basmati."
},
{
"tip": "park outside and walk in, and keep your bag in front of you when it gets crowded."
},
{
"p": "Right next to it, Moti Bazaar has wholesale-style shops, book depots and some of the city's most famous street food. Plan a food break into any Paltan Bazaar trip. Our street food guide tells you where."
},
{
"img": "w-paltan2",
"cap": "Paltan Bazaar runs north from the Clock Tower."
},
{
"h": "Indira Market"
},
{
"p": "A short walk from the Clock Tower near Darshan Lal Chowk. This is where you go for everyday clothes, footwear and accessories at reasonable prices."
},
{
"p": "<b>What to buy:</b> casual clothes, bags, shoes."
},
{
"tip": "polite bargaining is normal here."
},
{
"h": "Tibetan Market, Parade Ground"
},
{
"p": "Opposite the Parade Ground, rows of stalls sell winter jackets, woollens, caps, bags and shoes. It's at its best in the colder months, when fresh winter stock comes in."
},
{
"p": "<b>What to buy:</b> jackets, sweaters, caps and gloves."
},
{
"tip": "go early in the season, around October and November, while there's still plenty to choose from."
},
{
"h": "Woollen shops"
},
{
"p": "Dehradun has a long history of woollen shops, especially in and around Paltan Bazaar. Urvashi Wool House and Bareilly Wool Bhandar have been around for years, and Himalayan Weavers in Old Rajpur focuses on handloom."
},
{
"p": "<b>What to buy:</b> shawls, sweaters, handloom pieces."
},
{
"h": "Pahadi stores and local produce"
},
{
"p": "More and more shops in the city now sell produce from the Uttarakhand hills: pulses like gahat and rajma, pahadi salt, honey, millets like mandua, and handicrafts. You'll find pahadi stores around Ballupur and Doon University Road, and organic shops around Bangali Kothi."
},
{
"p": "<b>What to buy:</b> honey, rajma, millet flour, pahadi salt, handicrafts."
},
{
"img": "honey",
"cap": "Pahadi honey, pulses and spices make good gifts to carry home."
},
{
"h": "Bookshops"
},
{
"p": "Dehradun reads a lot, probably because of all the schools. The English Book Depot near the Clock Tower is one of the city's best-known bookshops, and Moti Bazaar has several book depots. If you want a mall bookstore, Crossword is in Unison Mall."
},
{
"h": "Malls"
},
{
"p": "For branded stores and cinemas, the malls on Rajpur Road and elsewhere cover the basics. Handy on a rainy day, but nobody comes to Dehradun for them."
},
{
"h": "What to bring home from Dehradun"
},
{
"ul": [
"A box of rusks or cheese straws from an old bakery (see our bakeries guide).",
"Doon basmati rice.",
"Pahadi honey and rajma.",
"A woollen shawl or a handloom stole.",
"A book from one of the old bookshops."
]
},
{
"h": "How to bargain without being awkward about it"
},
{
"p": "Ask the price first, then offer a little less, with a smile. Nobody expects you to accept the first number."
},
{
"p": "Bargaining is normal in Paltan Bazaar, Indira Market and the Tibetan Market. It isn't done in branded shops or malls."
},
{
"p": "Buying two or three things from the same shop gives you more room to negotiate."
},
{
"h": "Frequently asked questions"
},
{
"faq": [
[
"What is the most famous market in Dehradun?",
"Paltan Bazaar, starting at the Clock Tower."
],
[
"What is Dehradun famous for buying?",
"Basmati rice, rusks and bakery items, woollens and pahadi products."
],
[
"Where can I buy winter clothes in Dehradun?",
"The woollen shops in Paltan Bazaar and the Tibetan Market near the Parade Ground."
]
]
},
{
"h": "Find more on Doon Dekho"
},
{
"p": "Browse Explore → Shopping to see every market and shop in this guide with directions.",
"cta": {
"href": "/explore/shopping/markets/",
"label": "Browse Markets"
}
}
]
},
{
"slug": "temples-in-dehradun",
"t": "Temples in Dehradun: 8 Sacred Places Worth Visiting",
"seo": "Temples in Dehradun: 8 Famous Sacred Places (2026)",
"desc": "Tapkeshwar's cave shrine, the hilltop Santala Devi temple, Prakasheshwar Mahadev, Darbar Sahib and Mindrolling Monastery: temples in Dehradun to visit.",
"cat": "Spiritual",
"min": 3,
"date": "25 Oct 2026",
"img": "w-tapkeshwar",
"ex": "Tapkeshwar's cave shrine, the hilltop Santala Devi temple, Prakasheshwar Mahadev, Darbar Sahib and Mindrolling Monastery: temples in Dehradun to visit.",
"sec": "places",
"sub": "spiritual",
"body": [
{
"p": "For a small city, Dehradun has a lot of sacred places, and they're nothing alike. There's a Shiva temple inside a cave by a stream, a hilltop shrine you have to climb to, a Sikh darbar that gave the city its name, and one of India's largest Tibetan Buddhist monasteries."
},
{
"p": "Here are eight worth visiting, whether you're going to pray or just want an hour of quiet."
},
{
"h": "1. Tapkeshwar Mahadev Temple"
},
{
"p": "Tapkeshwar is a Shiva temple built into a natural cave beside a stream in Garhi Cantt. Water drips from the rock onto the Shivling inside, and that dripping (tapakna) is where the name comes from. It's one of the most loved temples in the city and gets very crowded around Shivratri."
},
{
"tip": "go on a weekday morning to skip the queues."
},
{
"img": "w-mindrolling",
"cap": "Mindrolling Monastery's stupa is one of the tallest in India."
},
{
"h": "2. Prakasheshwar Mahadev Temple"
},
{
"p": "On the Mussoorie road, Prakasheshwar Mahadev is a Shiva temple where a lot of people stop on their way up to the hills. If you're doing a Mussoorie day trip, it's an easy stop to add."
},
{
"tip": "stop on the way up, when traffic is lighter."
},
{
"h": "3. Santala Devi Temple"
},
{
"p": "A hilltop temple to the west of the city that you reach by walking uphill. The climb is part of the visit, and the view over the valley at the top makes up for it."
},
{
"tip": "go early in the morning and carry water."
},
{
"h": "4. Chandrabani Temple"
},
{
"p": "In the forested hills on the southern edge of Dehradun. Even though it's not far from town, it feels miles away from the city noise."
},
{
"tip": "combine it with a drive along the Chandrabani forest road."
},
{
"h": "5. Darbar Sahib (Jhanda Sahib)"
},
{
"p": "In Jhanda Mohalla in the old city, Darbar Sahib is the historic darbar of Guru Ram Rai. His camp, or dera, is where the name Dehradun comes from. The annual Jhanda Mela brings huge crowds to the old city."
},
{
"tip": "dress modestly and cover your head inside."
},
{
"img": "w-darbar",
"cap": "Darbar Sahib, the gurdwara in the heart of the old city."
},
{
"h": "6. Mindrolling Monastery"
},
{
"p": "In Clement Town, Mindrolling is one of the most important Tibetan Buddhist monasteries in India. The tall stupa, the prayer halls and the gardens make it one of the calmest places in Dehradun, even when it's busy."
},
{
"tip": "climb the stupa's upper floors for the view, then browse the small Tibetan market outside."
},
{
"h": "7. Laxman Sidh Temple"
},
{
"p": "On the Haridwar road side of the city, Laxman Sidh is a forest temple with a steady stream of regular visitors, especially on Sundays."
},
{
"h": "8. Daat Kali Temple"
},
{
"p": "On the Dehradun-Saharanpur road near the southern edge of the city. Many people stop here to pray before a long journey or after buying a new vehicle, so don't be surprised to see a freshly garlanded car outside."
},
{
"h": "Visiting tips"
},
{
"ul": [
"Take off your footwear where asked. A small cloth bag for your shoes saves a lot of hassle.",
"Dress modestly, with shoulders and knees covered.",
"Mornings are calmer and cooler at every temple on this list.",
"Ask before taking photos inside a shrine."
]
},
{
"h": "Frequently asked questions"
},
{
"faq": [
[
"Which is the most famous temple in Dehradun?",
"Tapkeshwar Mahadev, the cave temple in Garhi Cantt, is the best known."
],
[
"Is there a Buddhist monastery in Dehradun?",
"Yes. Mindrolling Monastery in Clement Town is one of the largest Tibetan Buddhist monasteries in India."
],
[
"Which temple in Dehradun is inside a cave?",
"Tapkeshwar Mahadev Temple is built into a natural cave beside a stream."
]
]
},
{
"h": "Find more on Doon Dekho"
},
{
"p": "Open Explore → Places to Visit → Temples & monasteries for directions to each temple. For more ideas, see our list of things to do in Dehradun.",
"cta": {
"href": "/explore/places/spiritual/",
"label": "Browse Spiritual places"
}
}
]
},
{
"slug": "one-day-in-dehradun-itinerary",
"t": "One Day in Dehradun: A Perfect Itinerary from Breakfast to City Lights",
"seo": "One Day in Dehradun: A Local's Itinerary (2026)",
"desc": "Katlamba for breakfast, FRI, Robber's Cave, Rajpur Road cafés and city lights from the Mussoorie road: a one day Dehradun itinerary that skips the traffic.",
"cat": "Guides",
"min": 3,
"date": "24 Oct 2026",
"img": "w-sahastradhara",
"ex": "Katlamba for breakfast, FRI, Robber's Cave, Rajpur Road cafés and city lights from the Mussoorie road: a one day Dehradun itinerary that skips the traffic.",
"sec": "places",
"sub": "attractions",
"body": [
{
"p": "Only have one day in Dehradun? You can see a lot of it if you plan around the traffic instead of fighting it. This plan gets you the city's best breakfast, its most famous building, a walk through a cold river, a quiet monastery, a café and the best view in town, roughly in that order."
},
{
"h": "8:00 am: Breakfast in Moti Bazaar"
},
{
"p": "Start the way locals do, with chole katlamba in the lanes of Moti Bazaar near Paltan Bazaar. Sethi's and Mama Ji are the two famous names, and people in Doon will happily argue about which is better. Get there early, while the katlamba is fresh and the lanes are still quiet."
},
{
"img": "w-fri",
"cap": "The Forest Research Institute deserves a slow morning."
},
{
"h": "9:30 am: Forest Research Institute"
},
{
"p": "Take a cab to the Forest Research Institute on Chakrata Road. The red-brick colonial building is the most photographed sight in Dehradun, and the campus around it is enormous and green. Walk the grounds, and go into the museums if they're open."
},
{
"p": "<b>Allow:</b> about two hours."
},
{
"h": "12:00 pm: Robber's Cave"
},
{
"p": "Head to Robber's Cave (Guchhupani), about 8 km from the city centre. Roll up your jeans and walk upstream through the cold, shallow water between tall rock walls. After a morning in the sun, it's the most refreshing hour you'll spend in Dehradun."
},
{
"p": "<b>Bring:</b> sandals you don't mind getting wet."
},
{
"h": "1:30 pm: Lunch"
},
{
"p": "Grab something simple at the stalls near Robber's Cave, or head back towards the city for a proper sit- down meal."
},
{
"h": "3:00 pm: Mindrolling Monastery"
},
{
"p": "Drive south to Clement Town for Mindrolling Monastery. After the morning's rush, the tall stupa and quiet gardens are a good place to slow down. Have a look at the small Tibetan market outside."
},
{
"img": "w-robbers",
"cap": "Robber's Cave, best in the afternoon light."
},
{
"h": "4:30 pm: Coffee on Rajpur Road"
},
{
"p": "Head to Rajpur Road and pick a café around Kishanpur for coffee and dessert. If you'd rather have something savoury, the Tibetan kitchens on the same road do momos and thukpa. Our Rajpur Road café guide can help you choose."
},
{
"h": "6:00 pm: Sunset on the Mussoorie road"
},
{
"p": "Drive a little way up the Mussoorie road as the sun goes down and pull over somewhere safe. On a clear evening, the lights spreading across the valley below are the best view in Dehradun."
},
{
"h": "7:30 pm: Bun tikki at the Clock Tower"
},
{
"p": "Finish where the city starts, at Ghanta Ghar. Eat bun tikki and momos from the evening stalls around Paltan Bazaar, then pick up a box of rusks from a bakery to take home."
},
{
"h": "Got more time?"
},
{
"p": "Add Sahastradhara or Shikhar Falls for more water and greenery. Our guide to waterfalls near Dehradun covers them."
},
{
"p": "Spend a whole morning shopping in Paltan Bazaar and Indira Market."
},
{
"p": "Take a day trip up to Mussoorie."
},
{
"h": "Getting around"
},
{
"p": "Cabs and app-based autos are the easiest way to follow this plan. If you're driving, park once in each area and walk, especially around the Clock Tower, where parking is hard to find."
},
{
"h": "Frequently asked questions"
},
{
"faq": [
[
"Can Dehradun be covered in one day?",
"You can see the highlights in a day, but two days is more relaxed. For the longer list, see things to do in Dehradun."
],
[
"What should I not miss in Dehradun?",
"The Forest Research Institute, a walk through Robber's Cave, chole katlamba for breakfast and the city lights from the Mussoorie road."
]
]
},
{
"h": "Find more on Doon Dekho"
},
{
"p": "Save every stop in this itinerary on Doon Dekho and open directions with one tap.",
"cta": {
"href": "/explore/places/attractions/",
"label": "Browse Attractions"
}
}
]
},
{
"slug": "best-bakeries-in-dehradun",
"t": "Dehradun's Bakeries and the Famous Rusk: Where to Buy and What to Try",
"seo": "Best Bakery in Dehradun? Where to Buy the Famous Rusk (2026)",
"desc": "Why Dehradun is famous for rusks, which bakeries locals swear by, and what to carry home as a gift: rusks, cheese straws, plum cake, puffs and more.",
"cat": "Food",
"min": 3,
"date": "24 Oct 2026",
"img": "bakery",
"ex": "Why Dehradun is famous for rusks, which bakeries locals swear by, and what to carry home as a gift: rusks, cheese straws, plum cake, puffs and more.",
"sec": "food",
"sub": "bakeries",
"body": [
{
"p": "Ask anyone who grew up in Dehradun what to take home from the city, and you'll get the same answer: rusks. Doon's bakeries have been making them for generations, and a box of rusks is still what we carry when we visit relatives in Delhi, Lucknow or anywhere else. Show up without one and someone will definitely ask."
},
{
"img": "rusk",
"cap": "Rusks are the gift every Dehradun visitor is told to carry home."
},
{
"h": "Why is Dehradun famous for its bakeries?"
},
{
"p": "Dehradun's long history as a cantonment town and a school town brought with it a culture of tea-time baking: rusks, biscuits, cakes and puffs to have with chai. Old family bakeries grew up around the Clock Tower and Rajpur Road, and many of them are still running."
},
{
"h": "What to try"
},
{
"p": "<b>Rusks.</b> Twice-baked, crunchy and made for dunking in tea. Try the plain, elaichi and fruit ones and pick your favourite."
},
{
"ul": [
"<b>Cheese straws.</b> Crisp and buttery. A packet rarely survives the drive home.",
"<b>Plum cake.</b> Especially around Christmas.",
"<b>Puffs and patties.</b> The classic evening snack.",
"<b>Biscuits and cookies.</b> Often sold loose, by weight."
]
},
{
"h": "Bakeries to visit"
},
{
"h3": "Ellora's, Rajpur Road"
},
{
"p": "On lower Rajpur Road, Ellora's is one of the names people most connect with Dehradun baking. Locals buy rusks and cheese straws here by the box."
},
{
"h3": "Old Bakery House, Raipur"
},
{
"p": "On the Raipur side near Donali Chowk. A neighbourhood bakery worth knowing if you live in the east of the city."
},
{
"h3": "Old Friends Bakers and Café, Majra"
},
{
"p": "Near St. Jude's Chowk on the Shimla Bypass road. Known for eggless bakes and custom cakes, which makes it a handy option for birthdays."
},
{
"img": "chai",
"cap": "Rusks are made for one thing: a cup of chai."
},
{
"h": "How to carry rusks home without crumbs everywhere"
},
{
"ul": [
"Buy sealed boxes rather than loose packs if you're travelling.",
"Pack them in your hand luggage so they don't get crushed.",
"Once opened, rusks stay crisp for a few weeks in an airtight container."
]
},
{
"h": "A few bakery habits worth picking up"
},
{
"ul": [
"Go in the morning for the freshest batch.",
"Ask what came out of the oven that day.",
"Popular items sell out around festivals. Order your Christmas plum cake ahead of time."
]
},
{
"h": "Frequently asked questions"
},
{
"faq": [
[
"What is Dehradun famous for in food?",
"Rusks and bakery items, basmati rice, and street food like chole katlamba and bun tikki. See our street food guide for the rest."
],
[
"Which is the best bakery in Dehradun?",
"Ellora's on Rajpur Road is one of the most famous, but every neighbourhood has its own favourite, and people are loyal to theirs."
],
[
"How long do Dehradun rusks last?",
"In an airtight container, rusks usually stay crisp for a few weeks."
]
]
},
{
"h": "Find more on Doon Dekho"
},
{
"p": "Open Explore → Food & Drink → Bakeries & desserts for directions to every bakery in this guide. Looking for more to take home? See our Dehradun shopping guide.",
"cta": {
"href": "/explore/food/bakeries/",
"label": "Browse Bakeries"
}
}
]
},
{
"slug": "pet-friendly-dehradun-guide",
"t": "Pet Owner's Guide to Dehradun: Pet Shops, Vets, Groomers and Dog-Friendly Walks",
"seo": "Pet Shops, Vets and Groomers in Dehradun (2026 Guide)",
"desc": "Pet shops, vet clinics, groomers and kennels in Dehradun, all in one place, plus local tips for walking your dog and taking your pet up to the hills.",
"cat": "Pets",
"min": 3,
"date": "23 Oct 2026",
"img": "dog",
"ex": "Pet shops, vet clinics, groomers and kennels in Dehradun, all in one place, plus local tips for walking your dog and taking your pet up to the hills.",
"sec": "pets",
"sub": "pet-shops",
"body": [
{
"p": "Dehradun is a good city to be a pet in. The weather is mild most of the year, there's green space almost everywhere, and the number of pet shops, vet clinics and groomers has grown quickly over the last few years. The problem is that the information is scattered across Google Maps, Instagram and the neighbourhood WhatsApp group."
},
{
"p": "So we've put it in one place."
},
{
"h": "Vet clinics"
},
{
"p": "Save the number of a vet near your home before you need it. You don't want to be searching at 11 pm."
},
{
"p": "<b>PetCuro Hospital & Surgery, Race Course:</b> a pet hospital that does surgery as well as regular consultations."
},
{
"ul": [
"<b>Alpha-Vets Pet Clinic, near Balliwala Chowk:</b> a clinic with its own pharmacy and pet supplies.",
"<b>Pet Medics Veterinary Care & Diagnostic Centre, Kaulagarh Road:</b> veterinary care and diagnostics.",
"<b>PET+ Complete Veterinary Care, Race Course:</b> veterinary care, including skin and dermatology.",
"<b>Tip:</b> ask your vet whether they handle emergencies, and what you should do after hours."
]
},
{
"img": "corgi",
"cap": "Dehradun's mild winters are ideal for long walks."
},
{
"h": "Pet shops and kennels"
},
{
"p": "<b>The Pet Nation, Patel Nagar:</b> pet supplies, plus boarding and grooming."
},
{
"p": "<b>Bark N Bite Pet Shop and Bark for Love, Chakrata Road (opposite The Doon School):</b> two pet shops on the busy Chakrata Road stretch."
},
{
"p": "<b>Pure and Sure Dog Kennel, Laxman Chowk.</b>"
},
{
"p": "<b>Oh My Pets, Kanwali:</b> a pet store with grooming, a pet bakery and dog clothes."
},
{
"h": "Pet grooming"
},
{
"ul": [
"<b>Happy Tails Pet Grooming Salon, Kaulagarh Road.</b>",
"<b>Grooming Tales, Sahastradhara Road.</b>",
"Several pet shops also do grooming, so ask when you visit."
]
},
{
"img": "dog-2",
"cap": "Early mornings are the best time for a walk in summer."
},
{
"h": "Walking your dog in Dehradun"
},
{
"p": "Early mornings are the best time, especially in summer, before the roads heat up."
},
{
"p": "Quiet residential roads in Dalanwala and upper Rajpur Road are pleasant for walks."
},
{
"p": "Carry water for your dog and clean up after them. It's the reason some neighbourhoods stay friendly to dog walkers."
},
{
"p": "Avoid busy markets like Paltan Bazaar. They're crowded and noisy, and most dogs hate it."
},
{
"h": "Taking your pet up to the hills"
},
{
"ul": [
"The roads to Mussoorie and beyond are steep and winding. If your pet gets car-sick, short breaks help.",
"Check that your hotel or homestay allows pets before you book, not when you arrive.",
"Carry vaccination records when you travel."
]
},
{
"h": "Choosing a pet boarding service"
},
{
"ul": [
"Visit before you book, and look at where the animals actually sleep.",
"Ask how often pets are walked and fed.",
"Ask for references from other owners."
]
},
{
"h": "Frequently asked questions"
},
{
"faq": [
[
"Where can I find a 24-hour vet in Dehradun?",
"Emergency hours change, so call clinics directly and ask. Keep the number of the clinic nearest to you saved on your phone."
],
[
"Are there pet boarding services in Dehradun?",
"Yes. Several pet shops and kennels in the city offer boarding. Visit before booking."
],
[
"Is Dehradun a good city for dogs?",
"Yes. The mild climate and green spaces make it a pleasant city for dogs, especially in winter."
]
]
},
{
"h": "Find more on Doon Dekho"
},
{
"p": "Open Explore → For Pets to see every pet shop, vet and groomer in Dehradun with directions. Own a pet business? Get listed for free.",
"cta": {
"href": "/explore/pets/pet-shops/",
"label": "Browse Pet shops & vets"
}
}
]
},
{
"slug": "dehradun-student-guide",
"t": "Moving to Dehradun as a Student: Coaching, Study Spaces, PGs and Budget Tips",
"seo": "PG in Dehradun for Students: A Complete Guide (2026)",
"desc": "Moving to Dehradun for college or coaching? Finding a PG in Dehradun, the best student areas, self-study libraries, getting around and living on a budget.",
"cat": "Students",
"min": 3,
"date": "23 Oct 2026",
"img": "cafe-reading",
"ex": "Moving to Dehradun for college or coaching? Finding a PG in Dehradun, the best student areas, self-study libraries, getting around and living on a budget.",
"sec": "education",
"sub": "coaching",
"body": [
{
"p": "Every year, thousands of students move to Dehradun for college, school or exam coaching. If you're one of them, the first few weeks can feel like a lot: finding a PG, figuring out which side of the city you should live on, working out how the vikrams run."
},
{
"p": "This guide covers the basics. Where to stay, where to study, how to get around, and how to make your monthly budget last till the end of the month."
},
{
"h": "Which areas suit students?"
},
{
"ul": [
"<b>Prem Nagar and Nanda ki Chowki:</b> close to several colleges on the Chakrata Road side.",
"<b>Ballupur, GMS Road and Kanwali:</b> lots of PGs, libraries and coaching centres.",
"<b>Karanpur and the DAV College area:</b> an old student hub near the city centre.",
"<b>Clement Town and Turner Road:</b> quieter, with colleges nearby."
]
},
{
"p": "Pick your area based on your college or coaching centre first, and everything else second. Dehradun's traffic can make a long daily commute really tiring, especially in the monsoon."
},
{
"img": "corridor",
"cap": "Self-study libraries have spread across the city."
},
{
"h": "Finding a PG or hostel in Dehradun"
},
{
"p": "Karanpur, Ballupur and GMS Road are among the most popular PG areas. When you go to see a place:"
},
{
"ul": [
"Look at the room in daylight, and check the bathroom too.",
"Ask exactly what the rent covers: food, Wi-Fi, laundry, electricity.",
"Ask about the rules: guests, curfew, notice period.",
"Talk to someone who already lives there, if you can. They'll tell you things the owner won't.",
"Get the deposit and rent terms in writing."
]
},
{
"h": "Study spaces and libraries"
},
{
"p": "Self-study libraries have become very popular across Dehradun, especially around Balliwala Chowk and Kanwali Road. You pay a monthly fee and get a quiet desk, Wi-Fi and fixed timings. Lakshya Library and Eklavya Modern Library on Kanwali Road and Work and Study Co. in Vijay Park are a few examples."
},
{
"tip": "visit at the time you actually plan to study, so you can check the noise and whether seats are free."
},
{
"h": "Coaching institutes"
},
{
"p": "Dehradun has coaching for banking, SSC, defence exams (NDA, CDS, AFCAT), CAT, CLAT and CUET. Before you join one:"
},
{
"ul": [
"Sit in on a demo class.",
"Ask about batch size and who the faculty are.",
"Talk to current or past students.",
"Compare fees and refund policies, in writing."
]
},
{
"img": "w-doonu",
"cap": "Dehradun is home to universities, colleges and coaching centres."
},
{
"h": "Getting around"
},
{
"p": "App-based cabs and autos are easy to find."
},
{
"p": "Shared vikrams (tempos) run on fixed routes and are the cheapest way to get around. Ask a senior which number goes where."
},
{
"p": "If you live a few kilometres from college, a cycle or scooter makes life much easier."
},
{
"h": "Eating on a budget"
},
{
"p": "Many PGs include meals, so ask before you sign."
},
{
"p": "Street food like bun tikki, momos and chole is cheap and filling. Our street food guide has the best spots."
},
{
"p": "Local dhabas near colleges serve thali-style meals at student prices."
},
{
"p": "If you cook, the weekly sabzi markets are cheaper than supermarkets."
},
{
"h": "Weekends that don't cost much"
},
{
"ul": [
"Walk Rajpur Road and sit at a café.",
"Go to Robber's Cave or Sahastradhara with friends.",
"Explore Paltan Bazaar and its street food.",
"Take the bus up to Mussoorie for the day.",
"For more ideas, see our list of things to do in Dehradun."
]
},
{
"h": "Frequently asked questions"
},
{
"faq": [
[
"Which area is best for students in Dehradun?",
"It depends on where your college or coaching centre is. Prem Nagar, Ballupur, GMS Road and Karanpur are the most popular student areas."
],
[
"Are there self-study libraries in Dehradun?",
"Yes. Many of them are around Balliwala Chowk and Kanwali Road."
],
[
"Is Dehradun good for exam coaching?",
"Dehradun has coaching institutes for banking, SSC, defence and management entrance exams, among others."
]
]
},
{
"h": "Find more on Doon Dekho"
},
{
"p": "Open Explore → Education and Explore → Stays to see coaching centres, libraries and PGs with directions. Run a PG, library or coaching centre? Get listed for free.",
"cta": {
"href": "/explore/education/coaching/",
"label": "Browse Coaching & libraries"
}
}
]
}
];
window.POSTS = window.NEW_POSTS.concat(window.POSTS);
