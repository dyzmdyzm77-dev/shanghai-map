const CATEGORIES = [
{id:'art',name:'미술관',color:'#607caa',icon:'museum'},
{id:'shop',name:'편집숍·가구',color:'#40745e',icon:'shop'},
{id:'building',name:'건축·거리',color:'#a97c43',icon:'building'},
{id:'cafe',name:'카페',color:'#a16a88',icon:'coffee'},
{id:'food',name:'음식점',color:'#cb694d',icon:'food'},
{id:'other',name:'기타',color:'#71856b',icon:'camera'},
{id:'stay',name:'숙소',color:'#2f5d9e',icon:'bed'}
];
const PLACES = [
{id:'moca',photo:{"path":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/%E4%B8%8A%E6%B5%B7%E5%BD%93%E4%BB%A3%E8%89%BA%E6%9C%AF%E9%A6%86_-_panoramio.jpg/960px-%E4%B8%8A%E6%B5%B7%E5%BD%93%E4%BB%A3%E8%89%BA%E6%9C%AF%E9%A6%86_-_panoramio.jpg","source":"https://commons.wikimedia.org/wiki/File:%E4%B8%8A%E6%B5%B7%E5%BD%93%E4%BB%A3%E8%89%BA%E6%9C%AF%E9%A6%86_-_panoramio.jpg","credit":"helkonig · 이전 인민공원 건물","license":"by/3.0"},name:'상해현대미술관',en:'MoCA Shanghai',cn:'上海当代艺术馆',cat:'art',area:'인민광장·난징동루',address:'南京西路231号 人民公园内（기존 주소）',lat:31.2332874,lng:121.4682058,desc:'공원 속 현대미술관 · 이전으로 임시 휴관',note:'공식 홈페이지에서 이전 및 공간 개선에 따른 임시 휴관을 안내하고 있습니다. 재개관 날짜와 새 주소는 공식 채널에서 확인하세요. 지도는 기존 인민공원 위치입니다.',status:'임시 휴관',source:'https://www.instagram.com/mocashanghai/',verify:'https://www.mocashanghai.org/',precision:'기존 건물 위치'},
{id:'ram',photo:{file:'Inside the Rockbund Art Museum, Shanghai.JPG',path:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Inside_the_Rockbund_Art_Museum%2C_Shanghai.JPG/960px-Inside_the_Rockbund_Art_Museum%2C_Shanghai.JPG',credit:'Jpbowen',license:'by-sa/4.0'},name:'록번드 아트 뮤지엄',en:'Rockbund Art Museum',cn:'上海外滩美术馆',cat:'art',area:'와이탄·홍커우',address:'黄浦区虎丘路20号',lat:31.2431755,lng:121.4830203,desc:'와이탄의 아르데코 건물에서 만나는 현대미술',note:'원래 적어주신 “Rockbound”의 공식 명칭은 Rockbund Art Museum입니다. 공식 안내: 수–일 11:00–18:00, 마지막 입장 17:30. 화요일은 회원 관람일입니다. 전시 교체에 따른 운영 변동을 확인하세요.',source:'https://www.rockbundartmuseum.org/',verify:'https://www.rockbundartmuseum.org/',precision:'건물 위치'},
{id:'habiter',photo:{"path":"photos/habiter.jpg","source":"https://www.sina.cn/news/detail/5367657949037004.html","credit":"사진 · Weibo 게시물"},name:'HABITER',ko:'아비테',en:'Habiter · vintage furniture',cn:'HABITER中古家居',cat:'shop',area:'우캉루·안푸루',address:'复兴西路201弄10号1层',lat:31.21255,lng:121.43796,approx:true,desc:'시간이 쌓인 빈티지 가구와 오브제',note:'우캉맨션점으로 저장하신 곳입니다. 브랜드의 최근 공식 게시물은 复兴西路201弄10号1层을 안내해 이 주소를 반영했습니다. 우캉맨션의 옛 매장(淮海中路1852号底楼) 운영 여부는 인스타그램에 확인하세요. 현재 핀은 복흥서로의 대략적인 위치입니다.',status:'최신 주소 안내',source:'https://www.instagram.com/habiter_official/',verify:'https://www.sina.cn/news/detail/5367657949037004.html',precision:'도로 기준 대략 위치'},
{id:'zamani',photo:{"path":"https://blogthumb.pstatic.net/MjAyNTEwMDRfMTI0/MDAxNzU5NTY3MDk5OTY2.P5P2MrbH2wdSOvAWIcHY6YLL4YJs3Re7oqVTTLiZS1gg.Q2YWqZwLl6IvsJzN2pQmczavXhkKcXFnDjrmvp2bV40g.JPEG/DSC_2125.jpg?type=w2","source":"https://m.blog.naver.com/ungsblue/224033958939","credit":"네이버 블로그 · ungsblue"},name:'Zamani Collection',ko:'자마니 컬렉션',en:'Zamani Collection',cn:'ZAMANI COLLECTION',cat:'shop',area:'징안·옌핑루',address:'静安区延平路425号2号楼4楼',lat:31.233458562,lng:121.437489241,gcj:true,desc:'이란의 손길을 담은 카펫과 생활 소품',note:'보내주신 글의 고덕지도 링크에서 옌핑루 425호 2동 4층을 확인했습니다. 표지판이 잘 보이지 않을 수 있어 건물과 층수를 함께 확인하세요.',source:'https://m.blog.naver.com/ungsblue/224033958939',amap:'https://surl.amap.com/8TIWA1Di0pC',verify:'https://surl.amap.com/8TIWA1Di0pC',precision:'원본 고덕지도 위치'},
{id:'label',photo:{"path":"https://english.shanghai.gov.cn/cmsres/0e/0e299b55e7ec4d3390af832caeedf768/6114bc6a47fbb6801fd0da30fb08b680.jpg","source":"https://english.shanghai.gov.cn/en-LatestEvents/20240628/df0f3cce79b94db3a8298edcae0cb90e.html","credit":"상하이시 공식 안내"},name:'Labelhood House',ko:'레이블후드 하우스',en:'LABELHOOD HOUSE',cn:'蕾虎之家',cat:'shop',area:'징안·쥐푸창',address:'静安区巨鹿路796号',lat:31.2216,lng:121.4439,approx:true,desc:'중국 디자이너의 패션과 공예를 한 공간에서',note:'Labelhood의 다른 매장과 구분해 HOUSE 지점을 담았습니다. 상하이시 공식 안내의 주소는 쥐루루 796호입니다. 핀은 해당 거리의 참고 위치입니다.',source:'https://www.labelhood.com/md',verify:'https://english.shanghai.gov.cn/en-LatestEvents/20240628/df0f3cce79b94db3a8298edcae0cb90e.html',amap:'https://www.amap.com/place/B0KA67H9VJ',precision:'주소 주변 대략 위치'},
{id:'septieme',photo:{"path":"https://img.cls.cn/images/20211228/zuve4Tgp96.jpg","source":"https://m.cls.cn/detail/903731","credit":"사진 · 财联社"},name:'Septième',ko:'셉티엠',en:'Septième · Wukang Road',cn:'SEPTIEME',cat:'shop',area:'우캉루·안푸루',address:'徐汇区武康路129-1号',lat:31.2121,lng:121.4360,approx:true,desc:'우캉루의 작은 정원과 차분한 셀렉션',note:'골목 안쪽에 자리한 편집숍입니다. 공개된 주소는 우캉루 129-1호이며 핀은 주소 주변의 참고 위치입니다. 방문 전 브랜드의 최신 안내를 확인하세요.',source:'https://www.instagram.com/septieme_journal/',verify:'https://www.cls.cn/detail/903731',precision:'주소 주변 대략 위치'},
{id:'lolo',photo:{"path":"https://img.timeoutshanghai.com/201703/20170309015411852_Large.jpg","source":"https://www.timeoutshanghai.com/venue/Shops__Services-Fashion/1142/Lolo-Love-Vintage.html","credit":"Time Out Shanghai"},name:'Lolo Love Vintage',ko:'롤로 러브 빈티지',en:'Lolo Love Vintage',cn:'Lolo Love Vintage',cat:'shop',area:'우캉루·안푸루',address:'徐汇区永福路2号',lat:31.213614,lng:121.4391436,desc:'레트로 의류와 오래된 물건을 찾아서',note:'공개 매장 안내의 주소는 용푸루 2호입니다. 사용자 원본 구글지도 링크도 함께 보관했습니다. 작은 매장은 운영시간이 바뀔 수 있으니 출발 전 확인하세요.',source:'https://maps.app.goo.gl/U7qfNmfuNrPzaBVQ8',verify:'https://www.timeoutshanghai.com/venue/Shops__Services-Fashion/1142/Lolo-Love-Vintage.html',precision:'OSM 매장 위치'},
{id:'maison',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjA2MjFfMjYz/MDAxNzgyMDEyNTU5NTkz.9kfO-MW9q5w13v-5kuwXU5acHJ-VTjMf23kJiSySkosg.d1yBsAgaJcBh_NFhUdniR1i6RXV_lB0-XMVS8ffJbVAg.JPEG/IMG%A3%DF1262.JPG?type=w2","source":"https://m.blog.naver.com/dowan_kim9/224427708384","credit":"네이버 블로그 · dowan_kim9"},name:'Maison Dongliang',ko:'메종 둥량',en:'Maison Dongliang',cn:'栋梁之家',cat:'shop',area:'창닝·우이루',address:'长宁区武夷路168号1号别墅',lat:31.2133244787,lng:121.4273907244,gcj:true,desc:'고풍스러운 빌라에 펼쳐진 패션과 라이프스타일',note:'보내주신 블로그의 고덕지도 링크에 연결된 메종 동량입니다. 우이루 WYSH 단지의 1호 빌라로 안내됩니다.',source:'https://blog.naver.com/dowan_kim9/224427708384',amap:'https://surl.amap.com/jEgYG3Y1sfjb',verify:'https://surl.amap.com/jEgYG3Y1sfjb',precision:'원본 고덕지도 위치'},
{id:'deep',photo:{"path":"photos/deep-valley.jpg","source":"https://www.sina.cn/news/detail/5223144738788356.html","credit":"사진 · Weibo 방문기"},name:'Deep Valley',ko:'딥 밸리',en:'Deep Valley Shanghai',cn:'Deep Valley',cat:'shop',area:'우캉루·안푸루',address:'徐汇区五原路262弄2号主楼3F',lat:31.212268,lng:121.443784,gcj:true,approx:true,desc:'프랑스 빈티지 식기와 생활 오브제',source:'https://www.instagram.com/deepvalley_shanghai/',verify:'https://www.sina.cn/news/detail/5223144738788356.html',precision:'262弄 2호 건물 주변'},
{id:'lao',photo:{file:'Staircases and walkways at 1933 Old Millfun.jpg',path:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Staircases_and_walkways_at_1933_Old_Millfun.jpg/500px-Staircases_and_walkways_at_1933_Old_Millfun.jpg',credit:'Lloyd Tudor',license:'by-sa/4.0'},name:'1933 라오창팡',en:'1933 Old Millfun',cn:'1933老场坊',cat:'building',area:'와이탄·홍커우',address:'虹口区沙泾路10号、29号',lat:31.25657,lng:121.48706,desc:'콘크리트 다리와 회랑으로 이루어진 건축 산책',note:'옛 도축장을 재생한 문화 공간입니다. 샤징루 10·29호가 현재 관광 안내 주소이며 옛 주소인 溧阳路611号도 같은 단지를 가리킵니다. 공연과 행사 공간의 입장 조건은 별도 확인하세요.',source:'https://maps.app.goo.gl/yrtEza5zzb6i7bNr7',verify:'https://www.meet-in-shanghai.net/cn/industry-tours/1933-old-yard-053585/',precision:'건물 위치'},
{id:'columbia',photo:{"path":"https://english.shanghai.gov.cn/cmsres/5e/5ec7518f9edd4434b9050f59985a188b/0e9232b401ced30f19dbf0a983a5d95e.jpg","source":"https://english.shanghai.gov.cn/en-SpecialtyShoppingAreas/20231217/5e5702d0882c44249166a0471a4541c8.html","credit":"상하이시 공식 안내"},name:'콜롬비아 서클',en:'Columbia Circle',cn:'上生·新所',cat:'building',area:'창닝·우이루',address:'长宁区延安西路1262号',lat:31.2101582,lng:121.4235063,desc:'옛 수영장과 역사 건물이 이어지는 문화 단지',note:'고덕지도에서는 上生·新所로 찾으면 편합니다. 단지 안 매장과 전시의 운영시간은 각각 다릅니다.',source:'https://m.blog.naver.com/chgml2004/222259202408',verify:'https://english.shanghai.gov.cn/en-SpecialtyShoppingAreas/20231217/5e5702d0882c44249166a0471a4541c8.html',precision:'단지 위치'},
{id:'zhang',photo:{file:'Zhang Yuan, Shanghai, China 2024 (54281266535).jpg',path:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Zhang_Yuan%2C_Shanghai%2C_China_2024_%2854281266535%29.jpg/960px-Zhang_Yuan%2C_Shanghai%2C_China_2024_%2854281266535%29.jpg',credit:'Juan Antonio Segal',license:'by/2.0'},name:'장원 거리',en:'Zhangyuan',cn:'张园',cat:'building',area:'징안·난징시루',address:'静安区茂名北路258弄 / 威海路588弄',lat:31.2273,lng:121.4540,approx:true,desc:'스쿠먼 골목과 현대적인 상점이 만나는 거리',note:'징안구 공식 안내에서 마오밍베이루 258농과 웨이하이루 588농 출입구를 확인했습니다. 핀은 장원 서구의 대략적인 위치입니다.',source:'https://m.blog.naver.com/ddubuck2travel/223797375334',verify:'https://www.jingan.gov.cn/rmtzx/003008/003008006/20221127/7378611e-1b19-445a-9419-b8e7c0d8060e.html',amap:'https://ditu.amap.com/place/B00155QIPB',precision:'구역의 대략 위치'},
{id:'prada',photo:{"path":"https://www.prada.com/content/dam/pradanux/pradasphere/2026/special-projects/11/mi-shang/hero/hero_DT.jpg","source":"https://www.prada.com/kr/ko/pradasphere/special-projects/2025/mi-shang-prada-rong-zhai.html","credit":"Prada 공식 사진"},name:'프라다 카페',en:'Mi Shang Prada Rong Zhai',cn:'迷上 PRADA 荣宅',cat:'cafe',area:'징안·난징시루',address:'静安区陕西北路186号',lat:31.228713,lng:121.4512477,desc:'프라다 롱자이에서 즐기는 커피와 디저트',note:'프라다 공식 페이지에서 산시베이루 186호를 확인했습니다. 식사와 카페 이용 방식 및 예약 가능 여부는 공식 안내에서 확인하세요.',source:'https://www.prada.com/kr/ko/pradasphere/special-projects/2025/mi-shang-prada-rong-zhai.html',verify:'https://www.prada.com/ww/en/store-locator/china-mainland/mi_shang_prada_rong_zhai/pc02.html',precision:'건물 위치'},
{id:'spot',photo:{"path":"https://obj.shine.cn/files/2025/05/19/993ce1ce-7aa9-4834-8b9d-a12b4e574fce_0.jpg","source":"https://www.citynewsservice.cn/articles/cns/fb/hai-lights-a-taste-of-home-a-world-away-discovering-shanghais-coffee-culture-yn6o7gbn","credit":"Brandon McGhee · City News Service"},name:'Spot Table',ko:'스팟 테이블',en:'Spot Table Shanghai',cn:'Spot Table',cat:'cafe',area:'징안·난징시루',address:'陕西北路457号10号楼104室',lat:31.2330,lng:121.4477,approx:true,desc:'오래된 건물의 햇살, 잠시 쉬어 가는 테이블',source:'https://www.instagram.com/spottable_sh/',verify:'https://www.citynewsservice.cn/articles/cns/fb/hai-lights-a-taste-of-home-a-world-away-discovering-shanghais-coffee-culture-yn6o7gbn',precision:'주소 주변 대략 위치'},
{id:'hen',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjA3MThfMjYy/MDAxNzg0MzQ3MDU1OTM4.PPLe-RTk0UJnF24SVSzqgaA6SmC3Q6CWm0p80UEiT30g.aI-dzPI_S4ZUb_F3NxHohbpqVs5qYF5qqhOwlP20PcQg.JPEG/IMG%A3%DF9401.jpg?type=w2","source":"https://m.blog.naver.com/gariniii/224357320501","credit":"네이버 블로그 · gariniii"},name:'헌지우이치엔',en:'Hen Jiu Yi Qian · First Department Store',cn:'很久以前羊肉串（南京路第一百货店）',cat:'food',area:'인민광장·난징동루',address:'黄浦区南京东路830号 第一百货商业中心B馆6楼',lat:31.2360,lng:121.4700,approx:true,desc:'양꼬치 · 제1백화점 B관 6층',note:'원본 블로그가 소개한 난징루 제1백화점 지점입니다. 글 속 체크인 위치와 본문의 지점 안내가 다르므로 본문에 명시된 주소를 우선했습니다. B관 6층을 확인하고, 웨이팅은 따종디엔핑에서 조회하세요.',source:'https://m.blog.naver.com/gariniii/224357320501',verify:'https://sh.city8.com/cater/8dab377956mwb1d6ed',precision:'백화점 주변 대략 위치'},
{id:'dim',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjAyMTVfMTI1/MDAxNzcxMTI1MDQ5NDgx.PepHq1UmoMDgnWk6tvEXxLG3XehBpDHW2wLeFuXx6tMg.wES0aLcdg67V7jmJniIo44JaKI_strsWKB2RosGoq9Mg.PNG/900%A3%DFIntro%A3%DF20260215%A3%DF121018%A3%DF0000.png?type=w2","source":"https://m.blog.naver.com/ost0230/224160523355","credit":"네이버 블로그 · ost0230"},name:'점도덕',en:'Dian Dou De · Super Brand Mall',cn:'点都德·德小馆（正大店）',cat:'food',area:'푸둥·루자쭈이',address:'浦东新区陆家嘴西路168号 正大广场西区6楼614室',lat:31.2386497,lng:121.4947385,desc:'딤섬과 홍미창펀 · 정대광장점',note:'보내주신 후기의 지점은 황푸강 동쪽 루자쭈이의 정대광장점입니다. 서구역 6층 614호로 안내됩니다. 강 건너 이동이 필요하므로 다른 일정과 동선을 확인하세요.',source:'https://m.blog.naver.com/ost0230/224160523355',verify:'https://www.amap.com/place/B0FFLNM3AW',amap:'https://www.amap.com/place/B0FFLNM3AW',precision:'입점 쇼핑몰 위치'},
{id:'mao',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjExMjBfMTg2/MDAxNzk1MTQ5ODk4MDIx.Pl5U0KojGuWqdYkzRocuGwuEGbXJzTPtnYL4yy08UOYg.AJlECaLXcpEq-ju8XEvle7mOTB1dVdyLnrvYIunJCoYg.JPEG/KakaoTalk_20261120_121047984_13.jpg?type=w2","source":"https://m.blog.naver.com/wergerver/224484957844","credit":"네이버 블로그 · wergerver"},name:'마오토우',en:'Maotou Laodie · Xujiahui',cn:'毛头老爹饭店（徐家汇店）',cat:'food',area:'쉬자후이',address:'徐汇区天钥桥路133号 永新坊1层',lat:31.1941182,lng:121.4381596,desc:'홍소육·마파두부 · 쉬자후이점',note:'사용자 메모에는 동파육으로 적혀 있고, 보내주신 후기는 홍샤오러우(홍소육)를 소개합니다. 본문에 명시된 쉬자후이점을 반영했습니다. 주문 메뉴는 현장에서 확인하세요.',source:'https://blog.naver.com/wergerver/224484957844',verify:'https://www.amap.com/place/B0KK3DX2IH',amap:'https://www.amap.com/place/B0KK3DX2IH',precision:'입점 건물 위치'},
{id:'hong',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjExMTRfMTgw/MDAxNzk0NjU1MDc4NTg2.TaZV_oUIYH7sXj7dU9WhVnc3sqZUFkzrOXF1W7nHy8Ug.SMJzT0BvHfE0u_huwAkGi_9Zx5eesPqUetZVPtu9jQwg.JPEG/IMG%A3%DF7119.jpg?type=w2","source":"https://m.blog.naver.com/ssoyeon_p/224479170528","credit":"네이버 블로그 · ssoyeon_p"},name:'홍지에라오훠궈',en:'Hong Jie Hot Pot · Aegean',cn:'鸿姐老火锅（爱琴海购物中心店）',cat:'food',area:'홍차오·한인타운',address:'闵行区虹井路120弄 爱琴海风情街1号楼2楼201–203室',lat:31.1778,lng:121.3653,approx:true,desc:'충칭식 훠궈 · 아이친하이 쇼핑센터점',note:'보내주신 2026년 11월 후기에 명시된 아이친하이 지점입니다. 징안점과 구분해 표시했습니다. 시내 주요 장소들과 거리가 있어 별도의 이동을 고려하세요. 핀은 쇼핑센터 주변의 참고 위치입니다.',source:'https://m.blog.naver.com/ssoyeon_p/224479170528',verify:'https://m.blog.naver.com/ssoyeon_p/224479170528',precision:'쇼핑센터 주변 대략 위치'},
{id:'sichuan',photo:{"path":"https://img.timeoutshanghai.com/201805/20180518041745307_Large.jpg","source":"https://www.timeoutshanghai.com/venue/Restaurants__Cafes-Chinese-Sichuan/6749/Sichuan-Citizen.html","credit":"Time Out Shanghai"},name:'쓰촨 시티즌',en:'Sichuan Citizen',cn:'龙门阵茶屋川菜馆（武康路店）',cat:'food',area:'우캉루·안푸루',address:'徐汇区武康路378号2楼',lat:31.2083571,lng:121.4344178,desc:'사천요리와 바질 칵테일 · 우캉루',note:'현재 공개 안내는 우캉루 378호 2층입니다. 과거 둥후루 30호 주소와 혼동하지 않도록 주의하세요. 우캉루 산책과 함께 묶어 가기 좋습니다.',source:'https://blog.naver.com/dadada38/224452707112',verify:'https://www.timeoutshanghai.com/venue/Restaurants__Cafes-Chinese-Sichuan/6749/Sichuan-Citizen.html',precision:'입점 단지 위치'},
{id:'xiao',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjA2MDZfODUg/MDAxNzgwNzUxNzA1NjE3.BvFgqtTm6h8DVZ1gfCM3PYlChFI6-Z5nTbv7oDAT2i8g.9h_2hNr97fITZz_1o3grMH_LwxljDl4w10MKoRDhccsg.PNG/%BB%F3%C7%CF%C0%CC_%C7%F6%C1%F6%C0%CE_%B8%C0%C1%FD_%C3%DF%C3%B5_%C8%AB%BC%D2%C0%B0_%B8%C0%C1%FD_%BB%FE%BF%C0%C7%CE%C6%C7%B5%F0%BF%A3.png?type=w2","source":"https://m.blog.naver.com/ssdfgy/224308119769","credit":"네이버 블로그 · ssdfgy"},name:'샤오핑팡디엔',en:'Xiaoping Restaurant · Jiashan Road',cn:'晓平饭店（嘉善路店）',cat:'food',area:'자산로·헝푸',address:'徐汇区嘉善路202号（近永嘉路）',lat:31.211256,lng:121.4548211,desc:'홍소육 · 자산로점',note:'보내주신 블로그가 방문한 자산로점을 담았습니다. 고덕지도에서 중국어 이름 晓平饭店（嘉善路店）로 검색할 수 있습니다.',source:'https://blog.naver.com/ssdfgy/224308119769',amap:'https://www.amap.com/place/B00155LWOY',verify:'https://www.amap.com/place/B00155LWOY',precision:'OSM 매장 위치'},
{id:'g3',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjExMTZfMSAg/MDAxNzk0NzYxMTU1NzU1.x8BOFAVsMnUvFPu-UKEzZUrw8ngqcZ4YJmp47_FTDiAg.tt8L9BmGL2-nvaiJuPUzVVuSG_Kc8yWeKwLT9PFx-68g.PNG/00_%B4%EB%C7%A5%BD%E6%B3%D7%C0%CF_C-18.png?type=w2","source":"https://m.blog.naver.com/yyybinu/224478449601","credit":"네이버 블로그 · yyybinu"},name:'G3 STUDIO',ko:'지쓰리 스튜디오',en:'G3 STUDIO · Jiashan Road',cn:'G3-STUDIO',cat:'other',area:'자산로·헝푸',address:'徐汇区嘉善路142号',lat:31.2107575221,lng:121.4590126276,gcj:true,desc:'포토부스 · 자산로로 옮긴 새 주소',note:'보내주신 2026년 11월 16일 후기는 자산로 142호로 이전했다고 안내합니다. 옌핑루의 과거 매장과 구분했습니다. 원본 고덕지도 링크에서 이 지점을 확인할 수 있습니다.',status:'이전 주소 반영',source:'https://blog.naver.com/yyybinu/224478449601',amap:'https://surl.amap.com/1BQwSKQx1e3cu',verify:'https://surl.amap.com/1BQwSKQx1e3cu',precision:'원본 고덕지도 위치'},
{id:'library',photo:{"path":"https://english.shanghai.gov.cn/cmsres/dd/dd622da77a1741b9bfc7d3e2ea21556d/0b0a63b1fb37d784d37256296811004c.jpg","source":"https://english.shanghai.gov.cn/en-BookstoresLibraries/20231221/b8ee587b549e44b898e1c972264ec0d1.html","credit":"VCG · 상하이시 공식 안내"},name:'쉬자후이 도서관',en:'Zikawei Library',cn:'徐家汇书院',cat:'other',area:'쉬자후이',address:'徐汇区漕溪北路158号',lat:31.1924956,lng:121.4325166,desc:'책과 빛이 쌓이는 공간, 쉬자후이 서원',note:'현대식 徐家汇书院 / Zikawei Library를 담았습니다. 인근의 역사 도서관 徐家汇藏书楼와는 별도 시설입니다. 입장과 예약 안내는 방문 전 확인하세요.',source:'https://blog.naver.com/mzbestmenu/224160813258',verify:'https://english.shanghai.gov.cn/en-BookstoresLibraries/20231221/b8ee587b549e44b898e1c972264ec0d1.html',precision:'건물 위치'},
{id:'harmay',photo:{"path":"https://english.shanghai.gov.cn/cmsres/c1/c14d82298af845dab8ee418857685a83/5da4d68d01ffe899b5ada7355657e44a.png","source":"https://english.shanghai.gov.cn/en-SpecialtyShoppingAreas/20250605/fc354fd4cdf2483593aaf26ffbc1e680.html","credit":"쉬후이구 문화관광국"},name:'HARMAY',ko:'하메이',en:'HARMAY · Wukang / Anfu',cn:'HARMAY 話梅（武康路店）',cat:'other',area:'우캉루·안푸루',address:'徐汇区武康路55号（安福路路口）',lat:31.2152495,lng:121.4360695,desc:'화장품과 향수',source:'https://www.harmay.com/',verify:'https://localshanghai.com/where-to-buy-chinese-makeup-shanghai/',precision:'OSM 매장 위치'},
{id:'hotel',name:'상하이 시티호텔',en:'City Hotel Shanghai',cn:'上海城市酒店',cat:'stay',area:'숙소',address:'黄浦区陕西南路5-7号',lat:31.2226,lng:121.4597,approx:true,desc:'숙소 · 체크인 14:00 / 체크아웃 12:00',note:'Trip.com 숙소 정보 기준: 체크인 14:00 이후, 체크아웃 12:00 이전, 프런트 24시간, 짐 보관 무료. 택시 기사에게 중국어 이름과 주소를 보여주세요.',source:'https://ae.trip.com/hotels/shanghai-hotel-detail-375568/city-hotel',verify:'https://ae.trip.com/hotels/shanghai-hotel-detail-375568/city-hotel',precision:'주소 기준 대략 위치'},
{id:'yuyuan',name:'예원',en:'Yu Garden',cn:'豫园',cat:'building',area:'예원·라오시먼',address:'黄浦区安仁街218号',lat:31.2272,lng:121.4921,approx:true,desc:'명나라 정원과 옛 상하이 거리',note:'여러 여행 안내에 따르면 화–일 09:00–16:30, 마지막 입장 16:00, 월요일 휴관(일부 공휴일 제외)입니다. 표는 당일만 유효합니다. 방문 전 공식 채널에서 운영 시간을 확인하세요.',source:'https://www.trip.com/guide/attraction/yu-garden-tickets.html',verify:'https://english.shanghai.gov.cn/en-UniqueExperience-travelinshanghai/20250729/25cfb8bce97d4e798f99ac62986255ff.html',precision:'정원 주변 대략 위치'},
{id:'xintiandi',name:'신톈디',en:'Xintiandi',cn:'新天地',cat:'building',area:'신톈디',address:'黄浦区太仓路181弄',lat:31.2195,lng:121.4740,approx:true,desc:'스쿠먼 건물을 고친 저녁 산책 거리',note:'스쿠먼 골목을 식당·카페·상점으로 바꾼 거리입니다. 숙소(상하이 시티호텔)에서 택시로 5분 안팎입니다.',source:'https://www.xintiandi.com/',verify:'https://www.xintiandi.com/',precision:'거리 중심 대략 위치'},
];
// 시간대별 일정. id가 있으면 지도 장소, label만 있으면 이동·자유 일정.
const TRIP = [
{date:'12/6',dow:'일',title:'도착 · 징안·난징동루',memo:'09:05 출발 → 10:05 푸둥공항(PVG) 도착. 숙소 상하이 시티호텔(上海城市酒店, 黄浦区 陕西南路5-7号 · 체크인 14:00 / 체크아웃 12:00) 근처라 오후는 걸어서 다녀요.',stops:[
  {t:'10:05',label:'푸둥공항(PVG) 도착 · 입국심사',tip:'입국·짐 찾기 약 1시간'},
  {t:'11:15',label:'공항 → 숙소 이동',tip:'택시(디디) 약 50–60분. 기사에게 "上海城市酒店 陕西南路5-7号" 보여주기'},
  {t:'12:30',id:'hotel',label:'숙소 도착',tip:'짐만 먼저 맡기기. 체크인은 14:00부터, 짐 보관 무료'},
  {t:'13:00',id:'zhang',tip:'숙소에서 걸어서 10분. 근처에서 점심'},
  {t:'14:30',id:'prada',tip:'롱자이까지 걸어서 10분. 일요일이라 대기 가능'},
  {t:'15:45',id:'spot',tip:'창가 자리에서 쉬어 가기'},
  {t:'16:45',id:'hotel',label:'숙소 체크인',tip:'걸어서 복귀. 새벽 비행 후 1시간 쉬기'},
  {t:'17:45',id:'hen',tip:'지하철 2호선 난징시루→난징동루. 제1백화점 B관 6층. 유람선 때문에 조금 이르게'},
  {t:'19:00',label:'스류푸 부두로 이동',tip:'난징동루→와이탄 따라 남쪽으로 걸어서 20분 또는 택시 10분. 十六铺码头 2번 부두(中山东二路551号)'},
  {t:'19:30',label:'황푸강 야간 유람선 (약 50–60분)',tip:'야간 운항 대략 18:30–21:30, 20–30분 간격. 12월 비수기 요금 약 ¥115–120. 날씨·물때로 바뀔 수 있어 Trip.com이나 위챗 미니프로그램 浦江游览에서 전날 예매·시간 확인'},
  {t:'20:45',label:'와이탄 야경 산책',tip:'배에서 내려 와이탄 북쪽으로 걷기. 조명은 보통 22시쯤 꺼져요'},
  {t:'22:00',id:'hotel',label:'숙소 복귀',tip:'난징동루역→지하철 2호선, 또는 택시 15분'}]},
{date:'12/7',dow:'월',title:'쉬자후이·우캉루',memo:'평일이라 우캉루가 덜 붐벼요. 숍들은 대개 11시 전후에 열어요.',stops:[
  {t:'09:30',id:'hotel',label:'숙소 출발',tip:'택시로 쉬자후이 20분'},
  {t:'10:00',id:'library',tip:'개관 시간은 전날 한 번 확인'},
  {t:'11:30',id:'mao',tip:'12시 전에 들어가야 대기가 짧아요'},
  {t:'13:00',label:'택시로 우캉루 이동 (10분)'},
  {t:'13:15',id:'habiter',tip:'복흥서로 새 매장'},
  {t:'14:00',id:'septieme',tip:'골목 안쪽 정원'},
  {t:'14:45',id:'deep',tip:'빈티지 식기 · 포장 요청'},
  {t:'15:30',id:'lolo',tip:'빈티지 의류'},
  {t:'16:30',id:'harmay',tip:'화장품·향수 쇼핑'},
  {t:'18:30',id:'sichuan',tip:'바질 칵테일 꼭 주문'},
  {t:'20:30',id:'hotel',label:'숙소 복귀',tip:'택시 15분'}]},
{date:'12/8',dow:'화',title:'징안·자산로·창닝·홍차오',memo:'동쪽에서 서쪽으로 이동하는 날. 구간마다 택시 10–20분.',stops:[
  {t:'10:30',id:'hotel',label:'숙소 출발',tip:'택시로 옌핑루 15분'},
  {t:'11:00',id:'zamani',tip:'옌핑루 425호 2동 4층. 간판이 잘 안 보여요'},
  {t:'12:00',id:'label',tip:'쥐루루 796호'},
  {t:'13:15',id:'xiao',tip:'점심으로 홍소육'},
  {t:'14:30',id:'g3',tip:'같은 거리의 포토부스'},
  {t:'15:30',id:'columbia',tip:'옛 수영장과 역사 건물'},
  {t:'16:45',id:'maison',tip:'빌라 숍 구경'},
  {t:'18:30',id:'hong',tip:'홍차오까지 택시 25분. 매운 정도 조절 가능'},
  {t:'20:30',id:'hotel',label:'숙소 복귀',tip:'택시 30분'}]},
{date:'12/9',dow:'수',title:'마지막 날 · 홍커우·와이탄·예원·푸둥·신톈디',memo:'귀국편은 12/10(목) 02:15 푸둥공항 출발 → 04:55 인천 도착. 사실상 9일 밤 비행기라 하루를 꽉 채워 써요. 23:15까지 공항 도착.',stops:[
  {t:'09:30',id:'hotel',label:'체크아웃 · 숙소 출발',tip:'체크아웃 마감은 12:00이지만 일정 때문에 일찍. 짐 보관 무료, 밤에 찾으러 온다고 말하기'},
  {t:'10:00',id:'lao',tip:'택시 20분. 건물 산책 위주라 이른 시간도 괜찮아요(상점은 10–11시 오픈)'},
  {t:'11:15',id:'ram',tip:'택시 10분. 11:00 개관'},
  {t:'12:45',id:'yuyuan',tip:'택시 10분. 마지막 입장 16:00. 정원 1시간 + 주변 옛 거리'},
  {t:'14:15',id:'dim',tip:'택시로 강 건너 루자쭈이 15분. 늦은 딤섬 점심'},
  {t:'16:00',label:'루자쭈이 강변 산책 · 상하이타워 전망대(선택)',tip:'해 질 무렵 강 건너 와이탄이 잘 보여요'},
  {t:'18:00',id:'xintiandi',tip:'택시 20분. 저녁 먹고 마지막 산책·쇼핑. 숙소에서 5분 거리'},
  {t:'20:00',label:'발마사지 · 휴식 (선택)',tip:'새벽 비행 전 몸 풀기'},
  {t:'21:30',id:'hotel',label:'숙소 복귀 · 짐 찾기',tip:'신톈디에서 택시 5분. 짐 찾아 바로 푸둥공항으로(택시 50–60분, 자기부상열차는 밤에 일찍 끊겨요)'},
  {t:'22:30',label:'푸둥공항 도착 · 체크인',tip:'02:15 출발 → 인천 04:55 도착'}]}
];

// 추가 사진 (Wikimedia Commons 자유 라이선스). 상세 화면에서 좌우로 넘겨 봄.
const EXTRA_PHOTOS = {
"prada": [
{"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/186_North_Shanxi_Rd._Shanghai.JPG/960px-186_North_Shanxi_Rd._Shanghai.JPG", "source": "https://commons.wikimedia.org/wiki/File:186_North_Shanxi_Rd._Shanghai.JPG", "credit": "Livelikerw · 복원 전 외관", "license": "CC BY-SA 4.0"}
],
"ram": [
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/RAM_building.jpg/960px-RAM_building.jpg",
"source": "https://commons.wikimedia.org/wiki/File:RAM_building.jpg",
"credit": "Rockbund Art Museum",
"license": "CC BY 3.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Rockbund_Art_Museum%2C_Shanghai.JPG/960px-Rockbund_Art_Museum%2C_Shanghai.JPG",
"source": "https://commons.wikimedia.org/wiki/File:Rockbund_Art_Museum,_Shanghai.JPG",
"credit": "Jpbowen",
"license": "CC BY-SA 4.0"
}
],
"lao": [
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/2024-Apr_Shanghai_1933_Old_Millfun_%28Old_Slaughterhouse%29_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_26.jpg/960px-2024-Apr_Shanghai_1933_Old_Millfun_%28Old_Slaughterhouse%29_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_26.jpg",
"source": "https://commons.wikimedia.org/wiki/File:2024-Apr_Shanghai_1933_Old_Millfun_(Old_Slaughterhouse)_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_26.jpg",
"credit": "Chainwit.",
"license": "CC BY 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/2024-Apr_Shanghai_1933_Old_Millfun_%28Old_Slaughterhouse%29_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_13.jpg/960px-2024-Apr_Shanghai_1933_Old_Millfun_%28Old_Slaughterhouse%29_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_13.jpg",
"source": "https://commons.wikimedia.org/wiki/File:2024-Apr_Shanghai_1933_Old_Millfun_(Old_Slaughterhouse)_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_13.jpg",
"credit": "Chainwit.",
"license": "CC BY 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/2024-Apr_Shanghai_1933_Old_Millfun_%28Old_Slaughterhouse%29_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_06.jpg/960px-2024-Apr_Shanghai_1933_Old_Millfun_%28Old_Slaughterhouse%29_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_06.jpg",
"source": "https://commons.wikimedia.org/wiki/File:2024-Apr_Shanghai_1933_Old_Millfun_(Old_Slaughterhouse)_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_06.jpg",
"credit": "Chainwit.",
"license": "CC BY 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/2024-Apr_Shanghai_1933_Old_Millfun_%28Old_Slaughterhouse%29_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_15.jpg/960px-2024-Apr_Shanghai_1933_Old_Millfun_%28Old_Slaughterhouse%29_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_15.jpg",
"source": "https://commons.wikimedia.org/wiki/File:2024-Apr_Shanghai_1933_Old_Millfun_(Old_Slaughterhouse)_1933%E8%80%81%E5%9C%BA%E5%9D%8A_-_img_15.jpg",
"credit": "Chainwit.",
"license": "CC BY 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/1933_Laochangfang%2C_inside_-_panoramio.jpg/960px-1933_Laochangfang%2C_inside_-_panoramio.jpg",
"source": "https://commons.wikimedia.org/wiki/File:1933_Laochangfang,_inside_-_panoramio.jpg",
"credit": "u2 Il",
"license": "CC BY-SA 3.0"
}
],
"columbia": [
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Columbia_Circle_27.jpg/960px-Columbia_Circle_27.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Columbia_Circle_27.jpg",
"credit": "WQL",
"license": "CC BY-SA 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Columbia_Circle_16.jpg/960px-Columbia_Circle_16.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Columbia_Circle_16.jpg",
"credit": "WQL",
"license": "CC BY-SA 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Columbia_Circle_26.jpg/960px-Columbia_Circle_26.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Columbia_Circle_26.jpg",
"credit": "WQL",
"license": "CC BY-SA 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Columbia_Circle_28.jpg/960px-Columbia_Circle_28.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Columbia_Circle_28.jpg",
"credit": "WQL",
"license": "CC BY-SA 4.0"
}
],
"zhang": [
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Zhang_Yuan%2C_Shanghai%2C_China_2024_%2854281266880%29.jpg/960px-Zhang_Yuan%2C_Shanghai%2C_China_2024_%2854281266880%29.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Zhang_Yuan,_Shanghai,_China_2024_(54281266880).jpg",
"credit": "Juan Antonio Segal",
"license": "CC BY 2.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Zhang_Yuan%2C_Shanghai%2C_China_2024_%2854281266535%29.jpg/960px-Zhang_Yuan%2C_Shanghai%2C_China_2024_%2854281266535%29.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Zhang_Yuan,_Shanghai,_China_2024_(54281266535).jpg",
"credit": "Juan Antonio Segal",
"license": "CC BY 2.0"
}
],
"yuyuan": [
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Shanghai_-_Yu_Garden_-_0035.jpg/960px-Shanghai_-_Yu_Garden_-_0035.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Shanghai_-_Yu_Garden_-_0035.jpg",
"credit": "Stefan Fussan",
"license": "CC BY-SA 3.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/2024-Apr_Shanghai_Yu_Yuan_Garden_%E8%B1%AB%E5%9B%AD_-_img_20.jpg/960px-2024-Apr_Shanghai_Yu_Yuan_Garden_%E8%B1%AB%E5%9B%AD_-_img_20.jpg",
"source": "https://commons.wikimedia.org/wiki/File:2024-Apr_Shanghai_Yu_Yuan_Garden_%E8%B1%AB%E5%9B%AD_-_img_20.jpg",
"credit": "Chainwit.",
"license": "CC BY 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Yu_Garden_Shanghai_November_2017_003.jpg/960px-Yu_Garden_Shanghai_November_2017_003.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Yu_Garden_Shanghai_November_2017_003.jpg",
"credit": "King of Hearts",
"license": "CC BY-SA 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Yu_Garden_Shanghai_November_2017_002.jpg/960px-Yu_Garden_Shanghai_November_2017_002.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Yu_Garden_Shanghai_November_2017_002.jpg",
"credit": "King of Hearts",
"license": "CC BY-SA 4.0"
}
],
"xintiandi": [
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Fountain_with_Sculptures_in_Xintiandi_Shanghai_20210329.jpg/960px-Fountain_with_Sculptures_in_Xintiandi_Shanghai_20210329.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Fountain_with_Sculptures_in_Xintiandi_Shanghai_20210329.jpg",
"credit": "Leynadmar",
"license": "CC BY-SA 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Xintiandi_Style_I%2C_Shanghai%2C_China_-_54272980778.jpg/960px-Xintiandi_Style_I%2C_Shanghai%2C_China_-_54272980778.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Xintiandi_Style_I,_Shanghai,_China_-_54272980778.jpg",
"credit": "Juan Antonio Segal",
"license": "CC BY 2.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Xintiandi_Style_I_%2820250610164106%29.jpg/960px-Xintiandi_Style_I_%2820250610164106%29.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Xintiandi_Style_I_(20250610164106).jpg",
"credit": "N509FZ",
"license": "CC BY-SA 4.0"
},
{
"path": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Xintiandi_gem.jpg",
"source": "https://commons.wikimedia.org/wiki/File:Xintiandi_gem.jpg",
"credit": "JakeLM",
"license": "CC BY 2.5"
}
],
"library": [
{
"path": "https://upload.wikimedia.org/wikipedia/commons/7/7a/%E5%BE%90%E5%AE%B6%E6%B1%87%E4%B9%A6%E9%99%A2.jpg",
"source": "https://commons.wikimedia.org/wiki/File:%E5%BE%90%E5%AE%B6%E6%B1%87%E4%B9%A6%E9%99%A2.jpg",
"credit": "Wikimedia Commons",
"license": "CC BY-SA 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/%E5%BE%90%E5%AE%B6%E6%B1%87%E4%B9%A6%E9%99%A2_08.jpg/960px-%E5%BE%90%E5%AE%B6%E6%B1%87%E4%B9%A6%E9%99%A2_08.jpg",
"source": "https://commons.wikimedia.org/wiki/File:%E5%BE%90%E5%AE%B6%E6%B1%87%E4%B9%A6%E9%99%A2_08.jpg",
"credit": "Nanhuajiaren",
"license": "CC BY-SA 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/%E5%BE%90%E5%AE%B6%E6%B1%87%E4%B9%A6%E9%99%A2_10.jpg/960px-%E5%BE%90%E5%AE%B6%E6%B1%87%E4%B9%A6%E9%99%A2_10.jpg",
"source": "https://commons.wikimedia.org/wiki/File:%E5%BE%90%E5%AE%B6%E6%B1%87%E4%B9%A6%E9%99%A2_10.jpg",
"credit": "Nanhuajiaren",
"license": "CC BY-SA 4.0"
},
{
"path": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/%E5%BE%90%E5%AE%B6%E6%B1%87%E4%B9%A6%E9%99%A2_06.jpg/960px-%E5%BE%90%E5%AE%B6%E6%B1%87%E4%B9%A6%E9%99%A2_06.jpg",
"source": "https://commons.wikimedia.org/wiki/File:%E5%BE%90%E5%AE%B6%E6%B1%87%E4%B9%A6%E9%99%A2_06.jpg",
"credit": "Nanhuajiaren",
"license": "CC BY-SA 4.0"
}
]
};
