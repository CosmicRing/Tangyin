const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const nav = document.querySelector("[data-nav]");
const chat = document.querySelector("[data-chat]");
const chatBody = document.querySelector("[data-chat-body]");
const toast = document.querySelector("[data-toast]");

const i18n = {
  zh: {
    "Tang Tea home": "唐饮首页",
    "Open navigation": "打开导航",
    "Brand cues": "品牌关键词",
    "Language selector": "语言选择",
    "Example target markets": "示例目标市场",
    "Close chat": "关闭问答",
    Story: "品牌故事",
    Menu: "菜单",
    Ritual: "仪式",
    Stores: "门店",
    IP: "IP",
    Global: "全球",
    Partner: "合作",
    Contact: "联系",
    "Partner Inquiry": "合作咨询",
    "Oriental Court Tea · Millennium Tang Dynasty": "东方宫廷茶 · 盛唐千年意象",
    "A leaf knows the taste of the East.": "一叶知东方。",
    "Tang Tea brings Luoyang's court-tea imagination into a contemporary tea house: agarwood-inspired aroma, original-leaf tea, fresh milk, fruit, cultural retail and red-gold store ritual.":
      "唐饮把洛阳宫廷茶的想象带入当代茶空间：沉香意境、原叶茶、鲜奶、鲜果、文创零售与红金色的门店仪式。",
    "Enter the brand world": "进入品牌世界",
    "Open a city conversation": "开启城市沟通",
    "Agarwood aroma": "沉香茶韵",
    "Court craft": "宫廷工艺",
    "Fresh tea": "鲜制茶饮",
    "Retail ritual": "零售仪式",
    "Oriental court tea for a new generation of city guests.": "面向新一代城市客人的东方宫廷茶。",
    "Brand Story": "品牌故事",
    "Court quality, made part of everyday tea.": "让宫廷品质进入日常茶饮。",
    "The brand language is built from Tang architecture, traditional patterning, warm red packaging and the quiet ceremony of tea. The result is a public-facing identity that feels recognizably Chinese, premium, warm and easy to understand overseas.":
      "品牌语言取自唐风建筑、传统纹样、暖红包装与茶的静雅仪式。最终呈现的是一个对外友好的品牌形象：有明确的中国识别度，也有高级、温暖、容易被海外客人理解的表达。",
    Fragrance: "香气",
    "Agarwood-inspired aroma becomes the memory cue.": "沉香意境成为品牌记忆点。",
    Freshness: "新鲜",
    "Original-leaf tea, milk and fruit keep the menu approachable.": "原叶茶、鲜奶与鲜果让菜单更易进入日常。",
    "Tea brewing, gifting and check-in moments extend the visit.": "现泡、礼赠与打卡场景延展一次到店体验。",
    "Signature Menu": "招牌菜单",
    "Familiar tea categories, led by a distinctive Eastern aroma.": "熟悉的茶饮品类，由独特东方香气统领。",
    "The menu is built to be legible for global guests while keeping Tang Tea's own sensory signature: fragrant tea, creamy textures, fresh fruit and giftable cultural goods.":
      "菜单面向全球客人保持清晰易懂，同时保留唐饮自身的感官符号：茶香、奶感、鲜果与可礼赠的文化零售。",
    "Agarwood Signature Tea": "沉香招牌茶",
    "A premium aroma-led line that gives the brand a clear memory beyond ordinary milk tea.": "以高级香气作为主线，让品牌记忆超越普通奶茶。",
    "Fresh Fruit Tea": "鲜果茶",
    "Bright, seasonal fruit drinks for warm markets, young guests and repeat daily orders.": "明亮、季节化的果茶，适合温暖市场、年轻客群与日常复购。",
    "Fresh Milk Tea": "鲜奶茶",
    "Creamy, comforting tea profiles keep the brand easy to enter for new overseas guests.": "柔和顺口的奶茶风味，让海外新客更容易接近品牌。",
    "Tea Snacks & Gifts": "茶点与礼赠",
    "Pastry, tea sets and gift packaging stretch the brand from drink purchase to cultural retail.": "茶点、茶具与礼盒包装，让品牌从一杯饮品延伸到文化零售。",
    "Sensory Ritual": "感官仪式",
    "A store visit should leave a scene in memory.": "一次到店，应该留下一个能被记住的画面。",
    "Red packaging, patterned cups, tea brewing, gift shelves and IP displays create moments guests can photograph, remember and share.":
      "红色包装、纹样杯袋、现泡动作、礼品陈列与 IP 展示，共同构成顾客愿意拍照、记住并分享的瞬间。",
    "Red packaging": "红色包装",
    "A strong first signal on shelves, counters and social feeds.": "在货架、柜台与社交内容里形成第一视觉信号。",
    "Cups and bags": "杯袋系统",
    "Every takeaway order carries the Tang Tea visual world into the street.": "每一份外带都把唐饮的视觉世界带上街头。",
    "Tea brewing": "现泡茶礼",
    "The service ritual slows the moment and makes the product feel crafted.": "服务仪式让时间慢下来，也让产品更有手作感。",
    "Giftable retail": "礼赠零售",
    "Merchandise and cultural goods keep the brand present after the drink.": "文创与礼赠产品让品牌在饮品之外继续存在。",
    "Store Experience": "门店体验",
    "A tea house with a clear facade, warm interior and cultural detail.": "清晰门头、温暖空间与文化细节共同构成的茶空间。",
    "Tang Tea's store world is designed to be recognized from the street and remembered inside: red storefronts, court-inspired detail, counter ritual and seating scenes.":
      "唐饮的门店世界从街头即可被识别，也能在店内被记住：红色门头、宫廷灵感细节、柜台仪式与可停留的座席场景。",
    "International store direction": "海外门店方向",
    "Facade and interior system": "门头与室内系统",
    "Opening atmosphere": "开业氛围",
    "IP & Gifts": "IP 与礼赠",
    "A brand memory system beyond the cup.": "杯子之外的品牌记忆系统。",
    "Mascot display, gift boxes, tea sets and scent-related goods give the store a second layer: not only a drink counter, but a small cultural retail destination.":
      "IP 展示、礼盒、茶具与香气相关产品，为门店增加第二层体验：不只是饮品柜台，也是一处小型文化零售目的地。",
    "Designed for gifting, photos and return visits": "为礼赠、拍照与复访而设计",
    "IP display creates instant recognition for guests.": "IP 陈列让顾客快速建立识别。",
    "Gift packaging raises the perceived value of tea purchases.": "礼盒包装提升茶饮购买的价值感。",
    "Tea sets and cultural retail make the store browseable.": "茶具与文创零售让门店更值得逛。",
    "Aroma-led products reinforce the agarwood memory cue.": "以香气为线索的产品持续强化沉香记忆。",
    "Global Cities": "全球城市",
    "A Chinese tea identity built for overseas street presence.": "为海外街区可见度而建立的中国茶饮形象。",
    "The overseas site can introduce Tang Tea to city partners and guests with localized landing pages, while the visual identity remains consistent across storefront, menu, packaging and opening content.":
      "海外独立站可通过本地化页面向城市伙伴与顾客介绍唐饮，同时让门头、菜单、包装与开业内容保持一致的品牌识别。",
    "Malaysia · Kuala Lumpur / Penang": "马来西亚 · 吉隆坡 / 槟城",
    "France · Paris": "法国 · 巴黎",
    "United States · Los Angeles": "美国 · 洛杉矶",
    "Spain · Madrid": "西班牙 · 马德里",
    Brunei: "文莱",
    "Vietnam · Ho Chi Minh City": "越南 · 胡志明市",
    "Belarus · Brest": "白俄罗斯 · 布列斯特",
    "Uzbekistan · Tashkent": "乌兹别克斯坦 · 塔什干",
    "International Partner Support": "国际伙伴支持",
    "What partners can discuss with Tang Tea.": "伙伴可以与唐饮讨论的事项。",
    "Public-facing support should be clear without overclaiming: store image direction, training, product renewal, opening marketing, supply coordination and local market review.":
      "对外支持内容应清晰但不夸大：门店形象方向、培训、产品上新、开业传播、供应协同与本地市场评估。",
    "Store image": "门店形象",
    "Facade, counter, interior and packaging direction for a consistent Tang Tea presence.": "门头、柜台、室内与包装方向，形成一致的唐饮呈现。",
    Training: "培训",
    "Product, equipment, service process and launch preparation for core opening staff.": "面向核心开业团队的产品、设备、服务流程与筹备培训。",
    "Menu renewal": "菜单上新",
    "Seasonal product thinking and hero SKU planning for city-level demand.": "围绕城市需求进行季节产品思路与主推单品规划。",
    "Opening marketing": "开业传播",
    "Launch visuals, campaign materials and store-opening content direction.": "开业视觉、活动物料与门店开业内容方向。",
    "Supply coordination": "供应协同",
    "Ingredient and material planning reviewed against local import and market needs.": "结合当地进口规则与市场需求评估原料和物料规划。",
    "Market review": "市场评估",
    "Location, format and operating assumptions discussed before build-out decisions.": "在建店决策前讨论选址、店型与运营假设。",
    "Brand Momentum": "品牌声量",
    "Visible moments that help the brand travel.": "帮助品牌被看见并传播的可视化时刻。",
    "Opening scenes, online attention and award material can support brand storytelling when approved for the target market.":
      "在目标市场确认可使用后，开业场景、线上关注与荣誉资料可支持品牌叙事。",
    "Red storefront, queue energy and launch activity build a strong first impression.": "红色门头、排队氛围与开业活动共同建立强烈第一印象。",
    "Online attention": "线上关注",
    "Review platforms and social content help new guests understand the brand before visiting.": "点评平台与社交内容帮助新客在到店前理解品牌。",
    Recognition: "荣誉识别",
    "Awards and public-facing honors can be curated into regional brand decks.": "奖项与可公开荣誉可整理进区域品牌资料。",
    "Brand Deck": "品牌资料",
    "Request the Tang Tea international brand deck.": "索取唐饮国际品牌资料。",
    "Receive a concise public-facing deck covering the brand world, product direction, store experience, support scope and next-step city conversation.":
      "获取一份面向对外沟通的精简资料，覆盖品牌世界、产品方向、门店体验、支持范围与下一步城市沟通。",
    "Work email": "工作邮箱",
    "Request brand deck": "索取品牌资料",
    "Tell us where Tang Tea should appear next.": "告诉我们，唐饮下一站应出现在哪座城市。",
    "Keep the first step simple: city, contact, timeline and operating background. A regional conversation can clarify store model, product adaptation and launch support.":
      "第一步保持简单：城市、联系方式、时间计划与运营背景。后续区域沟通可进一步确认店型、产品适配与开业支持。",
    "Open quick Q&A": "打开快速问答",
    Name: "姓名",
    "WhatsApp / phone": "WhatsApp / 电话",
    Email: "邮箱",
    "Target city": "目标城市",
    "Expected investment range": "预期投入范围",
    "Select a range": "请选择范围",
    "Under USD 50k": "5 万美元以下",
    "USD 50k - 150k": "5 万 - 15 万美元",
    "USD 150k - 300k": "15 万 - 30 万美元",
    "USD 300k+": "30 万美元以上",
    Notes: "备注",
    "Market, site, timeline, existing F&B experience...": "市场、点位、时间计划、既有餐饮经验等...",
    "Submit inquiry": "提交咨询",
    "Brand Q&A": "品牌问答",
    Close: "关闭",
    "Choose a topic and the site will prepare a concise public-facing answer.": "选择一个主题，页面会给出简洁的对外回答。",
    "What is Tang Tea?": "唐饮是什么？",
    "Partnership cost": "合作费用",
    "Territory conversation": "区域沟通",
    "Training support": "培训支持",
    "Q&A": "问答"
  },
  ar: {
    "Tang Tea home": "الصفحة الرئيسية لتانغ تي",
    "Open navigation": "فتح التنقل",
    "Brand cues": "إشارات العلامة",
    "Language selector": "اختيار اللغة",
    "Example target markets": "أسواق مستهدفة مقترحة",
    "Close chat": "إغلاق الأسئلة",
    Story: "القصة",
    Menu: "القائمة",
    Ritual: "الطقس",
    Stores: "المتاجر",
    IP: "الشخصية",
    Global: "عالمي",
    Partner: "الشراكة",
    Contact: "تواصل",
    "Partner Inquiry": "استفسار الشراكة",
    "Oriental Court Tea · Millennium Tang Dynasty": "شاي البلاط الشرقي · إلهام أسرة تانغ",
    "A leaf knows the taste of the East.": "ورقة واحدة تعرف مذاق الشرق.",
    "Tang Tea brings Luoyang's court-tea imagination into a contemporary tea house: agarwood-inspired aroma, original-leaf tea, fresh milk, fruit, cultural retail and red-gold store ritual.":
      "تنقل تانغ تي خيال شاي البلاط في لويانغ إلى بيت شاي معاصر: عبير مستوحى من العود، شاي أوراق أصلي، حليب طازج، فواكه، تجزئة ثقافية وطقس متجر بالأحمر والذهبي.",
    "Enter the brand world": "ادخل عالم العلامة",
    "Open a city conversation": "ابدأ حوار المدينة",
    "Agarwood aroma": "عبير العود",
    "Court craft": "حرفة البلاط",
    "Fresh tea": "شاي طازج",
    "Retail ritual": "طقس التجزئة",
    "Oriental court tea for a new generation of city guests.": "شاي بلاط شرقي لجيل جديد من ضيوف المدن.",
    "Brand Story": "قصة العلامة",
    "Court quality, made part of everyday tea.": "جودة البلاط ضمن تجربة الشاي اليومية.",
    "The brand language is built from Tang architecture, traditional patterning, warm red packaging and the quiet ceremony of tea. The result is a public-facing identity that feels recognizably Chinese, premium, warm and easy to understand overseas.":
      "تستند لغة العلامة إلى عمارة تانغ، والزخارف التقليدية، والتغليف الأحمر الدافئ، وهدوء طقس الشاي. النتيجة هوية عامة واضحة الصينية، راقية ودافئة وسهلة الفهم في الأسواق الخارجية.",
    Fragrance: "العطر",
    "Agarwood-inspired aroma becomes the memory cue.": "يصبح عبير العود إشارة الذاكرة الأساسية.",
    Freshness: "الطزاجة",
    "Original-leaf tea, milk and fruit keep the menu approachable.": "الشاي الأصلي والحليب والفواكه تجعل القائمة سهلة الاقتراب.",
    "Tea brewing, gifting and check-in moments extend the visit.": "التحضير، والهدايا، ولحظات التصوير تمدد تجربة الزيارة.",
    "Signature Menu": "القائمة المميزة",
    "Familiar tea categories, led by a distinctive Eastern aroma.": "فئات شاي مألوفة تقودها رائحة شرقية مميزة.",
    "The menu is built to be legible for global guests while keeping Tang Tea's own sensory signature: fragrant tea, creamy textures, fresh fruit and giftable cultural goods.":
      "صممت القائمة لتكون واضحة للضيوف حول العالم، مع الحفاظ على بصمة تانغ تي الحسية: شاي عطري، قوام كريمي، فواكه طازجة ومنتجات ثقافية قابلة للإهداء.",
    "Agarwood Signature Tea": "شاي العود المميز",
    "A premium aroma-led line that gives the brand a clear memory beyond ordinary milk tea.": "خط راق تقوده الرائحة ليمنح العلامة ذاكرة تتجاوز شاي الحليب المعتاد.",
    "Fresh Fruit Tea": "شاي الفواكه الطازجة",
    "Bright, seasonal fruit drinks for warm markets, young guests and repeat daily orders.": "مشروبات فواكه مشرقة وموسمية للأسواق الدافئة، والضيوف الشباب، والطلبات اليومية المتكررة.",
    "Fresh Milk Tea": "شاي بالحليب الطازج",
    "Creamy, comforting tea profiles keep the brand easy to enter for new overseas guests.": "نكهات كريمية ومريحة تجعل العلامة سهلة التجربة للضيوف الجدد خارج الصين.",
    "Tea Snacks & Gifts": "وجبات الشاي والهدايا",
    "Pastry, tea sets and gift packaging stretch the brand from drink purchase to cultural retail.": "المعجنات، وأطقم الشاي، وتغليف الهدايا تنقل العلامة من شراء مشروب إلى تجزئة ثقافية.",
    "Sensory Ritual": "طقس حسي",
    "A store visit should leave a scene in memory.": "زيارة المتجر يجب أن تترك مشهدا في الذاكرة.",
    "Red packaging, patterned cups, tea brewing, gift shelves and IP displays create moments guests can photograph, remember and share.":
      "التغليف الأحمر، والأكواب المزخرفة، وتحضير الشاي، ورفوف الهدايا، وعروض الشخصية تصنع لحظات يمكن للضيوف تصويرها وتذكرها ومشاركتها.",
    "Red packaging": "تغليف أحمر",
    "A strong first signal on shelves, counters and social feeds.": "إشارة أولى قوية على الرفوف والعدادات والمنصات الاجتماعية.",
    "Cups and bags": "الأكواب والأكياس",
    "Every takeaway order carries the Tang Tea visual world into the street.": "كل طلب خارجي يحمل عالم تانغ تي البصري إلى الشارع.",
    "Tea brewing": "تحضير الشاي",
    "The service ritual slows the moment and makes the product feel crafted.": "طقس الخدمة يبطئ اللحظة ويجعل المنتج يبدو مصنوعا بعناية.",
    "Giftable retail": "تجزئة قابلة للإهداء",
    "Merchandise and cultural goods keep the brand present after the drink.": "المنتجات الثقافية والهدايا تبقي العلامة حاضرة بعد المشروب.",
    "Store Experience": "تجربة المتجر",
    "A tea house with a clear facade, warm interior and cultural detail.": "بيت شاي بواجهة واضحة، وداخل دافئ، وتفاصيل ثقافية.",
    "Tang Tea's store world is designed to be recognized from the street and remembered inside: red storefronts, court-inspired detail, counter ritual and seating scenes.":
      "صمم عالم متجر تانغ تي ليعرف من الشارع ويتذكر من الداخل: واجهات حمراء، تفاصيل مستوحاة من البلاط، طقس عند العداد ومشاهد جلوس دافئة.",
    "International store direction": "اتجاه المتجر الدولي",
    "Facade and interior system": "نظام الواجهة والداخل",
    "Opening atmosphere": "أجواء الافتتاح",
    "IP & Gifts": "الشخصية والهدايا",
    "A brand memory system beyond the cup.": "نظام ذاكرة للعلامة يتجاوز الكوب.",
    "Mascot display, gift boxes, tea sets and scent-related goods give the store a second layer: not only a drink counter, but a small cultural retail destination.":
      "عرض الشخصية، وصناديق الهدايا، وأطقم الشاي، ومنتجات الرائحة تمنح المتجر طبقة ثانية: ليس مجرد عداد مشروبات، بل وجهة تجزئة ثقافية صغيرة.",
    "Designed for gifting, photos and return visits": "مصمم للهدايا والصور والزيارات المتكررة",
    "IP display creates instant recognition for guests.": "عرض الشخصية يصنع تعرفا فوريا لدى الضيوف.",
    "Gift packaging raises the perceived value of tea purchases.": "تغليف الهدايا يرفع القيمة المدركة لشراء الشاي.",
    "Tea sets and cultural retail make the store browseable.": "أطقم الشاي والتجزئة الثقافية تجعل المتجر قابلا للتجول.",
    "Aroma-led products reinforce the agarwood memory cue.": "المنتجات التي تقودها الرائحة تعزز ذاكرة العود.",
    "Global Cities": "مدن عالمية",
    "A Chinese tea identity built for overseas street presence.": "هوية شاي صينية مبنية للحضور في شوارع الأسواق الخارجية.",
    "The overseas site can introduce Tang Tea to city partners and guests with localized landing pages, while the visual identity remains consistent across storefront, menu, packaging and opening content.":
      "يمكن للموقع الخارجي تعريف الشركاء والضيوف في المدن بتانغ تي عبر صفحات محلية، مع الحفاظ على هوية بصرية متسقة في الواجهة والقائمة والتغليف ومحتوى الافتتاح.",
    "Malaysia · Kuala Lumpur / Penang": "ماليزيا · كوالالمبور / بينانغ",
    "France · Paris": "فرنسا · باريس",
    "United States · Los Angeles": "الولايات المتحدة · لوس أنجلوس",
    "Spain · Madrid": "إسبانيا · مدريد",
    Brunei: "بروناي",
    "Vietnam · Ho Chi Minh City": "فيتنام · مدينة هو تشي منه",
    "Belarus · Brest": "بيلاروسيا · بريست",
    "Uzbekistan · Tashkent": "أوزبكستان · طشقند",
    "International Partner Support": "دعم الشركاء الدوليين",
    "What partners can discuss with Tang Tea.": "ما يمكن للشركاء مناقشته مع تانغ تي.",
    "Public-facing support should be clear without overclaiming: store image direction, training, product renewal, opening marketing, supply coordination and local market review.":
      "يجب أن يكون الدعم الظاهر للجمهور واضحا دون مبالغة: اتجاه صورة المتجر، التدريب، تجديد المنتجات، تسويق الافتتاح، تنسيق الإمداد ومراجعة السوق المحلي.",
    "Store image": "صورة المتجر",
    "Facade, counter, interior and packaging direction for a consistent Tang Tea presence.": "اتجاه الواجهة والعداد والداخل والتغليف لحضور متسق لتانغ تي.",
    Training: "التدريب",
    "Product, equipment, service process and launch preparation for core opening staff.": "المنتج، والمعدات، وعملية الخدمة، وتحضير الإطلاق لفريق الافتتاح الأساسي.",
    "Menu renewal": "تجديد القائمة",
    "Seasonal product thinking and hero SKU planning for city-level demand.": "تفكير موسمي في المنتجات وتخطيط للعناصر الرئيسية حسب طلب المدينة.",
    "Opening marketing": "تسويق الافتتاح",
    "Launch visuals, campaign materials and store-opening content direction.": "مرئيات الإطلاق، ومواد الحملات، واتجاه محتوى افتتاح المتجر.",
    "Supply coordination": "تنسيق الإمداد",
    "Ingredient and material planning reviewed against local import and market needs.": "تخطيط المكونات والمواد بمراجعة قواعد الاستيراد واحتياجات السوق المحلي.",
    "Market review": "مراجعة السوق",
    "Location, format and operating assumptions discussed before build-out decisions.": "مناقشة الموقع، والصيغة، وافتراضات التشغيل قبل قرارات البناء.",
    "Brand Momentum": "زخم العلامة",
    "Visible moments that help the brand travel.": "لحظات مرئية تساعد العلامة على الانتقال بين الأسواق.",
    "Opening scenes, online attention and award material can support brand storytelling when approved for the target market.":
      "مشاهد الافتتاح، والاهتمام الرقمي، ومواد الجوائز يمكن أن تدعم سرد العلامة عند اعتمادها للسوق المستهدف.",
    "Red storefront, queue energy and launch activity build a strong first impression.": "الواجهة الحمراء، وحيوية الطابور، ونشاط الإطلاق تصنع انطباعا أول قويا.",
    "Online attention": "حضور رقمي",
    "Review platforms and social content help new guests understand the brand before visiting.": "منصات التقييم والمحتوى الاجتماعي تساعد الضيوف الجدد على فهم العلامة قبل الزيارة.",
    Recognition: "التقدير",
    "Awards and public-facing honors can be curated into regional brand decks.": "يمكن تنسيق الجوائز والتكريمات العامة ضمن مواد العلامة الإقليمية.",
    "Brand Deck": "ملف العلامة",
    "Request the Tang Tea international brand deck.": "اطلب ملف تانغ تي الدولي.",
    "Receive a concise public-facing deck covering the brand world, product direction, store experience, support scope and next-step city conversation.":
      "احصل على ملف موجز موجه للجمهور يغطي عالم العلامة، واتجاه المنتج، وتجربة المتجر، ونطاق الدعم، وخطوة حوار المدينة التالية.",
    "Work email": "بريد العمل",
    "Request brand deck": "طلب ملف العلامة",
    "Tell us where Tang Tea should appear next.": "أخبرنا أين يجب أن تظهر تانغ تي بعد ذلك.",
    "Keep the first step simple: city, contact, timeline and operating background. A regional conversation can clarify store model, product adaptation and launch support.":
      "اجعل الخطوة الأولى بسيطة: المدينة، وبيانات التواصل، والجدول الزمني، وخلفية التشغيل. يمكن لحوار إقليمي توضيح نموذج المتجر، وتكييف المنتج، ودعم الإطلاق.",
    "Open quick Q&A": "فتح أسئلة سريعة",
    Name: "الاسم",
    "WhatsApp / phone": "واتساب / الهاتف",
    Email: "البريد الإلكتروني",
    "Target city": "المدينة المستهدفة",
    "Expected investment range": "نطاق الاستثمار المتوقع",
    "Select a range": "اختر نطاقا",
    "Under USD 50k": "أقل من 50 ألف دولار",
    "USD 50k - 150k": "50 ألف - 150 ألف دولار",
    "USD 150k - 300k": "150 ألف - 300 ألف دولار",
    "USD 300k+": "أكثر من 300 ألف دولار",
    Notes: "ملاحظات",
    "Market, site, timeline, existing F&B experience...": "السوق، الموقع، الجدول الزمني، خبرة المأكولات والمشروبات...",
    "Submit inquiry": "إرسال الاستفسار",
    "Brand Q&A": "أسئلة العلامة",
    Close: "إغلاق",
    "Choose a topic and the site will prepare a concise public-facing answer.": "اختر موضوعا وسيعرض الموقع إجابة عامة موجزة.",
    "What is Tang Tea?": "ما هي تانغ تي؟",
    "Partnership cost": "تكلفة الشراكة",
    "Territory conversation": "حوار المنطقة",
    "Training support": "دعم التدريب",
    "Q&A": "أسئلة"
  }
};

