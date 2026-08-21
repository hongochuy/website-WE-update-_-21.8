/* Shared data for collections.html + collection.html */
/* ============ WINE MINI DB ============ */
const W = {
  'papale-oro':{name:'Papale Linea Oro',disp:'Papale <em>Linea Oro</em>',origin:'Italy · Puglia',sub:'Primitivo · Varvaglione 1921',type:'',tier:'Premium',score:92},
  'cloudy-bay':{name:'Cloudy Bay Sauvignon Blanc',disp:'Cloudy Bay <em>Sauvignon Blanc</em>',origin:'New Zealand · Marlborough',sub:'Sauvignon Blanc · Cloudy Bay',type:'t-white',tier:'Premium',score:89},
  'gosset-gr':{name:'Gosset Grande Réserve',disp:'Gosset <em>Grande Réserve</em>',origin:'France · Champagne',sub:'Brut NV · Champagne Gosset',type:'t-sparkling',tier:'Fine wine',score:95},
  'whispering':{name:'Whispering Angel',disp:'Whispering Angel',origin:'France · Provence',sub:"Rosé · Caves d'Esclans",type:'t-rose',tier:'Accessible Premium',score:91},
  'paralupi':{name:'Paralupi Appassimento',disp:'Paralupi <em>Appassimento</em>',origin:'Italy · Veneto',sub:'Corvina blend · Pasqua',type:'',tier:'Accessible Premium',score:88},
  'luis-canas':{name:'Luis Cañas Reserva',disp:'Luis Cañas <em>Reserva</em>',origin:'Spain · Rioja',sub:'Tempranillo · 2018',type:'',tier:'Premium',score:94},
  'primadonna':{name:'Primadonna Chardonnay',disp:'Primadonna <em>Chardonnay</em>',origin:'Italy · Puglia',sub:'Chardonnay · Varvaglione 1921',type:'t-white',tier:'Accessible Premium',score:87},
  'barolo':{name:'Enzo Bartoli Barolo',disp:'Enzo Bartoli <em>Barolo</em>',origin:'Italy · Piemonte',sub:'Nebbiolo · 2017',type:'',tier:'Fine wine',score:96},
  'v1':{name:'V1 Primitivo di Manduria',disp:'V1 <em>Primitivo di Manduria</em>',origin:'Italy · Puglia',sub:'Primitivo · Varvaglione 1921',type:'',tier:'Premium',score:90},
  'v2':{name:'V2 Primitivo del Salento',disp:'V2 <em>Primitivo del Salento</em>',origin:'Italy · Puglia',sub:'Primitivo · Varvaglione 1921',type:'',tier:'Entry',score:86},
  '12emezzo':{name:'12 e Mezzo Malvasia Nera',disp:'12 e Mezzo <em>Malvasia Nera</em>',origin:'Italy · Puglia',sub:'Malvasia Nera · Organic',type:'',tier:'Entry',score:87},
  'villa-sandi':{name:'Villa Sandi Prosecco DOC',disp:'Villa Sandi <em>Prosecco</em>',origin:'Italy · Veneto',sub:'Glera · Brut NV',type:'t-sparkling',tier:'Entry',score:86},
  'grand-tokaj':{name:'Grand Tokaj 5 Puttonyos',disp:'Grand Tokaj <em>5 Puttonyos</em>',origin:'Hungary · Tokaj',sub:'Furmint · 2017',type:'t-sweet',tier:'Fine wine',score:93},
  'gosset-rose':{name:'Gosset Grand Rosé',disp:'Gosset <em>Grand Rosé</em>',origin:'France · Champagne',sub:'Rosé Brut NV · Gosset',type:'t-sparkling',tier:'Fine wine',score:94},
  'doppio':{name:'Doppio Passo Primitivo',disp:'Doppio Passo <em>Primitivo</em>',origin:'Italy · Puglia',sub:'Primitivo · CVB',type:'',tier:'Entry',score:85},
  'vs-pinot':{name:'Villa Sandi Pinot Grigio',disp:'Villa Sandi <em>Pinot Grigio</em>',origin:'Italy · Veneto',sub:'Pinot Grigio · 2023',type:'t-white',tier:'Entry',score:85},
};

