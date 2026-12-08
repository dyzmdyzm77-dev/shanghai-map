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
{id:'septieme',photo:{"path":"https://img.cls.cn/images/20211228/zuve4Tgp96.jpg","source":"https://m.cls.cn/detail/903731","credit":"사진 · 财联社"},name:'Septième',ko:'셉티엠',en:'Septième · Wukang Road',cn:'SEPTIEME',cat:'shop',area:'우캉루·안푸루',address:'徐汇区武康路129-1号',lat:31.2121,lng:121.4360,approx:true,desc:'우캉루의 작은 정원과 차분한 셀렉션',note:'골목 안쪽에 자리한 편집숍입니다. 공개된 주소는 우캉루 129-1호이며 핀은 주소 주변의 참고 위치입니다. 방문 전 브랜드의 최신 안내를 확인하세요.',source:'https://www.instagram.com/septieme_journal/',verify:'https://www.cls.cn/detail/903731',precision:'주소 주변 대략 위치'},
{id:'lolo',photo:{"path":"https://img.timeoutshanghai.com/201703/20170309015411852_Large.jpg","source":"https://www.timeoutshanghai.com/venue/Shops__Services-Fashion/1142/Lolo-Love-Vintage.html","credit":"Time Out Shanghai"},name:'Lolo Love Vintage',ko:'롤로 러브 빈티지',en:'Lolo Love Vintage',cn:'Lolo Love Vintage',cat:'shop',area:'우캉루·안푸루',address:'徐汇区永福路2号',lat:31.213614,lng:121.4391436,desc:'레트로 의류와 오래된 물건을 찾아서',note:'공개 매장 안내의 주소는 용푸루 2호입니다. 사용자 원본 구글지도 링크도 함께 보관했습니다. 작은 매장은 운영시간이 바뀔 수 있으니 출발 전 확인하세요.',source:'https://maps.app.goo.gl/U7qfNmfuNrPzaBVQ8',verify:'https://www.timeoutshanghai.com/venue/Shops__Services-Fashion/1142/Lolo-Love-Vintage.html',precision:'OSM 매장 위치'},
{id:'maison',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjA2MjFfMjYz/MDAxNzgyMDEyNTU5NTkz.9kfO-MW9q5w13v-5kuwXU5acHJ-VTjMf23kJiSySkosg.d1yBsAgaJcBh_NFhUdniR1i6RXV_lB0-XMVS8ffJbVAg.JPEG/IMG%A3%DF1262.JPG?type=w2","source":"https://m.blog.naver.com/dowan_kim9/224427708384","credit":"네이버 블로그 · dowan_kim9"},name:'Maison Dongliang',ko:'메종 둥량',en:'Maison Dongliang',cn:'栋梁之家',cat:'shop',area:'창닝·우이루',address:'长宁区武夷路168号1号别墅',lat:31.2133244787,lng:121.4273907244,gcj:true,desc:'고풍스러운 빌라에 펼쳐진 패션과 라이프스타일',note:'보내주신 블로그의 고덕지도 링크에 연결된 메종 동량입니다. 우이루 WYSH 단지의 1호 빌라로 안내됩니다.',source:'https://blog.naver.com/dowan_kim9/224427708384',amap:'https://surl.amap.com/jEgYG3Y1sfjb',verify:'https://surl.amap.com/jEgYG3Y1sfjb',precision:'원본 고덕지도 위치'},
{id:'deep',photo:{"path":"photos/deep-valley.jpg","source":"https://www.sina.cn/news/detail/5223144738788356.html","credit":"사진 · Weibo 방문기"},name:'Deep Valley',ko:'딥 밸리',en:'Deep Valley Shanghai',cn:'Deep Valley',cat:'shop',area:'우캉루·안푸루',address:'徐汇区五原路262弄2号主楼3F',lat:31.212268,lng:121.443784,gcj:true,approx:true,desc:'프랑스 빈티지 식기와 생활 오브제',source:'https://www.instagram.com/deepvalley_shanghai/',verify:'https://www.sina.cn/news/detail/5223144738788356.html',precision:'262弄 2호 건물 주변'},
{id:'lao',photo:{file:'Staircases and walkways at 1933 Old Millfun.jpg',path:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Staircases_and_walkways_at_1933_Old_Millfun.jpg/500px-Staircases_and_walkways_at_1933_Old_Millfun.jpg',credit:'Lloyd Tudor',license:'by-sa/4.0'},name:'1933 라오창팡',en:'1933 Old Millfun',cn:'1933老场坊',cat:'building',area:'와이탄·홍커우',address:'虹口区沙泾路10号、29号',lat:31.25657,lng:121.48706,desc:'콘크리트 다리와 회랑으로 이루어진 건축 산책',note:'옛 도축장을 재생한 문화 공간입니다. 샤징루 10·29호가 현재 관광 안내 주소이며 옛 주소인 溧阳路611号도 같은 단지를 가리킵니다. 공연과 행사 공간의 입장 조건은 별도 확인하세요.',source:'https://maps.app.goo.gl/yrtEza5zzb6i7bNr7',verify:'https://www.meet-in-shanghai.net/cn/industry-tours/1933-old-yard-053585/',precision:'건물 위치'},
{id:'columbia',photo:{"path":"https://english.shanghai.gov.cn/cmsres/5e/5ec7518f9edd4434b9050f59985a188b/0e9232b401ced30f19dbf0a983a5d95e.jpg","source":"https://english.shanghai.gov.cn/en-SpecialtyShoppingAreas/20231217/5e5702d0882c44249166a0471a4541c8.html","credit":"상하이시 공식 안내"},name:'콜롬비아 서클',en:'Columbia Circle',cn:'上生·新所',cat:'building',area:'창닝·우이루',address:'长宁区延安西路1262号',lat:31.2101582,lng:121.4235063,desc:'옛 수영장과 역사 건물이 이어지는 문화 단지',note:'고덕지도에서는 上生·新所로 찾으면 편합니다. 단지 안 매장과 전시의 운영시간은 각각 다릅니다.',source:'https://m.blog.naver.com/chgml2004/222259202408',verify:'https://english.shanghai.gov.cn/en-SpecialtyShoppingAreas/20231217/5e5702d0882c44249166a0471a4541c8.html',precision:'단지 위치'},
{id:'zhang',photo:{file:'Zhang Yuan, Shanghai, China 2024 (54281266535).jpg',path:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Zhang_Yuan%2C_Shanghai%2C_China_2024_%2854281266535%29.jpg/960px-Zhang_Yuan%2C_Shanghai%2C_China_2024_%2854281266535%29.jpg',credit:'Juan Antonio Segal',license:'by/2.0'},name:'장원 거리',en:'Zhangyuan',cn:'张园',cat:'building',area:'징안·난징시루',address:'静安区茂名北路258弄 / 威海路588弄',lat:31.2273,lng:121.4540,approx:true,desc:'스쿠먼 골목과 현대적인 상점이 만나는 거리',note:'징안구 공식 안내에서 마오밍베이루 258농과 웨이하이루 588농 출입구를 확인했습니다. 핀은 장원 서구의 대략적인 위치입니다.',source:'https://m.blog.naver.com/ddubuck2travel/223797375334',verify:'https://www.jingan.gov.cn/rmtzx/003008/003008006/20221127/7378611e-1b19-445a-9419-b8e7c0d8060e.html',amap:'https://ditu.amap.com/place/B00155QIPB',precision:'구역의 대략 위치'},
{id:'prada',photo:{"path":"https://www.prada.com/content/dam/pradanux/pradasphere/2026/special-projects/11/mi-shang/hero/hero_DT.jpg","source":"https://www.prada.com/kr/ko/pradasphere/special-projects/2025/mi-shang-prada-rong-zhai.html","credit":"Prada 공식 사진"},name:'프라다 카페',en:'Mi Shang Prada Rong Zhai',cn:'迷上 PRADA 荣宅',cat:'cafe',area:'징안·난징시루',address:'静安区陕西北路186号',lat:31.228713,lng:121.4512477,desc:'프라다 롱자이에서 즐기는 커피와 디저트',note:'프라다 공식 페이지에서 산시베이루 186호를 확인했습니다. 식사와 카페 이용 방식 및 예약 가능 여부는 공식 안내에서 확인하세요.',source:'https://www.prada.com/kr/ko/pradasphere/special-projects/2025/mi-shang-prada-rong-zhai.html',verify:'https://www.prada.com/ww/en/store-locator/china-mainland/mi_shang_prada_rong_zhai/pc02.html',precision:'건물 위치'},
{id:'spot',photo:{"path":"https://obj.shine.cn/files/2025/05/19/993ce1ce-7aa9-4834-8b9d-a12b4e574fce_0.jpg","source":"https://www.citynewsservice.cn/articles/cns/fb/hai-lights-a-taste-of-home-a-world-away-discovering-shanghais-coffee-culture-yn6o7gbn","credit":"Brandon McGhee · City News Service"},name:'Spot Table',ko:'스팟 테이블',en:'Spot Table Shanghai',cn:'Spot Table',cat:'cafe',area:'징안·난징시루',address:'陕西北路457号10号楼104室',lat:31.2330,lng:121.4555,approx:true,desc:'오래된 건물의 햇살, 잠시 쉬어 가는 테이블',source:'https://www.instagram.com/spottable_sh/',verify:'https://www.citynewsservice.cn/articles/cns/fb/hai-lights-a-taste-of-home-a-world-away-discovering-shanghais-coffee-culture-yn6o7gbn',precision:'주소 주변 대략 위치'},
{id:'hen',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjA3MThfMjYy/MDAxNzg0MzQ3MDU1OTM4.PPLe-RTk0UJnF24SVSzqgaA6SmC3Q6CWm0p80UEiT30g.aI-dzPI_S4ZUb_F3NxHohbpqVs5qYF5qqhOwlP20PcQg.JPEG/IMG%A3%DF9401.jpg?type=w2","source":"https://m.blog.naver.com/gariniii/224357320501","credit":"네이버 블로그 · gariniii"},name:'헌지우이치엔',en:'Hen Jiu Yi Qian · First Department Store',cn:'很久以前羊肉串（南京路第一百货店）',cat:'food',area:'인민광장·난징동루',address:'黄浦区南京东路830号 第一百货商业中心B馆6楼',lat:31.2360,lng:121.4700,approx:true,desc:'양꼬치 · 제1백화점 B관 6층',note:'원본 블로그가 소개한 난징루 제1백화점 지점입니다. 글 속 체크인 위치와 본문의 지점 안내가 다르므로 본문에 명시된 주소를 우선했습니다. B관 6층을 확인하고, 웨이팅은 따종디엔핑에서 조회하세요.',source:'https://m.blog.naver.com/gariniii/224357320501',verify:'https://sh.city8.com/cater/8dab377956mwb1d6ed',precision:'백화점 주변 대략 위치'},
{id:'dim',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjAyMTVfMTI1/MDAxNzcxMTI1MDQ5NDgx.PepHq1UmoMDgnWk6tvEXxLG3XehBpDHW2wLeFuXx6tMg.wES0aLcdg67V7jmJniIo44JaKI_strsWKB2RosGoq9Mg.PNG/900%A3%DFIntro%A3%DF20260215%A3%DF121018%A3%DF0000.png?type=w2","source":"https://m.blog.naver.com/ost0230/224160523355","credit":"네이버 블로그 · ost0230"},name:'점도덕',en:'Dian Dou De · White Magnolia',cn:'点都德（白玉兰店）',cat:'food',area:'와이탄·홍커우',address:'虹口区东长治路555号 白玉兰广场L2',lat:31.251,lng:121.4933,approx:true,desc:'딤섬과 홍미창펀 · 바이위란점',note:'화이트 매그놀리아 플라자 2층. 록번드에서 택시 5분, 라오창팡까지 걸어서 10–15분. 영업 여부는 방문 전 확인.',source:'https://m.map.360.cn/?new=1&pid=31ec5eb3dc8f9206',verify:'https://m.map.360.cn/?new=1&pid=31ec5eb3dc8f9206',precision:'입점 쇼핑몰 대략 위치'},
{id:'mao',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjExMjBfMTg2/MDAxNzk1MTQ5ODk4MDIx.Pl5U0KojGuWqdYkzRocuGwuEGbXJzTPtnYL4yy08UOYg.AJlECaLXcpEq-ju8XEvle7mOTB1dVdyLnrvYIunJCoYg.JPEG/KakaoTalk_20261120_121047984_13.jpg?type=w2","source":"https://m.blog.naver.com/wergerver/224484957844","credit":"네이버 블로그 · wergerver"},name:'마오토우',en:'Maotou Laodie · Xujiahui',cn:'毛头老爹饭店（徐家汇店）',cat:'food',area:'쉬자후이',address:'徐汇区天钥桥路133号 永新坊1层',lat:31.1941182,lng:121.4381596,desc:'홍소육·마파두부 · 쉬자후이점',note:'사용자 메모에는 동파육으로 적혀 있고, 보내주신 후기는 홍샤오러우(홍소육)를 소개합니다. 본문에 명시된 쉬자후이점을 반영했습니다. 주문 메뉴는 현장에서 확인하세요.',source:'https://blog.naver.com/wergerver/224484957844',verify:'https://www.amap.com/place/B0KK3DX2IH',amap:'https://www.amap.com/place/B0KK3DX2IH',precision:'입점 건물 위치'},
{id:'hong',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjExMTRfMTgw/MDAxNzk0NjU1MDc4NTg2.TaZV_oUIYH7sXj7dU9WhVnc3sqZUFkzrOXF1W7nHy8Ug.SMJzT0BvHfE0u_huwAkGi_9Zx5eesPqUetZVPtu9jQwg.JPEG/IMG%A3%DF7119.jpg?type=w2","source":"https://m.blog.naver.com/ssoyeon_p/224479170528","credit":"네이버 블로그 · ssoyeon_p"},name:'홍지에라오훠궈',en:'Hong Jie Hot Pot · Shanghai Flagship',cn:'鸿姐老火锅（上海旗舰店）',cat:'food',area:'창닝·옌안시루',address:'长宁区延安西路1394号（定西路与延安西路交叉口）',lat:31.2108,lng:121.4205,approx:true,desc:'충칭식 훠궈 · 창닝 상하이 플래그십점',note:'동선 때문에 콜롬비아 서클(延安西路1262号)에서 걸어서 5–10분 거리인 창닝 플래그십점으로 바꿨습니다. 원래 저장하신 곳은 홍차오 아이친하이 쇼핑센터점(闵行区虹井路120弄 爱琴海风情街1号楼2楼)입니다. 방문 전 다중뎬핑(大众点评)에서 영업 여부를 확인하세요. 이전 메모: 보내주신 2026년 11월 후기에 명시된 아이친하이 지점입니다. 징안점과 구분해 표시했습니다. 시내 주요 장소들과 거리가 있어 별도의 이동을 고려하세요. 핀은 쇼핑센터 주변의 참고 위치입니다.',source:'https://m.blog.naver.com/ssoyeon_p/224479170528',verify:'https://m.blog.naver.com/ssoyeon_p/224479170528',precision:'쇼핑센터 주변 대략 위치'},
{id:'sichuan',photo:{"path":"https://img.timeoutshanghai.com/201805/20180518041745307_Large.jpg","source":"https://www.timeoutshanghai.com/venue/Restaurants__Cafes-Chinese-Sichuan/6749/Sichuan-Citizen.html","credit":"Time Out Shanghai"},name:'쓰촨 시티즌',en:'Sichuan Citizen',cn:'龙门阵茶屋川菜馆（武康路店）',cat:'food',area:'우캉루·안푸루',address:'徐汇区武康路378号2楼',lat:31.2083571,lng:121.4344178,desc:'사천요리와 바질 칵테일 · 우캉루',note:'현재 공개 안내는 우캉루 378호 2층입니다. 과거 둥후루 30호 주소와 혼동하지 않도록 주의하세요. 우캉루 산책과 함께 묶어 가기 좋습니다.',source:'https://blog.naver.com/dadada38/224452707112',verify:'https://www.timeoutshanghai.com/venue/Restaurants__Cafes-Chinese-Sichuan/6749/Sichuan-Citizen.html',precision:'입점 단지 위치'},
{id:'xiao',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjA2MDZfODUg/MDAxNzgwNzUxNzA1NjE3.BvFgqtTm6h8DVZ1gfCM3PYlChFI6-Z5nTbv7oDAT2i8g.9h_2hNr97fITZz_1o3grMH_LwxljDl4w10MKoRDhccsg.PNG/%BB%F3%C7%CF%C0%CC_%C7%F6%C1%F6%C0%CE_%B8%C0%C1%FD_%C3%DF%C3%B5_%C8%AB%BC%D2%C0%B0_%B8%C0%C1%FD_%BB%FE%BF%C0%C7%CE%C6%C7%B5%F0%BF%A3.png?type=w2","source":"https://m.blog.naver.com/ssdfgy/224308119769","credit":"네이버 블로그 · ssdfgy"},name:'샤오핑팡디엔',en:'Xiaoping Restaurant · Jiashan Road',cn:'晓平饭店（嘉善路店）',cat:'food',area:'자산로·헝푸',address:'徐汇区嘉善路202号（近永嘉路）',lat:31.211256,lng:121.4548211,desc:'홍소육 · 자산로점',note:'보내주신 블로그가 방문한 자산로점을 담았습니다. 고덕지도에서 중국어 이름 晓平饭店（嘉善路店）로 검색할 수 있습니다.',source:'https://blog.naver.com/ssdfgy/224308119769',amap:'https://www.amap.com/place/B00155LWOY',verify:'https://www.amap.com/place/B00155LWOY',precision:'OSM 매장 위치'},
{id:'g3',photo:{"path":"https://blogthumb.pstatic.net/MjAyNjExMTZfMSAg/MDAxNzk0NzYxMTU1NzU1.x8BOFAVsMnUvFPu-UKEzZUrw8ngqcZ4YJmp47_FTDiAg.tt8L9BmGL2-nvaiJuPUzVVuSG_Kc8yWeKwLT9PFx-68g.PNG/00_%B4%EB%C7%A5%BD%E6%B3%D7%C0%CF_C-18.png?type=w2","source":"https://m.blog.naver.com/yyybinu/224478449601","credit":"네이버 블로그 · yyybinu"},name:'G3 STUDIO',ko:'지쓰리 스튜디오',en:'G3 STUDIO · Jiashan Road',cn:'G3-STUDIO',cat:'other',area:'자산로·헝푸',address:'徐汇区嘉善路142号',lat:31.2107575221,lng:121.4590126276,gcj:true,desc:'포토부스 · 자산로로 옮긴 새 주소',note:'보내주신 2026년 11월 16일 후기는 자산로 142호로 이전했다고 안내합니다. 옌핑루의 과거 매장과 구분했습니다. 원본 고덕지도 링크에서 이 지점을 확인할 수 있습니다.',status:'이전 주소 반영',source:'https://blog.naver.com/yyybinu/224478449601',amap:'https://surl.amap.com/1BQwSKQx1e3cu',verify:'https://surl.amap.com/1BQwSKQx1e3cu',precision:'원본 고덕지도 위치'},
{id:'library',photo:{"path":"https://english.shanghai.gov.cn/cmsres/dd/dd622da77a1741b9bfc7d3e2ea21556d/0b0a63b1fb37d784d37256296811004c.jpg","source":"https://english.shanghai.gov.cn/en-BookstoresLibraries/20231221/b8ee587b549e44b898e1c972264ec0d1.html","credit":"VCG · 상하이시 공식 안내"},name:'쉬자후이 도서관',en:'Zikawei Library',cn:'徐家汇书院',cat:'other',area:'쉬자후이',address:'徐汇区漕溪北路158号',lat:31.1924956,lng:121.4325166,desc:'책과 빛이 쌓이는 공간, 쉬자후이 서원',note:'현대식 徐家汇书院 / Zikawei Library를 담았습니다. 인근의 역사 도서관 徐家汇藏书楼와는 별도 시설입니다. 입장과 예약 안내는 방문 전 확인하세요.',source:'https://blog.naver.com/mzbestmenu/224160813258',verify:'https://english.shanghai.gov.cn/en-BookstoresLibraries/20231221/b8ee587b549e44b898e1c972264ec0d1.html',precision:'건물 위치'},
{id:'harmay',photo:{"path":"https://english.shanghai.gov.cn/cmsres/c1/c14d82298af845dab8ee418857685a83/5da4d68d01ffe899b5ada7355657e44a.png","source":"https://english.shanghai.gov.cn/en-SpecialtyShoppingAreas/20250605/fc354fd4cdf2483593aaf26ffbc1e680.html","credit":"쉬후이구 문화관광국"},name:'HARMAY',ko:'하메이',en:'HARMAY · Wukang / Anfu',cn:'HARMAY 話梅（武康路店）',cat:'other',area:'우캉루·안푸루',address:'徐汇区武康路55号（安福路路口）',lat:31.2152495,lng:121.4360695,desc:'화장품과 향수',source:'https://www.harmay.com/',verify:'https://localshanghai.com/where-to-buy-chinese-makeup-shanghai/',precision:'OSM 매장 위치'},
{id:'hotel',name:'상하이 시티호텔',en:'City Hotel Shanghai',cn:'上海城市酒店',cat:'stay',area:'숙소',address:'黄浦区陕西南路5-7号',lat:31.2226,lng:121.4597,approx:true,desc:'숙소 · 체크인 14:00 / 체크아웃 12:00',note:'Trip.com 숙소 정보 기준: 체크인 14:00 이후, 체크아웃 12:00 이전, 프런트 24시간, 짐 보관 무료. 택시 기사에게 중국어 이름과 주소를 보여주세요.',source:'https://ae.trip.com/hotels/shanghai-hotel-detail-375568/city-hotel',verify:'https://ae.trip.com/hotels/shanghai-hotel-detail-375568/city-hotel',precision:'주소 기준 대략 위치'},
{id:'yuyuan',name:'예원',en:'Yu Garden',cn:'豫园',cat:'building',area:'예원·라오시먼',address:'黄浦区安仁街218号',lat:31.2289,lng:121.488,approx:true,desc:'명나라 정원과 옛 상하이 거리',note:'여러 여행 안내에 따르면 화–일 09:00–16:30, 마지막 입장 16:00, 월요일 휴관(일부 공휴일 제외)입니다. 표는 당일만 유효합니다. 방문 전 공식 채널에서 운영 시간을 확인하세요.',source:'https://www.trip.com/guide/attraction/yu-garden-tickets.html',verify:'https://english.shanghai.gov.cn/en-UniqueExperience-travelinshanghai/20250729/25cfb8bce97d4e798f99ac62986255ff.html',precision:'정원 주변 대략 위치'},
{id:'fosun',name:'푸싱 아트센터',en:'Fosun Foundation',cn:'复星艺术中心',cat:'art',area:'와이탄·홍커우',address:'黄浦区中山东二路600号',lat:31.2366,lng:121.4937,approx:true,desc:'움직이는 커튼 외관의 와이탄 미술관',note:'외부 파사드의 금색 커튼이 정시에 회전합니다. 월요일 휴관.',source:'https://www.fosunfoundation.org.cn/',verify:'https://www.fosunfoundation.org.cn/',precision:'건물 대략 위치'},
{id:'stage',name:'더 스테이지 전망대',en:'The Stage',cn:'白玉兰观景台',cat:'other',area:'와이탄·홍커우',address:'虹口区东大名路501号 白玉兰广场 顶层',lat:31.251,lng:121.4933,approx:true,desc:'320m 높이에서 와이탄·루자쭈이를 한 번에',note:'2025년 4월 개장. 13:00–21:00, 마지막 입장 20:30(트립닷컴 기준, 방문 전 확인).',source:'https://www.trip.com/t/laLes5fL9X2',verify:'https://english.shanghai.gov.cn/en-SightseeingSpotlights-Videos-WhatsNew/20250416/acebad26fb54400191d69bde5c48c8b5.html',precision:'건물 대략 위치'},
{id:'louis',name:'루이비통 루이호',en:'Louis Vuitton The Louis',cn:'路易号',cat:'building',area:'징안·난징시루',address:'静安区南京西路 兴业太古汇',lat:31.2305,lng:121.4602,approx:true,desc:'거대한 배 모양의 루이비통 공간',note:'흥업태고휘 앞 배 모양 건물. 전시·카페·매장이 있고 예약이 필요할 수 있어요.',source:'https://www.louisvuitton.cn/',verify:'https://www.louisvuitton.cn/',precision:'대략 위치'},
{id:'hedong',name:'허동구거',en:'Ho Tung Mansion',cn:'何东旧居',cat:'building',area:'징안·난징시루',address:'静安区陕西北路457号',lat:31.2333,lng:121.4557,approx:true,desc:'후데크가 설계한 1928년 르네상스풍 저택',note:'우수 역사 건축물. 현재 문화 단지로 쓰이며, 스팟 테이블이 같은 단지(10동) 안에 있어요.',source:'https://nz.trip.com/moments/poi-shaanxi-north-road-10520112',verify:'https://nz.trip.com/moments/poi-shaanxi-north-road-10520112',precision:'대략 위치'},
{id:'trees',name:'1000 트리',en:'1000 Trees',cn:'天安千树',cat:'building',area:'징안·옌핑루',address:'普陀区莫干山路600弄',lat:31.2478,lng:121.4511,approx:true,desc:'나무 기둥 1000개가 솟은 헤더윅 건물',note:'쑤저우허 옆 쇼핑몰. M50 예술 단지와 붙어 있어요.',source:'https://www.heatherwick.com/projects/buildings/1000-trees/',verify:'https://www.heatherwick.com/projects/buildings/1000-trees/',precision:'대략 위치'},
{id:'goryeo',name:'평양 고려관 (구베이점)',en:'Pyongyang Goryeo Gubei',cn:'平壤高丽馆 古北路店',cat:'food',area:'창닝·구베이',address:'长宁区古北路1088号2楼(近黄金城道)',lat:31.2005,lng:121.4045,approx:true,desc:'북한식 냉면·불고기, 저녁 공연',note:'☎ 021-6278-1606. 저녁 16:45–22:30 영업(자료마다 다름), 2025년 기사에도 영업 중. 저녁 1인 400위안 이상, 실내 사진은 허락 필요. 저녁 7시쯤 공연. 푸둥점(松林路357号 通茂大酒店1楼)도 있음.',source:'https://www.smartshanghai.com/venue/17694/pingrang_gaoli_gubei_lu',verify:'https://www.smartshanghai.com/venue/17694/pingrang_gaoli_gubei_lu',precision:'대략 위치 · 영업 미확인'},
{id:'hema',name:'허마셴성 르웨광점',en:'Freshippo · Sun Moon Light',cn:'盒马鲜生（打浦桥日月光店）',cat:'other',area:'자산로·헝푸',address:'黄浦区徐家汇路618号 日月光中心B1',lat:31.2086,lng:121.4645,approx:true,desc:'기념품 과자·차 사기 좋은 큰 마트',note:'르웨광 센터 영업 10:00–22:00(허마 자체 시간은 미확인, 22시 전 도착 권장). 지하철 9호선 다푸차오역 앞. 지쓰리 스튜디오에서 걸어서 10–15분. 무거운 과자는 수하물로. 영업 여부는 허마 앱으로 확인.',source:'https://sh.city8.com/shopping/8da6fq794jobba7b1b',verify:'https://you.ctrip.com/shopping/shanghai2/1360505-vista.html',precision:'쇼핑몰 대략 위치'},
{id:'citysuper',name:'시티 슈퍼마켓 르웨광점',en:'City Supermarket · Sun Moon Light',cn:'城市超市（日月光广场店）',cat:'other',area:'자산로·헝푸',address:'黄浦区徐家汇路618号 日月光中心B1',lat:31.2084,lng:121.4642,approx:true,desc:'수입 식품 위주 마트',note:'허마와 같은 건물 B1. 자료가 오래돼 영업 여부 확인 필요.',source:'https://m.tuniu.com/shopping/3226509/',verify:'https://m.tuniu.com/shopping/3226509/',precision:'쇼핑몰 대략 위치'},
{id:'pvg',name:'푸둥국제공항',en:'Shanghai Pudong International Airport',cn:'上海浦东国际机场',cat:'other',area:'푸둥공항',address:'浦东新区启航路900号',lat:31.1443,lng:121.8083,approx:true,desc:'도착·출국 공항',note:'숙소에서 택시 50–60분. 귀국편 12/10 02:15 출발.',source:'https://www.shanghaiairport.com/',verify:'https://www.shanghaiairport.com/',precision:'공항 대략 위치'},
{id:'xintiandi',name:'신톈디',en:'Xintiandi',cn:'新天地',cat:'building',area:'신톈디',address:'黄浦区太仓路181弄',lat:31.2219,lng:121.4704,approx:true,desc:'스쿠먼 건물을 고친 저녁 산책 거리',note:'스쿠먼 골목을 식당·카페·상점으로 바꾼 거리입니다. 숙소(상하이 시티호텔)에서 택시로 5분 안팎입니다.',source:'https://www.xintiandi.com/',verify:'https://www.xintiandi.com/',precision:'거리 중심 대략 위치'},
{id:'qz_nj',name:'칭즈(青稚) 와이탄점',en:'QINGZHI Hand Cream · The Bund',cn:'青稚护手霜（外滩店）',cat:'shop',area:'와이탄·홍커우',address:'黄浦区四川中路与沙市二路交叉口东北60米',lat:31.23834,lng:121.48838,gcj:true,desc:'생일·꽃 향 핸드크림, 무료 각인',note:'난징동루·와이탄 사이. 록번드에서 걸어서 10분. 1개 10–100위안. 비슷한 짝퉁 가게 주의.',source:'https://m.map.360.cn/m/search/detail/pid=652ae79ba66bafde',verify:'https://m.map.360.cn/m/search/detail/pid=652ae79ba66bafde',precision:'360지도 좌표'},
{id:'qz_tzf',name:'칭즈(青稚) 톈쯔팡점',en:'QINGZHI Hand Cream · Tianzifang',cn:'青稚护手霜（田子坊）',cat:'shop',area:'자산로·헝푸',address:'黄浦区泰康路248弄15号',lat:31.208054,lng:121.468629,gcj:true,desc:'생일·꽃 향 핸드크림, 무료 각인',note:'톈쯔팡 골목 안. 샤오핑팡디엔에서 택시 5분.',source:'https://m.map.360.cn/m/search/detail/pid=aae222eaddc8756d',verify:'https://m.map.360.cn/m/search/detail/pid=aae222eaddc8756d',precision:'360지도 좌표'},
{id:'qz_yy',name:'칭즈(青稚) 예원점',en:'QINGZHI Hand Cream · Yu Garden',cn:'青稚护手霜（豫园店）',cat:'shop',area:'예원·라오시먼',address:'黄浦区豫园老街43号',lat:31.225685,lng:121.492351,gcj:true,desc:'생일·꽃 향 핸드크림, 무료 각인',note:'예원 상점가 안. 예원 보고 나오는 길에.',source:'https://m.map.360.cn/m/search?k=%E4%B8%8A%E6%B5%B7%20%E9%9D%92%E7%A8%9A%E6%8A%A4%E6%89%8B%E9%9C%9C',verify:'https://m.map.360.cn/m/search?k=%E4%B8%8A%E6%B5%B7%20%E9%9D%92%E7%A8%9A%E6%8A%A4%E6%89%8B%E9%9C%9C',precision:'360지도 좌표'},
];
// 다녀온 곳 (회색 처리)
const VISITED = ['zhang','hen','library','mao','septieme','harmay','habiter','lolo','deep','sichuan','louis','trees','spot','hedong','zamani','hong','columbia','maison','goryeo','g3','hema','citysuper'];
// 시간대별 일정. id가 있으면 지도 장소, label만 있으면 이동·자유 일정.
const TRIP = [
{date:'12/6',dow:'일',title:'도착 · 징안·와이탄',memo:'09:05 출발 → 10:05 푸둥공항(PVG). 새벽 비행이라 오후에 2시간 쉬어요. 숙소 상하이 시티호텔(上海城市酒店, 黄浦区 陕西南路5-7号 · 체크인 14:00 / 체크아웃 12:00).',stops:[
  {t:'10:05',id:'pvg',label:'푸둥공항(PVG) 도착 · 입국심사',tip:'입국·짐 찾기 약 1시간'},
  {t:'11:15',label:'공항 → 숙소 이동',tip:'택시(디디) 약 50–60분. 기사에게 "上海城市酒店 陕西南路5-7号" 보여주기'},
  {t:'12:30',id:'hotel',label:'숙소 도착',tip:'짐만 먼저 맡기기. 체크인은 14:00부터, 짐 보관 무료'},
  {t:'13:00',id:'zhang',tip:'숙소에서 걸어서 10분. 근처에서 점심'},
  {t:'14:30',id:'prada',tip:'걸어서 5분. 일요일이라 대기 가능'},
  {t:'16:00',id:'hotel',label:'체크인 · 2시간 휴식',tip:'걸어서 15분. 새벽 비행 후 푹 쉬기'},
  {t:'18:00',id:'hen',tip:'지하철 2호선 난징동루역 또는 택시 10분. 제1백화점 B관 6층'},
  {t:'19:00',label:'스류푸 부두로 이동',tip:'와이탄 따라 남쪽으로 걸어서 20분 또는 택시 10분. 十六铺码头 2번 부두(中山东二路551号)'},
  {t:'19:30',label:'황푸강 야간 유람선 (약 50–60분)',tip:'야간 운항 대략 18:30–21:30, 20–30분 간격. 12월 요금 약 ¥115–120. 날씨·물때로 바뀔 수 있어 Trip.com이나 위챗 浦江游览에서 전날 예매·시간 확인'},
  {t:'20:45',label:'와이탄 야경 산책',tip:'조명은 보통 22시쯤 꺼져요'},
  {t:'21:30',id:'hotel',label:'숙소 복귀',tip:'택시 10–15분'}]},
{date:'12/7',dow:'월',title:'쉬자후이·우캉루 + 루이호 야경',memo:'오후는 우캉루 안에서 걸어서만 다녀요. 저녁 뒤 숙소 가는 길에 불 켜진 루이호와 허동구거를 봐요. (월요일이라 푸싱 아트센터는 휴관 → 9일로)',stops:[
  {t:'09:30',id:'hotel',label:'숙소 출발',tip:'택시로 쉬자후이 20분'},
  {t:'10:00',id:'library',tip:'월요일 개관 여부 먼저 확인'},
  {t:'11:30',id:'mao',tip:'12시 전에 들어가야 대기가 짧아요'},
  {t:'13:00',id:'septieme',tip:'택시 10분. 골목 안 정원에서 커피 한 잔'},
  {t:'14:00',id:'harmay',tip:'걸어서 2분. 화장품·향수'},
  {t:'14:45',id:'habiter',tip:'걸어서 5분. 복흥서로 새 매장'},
  {t:'15:30',id:'lolo',tip:'걸어서 2분. 빈티지 의류'},
  {t:'16:00',id:'deep',tip:'걸어서 7분. 빈티지 식기 · 포장 요청'},
  {t:'16:30',label:'우캉루 카페에서 쉬기',tip:'저녁 전 2시간 여유. 우캉맨션 앞 사진도 이때'},
  {t:'18:30',id:'sichuan',tip:'바질 칵테일 꼭 주문'},
  {t:'20:15',id:'louis',tip:'택시 15분. 밤 조명 켜진 배 모양 건물'},
  {t:'21:00',id:'hotel',label:'숙소 복귀',tip:'택시 7분 또는 걸어서 20분'}]},
{date:'12/8',dow:'화',title:'징안 → 창닝 · 고려관 저녁',memo:'숙소 근처 브런치로 시작해 서쪽 창닝으로 한 방향으로만 이동해요. 저녁은 구베이 고려관.',stops:[
  {t:'10:15',id:'hotel',label:'출발',tip:'택시 7분'},
  {t:'10:30',id:'spot',tip:'브런치. 허동구거(何东旧居) 단지 안이라 먹고 저택 외관도 같이 보기. 훠궈가 13:00이라 가볍게'},
  {t:'11:45',id:'zamani',tip:'택시 7분. 옌핑루 425호 2동 4층, 간판이 잘 안 보여요'},
  {t:'13:00',id:'hong',tip:'택시 12분. 훠궈 점심, 매운 정도 조절 가능'},
  {t:'14:45',id:'columbia',tip:'걸어서 10분. 천천히 산책'},
  {t:'15:45',id:'maison',tip:'걸어서 5분. 빌라 숍 구경'},
  {t:'17:45',id:'goryeo',tip:'택시 10분. 이른 저녁, 19시쯤 공연까지 보고 나오기'},
  {t:'19:45',id:'g3',tip:'택시 20분. 프레임 고르기 30분+촬영. 1장 48위안, 알리페이 (영업시간 미확인)'},
  {t:'21:00',id:'hema',tip:'걸어서 10–15분. 몰 22:00 마감'},
  {t:'21:00',id:'citysuper',tip:'허마와 같은 층. 수입 과자 구경'},
  {t:'22:00',id:'hotel',label:'숙소 도착',tip:'택시 7분'}]},
{date:'12/9',dow:'수',title:'마지막 날 · 예원·홍커우·신톈디',memo:'귀국편은 12/10(목) 02:15 푸둥공항 출발 → 04:55 인천 도착. 23:15까지 공항 도착. 오전 프라다 카페 → 예원, 오후 홍커우(점도덕·라오창팡·록번드), 저녁은 숙소 근처에서 먹고 짐 찾아 공항으로.',stops:[
  {t:'09:45',id:'hotel',label:'체크아웃 · 짐 맡기기',tip:'체크아웃 마감 12:00. 짐 보관 무료, 저녁에 찾으러 온다고 말하기'},
  {t:'10:00',id:'prada',tip:'걸어서 15분. 10:00–11:00 예약 시간대'},
  {t:'11:15',id:'yuyuan',tip:'택시 15분. 마지막 입장 16:00'},
  {t:'12:30',id:'qz_yy',tip:'예원 상점가 안, 걸어서. 핸드크림 기념품'},
  {t:'13:00',id:'dim',tip:'택시 15분. 바이위란 광장 2층 딤섬 점심'},
  {t:'14:30',id:'lao',tip:'걸어서 10–15분. 콘크리트 회랑'},
  {t:'15:30',id:'ram',tip:'택시 7분. 와이탄 북쪽 끝 미술관'},
  {t:'16:45',id:'qz_nj',tip:'걸어서 10분. 예원점에서 못 샀으면 여기서'},
  {t:'17:45',id:'xiao',tip:'택시 20분. 홍소육 저녁'},
  {t:'19:15',id:'qz_tzf',tip:'택시 5분. 톈쯔팡 골목 구경 겸 (앞에서 샀으면 건너뛰기)'},
  {t:'19:45',id:'xintiandi',tip:'택시 7분. 저녁 산책'},
  {t:'20:30',id:'hotel',label:'숙소에서 짐 찾기',tip:'택시 5분. 바로 공항으로'},
  {t:'20:45',label:'공항 이동',tip:'택시 50–60분'},
  {t:'21:45',id:'pvg',label:'푸둥공항 도착 · 체크인',tip:'02:15 출발 → 인천 04:55 도착'}]}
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

// 블로그 사진 (개인용). 네이버 이미지 검색에서 장소가 보이는 사진만 골라 원본 링크와 함께 표시.
const BLOG_PHOTOS = {
"habiter": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA2MDFfMzgg%2FMDAxNzgwMzEwODIxMzUz.2p8QzuKxwtHXxZ3K7ZnDZgi7Yv6hG8Weh-u119CrxRkg.wypO7if6VWXk077NYH02UiUwoaBFAc094PfhowpDXxQg.JPEG%2FIMG%25A3%25DF1615.jpg&type=sc960_832",
"source": "http://blog.naver.com/hiiyonii/224315087066",
"credit": "네이버 블로그 · hiiyonii",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fshop1.phinf.naver.net%2F20260511_92%2F177848461134316Qpi_JPEG%2F112617431465827291_999875882.jpg&type=sc960_832",
"source": "",
"credit": "네이버 검색",
"license": ""
}
],
"zamani": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA5MDFfMjcx%2FMDAxNzU2Njk0NzExMjYz.70LZDFyuPUs6-ILgEfcoEsxFE2X3-a5cAN4Bpd44D8kg.wPAe8IDnYYdnx2yHXZ77J3eU4qUojmIP2KydsCulOQ4g.JPEG%2F20250830_153803.jpg&type=sc960_832",
"source": "http://blog.naver.com/tigerhuns/223990825165",
"credit": "네이버 블로그 · tigerhuns",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA5MDFfMjUg%2FMDAxNzU2Njk0ODE5NjU0.s7nMQJC-PYJDpcQzJZDZQFxqeZQKqJghs9E_ks-OO7Mg.o0J88g3SQcW9LGSpCp8X4Q3wDNx2D2yZ-ItriyFIcAAg.JPEG%2F20250830_154750.jpg&type=sc960_832",
"source": "http://blog.naver.com/tigerhuns/223990825165",
"credit": "네이버 블로그 · tigerhuns",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA2MjBfMjk3%2FMDAxNzgxOTM0MzQ3MDAx.RWYmUdwuDR2jbS3kn0ZUftygpjZDHj_AmaKvMyfvE4Qg._69YTAn-32mqhnqH-DgOUnOoKDME6vF6vo2oge081WEg.JPEG%2FIMG%25A3%25DF3411.jpg&type=sc960_832",
"source": "http://blog.naver.com/nnuzeeh/224321857653",
"credit": "네이버 블로그 · nnuzeeh",
"license": ""
}
],
"label": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjAyMTFfMTI0%2FMDAxNzcwODE4NDI4MTYw.OSj5x2oGvigrx12FavN0hPEdV529v77mx9ZOWlnCWVog.CXujMAMfumN3XSPFEg5IaqsEgJIIwGEKUjAydmuyHsEg.JPEG%2FKakaoTalk_20260209_232629909_05.jpg&type=sc960_832",
"source": "http://blog.naver.com/guswn0306/224180661935",
"credit": "네이버 블로그 · guswn0306",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjAyMTFfMTcg%2FMDAxNzcwODE4NDAzMTcy.13242AxkSxwyA9UHyVasaXf-0QFK2xCCHgFyDs6UIlIg.NRnDTAmqsW80sbrGEq67Ki882CwoIEM3Bt9bnYbdQ8Ug.JPEG%2FKakaoTalk_20260209_232629909_24.jpg&type=sc960_832",
"source": "http://blog.naver.com/guswn0306/224180661935",
"credit": "네이버 블로그 · guswn0306",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjAyMTFfMTc1%2FMDAxNzcwODE4NDA5MTA4.jES4m-k4ZWF1kjzHghTW4hMbO1nycjMw0yjatZhwbBEg.FI1_EYp8JjVeoNbV4H5tCHCa0awehVP7EhoyKOIo22Eg.JPEG%2FKakaoTalk_20260209_232629909_18.jpg&type=sc960_832",
"source": "http://blog.naver.com/guswn0306/224180661935",
"credit": "네이버 블로그 · guswn0306",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjAyMTFfMjM3%2FMDAxNzcwODE4NDE3NDE5.a3_YaIMwYJltPOFNEj-FQiRHGlyxd3puHK8P5X5eVfYg.OQ-WENCSiywT5nmxTjJYvAnxHjulfPhFPoYKcAOGJ_Mg.JPEG%2FKakaoTalk_20260209_232629909_09.jpg&type=sc960_832",
"source": "http://blog.naver.com/guswn0306/224180661935",
"credit": "네이버 블로그 · guswn0306",
"license": ""
}
],
"prada": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA1MTRfODAg%2FMDAxNzQ3MjAyNDE2ODE0.KW7Ad4P1C6kzKo51IXostIJv2N3FWMRdZRcP0i7qg3Ag.zVY6jLauv5lMtXSnyqE7RvSz1E2Of09OJh0VZNLBFG4g.JPEG%2FIMG_8352.JPG&type=sc960_832",
"source": "http://blog.naver.com/ccc7155/223865489017",
"credit": "네이버 블로그 · ccc7155",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA3MTlfMjgg%2FMDAxNzUyOTA3OTQ3NTIz.LibfyLpS9FFdcNZxScARrCSo4ioSb8SrJ-aLz6s8vAwg.XiPFegSfzxgl90n7BaZmPTca07UGfBQF5pvk5-JSx_sg.JPEG%2FIMG%25A3%25DF2528.JPG&type=sc960_832",
"source": "http://blog.naver.com/danidaaaaa/223940745516",
"credit": "네이버 블로그 · danidaaaaa",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA5MDVfNjcg%2FMDAxNzU3MDcwMzk3NzQx.YNxMSv0ZZyzi0B1_JE1woHHuIDDu52dPiiLE_s8MmEog.ezaysALQW4T3wbSX7AVMuJ0jmtnQVxej8_oEzBZbST8g.JPEG%2FIMG%25A3%25DF1381.jpg&type=sc960_832",
"source": "http://blog.naver.com/nonghoshanghai/223996828055",
"credit": "네이버 블로그 · nonghoshanghai",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjAxMjVfMTg1%2FMDAxNzY5MzQ0MjA5Mjkz.fRhzxxgVpY_2Vb9skLfloiehUDms6xazJ29HN1fBq5Ig.s0zgcLXhnmWyx3QvUuMlVP3PmiIwrwF9UE6_bVri8fQg.PNG%2Fimage.png&type=sc960_832",
"source": "http://blog.naver.com/firstbbb/224159396591",
"credit": "네이버 블로그 · firstbbb",
"license": ""
}
],
"spot": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEyMTFfMjgx%2FMDAxNzY1NDM4NzMyNTI5.YR1qgRt-msfVFxBNGRzNYNVqBNT9YxutaJ97780uQVgg.ZDBQ2dI-45HNyJIz1irCDijMWSoWCb7KfcTSJRdktokg.JPEG%2FIMG%25A3%25DF5946.jpg&type=sc960_832",
"source": "http://blog.naver.com/beautycjh13/224106218170",
"credit": "네이버 블로그 · beautycjh13",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA4MjlfMTk0%2FMDAxNzU2Mzk0MzMzNjU0.FSd7yrxqUdpzDEjzDoE6rg6pbYWNoC_K7-1asW4umsgg.G2zDBCjpn9bwodZA5MiI9GyoGS60_LXmTcXHujpttUMg.JPEG%2FIMG%25A3%25DF9783.jpg&type=sc960_832",
"source": "http://blog.naver.com/so_oy95/223995642778",
"credit": "네이버 블로그 · so_oy95",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA5MTNfMjkg%2FMDAxNzU3NzM1NjgwMjQ1.p-hyrRL6Yb2SR0h6KUPrHpv1g8FWosOAzRDnR9SJLr4g.9s5-IPrxy7G_BXKDXUBnXF3aPNbiSqQb3ib-dvlFb2Ag.JPEG%2FIMG%25A3%25DF3309.jpg&type=sc960_832",
"source": "http://blog.naver.com/blogdana/224016360568",
"credit": "네이버 블로그 · blogdana",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA5MTNfMTYw%2FMDAxNzU3NzM1Njg2OTE0.CzUMZpfxAraxkq6HgQSQEaSMoyqoz87KWYejovFqUX0g.FXEQAYFbPbZ0h_bmo6pfSbFPluHPnSNphXoqmbuGmtIg.JPEG%2FIMG%25A3%25DF3221.jpg&type=sc960_832",
"source": "http://blog.naver.com/blogdana/224016360568",
"credit": "네이버 블로그 · blogdana",
"license": ""
}
],
"hen": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA2MDFfMjY3%2FMDAxNzgwMjk5OTQzNTUw.pqQpEZyTPkj0etFyZD_-y4NBuLD4viWv38wS8TF8rmYg.izNRngl4iKmIFcTEPExFYtbKiE8paBoTOWoC9GG6M8Ig.JPEG%2Fshanghai-longtimeago-interior-05.jpg&type=sc960_832",
"source": "http://blog.naver.com/myttfamily/224302956465",
"credit": "네이버 블로그 · myttfamily",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjEwMDNfOTQg%2FMDAxNzkxMDE0NjE4OTgz.h3fqqKjyDv6kz-8C4NNsTnDIpoB-8CdoLz6TvPyeVI0g.7ddYMFwuA5eBq0X9JQLq0JpIPfqTQDgn0uI5Z2NqfG8g.JPEG%2Foutput%25A3%25DF3829239389.jpg&type=sc960_832",
"source": "http://blog.naver.com/gmanduju_julju/224430429583",
"credit": "네이버 블로그 · gmanduju_julju",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA4MTFfMTY0%2FMDAxNzg2NDI3NTAxODY4.l9JnxtY6qSguti5zR30CHqeQBXnQKHXPeJMIXaSpinIg.gYKPEg390pOzoCaW4TvJw0uuVoutoRJzOycr-QAq1qUg.JPEG%2FIMG%25A3%25DF1314.jpg&type=sc960_832",
"source": "http://blog.naver.com/momopeach-/224375395027",
"credit": "네이버 블로그 · momopeach-",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA5MDVfMjIy%2FMDAxNzg4NTg4ODUwNjg5.Is3MjcYe2Vr--9v6b9kZaFFghBiLy4q7noExdmscfIog.tSzp5f1UFhtx5siK-5yAHElANOE7d9dlngi0-FSbUlsg.JPEG%2F900_20260322_131926.jpg&type=sc960_832",
"source": "http://blog.naver.com/ele_jin7371/224402176872",
"credit": "네이버 블로그 · ele_jin7371",
"license": ""
}
],
"dim": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjAyMDdfMjk5%2FMDAxNzcwNDY2MTY1MzYw.eIOg5fjoNKsMUIj5Uk41a_WTxJI_LJ5QTpJ0uvuimK0g.8PzQ2tIew7Bij4PBfHcCZhlUa9tBLDWX0NpG2qe1mtUg.JPEG%2FIMG%25A3%25DF8806.jpg&type=sc960_832",
"source": "http://blog.naver.com/hyunri2781/224184569193",
"credit": "네이버 블로그 · hyunri2781",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA5MTdfODUg%2FMDAxNzg5NjIzODkxMzcy.EYIeOCfzwYh3qMgyiQ0iD0yqa3JYA0nqFTHur_wGK6Ig.FTLXHCpCwji_Hc_yE8Fu0qSH-i61W8wFhg0iFeGZeQYg.JPEG%2Foutput%25A3%25DF785835622.jpg&type=sc960_832",
"source": "http://blog.naver.com/aromi_v/224414939148",
"credit": "네이버 블로그 · aromi_v",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjAzMDZfMTQ3%2FMDAxNzcyNzU3NTM1MTUy.wBgF3wOtpxYe2_8Zuwl3euNOTz2E4tcnKXGYQvm4IAAg.Xqgqvur_0UCJdAdWwYahWYSSLXyACJj1QPvcqH4BNGgg.JPEG%2FIMG%25A3%25DF8332.JPG&type=sc960_832",
"source": "http://blog.naver.com/mkjkjs20725/224206465699",
"credit": "네이버 블로그 · mkjkjs20725",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA5MThfMjc5%2FMDAxNzg5NzIyNjk1NTQ5.BBJLaN5sEa43iQa21NFTPdJyf2b6bkNqofAZQC7IOyog.MpHqk9tMoYQZ8C0ULP7bjyBW9LarMBEHpWkx8S70gygg.JPEG%2FKakaoTalk_20260918_111338794_21.jpg&type=sc960_832",
"source": "http://blog.naver.com/igersove5/224416511090",
"credit": "네이버 블로그 · igersove5",
"license": ""
}
],
"mao": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA0MDFfMjc2%2FMDAxNzc1MDM4MTE1NTMy.GoT3RC-iun2OhRc0bK-1u3MhXHMZCJdIMpEHTY4VbB4g.ut_STOh41C93SB-QWtxD-7b8PWdtuq7cbYMISi5QV6Ug.JPEG%2FIMG%25A3%25DF4422.JPG&type=sc960_832",
"source": "http://blog.naver.com/soyun991/224237463630",
"credit": "네이버 블로그 · soyun991",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA3MjNfMjA1%2FMDAxNzUzMjY2MzYyMzcx.BqfJh2TYUM2tcmAnc7VJV3yI2YlZFqlYeRSynuVfEkMg.TWCc4FQUfTutBkTt_GLzAQxl8LN7fjBz0ILCU41x3wog.JPEG%2FIMG%25A3%25DF3259.JPG&type=sc960_832",
"source": "http://blog.naver.com/tigung1107/224052114595",
"credit": "네이버 블로그 · tigung1107",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA5MjJfMjU1%2FMDAxNzkwMDA4MjUwMDAy.UzDNnWscw2YIqnkrnq_wfHMORY-4E7VrF-EeX5VBzwEg.bPcZX_RDK2dh-hTg7F00csHD3H3DYZXqkO0VHNSATTcg.JPEG%2FIMG_7472.JPG&type=sc960_832",
"source": "http://blog.naver.com/46wendy/224420417231",
"credit": "네이버 블로그 · 46wendy",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA0MTRfMjI4%2FMDAxNzc2MTQyODcxMDIy.KttJM7Oeq6r_EfS1iqijYLNKp_EwprnGd0LNgC2Y8eQg.I_MUhgWFyEACuUIuSKn3t4YoGumcaw-V1mOHSmCSvZ4g.JPEG%2FIMG%25A3%25DF6964.JPG&type=sc960_832",
"source": "http://blog.naver.com/lovewithuu/224251942467",
"credit": "네이버 블로그 · lovewithuu",
"license": ""
}
],
"hong": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDA1MDJfNjEg%2FMDAxNzE0NjM0OTA1MDM0.Qw2yUYcsIIsknD2wLp8d5hiqDZRpR7Mkio5Nw0mdOIYg.UlrG2Ke85uaifnBzThFBmYw1mwfdrUTsszGIJwN-8WQg.PNG%2Fimage.png&type=sc960_832",
"source": "http://blog.naver.com/0nsh0/223435801645",
"credit": "네이버 블로그 · 0nsh0",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAzMjNfNjgg%2FMDAxNzQyNzA2NzgzNzAx.hiSSrpr1XhiDgEVC2J84pE9s9wvbjvrsNmkFNxHRZOYg.zJn25AJccl3BimFX9m8Y32mNItcrojN6IjytWy68fUAg.JPEG%2FIMG_1195.jpg&type=sc960_832",
"source": "http://blog.naver.com/matoto____/223841889992",
"credit": "네이버 블로그 · matoto____",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAzMjhfODkg%2FMDAxNzQzMTE3NjI0Mjg5.Nb5JZcTCc3Asd_BRUafNXvOaKuPbn61VThsc_eUx9qYg.g-dCHa1zsAFdmUlOabdmmEQsVTSmYoa10VN30C_v9Fwg.JPEG%2FIMG_2999.jpg&type=sc960_832",
"source": "http://blog.naver.com/yoowonlog/223814724286",
"credit": "네이버 블로그 · yoowonlog",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAzMjJfMTcz%2FMDAxNzQyNjE4ODA5OTA2.q3dylIEFfF0zjnAUBlBMQKZAFM-Msb6H7yz95hYnm9cg.08f6Ml6vX7d6dFIstZQomYnPYDpiHMqdePCrzojTaEkg.JPEG%2F900%25A3%25DF20250315%25A3%25DF212419.jpg&type=sc960_832",
"source": "http://blog.naver.com/msinga/223815297688",
"credit": "네이버 블로그 · msinga",
"license": ""
}
],
"sichuan": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20160512_34%2Fssun_hwaa_1463041135679f4wvM_JPEG%2FattachImage_4009313683.jpeg&type=sc960_832",
"source": "http://blog.naver.com/ssun_hwaa/220715531096",
"credit": "네이버 블로그 · ssun_hwaa",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAxMDFfMTUz%2FMDAxNzM1NzM0NDQxNDI4.XHzq_ZEO6Wk6gQ7V-PCwvvW_1FpGT4ShE9Q4Q_WWbmAg.ardTY79a6wobV0vmtUjBwuoo2sj79mnbO8Ubf6fyTWsg.JPEG%2FIMG_2013.jpg&type=sc960_832",
"source": "http://blog.naver.com/gml7337/223712206639",
"credit": "네이버 블로그 · gml7337",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA1MDJfOTQg%2FMDAxNzQ2MTUyNjA4NTM0.2PKLvN5dIGFkLaovgCyyQYFUh8tCJ7abybhGTG98XmEg.j_NbFZdeaN13U6o5iYeVEO-L5vg-qZf9nmJI-C7Tpikg.JPEG%2FIMG_5181.JPG&type=sc960_832",
"source": "http://blog.naver.com/brightj94/223855513478",
"credit": "네이버 블로그 · brightj94",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMTA0MTRfMTQ4%2FMDAxNjE4Mzk3MDA2MzY1.O90S3nrdxt-ywXdJq2PHyxHkQeiSKAiQYJ4DSya8Zkcg.By7b1Hyo8NqItpvp_rlKUkEHBLJEmixLTUeYVgVdAKEg.JPEG.chgml2004%2FIMG_7719.jpg&type=sc960_832",
"source": "http://blog.naver.com/chgml2004/222310361655",
"credit": "네이버 블로그 · chgml2004",
"license": ""
}
],
"xiao": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA2MDZfODUg%2FMDAxNzgwNzUxNzA1NjE3.BvFgqtTm6h8DVZ1gfCM3PYlChFI6-Z5nTbv7oDAT2i8g.9h_2hNr97fITZz_1o3grMH_LwxljDl4w10MKoRDhccsg.PNG%2F%25BB%25F3%25C7%25CF%25C0%25CC_%25C7%25F6%25C1%25F6%25C0%25CE_%25B8%25C0%25C1%25FD_%25C3%25DF%25C3%25B5_%25C8%25AB%25BC%25D2%25C0%25B0_%25B8%25C0%25C1%25FD_%25BB%25FE%25BF%25C0%25C7%25CE%25C6%25C7%25B5%25F0%25BF%25A3.png&type=sc960_832",
"source": "http://blog.naver.com/ssdfgy/224308119769",
"credit": "네이버 블로그 · ssdfgy",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA2MDZfMjQx%2FMDAxNzgwNzUwNDE4MDk4.IWSo-Ym8jsNFEBWWdOKyCWcjeub4A60vVVTQm76hnb0g.JbkZGJxe0OlWiynajup11ddOndPq8ympF5NY5IpA4YQg.JPEG%2F20260531_122452.jpg&type=sc960_832",
"source": "http://blog.naver.com/ssdfgy/224308119769",
"credit": "네이버 블로그 · ssdfgy",
"license": ""
}
],
"g3": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA1MDhfNzAg%2FMDAxNzc4MTk2NTQ0NDEz.2fhpS2beZumpEBRzmtxj3zpCJSF1sGDhgPd8I7Wvdxog.DFNLcW0p-9DS5aMHoRlUWNBUB-g-m4PNu6JjaTdDpNQg.JPEG%2FIMG%25A3%25DF7944.JPG&type=sc960_832",
"source": "http://blog.naver.com/deangul7/224293588382",
"credit": "네이버 블로그 · deangul7",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA4MDJfMTIz%2FMDAxNzg1NjYwNjM4MDEz.hbHTkD3L9cUe-MlQrLM5o6g4TYqo_k_ABGkhK79bJKkg.LUTx_SnQpJyzhnlz7htPKrH2FdXu5iaqdq_pRXdnia0g.JPEG%2FIMG%25A3%25DF0405.JPG&type=sc960_832",
"source": "http://blog.naver.com/bbbbomm/224367723217",
"credit": "네이버 블로그 · bbbbomm",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA1MDhfMTQ0%2FMDAxNzc4MTk2NTQ1MTMz.SnKOCoaJpK5lLsNZUzfFBU9VqOojywycJHmL7CCvkQog.WwnF3X4qxOlL8g71hdMH-4Vx1WlvQVThA7rviQnqwMog.JPEG%2FIMG%25A3%25DF7958.JPG&type=sc960_832",
"source": "http://blog.naver.com/deangul7/224293588382",
"credit": "네이버 블로그 · deangul7",
"license": ""
}
],
"harmay": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDEyMjJfNTcg%2FMDAxNzM0Nzk5NTk1MjE1.WxreDE38Iu8SmynS3g-3RY0FlnXaz_JpUL4hSQSlAMwg.VZF1049hF8vIcLVfIifdYOWC7iQnWDRGHdRnlGIE8cMg.JPEG%2FIMG_5226.jpg&type=sc960_832",
"source": "http://blog.naver.com/eugene251/223717578421",
"credit": "네이버 블로그 · eugene251",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDA1MTBfMjQx%2FMDAxNzE1MzE2ODQzMjcz.x2DEbI_ZrbCoPHT_5JWMGd1_taf1StKrWs1cnMSoInYg.Q9fnf1xuVs9xX4DKOFU0qdTEITspg0FDC5TjiVKsgR4g.JPEG%2FKakaoTalk_20240510_103747541_18.jpg&type=sc960_832",
"source": "http://blog.naver.com/hzzu__u/223444127247",
"credit": "네이버 블로그 · hzzu__u",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA1MTdfMTYx%2FMDAxNzQ3NDY5NjE1NDky.-2_sZxCp3-QWGZVR07bhwfpD9kPFNqDW032K7jHwS1sg.v-M0BOSa-RAdCS4gQzSmuukFLKygWFioe_JETLLFpZYg.PNG%2F%25BB%25F3%25C7%25CF%25C0%25CC_%25A3%25AD_10.png&type=sc960_832",
"source": "http://blog.naver.com/travel_sunhee/223869723140",
"credit": "네이버 블로그 · travel_sunhee",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA1MzBfMTk2%2FMDAxNzQ4NTc5NjAxMjEz.7ODSxHiPGQ3j6DnT-sUuEKc06WXw65HzYqRIgx_sjuMg.2jX7uLBeLe5TNgQmaFrjRZU8Sdm6ZR5rotmEnVnA1Wog.JPEG%2FIMG%25A3%25DF9528.jpg&type=sc960_832",
"source": "http://blog.naver.com/travel_sunhee/223883239345",
"credit": "네이버 블로그 · travel_sunhee",
"license": ""
}
],
"hotel": [
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA3MDlfMTQ1%2FMDAxNzgzNTc0NzAyNzk5.9zfxGqpTWWvc87lKcGXK6Tt15pQvn_RgJ9dTChy__Y0g.YG5QDNxy9b0zN1q1tWhjSRw5tDDT2Ku-G8m2fIdPvSog.PNG%2Fimage.png&type=sc960_832",
"source": "http://blog.naver.com/tripmanwoo/224342284262",
"credit": "네이버 블로그 · tripmanwoo",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA4MDJfNzQg%2FMDAxNzg1Njc1MTAzODY3.aB-rf7GchME_k1NOI-DGjZNMokhayBCUf36GAt2vBxkg.uBBGojXt6EamZq3pAF5Vu67akLgXuvtJ0oyEGrSfXGYg.PNG%2FScreenshot_2026-07-29_at_19.21.41.png&type=sc960_832",
"source": "http://blog.naver.com/upark4000/224365989992",
"credit": "네이버 블로그 · upark4000",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA1MzFfMjgx%2FMDAxNzQ4NzAwNDg2NTcz.f2XThwf8kQLOwHHciOGZr2XqMLIzqeZ2twnH8VHjuZ0g._TDJNF_rVf9kg8Yq-dqzOnCuSzQEeQ0DAaSey3bQ3kAg.JPEG%2FIMG%25A3%25DF4304.JPG&type=sc960_832",
"source": "http://blog.naver.com/hi_d_d/223884452532",
"credit": "네이버 블로그 · hi_d_d",
"license": ""
},
{
"path": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA0MThfMTg5%2FMDAxNzc2NDk1MjM1NjI0._ewa-nuvl4pKYDBxTBgDIoOfM5w8OsDIU5KvTJXJW_cg.sPxadyb_2-3L9IvxPvZGhlhLu70AgGelCo6H5IMmhEYg.JPEG%2F900%25A3%25DF20260317%25A3%25DF123957.jpg&type=sc960_832",
"source": "http://blog.naver.com/capta_in/224256818648",
"credit": "네이버 블로그 · capta_in",
"license": ""
}
]
};