const languageMeta = {
  en: {
    lang: "en",
    dir: "ltr",
    title: "Tang Tea | Oriental Court Tea for Global Cities",
    description:
      "Tang Tea is a modern Chinese court tea brand from Luoyang, shaped by agarwood aroma, original-leaf tea, fresh milk, fruit, cultural retail and immersive store experiences for global cities.",
    ogTitle: "Tang Tea | Oriental Court Tea",
    ogDescription: "A modern Chinese court tea house shaped by aroma, ritual, products, retail and store experience."
  },
  zh: {
    lang: "zh-CN",
    dir: "ltr",
    title: "唐饮 | 面向全球城市的东方宫廷茶",
    description:
      "唐饮是源自洛阳的当代东方宫廷茶品牌，以沉香茶韵、原叶茶、鲜奶鲜果、文创零售与沉浸式门店体验进入全球城市。",
    ogTitle: "唐饮 | 东方宫廷茶",
    ogDescription: "一个由香气、茶礼、产品、零售与门店体验共同构成的当代中国茶饮品牌。"
  },
  ar: {
    lang: "ar",
    dir: "rtl",
    title: "تانغ تي | شاي البلاط الشرقي للمدن العالمية",
    description:
      "تانغ تي علامة شاي صينية معاصرة من لويانغ، تتشكل من عبير العود، وشاي الأوراق الأصلي، والحليب والفواكه الطازجة، والتجزئة الثقافية وتجارب المتجر الغامرة.",
    ogTitle: "تانغ تي | شاي البلاط الشرقي",
    ogDescription: "بيت شاي صيني معاصر تشكله الرائحة والطقس والمنتجات والتجزئة وتجربة المتجر."
  }
};