/* ============ COLLECTIONS DATA ============ */
const COLLS = [
  {id:'btg', anchor:'c-btg', name:'By-the-Glass Selection', cat:'HORECA · Bar', aud:['horeca','bar'], visual:'v-red',
   desc:'Vang đỏ, trắng và sparkling linh hoạt cho nhà hàng, wine bar và hospitality program — cấu trúc phù hợp bán theo ly.',
   count:'18 wines', seg:'Entry → Accessible Premium', cta:'Build a By-the-Glass List',
   concept:'Đa dạng nhưng tinh gọn: đủ đỏ – trắng – sparkling để phủ toàn bộ menu mà không tồn kho nặng.',
   forWho:'Nhà hàng · Wine bar · Khách sạn · Casual dining',
   why:['Đa dạng nhưng không quá nhiều SKU','Đủ vang đỏ, vang trắng và sparkling','Dễ kết hợp với menu','Dễ giới thiệu với khách','Có thể xây thành flight tasting'],
   setups:[
     {n:'Starter Setup', items:['2 white wines','2 red wines','1 sparkling','1 rosé'], skus:['vs-pinot','primadonna','v2','paralupi','villa-sandi','whispering']},
     {n:'Expanded Setup', items:['3 white','3 red','2 sparkling','1 rosé','1 premium rotating'], skus:['vs-pinot','primadonna','cloudy-bay','v2','paralupi','luis-canas','villa-sandi','gosset-gr','whispering','papale-oro']}
   ],
   skus:['vs-pinot','primadonna','cloudy-bay','v2','paralupi','villa-sandi','whispering','luis-canas'],
   rel:[['Wine List Consulting','services.html#svc-winelist'],['Staff Training','services.html#svc-training'],['Sample Kit','services.html#svc-sample']]},
  {id:'fastmovers', anchor:'c-fastmovers', name:'HORECA Fast-Movers', cat:'HORECA · Shop', aud:['horeca','retail'], visual:'v-gold',
   desc:'Sản phẩm dễ tiếp cận, xoay vòng tốt — kèm gợi ý phong cách nhà hàng, món ăn phù hợp và số lượng nhập đề xuất.',
   count:'22 wines', seg:'Entry → Accessible Premium', cta:'Request HORECA Quote',
   concept:'Danh sách "bán được ngay": phân khúc dễ tiếp cận, khả năng xoay vòng đã được chứng minh tại thị trường Việt Nam.',
   forWho:'Casual dining · Bistro · Hotel F&B · Shop',
   why:['Xoay vòng nhanh, ít rủi ro tồn kho','Phân khúc dễ tiếp cận cho số đông thực khách','Phù hợp cả bán chai lẫn bán ly','Có khoảng số lượng nhập đề xuất theo mô hình'],
   setups:[
     {n:'Casual Core (6 SKU)', items:['2 red','2 white','1 sparkling','1 rosé'], skus:['v2','doppio','vs-pinot','primadonna','villa-sandi','whispering']},
     {n:'Hotel F&B (8 SKU)', items:['3 red','3 white','2 sparkling'], skus:['v2','paralupi','doppio','vs-pinot','primadonna','cloudy-bay','villa-sandi','gosset-gr']}
   ],
   skus:['v2','doppio','12emezzo','paralupi','vs-pinot','primadonna','villa-sandi'],
   rel:[['Wine List Consulting','services.html#svc-winelist'],['Re-order Support','services.html#svc-reorder']]},
  {id:'pairing', anchor:'c-pairing', name:'Fine Dining & Pairing', cat:'Fine dining', aud:['horeca','bar'], visual:'v-dark',
   desc:'Tuyển chọn theo course cho fine dining, chef table, set menu và wine dinner — từ welcome sparkling đến sweet wine.',
   count:'16 wines', seg:'Premium → Fine wine', cta:'Submit Menu for Pairing',
   concept:'Nhóm theo course: welcome sparkling → white cho seafood → red cho main → sweet cho dessert.',
   forWho:'Fine dining · Chef table · Set menu · Wine dinner',
   why:['Nhóm sẵn theo course, ráp thẳng vào set menu','Có điểm số quốc tế hỗ trợ storytelling','Đủ chiều sâu cho khách sành','Kèm technical sheet và gợi ý phục vụ'],
   setups:[
     {n:'Set Menu 4 Courses', items:['Welcome sparkling','White for seafood','Red for main','Sweet for dessert'], skus:['gosset-gr','cloudy-bay','luis-canas','grand-tokaj']},
     {n:'Chef Table Premium', items:['Champagne','Premium white','2 premium red','Sweet finale'], skus:['gosset-rose','cloudy-bay','papale-oro','barolo','grand-tokaj']}
   ],
   skus:['gosset-gr','gosset-rose','cloudy-bay','luis-canas','papale-oro','barolo','grand-tokaj'],
   rel:[['Menu Pairing Service','services.html#svc-pairing'],['Wine Dinner Co-hosting','services.html#svc-event']]},
  {id:'champagne', anchor:'c-champagne', name:'Champagne & Celebration', cat:'Event · Celebration', aud:['bar','corporate','horeca'], visual:'v-gold',
   desc:'Champagne, Prosecco, Cava, Méthode Traditionnelle và premium vintage sparkling cho khai trương, wedding và VIP event.',
   count:'24 wines', seg:'Entry → Fine wine', cta:'Plan a Celebration Selection',
   concept:'Từ welcome toast số lượng lớn đến Champagne allocation cho VIP — một collection phủ mọi loại celebration.',
   forWho:'Khai trương · Wedding · Corporate dinner · VIP event',
   why:['Phủ đủ dải: Prosecco → Cava → Champagne → vintage','Tính toán theo số khách và số lượt rót','Có phương án welcome + toast + VIP riêng','Hỗ trợ giao gấp cho event'],
   setups:[
     {n:'Event 100 khách', items:['Welcome Prosecco','Toast Champagne','VIP table'], skus:['villa-sandi','gosset-gr','gosset-rose']},
     {n:'Wedding Package', items:['Welcome sparkling','Rosé','Toast Champagne'], skus:['villa-sandi','whispering','gosset-gr']}
   ],
   skus:['villa-sandi','gosset-gr','gosset-rose','whispering'],
   rel:[['Event Support','services.html#svc-event'],['Corporate Gifting','services.html#svc-gift']]},
  {id:'gift', anchor:'c-gift', name:'Corporate Gift Collection', cat:'Corporate', aud:['corporate'], visual:'v-green',
   desc:'Set quà doanh nghiệp theo 4 hạng — Essential, Signature, Prestige và VIP — kèm hộp quà, đóng gói và giao nhiều địa điểm.',
   count:'32 sets', seg:'Essential → VIP · Limited Edition', cta:'Request Gift Proposal',
   concept:'Chọn theo hạng quà thay vì chọn từng chai: mỗi hạng đã được ráp sẵn chai rượu, hộp quà và phương án đóng gói.',
   forWho:'Quà Tết · Quà đối tác · Quà nhân viên · VIP gift',
   why:['4 hạng quà rõ ràng, dễ duyệt ngân sách','Hộp quà có sẵn, đóng gói theo nhận diện thương hiệu','Giao một hoặc nhiều địa điểm toàn quốc','Có Limited Edition cho VIP'],
   setups:[
     {n:'Hạng Essential', items:['1 chai + hộp quà chuẩn'], skus:['12emezzo','doppio']},
     {n:'Hạng Signature', items:['1–2 chai + hộp quà cứng'], skus:['papale-oro','luis-canas']},
     {n:'Hạng Prestige & VIP', items:['Champagne / fine wine + hộp gỗ'], skus:['gosset-gr','barolo','grand-tokaj']}
   ],
   skus:['12emezzo','papale-oro','luis-canas','gosset-gr','barolo','grand-tokaj'],
   rel:[['Corporate Gift Consultation','services.html#svc-gift'],['Packaging & Delivery','services.html#svc-gift']]},
  {id:'italian', anchor:'c-italian', name:'Italian Portfolio', cat:'Signature', aud:['horeca','bar','retail'], visual:'v-red',
   desc:'Thế mạnh của hệ sinh thái Vier Fine Wines — Puglia, Piemonte, Veneto, Sicily; từ Primitivo, Negroamaro đến Nebbiolo.',
   count:'68 wines', seg:'4 vùng · 9 giống nho', cta:'Explore Italian Wines',
   concept:'Khám phá theo vùng (Puglia, Piemonte, Veneto, Sicily) hoặc theo giống nho (Primitivo, Negroamaro, Susumaniello, Barbera, Nebbiolo, Pinot Grigio).',
   forWho:'Nhà hàng Ý · Fine dining · Wine bar · Shop',
   why:['Quan hệ trực tiếp với nhà vang qua Vier Fine Wines','Câu chuyện vùng đất và gia đình làm vang','Dải sản phẩm đủ từ entry đến Barolo','Kèm tài liệu đào tạo cho đội ngũ'],
   setups:[
     {n:'Trattoria Set', items:['Primitivo','Malvasia','Pinot Grigio','Prosecco'], skus:['v2','12emezzo','vs-pinot','villa-sandi']},
     {n:'Ristorante Fine', items:['Manduria DOP','Appassimento','Chardonnay','Barolo'], skus:['papale-oro','paralupi','primadonna','barolo']}
   ],
   skus:['papale-oro','v1','v2','12emezzo','paralupi','primadonna','villa-sandi','vs-pinot','barolo'],
   rel:[['Italian Wine Tasting','services.html#svc-event'],['Staff Training','services.html#svc-training']]},
  {id:'boutique', anchor:'c-boutique', name:'Organic & Boutique Selection', cat:'Boutique', aud:['bar','retail'], visual:'v-green',
   desc:'Organic certification, sustainable production, boutique winery, single vineyard, old vines và limited vintage.',
   count:'14 wines', seg:'Accessible → Premium', cta:'Discover Boutique Wines',
   concept:'Dành cho wine list muốn khác biệt: những chai có chứng nhận organic hoặc đến từ nhà vang boutique sản lượng nhỏ.',
   forWho:'Wine bar · Concept restaurant · Shop cao cấp',
   why:['Câu chuyện bền vững để kể với khách','Khác biệt hoá wine list khỏi các nhãn đại trà','Old vines & single vineyard có chiều sâu','Sản lượng nhỏ — cảm giác độc quyền'],
   setups:[
     {n:'Green Flight', items:['Organic red','Organic white','Boutique sparkling'], skus:['12emezzo','vs-pinot','villa-sandi']}
   ],
   skus:['12emezzo','v1','paralupi','vs-pinot'],
   rel:[['Sample Kit','services.html#svc-sample'],['Sommelier Consultation','services.html#svc-winelist']]},
  {id:'rare', anchor:'c-rare', name:'Fine & Rare', cat:'Private · VIP', aud:['corporate','bar'], visual:'v-dark',
   desc:'Premium restaurant, private client, VIP gifting và collector — allocation giới hạn, tư vấn riêng, không niêm yết công khai.',
   count:'12 wines', seg:'By allocation only', cta:'Request Private Consultation',
   concept:'Danh mục không công bố đầy đủ trên website. Làm việc trực tiếp với private consultant để nhận allocation.',
   forWho:'Premium restaurant · Private client · Collector',
   why:['Allocation giới hạn theo quan hệ nhà vang','Tư vấn riêng 1-1, bảo mật','Contact for quotation — không niêm yết','Ưu tiên đối tác dài hạn'],
   setups:[
     {n:'Collector Trio', items:['Barolo','Vintage Champagne','Tokaji Aszú'], skus:['barolo','gosset-rose','grand-tokaj']}
   ],
   skus:['barolo','gosset-gr','gosset-rose','grand-tokaj'],
   rel:[['Private Consultation','services.html#consultation-form'],['VIP Gifting','services.html#svc-gift']]},
];

/* ============ RENDER CARDS ============ */
const bottleSvg=(h,c)=>`<svg width="26" height="${h}" viewBox="0 0 26 ${h}"><path d="M9 0h8v${Math.round(h*.23)}c0 6 6 8 6 ${Math.round(h*.15)}v${Math.round(h*.56)}a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V${Math.round(h*.38)}c0-${Math.round(h*.07)} 6-${Math.round(h*.09)} 6-${Math.round(h*.15)}V0z" fill="${c}"/></svg>`;
const PALETTES={'v-red':['#5C0718','#B89654','#8D0B28'],'v-gold':['#3A2F28','#B89654','#8D0B28'],'v-green':['#1D5F4F','#8D0B28','#B89654'],'v-dark':['#D4B87A','#B01E3F','#E03958'],'v-rose':['#E03958','#B89654','#8D0B28'],'v-blue':['#1F4A7A','#8D0B28','#B89654']};