const chatAnswers = {
  en: {
    brand:
      "Tang Tea is a modern Chinese court tea brand from Luoyang, built around Oriental Court Tea culture, agarwood-inspired aroma, original-leaf tea, fresh milk, fruit, gifting and immersive store experience.",
    cost:
      "Partnership cost should be discussed by target city, store size, local build-out and launch model. Submit your city so the team can prepare a market-specific conversation.",
    territory:
      "Territory planning depends on city density, business district fit and partner capability. Add your target city in the form so availability can be reviewed.",
    training:
      "Training can cover product logic, equipment, service process, opening preparation and store team readiness.",
    supply:
      "Supply coordination depends on local import rules and ingredient availability. The next step is a city-specific product and materials review."
  },
  zh: {
    brand:
      "唐饮是源自洛阳的当代东方宫廷茶品牌，围绕宫廷茶文化、沉香茶韵、原叶茶、鲜奶鲜果、礼赠零售与沉浸式门店体验展开。",
    cost:
      "合作投入需要结合目标城市、店型面积、当地建设与开业模式沟通。提交城市后，团队可准备更贴近市场的沟通内容。",
    territory:
      "区域规划取决于城市密度、商圈匹配度与伙伴能力。请在表单中填写目标城市，便于进一步评估。",
    training: "培训可覆盖产品逻辑、设备使用、服务流程、开业筹备与门店团队准备。",
    supply: "供应协同需要结合当地进口规则与原料可获得性。下一步通常是进行城市级产品与物料评估。"
  },
  ar: {
    brand:
      "تانغ تي علامة شاي صينية معاصرة من لويانغ، مبنية حول ثقافة شاي البلاط الشرقي، وعبير العود، وشاي الأوراق الأصلي، والحليب والفواكه الطازجة، والهدايا وتجربة المتجر الغامرة.",
    cost:
      "تحدد تكلفة الشراكة وفق المدينة المستهدفة، وحجم المتجر، والبناء المحلي، ونموذج الإطلاق. أرسل المدينة ليتم التحضير لحوار مناسب للسوق.",
    territory:
      "يعتمد تخطيط المنطقة على كثافة المدينة، وملاءمة المنطقة التجارية، وقدرة الشريك. أضف المدينة المستهدفة في النموذج لتتم مراجعة الإمكانية.",
    training: "يمكن أن يغطي التدريب منطق المنتجات، والمعدات، وعملية الخدمة، وتحضير الافتتاح، وجاهزية فريق المتجر.",
    supply: "يعتمد تنسيق الإمداد على قواعد الاستيراد المحلية وتوفر المكونات. الخطوة التالية هي مراجعة المنتجات والمواد حسب المدينة."
  }
};

const uiCopy = {
  en: {
    leadToast: "Thank you. Your city inquiry has been recorded for Tang Tea partner follow-up.",
    deckToast: "Brand deck request saved. The public deck outline has been downloaded.",
    leadSource: "Tang Tea international partner inquiry",
    deckFileName: "Tang-Tea-International-Brand-Deck-Request.txt",
    deckLines: [
      "Tang Tea International Brand Deck Request",
      "",
      "Included sections:",
      "1. Brand world: Oriental Court Tea and Tang dynasty inspiration",
      "2. Signature menu: agarwood aroma, fruit tea, milk tea, snacks and gifts",
      "3. Store experience: storefront, counter ritual, seating and retail display",
      "4. Cultural memory: packaging, cups, IP and giftable products",
      "5. Global partner topics: store image, training, menu renewal, opening marketing and supply coordination"
    ]
  },
  zh: {
    leadToast: "谢谢。你的城市合作咨询已记录，便于唐饮后续跟进。",
    deckToast: "品牌资料请求已保存，公开版资料大纲已下载。",
    leadSource: "唐饮国际伙伴咨询",
    deckFileName: "Tang-Tea-International-Brand-Deck-Request-ZH.txt",
    deckLines: [
      "唐饮国际品牌资料请求",
      "",
      "包含内容：",
      "1. 品牌世界：东方宫廷茶与盛唐灵感",
      "2. 招牌菜单：沉香茶韵、果茶、奶茶、茶点与礼赠",
      "3. 门店体验：门头、柜台仪式、座席与零售陈列",
      "4. 文化记忆：包装、杯袋、IP 与可礼赠产品",
      "5. 全球伙伴议题：门店形象、培训、菜单上新、开业传播与供应协同"
    ]
  },
  ar: {
    leadToast: "شكرا لك. تم تسجيل استفسار المدينة لمتابعة شراكة تانغ تي.",
    deckToast: "تم حفظ طلب ملف العلامة، وتم تنزيل موجز الملف العام.",
    leadSource: "استفسار شراكة تانغ تي الدولية",
    deckFileName: "Tang-Tea-International-Brand-Deck-Request-AR.txt",
    deckLines: [
      "طلب ملف تانغ تي الدولي",
      "",
      "الأقسام المتضمنة:",
      "1. عالم العلامة: شاي البلاط الشرقي وإلهام أسرة تانغ",
      "2. القائمة المميزة: عبير العود، شاي الفواكه، شاي الحليب، الوجبات والهدايا",
      "3. تجربة المتجر: الواجهة، طقس العداد، الجلوس وعرض التجزئة",
      "4. الذاكرة الثقافية: التغليف، الأكواب، الشخصية والمنتجات القابلة للإهداء",
      "5. موضوعات الشركاء العالمية: صورة المتجر، التدريب، تجديد القائمة، تسويق الافتتاح وتنسيق الإمداد"
    ]
  }
};

const translationKeys = new Set(Object.values(i18n).flatMap((language) => Object.keys(language)));
const textTargets = [];
const attributeTargets = [];
let currentLanguage = "en";

function normalizeText(value) {
  return value.replace(/\s+/g, " ").trim();
}

function collectLanguageTargets() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style")) return NodeFilter.FILTER_REJECT;
      const key = normalizeText(node.textContent);
      return translationKeys.has(key) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });

  while (walker.nextNode()) {
    textTargets.push({
      node: walker.currentNode,
      key: normalizeText(walker.currentNode.textContent),
      original: walker.currentNode.textContent
    });
  }

  document.querySelectorAll("[placeholder], [aria-label]").forEach((element) => {
    ["placeholder", "aria-label"].forEach((attribute) => {
      const value = element.getAttribute(attribute);
      const key = value ? normalizeText(value) : "";
      if (!translationKeys.has(key)) return;
      attributeTargets.push({ element, attribute, key, original: value });
    });
  });
}

function getCopy(collection) {
  return collection[currentLanguage] || collection.en;
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    return undefined;
  }
  return undefined;
}

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function getInitialLanguage() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("lang") || safeStorageGet("tangTeaLanguage");
  return ["en", "zh", "ar"].includes(requested) ? requested : "en";
}

function updateMeta(language) {
  const meta = languageMeta[language] || languageMeta.en;
  document.documentElement.lang = meta.lang;
  document.documentElement.dir = meta.dir;
  document.body.dataset.lang = language;
  document.title = meta.title;

  const description = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (description) description.setAttribute("content", meta.description);
  if (ogTitle) ogTitle.setAttribute("content", meta.ogTitle);
  if (ogDescription) ogDescription.setAttribute("content", meta.ogDescription);
}

function applyLanguage(language, shouldUpdateUrl = false) {
  currentLanguage = i18n[language] || language === "en" ? language : "en";
  const dictionary = i18n[currentLanguage] || {};

  textTargets.forEach(({ node, key, original }) => {
    node.textContent = currentLanguage === "en" ? original : dictionary[key] || original;
  });

  attributeTargets.forEach(({ element, attribute, key, original }) => {
    element.setAttribute(attribute, currentLanguage === "en" ? original : dictionary[key] || original);
  });

  document.querySelectorAll("[data-lang-option]").forEach((button) => {
    const isActive = button.dataset.langOption === currentLanguage;
    button.setAttribute("aria-pressed", String(isActive));
  });

  updateMeta(currentLanguage);
  safeStorageSet("tangTeaLanguage", currentLanguage);

  if (shouldUpdateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", currentLanguage);
    window.history.replaceState({}, "", url);
  }

  if (window.ScrollTrigger) {
    window.setTimeout(() => window.ScrollTrigger.refresh(), 120);
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 4600);
}

function openChat() {
  nav?.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded", "false");
  chat.classList.add("is-open");
  chat.setAttribute("aria-hidden", "false");
}

function closeChat() {
  chat.classList.remove("is-open");
  chat.setAttribute("aria-hidden", "true");
}

function appendChat(text, className) {
  const p = document.createElement("p");
  p.className = className;
  p.textContent = text;
  chatBody.appendChild(p);
  chatBody.scrollTop = chatBody.scrollHeight;
}

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll("[data-lang-option]").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.langOption, true));
});

document.querySelectorAll("[data-open-chat]").forEach((button) => {
  button.addEventListener("click", openChat);
});

document.querySelector("[data-close-chat]")?.addEventListener("click", closeChat);

chatBody?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-chat-question]");
  if (!button) return;
  const key = button.dataset.chatQuestion;
  appendChat(button.textContent, "user");
  appendChat(getCopy(chatAnswers)[key], "bot");
});

document.querySelectorAll("[data-lead-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const lead = {
      ...data,
      language: currentLanguage,
      createdAt: new Date().toISOString(),
      source: getCopy(uiCopy).leadSource
    };
    const leads = JSON.parse(localStorage.getItem("tangTeaLeads") || "[]");
    leads.push(lead);
    localStorage.setItem("tangTeaLeads", JSON.stringify(leads));
    form.reset();
    showToast(getCopy(uiCopy).leadToast);
  });
});

document.querySelector("[data-download-form]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const email = new FormData(form).get("email");
  localStorage.setItem("tangTeaDeckEmail", email);
  const copy = getCopy(uiCopy);
  const blob = new Blob([copy.deckLines.join("\n")], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = copy.deckFileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
  form.reset();
  showToast(copy.deckToast);
});

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 20);
});

function initMotion() {
  if (!window.gsap) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  document.documentElement.classList.add("has-motion");
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out", duration: 0.85 });

  const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTimeline
    .fromTo(".hero .reveal:not(.hero-showcase)", { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, stagger: 0.11, duration: 0.9 })
    .fromTo(
      ".hero-showcase",
      { autoAlpha: 0, y: 52, rotationX: 6, transformOrigin: "50% 70%" },
      { autoAlpha: 1, y: 0, rotationX: 0, duration: 1 },
      "<0.18"
    );

  gsap.to(".hero-media img", {
    yPercent: 8,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  const revealTargets = gsap.utils.toArray(".reveal").filter((element) => !element.closest(".hero"));
  ScrollTrigger.batch(revealTargets, {
    start: "top 82%",
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 0.82,
        stagger: { each: 0.08, from: "start" },
        overwrite: true
      });
    }
  });

  gsap.utils.toArray("[data-parallax]").forEach((element) => {
    if (element.closest(".hero")) return;
    gsap.fromTo(
      element,
      { y: 28 },
      {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8
        }
      }
    );
  });

  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px)", () => {
    const track = document.querySelector(".ritual-track");
    const stage = document.querySelector(".ritual");
    if (!track || !stage) return undefined;

    const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
    const tween = gsap.to(track, {
      x: () => -getDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: stage,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        invalidateOnRefresh: true
      }
    });

    return () => tween.kill();
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
}

collectLanguageTargets();
applyLanguage(getInitialLanguage());
initMotion();
