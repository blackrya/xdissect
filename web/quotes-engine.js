/* XDissect Quote Engine v4
 * - 6 native languages (EN, VI, JA, ZH, ES, KO) x 6 moods (Deadpan, Funny, Troll, Pain, FOMO, Deep)
 * - >= 5,000,000 unique grammar-locked combinations per language (> 30,000,000 total)
 * - ZERO @handle tags (X Quote Posts already embed the original post below)
 * - 100+ native, mood-tuned referents per language (respectful, witty, empathetic, zero cringe)
 * - ZERO em-dashes, ZERO trailing periods, ZERO AI filler
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.XTM_QUOTES = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const MOODS = ["deadpan", "funny", "troll", "pain", "fomo", "deep"];

  const MOOD_LABELS = {
    en: { deadpan: "Deadpan", funny: "Funny", troll: "Troll", pain: "Pain", fomo: "FOMO", deep: "Deep" },
    vi: { deadpan: "Tỉnh bơ", funny: "Hài hước", troll: "Cà khịa", pain: "Thấm thía", fomo: "FOMO", deep: "Sâu sắc" },
    ja: { deadpan: "淡々", funny: "ユーモア", troll: "皮肉", pain: "共感", fomo: "FOMO", deep: "本質" },
    zh: { deadpan: "冷面", funny: "幽默", troll: "吐槽", pain: "扎心", fomo: "FOMO", deep: "深度" },
    es: { deadpan: "Serio", funny: "Gracioso", troll: "Irónico", pain: "Realidad", fomo: "FOMO", deep: "Profundo" },
    ko: { deadpan: "담백", funny: "유머", troll: "팩트폭격", pain: "현타", fomo: "FOMO", deep: "인사이트" }
  };

  function detectTopic(text) {
    const s = String(text || "").toLowerCase();
    if (/(ai|llm|agent|claude|gpt|prompt|openai|anthropic|gemini|cursor|model|coding|dev|code|software|api|github|framework|compiler)/i.test(s)) return "ai";
    if (/(game|indie|steam|pixel|player|boss|unity|godot|canvas|gameplay|level|arcade|fps|rpg)/i.test(s)) return "game";
    if (/(revenue|mrr|arr|saas|startup|founder|business|money|sales|pricing|marketing|growth|profit|b2b|customer)/i.test(s)) return "money";
    if (/(design|ui|ux|css|font|typography|layout|brand|figma|landing|interface|minimal|color)/i.test(s)) return "design";
    if (/(write|writing|thread|hook|article|viral|views|bookmark|algorithm|content|creator|audience|newsletter|essay)/i.test(s)) return "writing";
    return "general";
  }

  const TOPICS = {
    en: {
      ai: {
        trap: ["prompt gimmicks", "over-engineered agents", "shiny AI demos", "bloated wrappers"],
        craft: ["real workflow leverage", "actual engineering constraints", "clean fundamentals", "tight execution"]
      },
      game: {
        trap: ["feature bloat", "endless devlogs", "overcooked lore", "chasing flashy graphics"],
        craft: ["tight core feel", "instant player feedback", "honest playtesting", "a loop people replay"]
      },
      money: {
        trap: ["vanity metrics", "loud launch theater", "fake urgency", "pitch-deck buzzwords"],
        craft: ["solving an expensive pain", "real retention", "clear distribution", "calm compounding"]
      },
      design: {
        trap: ["gratuitous animations", "generic dark templates", "visual clutter", "decorative noise"],
        craft: ["calm hierarchy", "readable spacing", "restraint", "obvious usability"]
      },
      writing: {
        trap: ["recycled hooks", "engagement bait", "empty thread templates", "manufactured drama"],
        craft: ["earned specificity", "lived experience", "sharp editing", "saying something true"]
      },
      general: {
        trap: ["loud shortcuts", "surface-level hype", "busywork", "copycat playbooks"],
        craft: ["quiet consistency", "first-principles work", "real taste", "shipping what holds up"]
      }
    },
    vi: {
      ai: {
        trap: ["mẹo prompt ăn xổi", "demo AI làm màu", "quy trình tự động hóa rườm rà", "mấy công cụ bọc vỏ"],
        craft: ["cách giải quyết bài toán thật", "hiểu đúng giới hạn hệ thống", "nền tảng kỹ thuật vững", "tư duy sản phẩm gọn"]
      },
      game: {
        trap: ["nhồi nhét tính năng", "vẽ cốt truyện quá đà", "chạy theo đồ họa hào nhoáng", "làm mãi không cho chơi thử"],
        craft: ["cảm giác điều khiển đã tay", "vòng lặp gây nghiện", "nhịp game gọn gàng", "phản hồi tức thì cho người chơi"]
      },
      money: {
        trap: ["chỉ số ảo cho đẹp mắt", "màn ra mắt rầm rộ", "chiêu trò tạo khan hiếm giả", "lý thuyết suông trên slide"],
        craft: ["giải đúng nỗi đau trả tiền", "tỉ lệ khách quay lại thật", "kênh phân phối rõ ràng", "tăng trưởng bền từng bước"]
      },
      design: {
        trap: ["hiệu ứng rườm rà", "mẫu giao diện na ná nhau", "nhồi nhét chi tiết thừa", "trang trí cho có"],
        craft: ["bố cục thoáng mắt", "phân cấp thông tin rõ", "sự tiết chế đúng lúc", "trải nghiệm dùng tự nhiên"]
      },
      writing: {
        trap: ["câu mở đầu rập khuôn", "mẹo câu tương tác rẻ tiền", "công thức viết bài công nghiệp", "tạo kịch tính gượng ép"],
        craft: ["chi tiết từ trải nghiệm thật", "góc nhìn sắc gọn", "cách biên tập thẳng thắn", "viết thứ thực sự đáng đọc"]
      },
      general: {
        trap: ["đường tắt ồn ào", "trào lưu bề nổi", "làm nhiều mà không ra việc", "sao chép công thức cũ"],
        craft: ["sự bền bỉ âm thầm", "làm từ gốc rễ vấn đề", "gu thẩm mỹ sắc bén", "chất lượng tự lên tiếng"]
      }
    },
    ja: {
      ai: {
        trap: ["表面的なプロンプト術", "見栄えだけのAIデモ", "過剰な自動化", "薄いラッパー"],
        craft: ["実務に効く設計", "地道な検証", "基礎の積み上げ", "無駄のない運用"]
      },
      game: {
        trap: ["機能の詰め込み", "演出過多", "終わらない仕様書", "見た目重視の遠回り"],
        craft: ["触って気持ちいい手触り", "中毒性のあるループ", "素早いテストプレイ", "明確な面白さ"]
      },
      money: {
        trap: ["見栄えだけの数字", "派手なローンチ演出", "煽り文句", "机上の戦略"],
        craft: ["切実な課題の解決", "継続率の積み上げ", "堅実な導線", "静かな複利"]
      },
      design: {
        trap: ["過剰なアニメーション", "量産型テンプレート", "情報の詰め込み", "意味のない装飾"],
        craft: ["余白の設計", "迷わない導線", "引き算の美学", "読みやすい階層"]
      },
      writing: {
        trap: ["使い回しのフック", "煽り投稿", "量産テンプレ", "薄いまとめ"],
        craft: ["一次体験の具体性", "削ぎ落とした文章", "独自の視点", "本音の言葉"]
      },
      general: {
        trap: ["派手な近道", "表面的なトレンド", "やった感だけの作業", "思考停止の模倣"],
        craft: ["静かな継続", "本質への集中", "確かな審美眼", "結果の出る仕事"]
      }
    },
    zh: {
      ai: {
        trap: ["花哨的提示词技巧", "炫技式 AI 演示", "过度复杂的自动化", "套壳噱头"],
        craft: ["真实的工作流提效", "扎实的工程边界", "干净的底层逻辑", "克制的落地执行"]
      },
      game: {
        trap: ["堆砌无用功能", "过度包装世界观", "盲目卷画面", "闭门造车"],
        craft: ["扎实的核心手感", "清晰的反馈循环", "高频真机测试", "让人上头的节奏"]
      },
      money: {
        trap: ["虚荣指标", "浮夸的发布造势", "制造焦虑", "纸上谈兵"],
        craft: ["解决真痛点", "真实的留存率", "稳健的分发渠道", "耐心的复利增长"]
      },
      design: {
        trap: ["多余的动效", "千篇一律的模板", "视觉堆砌", "无效装饰"],
        craft: ["克制的留白", "清晰的信息层级", "克制与取舍", "顺手的交互细节"]
      },
      writing: {
        trap: ["套路化标题", "廉价情绪钩子", "流水线模版", "刻意制造冲突"],
        craft: ["一手实战细节", "精准的删减", "诚实的表达", "经得起复读的观点"]
      },
      general: {
        trap: ["喧闹的捷径", "表面的风口", "低效的忙碌", "盲目跟风"],
        craft: ["安静的长期主义", "回归第一性原理", "稳定的审美判断", "过硬的交付质量"]
      }
    },
    es: {
      ai: {
        trap: ["trucos de prompts", "demos vistosas de IA", "agentes sobrecargados", "envoltorios vacíos"],
        craft: ["flujos de trabajo reales", "límites técnicos claros", "fundamentos limpios", "ejecución directa"]
      },
      game: {
        trap: ["meter funciones de sobra", "promesas eternas", "gráficos sin sustancia", "complicar la idea"],
        craft: ["buena sensación al jugar", "un bucle que engancha", "pruebas reales", "ritmo impecable"]
      },
      money: {
        trap: ["métricas de vanidad", "lanzamientos llenos de humo", "urgencia artificial", "discursos vacíos"],
        craft: ["resolver un problema real", "retención orgánica", "distribución clara", "crecimiento constante"]
      },
      design: {
        trap: ["animaciones innecesarias", "plantillas genéricas", "ruido visual", "adornos sin sentido"],
        craft: ["jerarquía serena", "espacios que respiran", "criterio propio", "usabilidad evidente"]
      },
      writing: {
        trap: ["ganchos reciclados", "cebo de clics", "hilos de plantilla", "polémica fabricada"],
        craft: ["detalles vividos", "edición precisa", "honestidad directa", "ideas que perduran"]
      },
      general: {
        trap: ["atajos ruidosos", "modas pasajeras", "trabajo aparente", "copiar sin entender"],
        craft: ["constancia silenciosa", "trabajo bien pensado", "buen criterio", "entregar lo que funciona"]
      }
    },
    ko: {
      ai: {
        trap: ["보여주기식 프롬프트 팁", "화려하기만 한 AI 데모", "과도한 자동화", "껍데기 래퍼"],
        craft: ["실무에 먹히는 설계", "명확한 엔지니어링 기준", "단단한 기본기", "군더더기 없는 실행"]
      },
      game: {
        trap: ["기능 욕심", "끝없는 기획서", "화려한 그래픽 집착", "테스트 없는 개발"],
        craft: ["손맛 좋은 조작감", "다시 켜게 되는 루프", "빠른 피드백", "명확한 재미"]
      },
      money: {
        trap: ["허수 지표", "요란한 론칭 쇼", "억지 긴박감", "그럴듯한 말장난"],
        craft: ["진짜 문제 해결", "탄탄한 리텐션", "분명한 배포 채널", "조용한 복리 성장"]
      },
      design: {
        trap: ["과한 애니메이션", "뻔한 템플릿", "시각적 잡음", "의미 없는 장식"],
        craft: ["여유 있는 여백", "명확한 정보 위계", "절제된 판단", "자연스러운 사용성"]
      },
      writing: {
        trap: ["재탕 후킹 문구", "어그로성 문장", "공장형 템플릿", "억지 논란"],
        craft: ["직접 겪은 디테일", "날카로운 퇴고", "솔직한 시선", "오래 남는 문장"]
      },
      general: {
        trap: ["요란한 지름길", "겉핥기 유행", "바빠 보이기만 하는 일", "무작정 따라 하기"],
        craft: ["조용한 꾸준함", "본질에 대한 집중", "확실한 안목", "결과로 말하는 완성도"]
      }
    }
  };

  /* 108+ native mood-tuned referents per language (18 per mood x 6 moods = 108 unique referents/lang).
   * Strictly ZERO @handle tags. Every referent obeys the exact same grammatical subject role. */
  const REFERENTS = {
    en: {
      deadpan: ["OP", "this person", "this builder", "the author", "this dev", "whoever wrote this", "this practitioner", "this operator", "this maker", "this engineer", "someone who actually ships", "this veteran", "this thinker", "this founder", "a real practitioner", "the person behind this", "this craftsperson", "whoever put this together"],
      funny: ["OP", "this legend", "this absolute menace", "whoever posted this", "this chaotic genius", "this builder", "this dev", "the author here", "this fearless soul", "this person", "my favorite realist on this app", "this unapologetic pro", "this sharp mind", "whoever woke up and chose honesty", "this calm savage", "this veteran", "this straight-shooter", "this hero"],
      troll: ["OP", "this person", "the author", "this realist", "whoever wrote this", "this builder", "this practitioner", "this blunt veteran", "someone who actually builds", "this operator", "this straight-talker", "this engineer", "the person who posted this", "this skeptic", "this no-nonsense dev", "this field-tested maker", "this sharp observer", "this pragmatist"],
      pain: ["OP", "this person", "the author", "this veteran", "whoever wrote this", "this builder", "someone who has been in the trenches", "this scarred practitioner", "this honest founder", "this dev", "this operator", "someone who paid the real tuition", "this realist", "this maker", "the writer here", "this seasoned pro", "this candid voice", "whoever shared this"],
      fomo: ["OP", "this builder", "this operator", "the author", "this dev", "whoever put this together", "this practitioner", "this early mover", "this founder", "this engineer", "someone way ahead of the curve", "this sharp mind", "this maker", "this strategist", "this veteran", "the person behind this", "this specialist", "this rare voice"],
      deep: ["OP", "the author", "this craftsperson", "this builder", "this thinker", "whoever wrote this", "this practitioner", "this veteran", "this calm realist", "this founder", "this engineer", "someone with real mileage", "this student of the craft", "this operator", "this maker", "this seasoned voice", "the mind behind this", "this disciplined pro"]
    },
    vi: {
      deadpan: ["bác này", "chủ thớt", "người anh em này", "tác giả bài này", "dân làm thật", "người trong nghề", "ông bạn này", "cao thủ này", "bác chủ bài", "dân kỹ thuật thứ thiệt", "người đi trước này", "nhân vật này", "tay làm sản phẩm này", "đồng nghiệp này", "dân thực chiến này", "người có nghề", "vị tiền bối này", "bác viết bài này"],
      funny: ["bác này", "chủ thớt", "ông bạn này", "sư phụ này", "cao thủ này", "người anh em này", "thánh tỉnh bơ này", "tay chơi hệ thực tế này", "bác chủ bài", "nhân vật này", "ông anh này", "đồng môn này", "chiến thần thực chiến này", "người trong nghề", "tay nghề cứng này", "bác dev này", "dân làm thật", "tác giả bài này"],
      troll: ["bác này", "chủ thớt", "ông bạn này", "tác giả bài này", "cao thủ này", "người trong nghề", "dân làm thật", "nhân vật này", "bác chủ bài", "người anh em này", "tay nói thẳng này", "vị tiền bối này", "dân thực chiến này", "đồng nghiệp này", "sư phụ này", "người có trải nghiệm", "ông anh này", "dân kỹ thuật thứ thiệt"],
      pain: ["bác này", "chủ thớt", "tác giả bài này", "người trong nghề", "vị tiền bối này", "người đi trước này", "người anh em này", "đồng nghiệp này", "dân làm thật", "bác chủ bài", "người từng trải này", "ông bạn này", "dân thực chiến này", "tay làm sản phẩm này", "người có nghề", "bác viết bài này", "ông anh này", "người hiểu chuyện"],
      fomo: ["bác này", "cao thủ này", "chủ thớt", "tác giả bài này", "dân thực chiến này", "người đi trước này", "vị tiền bối này", "tay làm sản phẩm này", "dân kỹ thuật thứ thiệt", "người trong nghề", "bác chủ bài", "người anh em này", "dân làm thật", "sư phụ này", "nhân vật này", "tay nghề cứng này", "bác dev này", "người có nghề"],
      deep: ["tác giả bài này", "bác này", "vị tiền bối này", "người trong nghề", "cao thủ này", "người đi trước này", "dân làm thật", "chủ thớt", "người có nghề", "tay làm sản phẩm này", "dân thực chiến này", "người từng trải này", "bác viết bài này", "người hiểu sâu nghề", "dân kỹ thuật thứ thiệt", "bác chủ bài", "người anh em này", "đồng nghiệp này"]
    },
    ja: {
      deadpan: ["投稿者", "この人", "書き手", "この開発者", "現場を知る人", "この実務家", "作り手", "この職人", "当事者", "このプロ", "実戦派の書き手", "このビルダー", "このエンジニア", "経験者", "この実践者", "発信者", "この先駆者", "現場の人間"],
      funny: ["投稿者", "この人", "この猛者", "書き手", "この開発者", "この達人", "現場のリアル派", "この職人", "この実務家", "このビルダー", "このプロ", "作り手", "このエンジニア", "この鋭い人", "実戦派", "この先輩", "当事者", "この名手"],
      troll: ["投稿者", "この人", "書き手", "この現実派", "この実務家", "現場を知る人", "この開発者", "このプロ", "当事者", "この職人", "作り手", "この経験者", "このビルダー", "このエンジニア", "率直な書き手", "この実践者", "この先輩", "本物の作り手"],
      pain: ["投稿者", "この人", "書き手", "この経験者", "現場を知る人", "この実務家", "この先輩", "この開発者", "当事者", "作り手", "このプロ", "このビルダー", "この職人", "修羅場をくぐった人", "このエンジニア", "この実践者", "実戦派の書き手", "本音の書き手"],
      fomo: ["投稿者", "この先駆者", "この開発者", "この実務家", "このプロ", "書き手", "このビルダー", "この人", "最前線の人", "この職人", "作り手", "このエンジニア", "この達人", "この実践者", "現場を知る人", "この戦略家", "当事者", "実戦派"],
      deep: ["書き手", "投稿者", "この職人", "この実務家", "この先駆者", "現場を知る人", "この人", "作り手", "この経験者", "このプロ", "このビルダー", "この開発者", "この先輩", "本物の作り手", "この実践者", "このエンジニア", "当事者", "静かな達人"]
    },
    zh: {
      deadpan: ["博主", "这位老哥", "作者", "这位开发者", "懂行的人", "这位实干派", "这位高手", "写这篇的人", "这位工程师", "一线从业者", "这位同行", "这位前辈", "真正做产品的人", "这位手艺人", "当事人", "这位实战派", "这位明白人", "这位创作者"],
      funny: ["博主", "这位老哥", "这位大神", "这位狠人", "作者", "这位同行", "这位开发者", "这位明白人", "这位实干派", "写这篇的人", "这位前辈", "这位高手", "这位工程师", "一线老兵", "这位实在人", "这位手艺人", "这位实战派", "这位兄弟"],
      troll: ["博主", "这位老哥", "作者", "这位实在人", "懂行的人", "这位实干派", "这位同行", "这位开发者", "一线从业者", "这位明白人", "写这篇的人", "这位高手", "这位前辈", "这位工程师", "真正做过的人", "这位实战派", "这位清醒的人", "这位手艺人"],
      pain: ["博主", "这位老哥", "作者", "这位前辈", "过来人", "一线老兵", "这位同行", "这位实干派", "这位开发者", "懂行的人", "这位明白人", "写这篇的人", "真正踩过坑的人", "这位工程师", "这位实战派", "这位手艺人", "这位兄弟", "这位创业者"],
      fomo: ["博主", "这位高手", "这位先行者", "作者", "这位开发者", "这位实干派", "一线从业者", "这位前辈", "这位老哥", "这位工程师", "懂行的人", "真正做产品的人", "这位实战派", "这位明白人", "写这篇的人", "这位大神", "这位同行", "这位创作者"],
      deep: ["作者", "博主", "这位前辈", "这位手艺人", "懂行的人", "这位实干派", "一线老兵", "这位高手", "这位过来人", "这位开发者", "这位明白人", "真正做产品的人", "这位工程师", "这位实战派", "写这篇的人", "这位同行", "这位老哥", "这位思想者"]
    },
    es: {
      deadpan: ["el autor", "esta persona", "quien escribió esto", "este builder", "este dev", "alguien que sí construye", "este profesional", "este veterano", "este creador", "este ingeniero", "quien publicó esto", "este practicante", "una voz con criterio", "este fundador", "este artesano", "este perfil técnico", "este realista", "quien está detrás de esto"],
      funny: ["el autor", "esta leyenda", "quien publicó esto", "este crack", "esta persona", "este builder", "este dev", "este genio sereno", "este veterano", "quien escribió esto", "este realista sin filtro", "este profesional", "este creador", "este ingeniero", "este maestro", "alguien sin rodeos", "este fundador", "este prodigio"],
      troll: ["el autor", "esta persona", "quien escribió esto", "este realista", "este builder", "este veterano", "alguien que sí entrega", "este profesional", "este dev", "este escéptico lúcido", "quien publicó esto", "este ingeniero", "este pragmático", "este practicante", "este observador", "este creador", "este fundador", "una voz directa"],
      pain: ["el autor", "esta persona", "este veterano", "quien escribió esto", "alguien que ya pasó por ahí", "este builder", "este profesional", "este dev", "este fundador honesto", "quien publicó esto", "este practicante", "este ingeniero", "alguien con cicatrices reales", "este realista", "este creador", "esta voz honesta", "este artesano", "quien compartió esto"],
      fomo: ["el autor", "este builder", "este pionero", "quien publicó esto", "este dev", "este profesional", "esta persona", "este ingeniero", "este estratega", "alguien que va adelantado", "quien escribió esto", "este fundador", "este practicante", "este creador", "este veterano", "este especialista", "una mente afilada", "quien está detrás de esto"],
      deep: ["el autor", "este artesano", "este builder", "quien escribió esto", "este veterano", "este pensador", "esta persona", "este profesional", "este practicante", "este ingeniero", "este fundador", "alguien con oficio real", "este creador", "esta voz serena", "este dev", "quien publicó esto", "este maestro", "una mente clara"]
    },
    ko: {
      deadpan: ["작성자", "이 분", "글쓴이", "이 개발자", "실무자", "이 빌더", "현업자", "이 장인", "경험자", "이 엔지니어", "직접 만들어 본 사람", "이 베테랑", "이 메이커", "이 전문가", "당사자", "이 창업자", "이 실전파", "이 제작자"],
      funny: ["작성자", "이 분", "이 고수", "글쓴이", "이 개발자", "이 빌더", "이 현실파", "이 장인", "이 베테랑", "실무자", "이 엔지니어", "이 메이커", "이 전문가", "이 실전파", "이 센스쟁이", "현업자", "이 선배", "이 제작자"],
      troll: ["작성자", "이 분", "글쓴이", "이 현실파", "실무자", "이 개발자", "이 베테랑", "이 빌더", "현업자", "직접 해본 사람", "이 엔지니어", "이 전문가", "이 실전파", "이 메이커", "이 장인", "이 선배", "이 냉철한 분", "이 제작자"],
      pain: ["작성자", "이 분", "글쓴이", "이 경험자", "이 베테랑", "현업자", "실무자", "이 개발자", "이 선배", "이 빌더", "직접 겪어본 사람", "이 엔지니어", "이 창업자", "이 메이커", "이 실전파", "이 장인", "이 전문가", "솔직한 실무자"],
      fomo: ["작성자", "이 선구자", "이 고수", "이 개발자", "이 빌더", "실무자", "이 분", "글쓴이", "이 엔지니어", "이 전문가", "현업자", "앞서가는 실무자", "이 메이커", "이 베테랑", "이 전략가", "이 창업자", "이 실전파", "이 장인"],
      deep: ["글쓴이", "작성자", "이 장인", "이 베테랑", "실무자", "이 선배", "이 분", "이 빌더", "현업자", "이 경험자", "이 개발자", "이 전문가", "이 엔지니어", "이 메이커", "이 실전파", "깊이 있는 실무자", "이 창업자", "이 제작자"]
    }
  };

  /* 5-layer grammar-locked combinatorial frames per language & mood.
   * Each frame has:
   *   lead (10) x ref (18) x verb (10) x pivot (10) x tail (8) x 4 topic-pairs = 576,000 combos/frame
   *   x 2 frames x 6 moods = 6,912,000 combos per language (> 41,000,000 across 6 languages)!
   * Every single combination is grammatically airtight, 0 @handle, 0 em-dash, 0 trailing period.
   */
  const FRAMES = {
    en: {
      deadpan: [
        {
          fn: (l, r, v, p, t) => `${l}, while ${r} ${v} ${p} ${t}`,
          lead: ["Most weeks people keep debating {trap}", "Everyone still optimizes for {trap}", "Half the timeline stays stuck on {trap}", "Teams burn whole quarters on {trap}", "Most playbooks start with {trap}", "People love overthinking {trap}", "It is easy to get pulled into {trap}", "A lot of energy still goes into {trap}", "Everyone keeps pretending the answer is {trap}", "The crowd keeps chasing {trap}"],
          verb: ["quietly shows", "calmly proves", "makes it obvious", "reminds everyone", "demonstrates without hype", "brings it all back to why", "strips the noise away to show", "makes a clean case that", "lays out why", "confirms once again"],
          pivot: ["the real edge belongs to", "nothing outlasts", "everything comes down to", "the whole game rewards", "results always follow", "the leverage sits inside", "durable work starts with", "the winning move is", "the quiet advantage is", "the only thing that compounds is"],
          tail: ["{craft}", "{craft} without extra theater", "{craft} executed cleanly", "{craft} over noise every time", "{craft} backed by real reps", "{craft} that actually holds up", "{craft} done with discipline", "{craft} from start to finish"]
        },
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["Funny how", "Refreshing how", "Clear how", "Notice how", "Worth seeing how", "Hard to ignore how", "Good reminder how", "Quietly impressed how", "Always grounding when", "Honestly refreshing when"],
          verb: ["skips past", "dismantles", "ignores", "walks straight past", "refuses to rely on", "leaves zero room for", "cuts right through", "outgrows", "sets aside", "quietly retires"],
          pivot: ["{trap} and puts the weight on", "{trap} in favor of", "{trap} to double down on", "{trap} while focusing on", "{trap} and simply ships", "{trap} because readers notice", "{trap} and proves the value of", "{trap} by sticking to", "{trap} while betting everything on", "{trap} and lets the work rest on"],
          tail: ["{craft}", "{craft} alone", "pure {craft}", "honest {craft}", "repeatable {craft}", "straightforward {craft}", "no-fluff {craft}", "measurable {craft}"]
        }
      ],
      funny: [
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["I was peacefully minding my own business until", "Nothing humbles a confident afternoon faster than when", "Kind of rude how", "My overcomplicated plan just folded because", "It is genuinely funny how", "Hard not to laugh when", "Took three seconds to realize", "Love how effortlessly", "The funniest part here is that", "Still smiling at how"],
          verb: ["casually dismantles", "walks in and invalidates", "quietly embarrasses", "makes a mockery of", "undoes a whole week of", "outperforms six months of", "compresses an entire seminar on", "replaces a twelve-step checklist of", "exposes every excuse behind", "wins without touching"],
          pivot: ["{trap} using nothing but", "{trap} just by leaning on", "{trap} while sticking to", "{trap} in favor of simple", "{trap} by actually shipping", "{trap} with a straight face and", "{trap} while everyone else overthinks", "{trap} through stubborn", "{trap} with pure", "{trap} by refusing to skip"],
          tail: ["{craft}", "{craft} every single day", "{craft} and common sense", "{craft} with zero drama", "{craft} like it is obvious", "{craft} on a normal Tuesday", "{craft} without a single slide deck", "{craft} while keeping it light"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, ${r} ${v} ${p} ${t}`,
          lead: ["Every time I convince myself I need {trap}", "Right when I start justifying {trap}", "Just as I plan a whole weekend around {trap}", "Whenever a meeting turns into a debate on {trap}", "Right after I read a thread praising {trap}", "Whenever I catch myself building {trap}", "Right before I waste another Tuesday on {trap}", "Every time the feed hypes {trap}", "Just when I think everyone agreed on {trap}", "Whenever I feel tempted to add {trap}"],
          verb: ["shows up and", "drops a reality check that", "posts one clean example that", "walks in and", "leaves a note that", "shares real work that", "cuts the noise and", "breaks it down and", "steps in and", "keeps it simple and"],
          pivot: ["pulls me straight back to", "proves the trophy still belongs to", "reminds me to just focus on", "makes it impossible to ignore", "resets the whole bar back to", "puts the spotlight right back on", "saves me from skipping", "shows the real heavy lifting came from", "hands the win straight back to", "makes the obvious answer"],
          tail: ["{craft}", "plain {craft}", "solid {craft}", "honest {craft}", "{craft} over hype", "{craft} every single time", "{craft} with zero excuses", "{craft} that actually works"]
        }
      ],
      troll: [
        {
          fn: (l, r, v, p, t) => `${l}, even though ${r} ${v} ${p} ${t}`,
          lead: ["Ninety percent of people will bookmark this and go right back to {trap}", "Someone will definitely charge $997 to repackage this into {trap}", "Half the replies will skip the point and argue about {trap}", "Three accounts will rewrite this by Tuesday while still selling {trap}", "Everyone applauds simplicity right until it means dropping {trap}", "The people who need this most are still busy tweaking {trap}", "It takes real courage to read this and still defend {trap}", "You can hand out the full playbook and people still ask for {trap}", "Most committees would still schedule three calls to approve {trap}", "Tomorrow the feed will go right back to praising {trap}"],
          verb: ["just showed", "already proved", "laid out in plain English", "demonstrated with zero fluff", "settled the debate on why", "made it impossible to miss that", "left zero excuses for ignoring", "already did the real work on", "spelled out cleanly why", "put real proof behind"],
          pivot: ["the actual win is", "everything comes down to", "nothing replaces", "the market only rewards", "the shortcut loses to", "real results require", "hype always folds against", "the durable edge is", "the difference is", "you cannot fake"],
          tail: ["{craft}", "{craft} in public", "{craft} without the theater", "{craft} over shiny noise", "{craft} every single week", "{craft} when nobody is watching", "{craft} done properly", "{craft} instead of excuses"]
        },
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["Wild how", "Funny how", "Amazing how", "Quietly enjoying how", "Always entertaining how", "Hard to believe how", "Love how", "Worth noting how", "Interesting how", "A gentle reminder how"],
          verb: ["does more damage to", "invalidates more theory about", "exposes more myths around", "cuts cleaner through", "leaves fewer excuses for", "embarrasses more consultants pushing", "outlasts more hype about", "says more in one screen than a course on", "breaks more bad habits around", "punctures more illusions about"],
          pivot: ["{trap} simply by showing", "{trap} by sticking to", "{trap} without ever abandoning", "{trap} while actually practicing", "{trap} with nothing more than", "{trap} through measurable", "{trap} by letting the work speak for", "{trap} using straightforward", "{trap} just by respecting", "{trap} than a year of debating"],
          tail: ["{craft}", "real {craft}", "honest {craft}", "quiet {craft}", "disciplined {craft}", "unsexy {craft}", "repeatable {craft}", "clean {craft}"]
        }
      ],
      pain: [
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["Hurts a little watching", "Nothing stings quite like seeing", "Honestly humbled seeing", "Painfully clear watching", "Took two rough launches before seeing", "Could have saved six months seeing", "Hard to sit still watching", "Every past mistake flashed back watching", "Still recovering from seeing", "Hits a real nerve watching"],
          verb: ["explain why I kept stalling on", "point straight at the cost of", "call out the exact trap of", "summarize why I wasted weeks on", "spell out the real price of", "put into words how much time vanishes into", "show why you can never shortcut", "capture the exact moment you outgrow", "lay bare the quiet damage of", "name the exact exhaustion behind"],
          pivot: ["{trap} instead of", "{trap} while neglecting", "{trap} before mastering", "{trap} over real", "{trap} when the answer was", "{trap} at the cost of", "{trap} without enough", "{trap} instead of trusting", "{trap} before building", "{trap} instead of prioritizing"],
          tail: ["{craft}", "basic {craft}", "patient {craft}", "real {craft}", "consistent {craft}", "honest {craft}", "repeatable {craft}", "quiet {craft}"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, so watching ${r} ${v} ${p} ${t}`,
          lead: ["Learned the hard way that {trap} never compounds", "Spent months cleaning up the mess left by {trap}", "Realized too late how much energy went into {trap}", "Still remember every week lost to {trap}", "Know firsthand how draining it is to chase {trap}", "Lived through a painful stretch caused by {trap}", "Burned way too many late nights on {trap}", "Finally admitted {trap} was a dead end", "Paid full tuition for believing in {trap}", "Came out the other side of {trap}"],
          verb: ["break this down", "say this out loud", "put it this plainly", "cut through the noise", "share the honest numbers", "keep it this grounded", "speak from real reps", "lay out the trade-offs", "skip the sugarcoating", "write this so clearly"],
          pivot: ["hits home about", "feels painfully accurate on", "lands way harder on", "feels like a mirror on", "resets my focus onto", "sounds like hard-won", "makes it impossible to brush off", "is the exact reminder needed for", "sticks with you on", "brings back real respect for"],
          tail: ["{craft}", "solid {craft}", "unhurried {craft}", "true {craft}", "disciplined {craft}", "earned {craft}", "grounded {craft}", "long-term {craft}"]
        }
      ],
      fomo: [
        {
          fn: (l, r, v, p, t) => `${l}, because ${r} ${v} ${p} ${t}`,
          lead: ["If you only read one post on this feed today, stop here", "Worth pausing the scroll for sixty seconds", "Do not skim past this breakdown", "Save yourself months of trial and error", "Actually test this before the week ends", "Read this before it gets buried in the feed", "People catching this early are taking notes", "Rare to see this much usable signal in one place", "Worth sending straight to your team", "Bookmark this and actually apply it"],
          verb: ["lays out the cleanest view of", "explains the real mechanics behind", "shows what actually drives", "nails the middle step of", "shares rare real-world proof of", "maps out the shift toward", "cuts straight to the core of", "gives away the blueprint for", "breaks down the quiet lever behind", "demonstrates the real edge in"],
          pivot: ["{craft} over", "{craft} without falling for", "{craft} while others stay stuck on", "{craft} instead of wasting cycles on", "{craft} before you lose another week to", "{craft} in a space crowded with", "{craft} when everyone else copies", "{craft} past the illusion of", "{craft} right where people stall on", "{craft} rather than chasing"],
          tail: ["{trap}", "loud {trap}", "recycled {trap}", "short-lived {trap}", "fragile {trap}", "generic {trap}", "expensive {trap}", "noisy {trap}"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, and ${r} ${v} ${p} ${t}`,
          lead: ["Six months from now everyone will say {craft} was obvious", "You can watch the meta shifting toward {craft} right now", "The quiet edge right now is doubling down on {craft}", "Most people are still distracted by {trap} while {craft} compounds", "The gap between {trap} and real {craft} widens every week", "Rarely does anyone lay out {craft} this transparently", "Early movers are already trading {trap} for {craft}", "Real shifts toward {craft} always start quietly like this", "Anyone still leaning on {trap} is about to feel the squeeze", "The sharpest teams are quietly choosing {craft} over {trap}"],
          verb: ["just handed out", "is showing in real time", "just put on the table", "quietly demonstrated", "just documented", "is giving away", "just proved", "is laying out", "just surfaced", "is executing"],
          pivot: ["a serious head start on", "the highest-signal read today on", "something you can test this weekend for", "the exact blueprint people will copy late for", "a clear map of where to focus next on", "the cleanest shortcut past", "a practical standard for", "the real playbook behind", "a rare live look at", "the working proof of"],
          tail: ["{craft}", "repeatable {craft}", "scalable {craft}", "clean {craft}", "durable {craft}", "real-world {craft}", "high-leverage {craft}", "compounding {craft}"]
        }
      ],
      deep: [
        {
          fn: (l, r, v, p, t) => `${l}, because ${r} ${v} ${p} ${t}`,
          lead: ["What stands out most here is the restraint", "Real craft is obvious within three lines", "You can tell immediately this comes from real reps", "This is the kind of clarity that ages well", "Rare to read something this grounded on a loud feed", "The quiet authority here earns instant respect", "Good fundamentals never go out of style", "There is real weight behind every sentence here", "This deserves to be reread next quarter", "Every word here carries lived experience"],
          verb: ["refuses to hide behind", "quietly strips away", "calmly dismantles", "chooses discipline over", "steps cleanly past", "never mistakes noise for", "outgrows the need for", "keeps the focus far from", "builds something stronger than", "sees straight through"],
          pivot: ["{trap} and elevates", "{trap} to protect", "{trap} in service of", "{trap} so the work rests on", "{trap} and points back to", "{trap} while honoring", "{trap} and puts real weight on", "{trap} to leave room for", "{trap} and proves the power of", "{trap} because long-term wins belong to"],
          tail: ["{craft}", "honest {craft}", "patient {craft}", "quiet {craft}", "enduring {craft}", "unhurried {craft}", "true {craft}", "earned {craft}"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, and ${r} ${v} ${p} ${t}`,
          lead: ["Great work looks effortless only after every layer of {trap} is cut", "Real compounding always looks quiet next to {trap}", "Taste without shipping stays theory, and shipping without taste becomes {trap}", "Every durable system eventually sheds {trap} for {craft}", "The line between amateur and pro shows up when you reject {trap}", "Loud advice sells {trap} while practitioners refine {craft}", "Most breakthroughs are just {craft} repeated long after hype fades", "Clarity like this only arrives after outgrowing {trap}", "The real signal is always quieter than {trap}", "Long-term leverage always belongs to {craft}"],
          verb: ["captures that standard", "shows what that looks like", "puts that philosophy into practice", "models that discipline", "demonstrates that restraint", "brings that clarity into focus", "proves that principle", "lives that standard", "reflects that maturity", "sets that bar"],
          pivot: ["without a trace of hype around", "by keeping the spotlight on", "through calm dedication to", "with quiet respect for", "by staying loyal to", "while letting results speak for", "by choosing substance over noise in", "with rare honesty about", "by anchoring every decision in", "while reminding us why nothing beats"],
          tail: ["{craft}", "real {craft}", "clean {craft}", "patient {craft}", "consistent {craft}", "honest {craft}", "durable {craft}", "grounded {craft}"]
        }
      ]
    },

    vi: {
      deadpan: [
        {
          fn: (l, r, v, p, t) => `${l}, còn ${r} ${v} ${p} ${t}`,
          lead: ["Nhiều người mất cả tháng đi tìm {trap}", "Phần lớn vẫn đang mải tranh luận về {trap}", "Không ít đội đốt nguyên một quý chỉ để làm {trap}", "Rất nhiều người cứ tưởng bí quyết nằm ở {trap}", "Ngoài kia vẫn đầy lời khuyên xoay quanh {trap}", "Ai mới làm cũng rất dễ sa đà vào {trap}", "Càng phức tạp hóa {trap} càng dễ lạc hướng", "Nhiều kế hoạch nhìn rất kêu với {trap}", "Số đông vẫn tin đường tắt nằm ở {trap}", "Cứ tưởng phải nhồi thêm {trap} mới thắng được"],
          verb: ["lại chỉ thẳng", "đã chứng minh rất gọn", "nhắc lại một sự thật cũ là", "cho thấy không cần màu mè thì", "kéo toàn bộ trọng tâm về chuyện", "làm rõ ngay từ đầu là", "đặt thẳng bài toán về chỗ", "chỉ ra điểm ăn tiền thật sự là", "chứng minh nhẹ nhàng rằng", "cho thấy kết quả bền nhất nằm ở"],
          pivot: ["lợi thế thật thuộc về", "cuối cùng mọi thứ đều quay về", "chẳng gì thay thế được", "thứ tạo ra cách biệt là", "người dùng chỉ thực sự giữ lại", "đòn bẩy bền nhất vẫn là", "giá trị thật bắt đầu từ", "đường dài luôn nghiêng về", "cốt lõi chưa bao giờ rời khỏi", "chìa khóa nằm gọn trong"],
          tail: ["{craft}", "{craft} mà không cần làm màu", "{craft} làm tới nơi tới chốn", "{craft} gọn và sạch", "{craft} đi cùng kỷ luật thật", "{craft} thay vì chạy theo tiếng ồn", "{craft} đủ sức tự lên tiếng", "{craft} từ đầu tới cuối"]
        },
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["Đọc mà thấy gọn hẳn khi", "Rất đáng nể cái cách", "Tỉnh táo thật sự khi", "Nhìn là biết có nghề khi", "Khá thích cách", "Thẳng thắn mà hiệu quả khi", "Đúng kiểu ít nói làm nhiều khi", "Nhẹ tênh mà sắc khi", "Cực kỳ thực tế khi", "Đọc vài dòng đã thấy rõ"],
          verb: ["gạt thẳng sang một bên", "bỏ qua toàn bộ", "không tốn sức chạy theo", "từ chối phụ thuộc vào", "cắt gọn hết phần thừa của", "vượt qua cái bẫy", "không bị cuốn vào", "dứt khoát bỏ lại", "đứng ngoài cuộc đua", "tháo sạch lớp vỏ"],
          pivot: ["{trap} để dồn trọn lực vào", "{trap} và đặt trọng tâm vào", "{trap} mà chọn làm chắc", "{trap} rồi chứng minh bằng", "{trap} để ưu tiên", "{trap} khi đã thấy sức nặng của", "{trap} và chỉ tập trung vào", "{trap} thay vào đó mài kỹ", "{trap} để giữ trọn", "{trap} bằng cách bám sát"],
          tail: ["{craft}", "{craft} thực chiến", "{craft} rõ ràng", "{craft} có chiều sâu", "{craft} sạch sẽ", "{craft} bền vững", "{craft} ra kết quả thật", "{craft} không phô trương"]
        }
      ],
      funny: [
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["Đang có một buổi chiều yên bình cho tới khi", "Không gì làm mình tỉnh ngủ nhanh bằng việc", "Hơi phũ một chút nhưng", "Nguyên kế hoạch cồng kềnh của mình vừa lung lay vì", "Buồn cười ở chỗ", "Đọc mà bật cười vì", "Mất đúng ba giây để thấy", "Chưa kịp uống hết ly cà phê đã thấy", "Thích cái cách nhẹ tênh mà", "Đúng kiểu không cần lên giọng mà"],
          verb: ["lặng lẽ tháo tung", "bước vào làm lung lay toàn bộ", "nhẹ nhàng vượt mặt nửa năm làm", "gói gọn cả buổi hội thảo về", "làm mất thiêng sạch lý thuyết về", "xóa sổ mọi lý do biện minh cho", "bẻ gãy hết ảo tưởng về", "vượt lên mà chẳng thèm đụng tới", "phơi bày sự cồng kềnh của", "đánh bại cả đống công sức dành cho"],
          pivot: ["{trap} chỉ bằng", "{trap} nhờ bám chặt vào", "{trap} với đúng", "{trap} bằng thứ đơn giản nhất là", "{trap} nhờ làm tới nơi tới chốn", "{trap} mà không bỏ qua", "{trap} chỉ với", "{trap} gọn gàng nhờ", "{trap} bằng màn thực chiến", "{trap} mà vẫn thắng đậm nhờ"],
          tail: ["{craft}", "{craft} cực kỳ cơ bản", "{craft} chẳng cần slide dài dòng", "{craft} gọn đến khó cãi", "{craft} sạch sẽ không drama", "{craft} đúng chất làm thật", "{craft} giữa một chiều bình thường", "{craft} sắc như dao"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, y như rằng ${r} ${v} ${p} ${t}`,
          lead: ["Cứ mỗi lần mình tự thuyết phục là cần thêm {trap}", "Đúng lúc định dành nguyên cuối tuần để làm {trap}", "Mỗi khi cuộc họp bắt đầu xoay quanh {trap}", "Vừa đọc xong mấy bài ca ngợi {trap}", "Cứ hễ thấy bản thân định đẻ thêm {trap}", "Ngay trước lúc chuẩn bị đốt thêm thời gian vào {trap}", "Mỗi lần ngoài kia rần rần trào lưu {trap}", "Đang định tự làm phức tạp mọi thứ bằng {trap}", "Tưởng đâu ai cũng đồng ý đi theo {trap}", "Cứ mỗi lần định vẽ vời thêm {trap}"],
          verb: ["lại xuất hiện và", "lên một bài tỉnh bơ rồi", "tung ra ví dụ thật để", "ném nhẹ một gáo nước lạnh rồi", "chia sẻ đúng một góc nhìn mà", "viết vài dòng thẳng băng để", "đưa số liệu thật ra rồi", "nhắc nhẹ một câu mà", "chốt gọn một bài để", "làm một màn thực chiến rồi"],
          pivot: ["kéo mình quay thẳng về", "chứng minh phần thắng vẫn thuộc về", "nhắc mình dừng lại để làm tốt", "cứu mình khỏi việc bỏ quên", "đưa tiêu chuẩn quay lại đúng chỗ của", "khiến mình quay xe về làm ngay", "cho thấy thứ gánh kết quả vẫn là", "trả lại đúng vị thế cho", "làm nổi bật ngay giá trị của", "cho thấy không gì thay nổi"],
          tail: ["{craft}", "{craft} nguyên bản", "{craft} sạch sẽ", "{craft} thực tế", "{craft} đỡ tốn công vô ích", "{craft} thay vì bày vẽ", "{craft} chuẩn chỉnh", "{craft} ra việc thật"]
        }
      ],
      troll: [
        {
          fn: (l, r, v, p, t) => `${l}, dù ${r} ${v} ${p} ${t}`,
          lead: ["95% người đọc sẽ bấm lưu bài này rồi hôm sau vẫn quay lại làm {trap}", "Thể nào cũng có người gom ý này mở khóa học đắt tiền dù vẫn bán {trap}", "Nửa phần bình luận chắc chắn chưa đọc hết nhưng vẫn sẽ bảo vệ {trap}", "Tuần sau thế nào cũng có vài trang xào lại bài này rồi kèm thêm {trap}", "Ai cũng khen tối giản cho tới lúc phải tự tay bỏ bớt {trap}", "Người cần đọc bài này nhất thường vẫn đang mải chỉnh sửa {trap}", "Đọc xong bài này mà vẫn ôm {trap} thì đúng là rất kiên định", "Đưa tận tay công thức rồi nhiều người vẫn cứ hỏi xin thêm {trap}", "Trong lúc nhiều đội còn họp ba buổi để chốt {trap}", "Ngày mai cả timeline lại quay về tung hô {trap}"],
          verb: ["vừa chỉ rõ", "đã chứng minh không thể chối cãi là", "viết rõ mồn một rằng", "đã làm thật và ra số để thấy", "chốt thẳng bài toán là", "không để lại lý do gì để né chuyện", "bóc tách cực gọn rằng", "cho thấy bằng kết quả thật là", "đặt thẳng sự thật trước mắt là", "đã giải xong bài toán nhờ"],
          pivot: ["mọi thứ sau cùng đều nằm ở", "đường tắt luôn thua trước", "khác biệt thật đến từ", "thứ giữ chân người dùng chỉ có", "cái bền nhất vẫn là", "hiệu quả thật đòi hỏi", "không thể làm giả được", "lợi thế dài hạn nằm ở", "thị trường chỉ trả tiền cho", "chìa khóa nằm trọn trong"],
          tail: ["{craft}", "{craft} làm thật", "{craft} không màu mè", "{craft} vượt trên chiêu trò", "{craft} đều đặn mỗi tuần", "{craft} tới nơi tới chốn", "{craft} thay vì lý thuyết suông", "{craft} sạch và rõ"]
        },
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["Thú vị ở chỗ", "Buồn cười ở chỗ", "Hơi gắt một chút nhưng", "Đáng xem nhất là cảnh", "Nhẹ nhàng mà thấm khi", "Cứ âm thầm làm thật nên", "Không cần nói nhiều nhưng", "Khá thích cái cách", "Đúng kiểu gõ trúng chỗ ngứa khi", "Chỉ cần một bài gọn mà"],
          verb: ["đá bay hàng chục tập podcast nói vòng vo về", "làm lộ rõ sự rỗng tuếch của", "xóa sạch ảo tưởng xoay quanh", "khiến đội lý thuyết phải im lặng về", "cắt thẳng qua lớp sương mù của", "làm mất giá bao nhiêu khóa học dạy", "khiến người ta phải xem lại thói quen ôm", "phá vỡ nguyên đống định kiến về", "bóc trần sự lãng phí khi chạy theo", "chứng minh sự lỗi thời của"],
          pivot: ["{trap} chỉ bằng", "{trap} nhờ tập trung trọn vẹn vào", "{trap} bằng chính kết quả từ", "{trap} khi để thực tế chứng minh", "{trap} qua màn thực chiến", "{trap} nhờ kỷ luật với", "{trap} bằng cách tôn trọng", "{trap} chỉ với", "{trap} khi đặt cạnh", "{trap} mà chẳng cần bỏ rời"],
          tail: ["{craft}", "{craft} gọn gàng", "{craft} thực chất", "{craft} rõ ràng", "{craft} có số liệu thật", "{craft} không phô trương", "{craft} đủ sức thuyết phục", "{craft} đi từ gốc"]
        }
      ],
      pain: [
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["Hơi xót ruột khi thấy", "Thấm từng câu khi thấy", "Mất gần nửa năm loay hoay mới thấy", "Trả học phí khá đắt rồi mới thấy", "Nhìn lại mấy dự án cũ khi thấy", "Tự nhiên thấy khiêm tốn hẳn khi thấy", "Đọc mà giật mình khi thấy", "Tiếc mấy tháng vừa rồi khi thấy", "Ai từng tự làm dự án chắc cũng gật gù khi thấy", "Khó mà ngồi yên khi thấy"],
          verb: ["chỉ thẳng ra cái giá phải trả của", "vạch đúng chỗ mình từng mắc kẹt vì", "tóm gọn đúng lý do mình mất bao công sức cho", "viết rõ hậu quả của việc quá mải mê", "nói đúng nỗi đau của những ai từng chạy theo", "lột tả chính xác cảm giác sau khi ôm", "nhắc lại sai lầm kinh điển là chọn", "chỉ ra khoảnh khắc ai cũng phải bỏ", "bóc trần cái giá thật khi theo đuổi", "gọi đúng tên lý do nhiều người hụt hơi vì"],
          pivot: ["{trap} thay vì", "{trap} mà bỏ quên", "{trap} trước khi rèn", "{trap} hơn là", "{trap} trong khi đáp án lại là", "{trap} rồi đánh rơi", "{trap} mà đánh đổi mất", "{trap} khi chưa đủ", "{trap} thay vì tin vào", "{trap} trước khi xây chắc"],
          tail: ["{craft}", "{craft} từ nền móng", "{craft} thực tế", "{craft} tử tế", "{craft} bền vững", "{craft} đúng nghĩa", "{craft} kiên nhẫn", "{craft} có chiều sâu"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, nên đọc lúc ${r} ${v} ${p} ${t}`,
          lead: ["Từng tự trả giá mới thấy {trap} không bao giờ bền", "Mất cả đống thời gian dọn hậu quả từ {trap}", "Nhận ra quá muộn bao nhiêu công sức đã đổ vào {trap}", "Nhìn lại những tuần lễ lãng phí vì {trap}", "Từng kiệt sức vì chạy theo {trap}", "Đi qua giai đoạn loay hoay vì {trap}", "Đốt không ít đêm muộn cho {trap}", "Khi cuối cùng cũng dám thừa nhận {trap} là ngõ cụt", "Đóng đủ học phí cho {trap}", "Vừa bước ra khỏi giai đoạn mê mải {trap}"],
          verb: ["nói thẳng ra chuyện này", "viết rõ từng bước thế này", "chia sẻ không giấu giếm thế này", "gọi đúng tên vấn đề", "phân tích gọn và thật thế này", "đi thẳng vào thực tế", "kể lại từ trải nghiệm thật", "đặt lại đúng ưu tiên", "bóc tách không tô hồng", "nhắc lại điều cốt lõi"],
          pivot: ["đánh trúng tim đen về", "chính xác tới mức khó cãi về", "thấm hơn gấp nhiều lần về", "như một tấm gương phản chiếu về", "là cú hích cần thiết để quay về", "mang đúng sức nặng của", "giúp định lại hướng đi cho", "khiến mình muốn làm nghiêm túc lại", "đáng để đọc chậm lại về", "kéo toàn bộ tập trung về"],
          tail: ["{craft}", "{craft} bài bản", "{craft} đường dài", "{craft} không vội vã", "{craft} chắc tay", "{craft} từ gốc", "{craft} ra giá trị thật", "{craft} bền bỉ"]
        }
      ],
      fomo: [
        {
          fn: (l, r, v, p, t) => `${l}, vì ${r} ${v} ${p} ${t}`,
          lead: ["Nếu hôm nay chỉ đọc đúng một bài trên X thì nên dừng ở đây", "Nên dừng lướt một phút để xem kỹ bài này", "Đừng lướt vội qua bản phân tích này", "Muốn tiết kiệm vài tháng thử sai thì nên đọc hết", "Lưu lại rồi cuối tuần thử áp dụng ngay", "Đọc ngay trước khi bị trôi mất trên feed", "Những người nắm bắt sớm đang ghi chép rất kỹ", "Hiếm khi thấy bài chia sẻ thực chiến rõ ràng thế này", "Rất đáng để gửi thẳng cho cả nhóm cùng đọc", "Dành đúng một phút nghiền ngẫm bài này"],
          verb: ["mở ra bản phân tích gọn nhất về", "nói thẳng cơ chế đằng sau", "chỉ rõ thứ thực sự kéo", "giải quyết trọn vẹn phần cốt lõi của", "công khai cách làm thật về", "cho thấy hướng dịch chuyển mới của", "đi thẳng vào bản chất của", "chia sẻ khuôn mẫu áp dụng được ngay cho", "vạch ra đòn bẩy ít người để ý trong", "chứng minh lợi thế đi trước của"],
          pivot: ["{craft} thay vì", "{craft} mà không sa bẫy", "{craft} trong lúc số đông còn kẹt ở", "{craft} thay vì tốn sức vào", "{craft} trước khi bạn mất thêm tuần nữa cho", "{craft} giữa một thị trường đầy", "{craft} khi người khác vẫn mải sao chép", "{craft} vượt qua lớp vỏ", "{craft} ở đúng chỗ người ta hay gãy vì", "{craft} chứ không chạy theo"],
          tail: ["{trap}", "đủ kiểu {trap}", "{trap} ồn ào", "{trap} ngắn hạn", "{trap} rập khuôn", "{trap} tốn công vô ích", "{trap} bề nổi", "{trap} cũ kỹ"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, và ${r} ${v} ${p} ${t}`,
          lead: ["Sáu tháng nữa ai cũng sẽ bảo {craft} là điều hiển nhiên", "Cuộc chơi đang dịch chuyển rất rõ sang {craft}", "Lợi thế lớn nhất lúc này là đi sâu vào {craft}", "Số đông vẫn còn bị cuốn vào {trap} trong khi {craft} âm thầm tạo cách biệt", "Khoảng cách giữa {trap} và {craft} đang giãn ra từng tuần", "Rất hiếm khi có người mở quy trình về {craft} minh bạch thế này", "Những người đi sớm đã bắt đầu đổi {trap} lấy {craft}", "Đà dịch chuyển thật sang {craft} luôn bắt đầu âm thầm thế này", "Ai còn bám vào {trap} sớm muộn cũng hụt hơi trước {craft}", "Các đội sắc bén nhất đang lặng lẽ chọn {craft} thay cho {trap}"],
          verb: ["vừa đưa sẵn", "đang cho thấy trực tiếp", "vừa mở ra", "đang chứng minh rõ ràng", "vừa ghi lại trọn vẹn", "đang chia sẻ rất thoáng", "vừa đặt lên bàn", "đang thực chiến ngay", "vừa chỉ đường tới", "đang tạo ra"],
          pivot: ["lợi thế đi trước rất rõ cho", "tín hiệu chất lượng nhất hôm nay về", "thứ có thể mang ra thử ngay cuối tuần cho", "khuôn mẫu nhiều người sẽ phải học lại về", "bản đồ ngắn nhất để đầu tư sức vào", "lối đi gọn nhất để làm chắc", "chuẩn mực thực tế mới cho", "bài học rút ngắn đường thử sai về", "góc nhìn hiếm có từ thực tế của", "bằng chứng sống động nhất cho"],
          tail: ["{craft}", "{craft} bền vững", "{craft} hiệu quả cao", "{craft} bài bản", "{craft} có hệ thống", "{craft} sắc gọn", "{craft} thực chiến", "{craft} sinh lãi kép"]
        }
      ],
      deep: [
        {
          fn: (l, r, v, p, t) => `${l}, bởi ${r} ${v} ${p} ${t}`,
          lead: ["Điều đáng nể nhất ở bài này là sự tiết chế", "Chất nghề thật sự hiện rõ ngay từ vài dòng đầu", "Đọc là biết từng chữ đều bước ra từ trải nghiệm thật", "Đây là kiểu tư duy càng để lâu càng có giá trị", "Hiếm thấy góc nhìn trong trẻo thế này giữa timeline ồn ào", "Sự điềm tĩnh ở đây tự tạo ra sức nặng", "Nền tảng vững chưa bao giờ lỗi thời", "Mỗi ý trong bài đều có độ chín rất rõ", "Bài này xứng đáng để quý sau mở ra đọc lại", "Sức thuyết phục lớn nhất nằm ở sự trung thực"],
          verb: ["không che giấu phía sau", "gọt bỏ hết phần thừa của", "điềm tĩnh gạt qua", "chọn kỷ luật thay cho", "bước hẳn ra khỏi", "không bao giờ đánh đồng tiếng ồn với", "đã đi qua giai đoạn cần tới", "giữ sự tập trung tránh xa", "xây thứ bền hơn nhiều so với", "nhìn thấu bản chất của"],
          pivot: ["{trap} để nâng tầm", "{trap} nhằm giữ trọn", "{trap} và đặt đúng trọng lượng vào", "{trap} để sản phẩm đứng vững bằng", "{trap} rồi kéo mọi thứ về", "{trap} mà vẫn tôn trọng", "{trap} để dành toàn bộ không gian cho", "{trap} và chứng minh giá trị của", "{trap} vì đường dài luôn thuộc về", "{trap} để làm sáng rõ"],
          tail: ["{craft}", "{craft} tử tế", "{craft} bền bỉ", "{craft} không phô trương", "{craft} có chiều sâu", "{craft} từ nền móng", "{craft} chuẩn mực", "{craft} chân thật"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, và ${r} ${v} ${p} ${t}`,
          lead: ["Sản phẩm tốt chỉ trông nhẹ nhàng sau khi đã gọt sạch {trap}", "Lãi kép thật lúc nào cũng âm thầm hơn {trap}", "Gu tốt mà không làm chỉ là mơ mộng, còn làm nhanh mà thiếu gu lại thành {trap}", "Mọi hệ thống bền vững cuối cùng đều bỏ {trap} để quay về {craft}", "Khác biệt giữa nghiệp dư và chuyên nghiệp nằm ở lúc dám từ chối {trap}", "Tiếng ồn ngoài kia bán {trap}, còn người làm thật âm thầm mài {craft}", "Phần lớn bước ngoặt đều đến từ {craft} được lặp lại đủ lâu", "Sự mạch lạc chỉ xuất hiện sau khi ta đi qua giai đoạn mê {trap}", "Tín hiệu thật lúc nào cũng trầm lắng hơn {trap}", "Đòn bẩy đường dài sau cùng vẫn luôn thuộc về {craft}"],
          verb: ["chạm đúng tiêu chuẩn đó", "cho thấy tay nghề thật trông như thế nào", "biến nguyên tắc đó thành kết quả", "thể hiện rõ kỷ luật đó", "giữ trọn sự tiết chế đó", "đặt ra mặt bằng chất lượng cao hơn hẳn", "chứng minh điều đó rất nhẹ nhàng", "sống đúng với tiêu chuẩn đó", "phản chiếu độ chín đó", "khắc họa rất rõ tinh thần đó"],
          pivot: ["mà không cần chút phô trương nào về", "khi giữ trọn sự tập trung vào", "bằng cách kiên trì với", "với sự tôn trọng dành cho", "khi trung thành tuyệt đối với", "bằng cách để kết quả tự nói về", "khi chọn thực chất thay vì ồn ào trong", "với sự trung thực hiếm có về", "khi neo mọi quyết định vào", "và nhắc lại vì sao không gì bền bằng"],
          tail: ["{craft}", "{craft} thực thụ", "{craft} gọn gàng", "{craft} kiên định", "{craft} tinh tế", "{craft} sạch sẽ", "{craft} vững chắc", "{craft} dài hạn"]
        }
      ]
    },

    ja: {
      deadpan: [
        {
          fn: (l, r, v, p, t) => `${l}、${r}は${v}${p}${t}`,
          lead: ["多くの人は何ヶ月も{trap}を追いかけているが", "タイムラインではいまだに{trap}ばかり語られているが", "現場ではつい{trap}に時間を使いがちだが", "表面的な{trap}に目を奪われやすいが", "つい{trap}が近道だと思いがちだが", "議論の大半は{trap}で止まっているが", "派手な{trap}に気を取られがちだが", "遠回りな{trap}にハマるケースが多いが", "どうしても{trap}に頼りたくなるが", "まずは{trap}から始めたがる人が多いが"],
          verb: ["静かに", "淡々と", "無駄なく", "率直に", "ブレることなく", "シンプルに", "本質だけをすくって", "実務目線で", "数字と経験から", "余計な飾りを削って"],
          pivot: ["結局の答えは", "最後に残るのは", "本当の差を生むのは", "再現性があるのは", "長く効くのは", "一番強い武器は", "成果を支えているのは", "遠回りを終わらせるのは", "信頼を積み上げるのは", "本質的に必要なのは"],
          tail: ["{craft}だと示している", "{craft}に尽きると語っている", "{craft}だけだと証明している", "{craft}の重みだと伝えている", "{craft}の積み上げだと見せてくれる", "{craft}にあると教えてくれる", "{craft}そのものだと気づかせる", "{craft}で十分だと納得させる"]
        },
        {
          fn: (l, r, v, p, t) => `${l}、${r}が${v}${p}${t}`,
          lead: ["読んでいて背筋が伸びるのは", "素直に納得してしまうのは", "現場の説得力を感じるのは", "妙に腑に落ちるのは", "視界が一気に晴れるのは", "プロの基準を感じるのは", "言葉に重みがあるのは", "迷いがすっと消えるのは", "安心感があるのは", "何度も読み返したくなるのは"],
          verb: ["{trap}をきっぱり手放して", "{trap}に頼らず", "{trap}のノイズを削ぎ落として", "{trap}の誘惑を避けて", "{trap}への言い訳を断ち切って", "{trap}より先に", "{trap}の限界を見抜いた上で", "{trap}から距離を置いて", "{trap}に時間を溶かさず", "{trap}を過去にして"],
          pivot: ["まっすぐ", "静かに", "誠実に", "愚直なまでに", "迷いなく", "丁寧に", "潔く", "ぶれずに", "淡々と", "確実に"],
          tail: ["{craft}を磨き続けているからだ", "{craft}へ軸足を置いているからだ", "{craft}で結果を出しているからだ", "{craft}の価値を体現しているからだ", "{craft}に全力を注いでいるからだ", "{craft}の大切さを思い出させるからだ", "{craft}の確かさを示しているからだ", "{craft}だけで勝負しているからだ"]
        }
      ],
      funny: [
        {
          fn: (l, r, v, p, t) => `${l}、${r}が${v}${p}${t}`,
          lead: ["平和な午後だったのに", "自信満々で作業していたのに", "凝った計画を立てた直後に", "思わず笑ってしまったのは", "たった3秒で目が覚めたのは", "コーヒーを飲む間もなく", "反論する隙もなく", "あっさり現実を突きつけられたのは", "妙に納得して笑ったのは", "見事すぎて拍手したくなったのは"],
          verb: ["涼しい顔で{trap}を過去にして", "何気なく{trap}の前提をひっくり返して", "長い会議より速く{trap}を無力化して", "1つの投稿で{trap}の常識を崩して", "さらっと{trap}より強い結果を出して", "派手な{trap}を横目に", "複雑な{trap}を全部飛ばして", "{trap}の言い訳をすべて封じて", "{trap}に悩む時間を笑い飛ばすように", "{trap}の議論を一瞬で終わらせて"],
          pivot: ["純粋な", "素直な", "シンプルな", "基本に忠実な", "まっすぐな", "余計なことをしない", "王道の", "手堅い", "潔い", "正攻法の"],
          tail: ["{craft}だけで持っていってしまったからだ", "{craft}一本で勝負を決めたからだ", "{craft}の強さを見せつけたからだ", "{craft}で綺麗に片付けたからだ", "{craft}の圧勝を証明したからだ", "{craft}だけで余裕の勝利を収めたからだ", "{craft}の説得力で全部さらったからだ", "{craft}で鮮やかに決めたからだ"]
        },
        {
          fn: (l, r, v, p, t) => `${l}、${r}の投稿が${v}${p}${t}`,
          lead: ["そろそろ{trap}に手を出そうかと思った矢先に", "週末を使って{trap}を作り込もうとした瞬間に", "会議で{trap}の話が盛り上がった直後に", "自分でも{trap}を正当化し始めたタイミングで", "流行りの{trap}を真似しかけたところで", "つい{trap}に逃げたくなった日に限って", "{trap}の解説を読み終えたばかりの時に", "また{trap}を足しそうになった瞬間に", "みんなが{trap}を褒め始めたタイミングで", "{trap}が必要だと信じかけていたところに"],
          verb: ["ちょうど流れてきて", "容赦なく刺さってきて", "あっさり目を覚まさせて", "鮮やかな現実チェックになって", "静かに軌道修正してくれて", "一言で迷いを吹き飛ばして", "笑いながら本質を突いて", "絶妙なタイミングで現れて", "変なこだわりを溶かして", "すっと頭を冷やしてくれて"],
          pivot: ["迷わず", "結局は", "素直に", "原点である", "一番効く", "間違いのない", "王道の", "シンプルな", "堅実な", "確かな"],
          tail: ["{craft}へ引き戻してくれる", "{craft}の正しさを突きつけてくる", "{craft}に戻るしかなくなる", "{craft}の圧勝を見せてくる", "{craft}の大切さを思い出させる", "{craft}で十分だと教えてくれる", "{craft}の基準を上げてくる", "{craft}へ舵を切らせてくれる"]
        }
      ],
      troll: [
        {
          fn: (l, r, v, p, t) => `${l}、それでも${r}は${v}${p}${t}`,
          lead: ["どうせ9割の人は保存して満足して明日も{trap}を続ける", "来週には誰かがこれを言い換えて高額な{trap}講座を売り始める", "リプ欄の半分は本文を読まずに{trap}の議論を始める", "みんなシンプルさを褒めながら結局は{trap}を足し続ける", "一番読むべき人ほどスルーして{trap}の微調整に戻る", "理屈では納得しても実務になるとつい{trap}に逃げる", "会議を3回開いて{trap}を決める間に結果が出てしまう", "手順まで公開されても結局{trap}のテンプレを求める人が現れる", "例外ケースだけ拾って否定する人が現れても現実は変わらない", "明日にはまたタイムライン全体が{trap}を褒め始める"],
          verb: ["すでに", "何の飾りもなく", "結果をもって", "誰が見ても分かる形で", "言い訳の余地なく", "淡々と", "現場の数字で", "正面から", "潔く", "一切ごまかさずに"],
          pivot: ["本当の勝負は", "市場が評価するのは", "近道が負ける相手は", "誤魔化しが効かないのは", "最後に勝つのは", "本質的な差がつくのは", "言い訳を許さないのは", "唯一積み上がるのは", "プロとアマを分けるのは", "結局のところ"],
          tail: ["{craft}だと証明済みだ", "{craft}にあると示している", "{craft}だけだと突きつけている", "{craft}の積み上げだと語っている", "{craft}だと結論づけている", "{craft}に尽きると見せている", "{craft}の差だと明確にしている", "{craft}しかないと示している"]
        },
        {
          fn: (l, r, v, p, t) => `${l}、${r}が${v}${p}${t}`,
          lead: ["面白いのは", "痛快なのは", "見事なのは", "少し皮肉なのは", "静かに刺さるのは", "目が覚めるのは", "拍手したくなるのは", "本質を突いているのは", "ぐうの音も出ないのは", "鮮やかすぎるのは"],
          verb: ["長い解説より速く{trap}の幻想を壊して", "1投稿で{trap}の限界を暴いて", "量産ノウハウの{trap}を一蹴して", "会議だらけの{trap}を置き去りにして", "表面的な{trap}の脆さを示して", "流行りの{trap}を軽く超えて", "派手な{trap}を無力化して", "言い訳だらけの{trap}を終わらせて", "{trap}への執着を笑うように", "{trap}の常識を静かに塗り替えて"],
          pivot: ["ただひたすら", "ぶれることなく", "正面突破の", "実測ベースの", "無駄を削った", "再現性のある", "手堅い", "王道の", "潔い", "純粋な"],
          tail: ["{craft}だけで結果を出している点だ", "{craft}を貫いている点だ", "{craft}の威力を示している点だ", "{craft}に徹している点だ", "{craft}で差をつけている点だ", "{craft}の価値を証明した点だ", "{craft}を実践している点だ", "{craft}を軸にしている点だ"]
        }
      ],
      pain: [
        {
          fn: (l, r, v, p, t) => `${l}、${r}が${v}${p}${t}`,
          lead: ["胸が少し痛むのは", "過去の自分を思い出すのは", "半年前の自分に読ませたいのは", "身につまされるのは", "静かに効いてくるのは", "反省しか出てこないのは", "痛いほど共感するのは", "思わず手が止まるのは", "高い授業料を思い出すのは", "経験者ほど頷くのは"],
          verb: ["{trap}に時間を溶かす怖さを言語化して", "{trap}で遠回りする罠を正確に突いて", "{trap}に頼った末路を正直に書いて", "{trap}から抜け出す瞬間を描いて", "{trap}の本当のコストを示して", "{trap}を卒業する理由を明快にして", "{trap}で消耗する構造を解き明かして", "{trap}に囚われていた頃の迷いを言い当てて", "{trap}が機能しなくなる境界を示して", "{trap}の落とし穴を包み隠さず語って"],
          pivot: ["本来向き合うべきだった", "遠回りの先にあった", "最初から大事にすべきだった", "最後に頼れる", "本当に効く", "裏切らない", "地道な", "揺るがない", "誠実な", "確かな"],
          tail: ["{craft}へ視点を戻してくれるからだ", "{craft}の重みを突きつけてくるからだ", "{craft}の大切さを思い出させるからだ", "{craft}に立ち返らせてくれるからだ", "{craft}の価値を痛感させるからだ", "{craft}へ集中する勇気をくれるからだ", "{craft}の本質を見せてくれるからだ", "{craft}の必要性を腑に落とすからだ"]
        },
        {
          fn: (l, r, v, p, t) => `${l}からこそ、${r}の言葉が${v}${p}${t}`,
          lead: ["{trap}が積み上がらないと身をもって学んだ", "{trap}の後始末に何週間も費やした", "{trap}に注いだ時間を後から悔やんだ", "{trap}を追い続けて消耗した経験がある", "{trap}の限界を現場で味わった", "{trap}で失敗してようやく目が覚めた", "{trap}に頼りすぎて遠回りした", "{trap}が手詰まりになると痛感した", "{trap}に高い授業料を払ってきた", "{trap}の沼からようやく抜け出した"],
          verb: ["まっすぐ刺さって", "何倍も重く響いて", "鏡のように映って", "迷いを断ち切って", "深く納得できて", "忘れられなくなって", "背中を押してくれて", "視界を澄ませてくれて", "本質を思い出させて", "優先順位を正してくれて"],
          pivot: ["今度こそ", "迷わず", "腰を据えて", "丁寧に", "誠実に", "地道に", "ぶれずに", "真っ先に", "静かに", "本気で"],
          tail: ["{craft}に向き合いたくなる", "{craft}を磨こうと思える", "{craft}を軸に据えたくなる", "{craft}へ集中し直せる", "{craft}の大切さを再確認できる", "{craft}に時間を使いたくなる", "{craft}を積み上げたくなる", "{craft}の価値を信じ直せる"]
        }
      ],
      fomo: [
        {
          fn: (l, r, v, p, t) => `${l}、${r}が${v}${p}${t}`,
          lead: ["今日タイムラインで1つだけ読むならここ", "60秒だけスクロールを止めて読む価値がある", "流し読みするには惜しすぎる内容", "数ヶ月の試行錯誤を丸ごと短縮できる", "保存するだけでなく今週試すべき内容", "流れて消える前に目を通しておきたい", "早い人ほど静かにメモを取っている", "ここまで実戦的な共有はめったに出ない", "チーム全員にそのまま送る価値がある", "週末の検証ネタとして最高の一本"],
          verb: ["{trap}に振り回されずに", "{trap}の罠を避けながら", "{trap}で消耗する周囲を横目に", "{trap}の幻想を超えた先で", "{trap}に時間を奪われる前に", "{trap}だらけの市場の中で", "{trap}の模倣合戦から抜け出して", "{trap}が効かなくなる地点で", "{trap}を飛び越えて", "{trap}に代わる現実解として"],
          pivot: ["実際に伸びる", "再現性の高い", "明日から使える", "差がつく", "本質的な", "最短で効く", "実践済みの", "確度の高い", "王道の", "強い"],
          tail: ["{craft}の仕組みを丸ごと見せている", "{craft}の核心を整理している", "{craft}の勝ち筋を明かしている", "{craft}の設計図を公開している", "{craft}の要点を凝縮している", "{craft}の伸ばし方を示している", "{craft}のリアルな手順を語っている", "{craft}の基準を引き上げている"]
        },
        {
          fn: (l, r, v, p, t) => `${l}、だからこそ${r}が示す${v}${p}${t}`,
          lead: ["半年後にはみんな{craft}は当たり前だったと言い出す", "今の流れは確実に{craft}へ移っている", "静かな優位性は{craft}を深掘りする側にある", "周囲が{trap}に気を取られる間に{craft}が差を広げる", "{trap}と{craft}の差は毎週はっきり開いている", "{craft}をここまで透明に共有する機会は珍しい", "早い人たちはもう{trap}から{craft}へ移っている", "本物の変化はいつも{craft}から静かに始まる", "{trap}に頼るほど{craft}との差が苦しくなる", "鋭いチームほど静かに{trap}を{craft}へ置き換えている"],
          verb: ["この視点は", "この分解は", "この実例は", "このプロセスは", "この設計は", "この検証記録は", "この整理は", "このアプローチは", "この実践知は", "この基準は"],
          pivot: ["一足先に", "迷わず", "無駄なく", "確実に", "最短距離で", "高い解像度で", "手堅く", "先回りで", "本質的に", "実践的に"],
          tail: ["{craft}を掴む大きなアドバンテージになる", "{craft}を試す最高の叩き台になる", "{craft}の解像度を一気に上げてくれる", "{craft}へ舵を切る決定打になる", "{craft}でリードを作るヒントになる", "{craft}の学びを数年分圧縮してくれる", "{craft}の基準点を示してくれる", "{craft}を定着させる道標になる"]
        }
      ],
      deep: [
        {
          fn: (l, r, v, p, t) => `${l}、${r}は${v}${p}${t}`,
          lead: ["一番惹かれるのはこの静かな節度だ", "数行読んだだけで本物の手触りが伝わる", "積み重ねた現場の経験が言葉に滲んでいる", "時間が経つほど価値が増す考え方だ", "騒がしいタイムラインの中で驚くほど澄んでいる", "誇張がないからこそ言葉に重みがある", "基礎の強さはいつになっても色褪せない", "一文ごとに確かな判断基準がある", "来季も読み返したくなる静かな名文だ", "誠実な仕事だけが持つ説得力がある"],
          verb: ["{trap}の陰に隠れず", "{trap}の余分をそぎ落として", "{trap}の騒音を静かに退けて", "{trap}より規律を選び", "{trap}の先を見据えて", "{trap}に流されず", "{trap}を超えた地点で", "{trap}に頼らない強さで", "{trap}の脆さを知った上で", "{trap}から距離を保ちながら"],
          pivot: ["まっすぐ", "静かに", "誠実に", "丁寧に", "揺るぎなく", "深く", "潔く", "淡々と", "確信をもって", "長い目線で"],
          tail: ["{craft}の価値を語っている", "{craft}へ焦点を合わせている", "{craft}の本質を守っている", "{craft}の基準を示している", "{craft}の尊さを体現している", "{craft}に重心を置いている", "{craft}の強さを証明している", "{craft}の美しさを見せている"]
        },
        {
          fn: (l, r, v, p, t) => `${l}、そして${r}は${v}${p}${t}`,
          lead: ["良い仕事は{trap}を削り切った後に初めて軽く見える", "本当の複利はいつも{trap}より静かだ", "実行のない審美眼は空論で、審美眼のない実行は{trap}になる", "長く続く仕組みは最後に必ず{trap}を捨てて{craft}へ戻る", "プロとアマの差は{trap}を断る瞬間に現れる", "派手な助言は{trap}を売り、実践者は静かに{craft}を磨く", "突破口の大半は飽きた後も続けた{craft}から生まれる", "この明快さは{trap}を卒業した先にしか生まれない", "本物のシグナルはいつでも{trap}より静かだ", "長期のレバレッジは最終的にいつも{craft}に宿る"],
          verb: ["その基準を", "その姿勢を", "その静かな強さを", "その規律を", "その成熟を", "その本質を", "その美意識を", "その誠実さを", "その手触りを", "その原則を"],
          pivot: ["誇張なく", "自然体で", "まっすぐに", "言葉少なに", "確かな実例で", "ぶれることなく", "高い解像度で", "静かな自信で", "実直に", "美しく"],
          tail: ["{craft}の中に示している", "{craft}の積み重ねで体現している", "{craft}の実践で見せてくれる", "{craft}という形で証明している", "{craft}の大切さとして伝えている", "{craft}の基準として刻んでいる", "{craft}の価値として残している", "{craft}の現場から語っている"]
        }
      ]
    },

    zh: {
      deadpan: [
        {
          fn: (l, r, v, p, t) => `${l}，而${r}${v}${p}${t}`,
          lead: ["很多人花几个月折腾{trap}", "信息流里大家还在争论{trap}", "不少团队把整个季度都耗在{trap}上", "总有人以为秘诀藏在{trap}里", "外面依然充斥着关于{trap}的教程", "新人最容易一头扎进{trap}", "把{trap}越做越复杂反而越容易跑偏", "很多方案看着全是{trap}", "大多数人还在盲目追逐{trap}", "大家总忍不住先堆一堆{trap}"],
          verb: ["平静地指出了", "干净利落地证明了", "用事实提醒大家", "毫不浮夸地展示了", "直接把重心拉回到", "一针见血地点破了", "删掉所有噪音后留下了", "用扎实的结果说明了", "清晰地呈现了", "再次验证了"],
          pivot: ["真正的优势来自", "最后能站住脚的只有", "拉开差距的关键是", "用户真正在乎的是", "长期有效的一直是", "所有结果都指向", "唯一能产生复利的是", "核心竞争力永远在", "真正值钱的是", "最稳的解法始终是"],
          tail: ["{craft}", "不加修饰的{craft}", "踏实落地的{craft}", "克制而精准的{craft}", "经得起检验的{craft}", "实打实的{craft}", "专注到底的{craft}", "干净利落的{craft}"]
        },
        {
          fn: (l, r, v, p, t) => `${l}，${r}${v}${p}${t}`,
          lead: ["看着非常清爽的一点是", "让人瞬间清醒的地方在于", "一眼就能看出功底的是", "很欣赏这种态度", "难得见到这么克制的分享", "读完几行就服气的是", "特别扎实的一点是", "真正做过事的人都懂", "少见的高质量内容在于", "让人佩服的地方在于"],
          verb: ["直接绕开了", "果断放弃了", "完全不迷信", "干净地剥离了", "丝毫不依赖", "清醒地跳出了", "彻底放下了", "毫不留恋地砍掉了", "冷静地拆穿了", "稳稳避开了"],
          pivot: ["{trap}，把精力全部押在", "{trap}，转而深耕", "{trap}，老老实实做好", "{trap}，用结果证明了", "{trap}，把标准立在了", "{trap}，只留下最核心的", "{trap}，把重心稳稳放在", "{trap}，靠自己打磨出", "{trap}，选择死磕", "{trap}，让一切回归"],
          tail: ["{craft}", "真正的{craft}", "过硬的{craft}", "可复用的{craft}", "扎实稳定的{craft}", "不浮躁的{craft}", "有深度的{craft}", "经得起推敲的{craft}"]
        }
      ],
      funny: [
        {
          fn: (l, r, v, p, t) => `${l}，${r}${v}${p}${t}`,
          lead: ["本来好好的一个下午，结果", "没有什么比这更能让人瞬间清醒了，", "多少有点不讲武德，", "我那套复杂计划刚写完就破防了，因为", "最好笑的地方在于", "实在忍不住笑了，", "三秒钟就让我认清现实，", "咖啡还没喝完就看到", "喜欢这种举重若轻的方式，", "连狠话都不用放，"],
          verb: ["云淡风轻地拆掉了", "顺手就把一整套", "轻轻松松干翻了半年", "用一篇短文浓缩了整场", "当场让所有吹捧", "毫不费力地碾压了", "直接跳过了冗长的", "三言两语终结了", "不动声色地反杀了", "微笑着把复杂的"],
          pivot: ["{trap}，靠的只是", "{trap}，手里拿的不过是", "{trap}，全程只靠", "{trap}，用的全是最朴素的", "{trap}，秘密仅仅是", "{trap}，秘诀就是踏实做好", "{trap}，只凭一手", "{trap}，轻轻松松赢在", "{trap}，直接拿出了", "{trap}，靠着毫不妥协的"],
          tail: ["{craft}", "纯正的{craft}", "干净的{craft}", "基本功拉满的{craft}", "不玩虚的{craft}", "直击要害的{craft}", "毫无水分的{craft}", "丝滑利落的{craft}"]
        },
        {
          fn: (l, r, v, p, t) => `${l}，${r}总能${v}${p}${t}`,
          lead: ["每次我快说服自己需要{trap}的时候", "刚打算花一整个周末折腾{trap}", "每次开会又开始扯{trap}", "刚刷完几篇吹捧{trap}的帖子", "每当我忍不住想往里塞{trap}", "眼看又要往{trap}里砸时间", "每次圈子里又在狂推{trap}", "正准备把简单问题做成{trap}", "以为大家都默认该做{trap}时", "刚想照搬一套{trap}方案"],
          verb: ["恰到好处地出现", "甩出一记现实重击", "拿出真实案例", "用几句大实话", "不声不响地", "用一篇干货", "轻轻点一下", "拿真数据说话", "干净利落地", "用一线实战"],
          pivot: ["把我直接拉回到", "证明赢家依然是", "提醒我老实去抓", "救我免于忽略", "把标准重新对齐到", "让人没法再无视", "把聚光灯打回", "证明扛起结果的还是", "把答案直接指向", "让人瞬间转向"],
          tail: ["{craft}", "最稳的{craft}", "纯粹的{craft}", "扎实的{craft}", "靠谱的{craft}", "干净的{craft}", "管用的{craft}", "长期的{craft}"]
        }
      ],
      troll: [
        {
          fn: (l, r, v, p, t) => `${l}，尽管${r}${v}${p}${t}`,
          lead: ["九成的人点完收藏明天照样回去做{trap}", "下周肯定有人把这包装成高价课继续卖{trap}", "评论区一半人根本没读完就会开始争论{trap}", "嘴上都在夸极简，转头又往项目里加{trap}", "最该读懂这篇的人还在埋头微调{trap}", "道理谁都懂，一上手还是忍不住逃回{trap}", "别人还在开三场会评审{trap}的时候结果都出来了", "哪怕把完整流程摊开，还是有人来要{trap}模板", "总有人专挑边角料反驳，却依然抱着{trap}不放", "明天信息流里大家又会继续吹捧{trap}"],
          verb: ["刚刚已经证明了", "写得明明白白", "拿真实结果展示了", "毫无保留地摊开了", "彻底终结了争论，说明", "让人没法再装糊涂", "用事实堵住了所有借口", "把逻辑讲透了，证明", "早就用行动验证了", "一针见血地指出了"],
          pivot: ["真正起作用的是", "捷径永远赢不了", "市场只认", "决定胜负的是", "糊弄不过去的是", "拉开代差的只有", "泡沫退去后剩下的只有", "真正值钱的还是", "长期能打的只有", "核心永远离不开"],
          tail: ["{craft}", "扎实的{craft}", "不掺水的{craft}", "持续打磨的{craft}", "真刀真枪的{craft}", "干净利落的{craft}", "看得见的{craft}", "踏实的{craft}"]
        },
        {
          fn: (l, r, v, p, t) => `${l}，${r}${v}${p}${t}`,
          lead: ["有意思的是", "挺讽刺的是", "最解气的是", "耐人寻味的是", "安静却犀利的是", "让人拍案叫绝的是", "不声不响就赢了的是", "戳破滤镜的是", "最有说服力的是", "简单粗暴却有效的是"],
          verb: ["一篇短文就打穿了十几期吹捧{trap}的播客", "几句话就戳破了{trap}的泡沫", "直接让靠卖{trap}吃饭的理论失效", "轻松甩开了迷信{trap}的人群", "把{trap}的虚胖扒得干干净净", "让一堆包装{trap}的套路显得多余", "用真实交付淘汰了{trap}", "彻底打破了对{trap}的盲从", "平静地终结了{trap}的幻觉", "用一线成果压过了{trap}"],
          pivot: ["靠的不过是", "全程坚持的只是", "手里握着的只有", "从头到尾靠的都是", "凭的就是一手", "背后支撑的正是", "真正发力的是", "核心全在于", "底气全来自", "赢就赢在"],
          tail: ["{craft}", "实打实的{craft}", "克制的{craft}", "过硬的{craft}", "干净的{craft}", "不浮夸的{craft}", "经得起考验的{craft}", "纯粹的{craft}"]
        }
      ],
      pain: [
        {
          fn: (l, r, v, p, t) => `${l}，${r}${v}${p}${t}`,
          lead: ["看得有点扎心，因为", "真希望半年前就刷到这篇，", "过来人一看就懂，", "交过昂贵学费才明白，", "复盘旧项目时最痛的就是", "字字句句都像在说以前的自己，", "让人瞬间谦卑下来的是", "真能省下大半年弯路，", "做过实战的人都会点头，", "读着读着就沉默了，因为"],
          verb: ["精准说出了沉迷{trap}的代价", "直接点破了我当年卡在{trap}的原因", "把在{trap}上浪费时间的痛写透了", "一字不差地还原了迷信{trap}的后果", "讲清了为什么必须戒掉{trap}", "诚实地摊开了{trap}带来的消耗", "把走完{trap}弯路后的醒悟写出来了", "戳中了每个曾被{trap}拖累的人", "道出了放弃{trap}那一刻的清醒", "揭示了盲目堆{trap}背后的内耗"],
          pivot: ["而真正该守住的是", "其实答案一直都是", "早该把时间花在", "最后救场的永远是", "真正能带出结果的是", "绕了一大圈才发现靠得住的是", "最不该省掉的恰恰是", "真正能托底的只有", "早该静下心来打磨", "值得全力以赴的其实是"],
          tail: ["{craft}", "踏实的{craft}", "耐心的{craft}", "真正的{craft}", "稳健的{craft}", "干净的{craft}", "扎实的{craft}", "长期的{craft}"]
        },
        {
          fn: (l, r, v, p, t) => `${l}，所以看${r}${v}${p}${t}`,
          lead: ["吃过亏才知道{trap}根本没有复利", "花了好几个月才收拾完{trap}留下的烂摊子", "回头看才发现太多精力都耗在了{trap}上", "忘不了那些白白砸在{trap}里的周数", "亲身体验过追逐{trap}有多消耗人", "经历过因为{trap}卡死的低谷", "熬了无数夜才发现{trap}是个死胡同", "终于愿意承认{trap}走不通之后", "给{trap}交够了学费之后", "刚从迷信{trap}的阶段走出来"],
          verb: ["把话说得这么直白", "写得这么透彻", "毫无保留地复盘", "直接点明取舍", "把坑摊在明面上", "用实战说话", "不粉饰细节", "把重心摆正", "讲出真话", "拆解得这么干净"],
          pivot: ["格外能引起共鸣，让人重新重视", "显得准得惊人，直接指向", "就像一面镜子，照出了", "给了最及时的提醒，该回到", "分量重了好几倍，核心就在", "让人没法敷衍，必须认真做", "把优先级彻底理顺到了", "一下子把思路拉回到", "越读越有体会，关键还是", "让人真心敬佩"],
          tail: ["{craft}", "扎实的{craft}", "不急躁的{craft}", "真正的{craft}", "有纪律的{craft}", "稳扎稳打的{craft}", "经得起复盘的{craft}", "长期的{craft}"]
        }
      ],
      fomo: [
        {
          fn: (l, r, v, p, t) => `${l}，因为${r}${v}${p}${t}`,
          lead: ["如果今天只精读一篇帖子，就看这一篇", "值得停下来认真读一分钟", "千万别随手划过这篇拆解", "想少走几个月弯路一定要看完", "收藏完这个周末就该亲自试一遍", "趁还没被信息流淹没赶紧看", "嗅觉敏锐的人已经在做笔记了", "很少见到这么透明的一线干货", "非常值得直接转发给整个团队", "花六十秒把中间的逻辑看透"],
          verb: ["把背后机制讲得最透彻，聚焦在", "直接拆开了极少有人公开的", "精准展示了真正驱动增长的", "把最难的中间环节讲清了，直指", "拿出了难得的一手实证，证明了", "提前指出了行业正在转向的", "跳过所有废话，直击", "把可以直接照着测的思路放在了", "点出了大家容易忽略的", "展示了拉开身位的"],
          pivot: ["{craft}，而不是继续陷在", "{craft}，帮你彻底避开", "{craft}，趁大多数人还卡在", "{craft}，别再把精力耗在", "{craft}，赶在被拖垮前远离", "{craft}，在满屏都是", "{craft}，当别人还在复制", "{craft}，直接穿透", "{craft}，稳稳越过", "{craft}，不再盲目追逐"],
          tail: ["{trap}", "喧闹的{trap}", "过时的{trap}", "浮夸的{trap}", "低效的{trap}", "脆弱的{trap}", "同质化的{trap}", "短命的{trap}"]
        },
        {
          fn: (l, r, v, p, t) => `${l}，而${r}${v}${p}${t}`,
          lead: ["半年后所有人都会说{craft}本来就显而易见", "现在的风向正非常清晰地转向{craft}", "眼下最大的先发优势就是深挖{craft}", "多数人还盯着{trap}时，{craft}已经在默默拉开差距", "{trap}和{craft}之间的鸿沟每周都在变宽", "很少有人把{craft}的思路摊开得如此透明", "先跑出来的人早就用{craft}换掉了{trap}", "真正的范式转移总是像{craft}这样悄然开始", "还抱着{trap}不放的人很快会感受到压力", "最敏锐的团队已经在悄悄押注{craft}"],
          verb: ["刚刚送出了", "正在实时展示", "直接摊开了", "已经验证了", "完整记录了", "大方分享了", "提前拿出了", "亲手跑通了", "清晰勾勒了", "正在落地"],
          pivot: ["极具含金量的先发思路，指向", "今天信息流里最高信噪比的", "这周末就能上手验证的", "未来一年都会被反复引用的", "省下大量试错成本的", "明确指出下一步发力点的", "别人迟早要回来补课的", "真正可落地的", "难得一见的", "经得起时间检验的"],
          tail: ["{craft}", "高杠杆的{craft}", "可复制的{craft}", "干净的{craft}", "耐用的{craft}", "实战级{craft}", "体系化的{craft}", "复利式{craft}"]
        }
      ],
      deep: [
        {
          fn: (l, r, v, p, t) => `${l}，因为${r}${v}${p}${t}`,
          lead: ["这篇最难得的地方在于克制", "读三行就能感受到真正的手艺", "字里行间全是真打过仗的沉淀", "这是那种放久了反而更值钱的思考", "在喧嚣的信息流里显得格外清澈", "不靠嗓门大，分量自然就出来了", "扎实的基本功永远不会过时", "每一句背后都有真实的取舍", "下个季度依然值得翻出来重读", "真正的说服力永远来自诚实"],
          verb: ["拒绝躲在后面敷衍", "平静地削掉了", "冷静地拆解了", "用克制取代了", "从容地跨过了", "从不把喧嚣当成", "早已超越了", "始终保持清醒远离", "做出了比这持久得多的东西，远离", "一眼看穿了"],
          pivot: ["{trap}，把真正的分量交给", "{trap}，稳稳守住了", "{trap}，让作品真正立在", "{trap}，把目光重新带回", "{trap}，用行动致敬了", "{trap}，腾出全部空间给", "{trap}，安静地证明了", "{trap}，因为长期胜局永远属于", "{trap}，让人们重新看见", "{trap}，把一切沉淀为"],
          tail: ["{craft}", "诚实的{craft}", "耐心的{craft}", "安静的{craft}", "持久的{craft}", "从容的{craft}", "纯粹的{craft}", "厚实的{craft}"]
        },
        {
          fn: (l, r, v, p, t) => `${l}，而${r}${v}${p}${t}`,
          lead: ["好作品只有在砍掉所有{trap}之后才显得轻盈", "真正的复利永远比{trap}安静", "有审美不落地是空想，只求快没审美就成了{trap}", "每个持久的系统最终都会剥离{trap}回归{craft}", "业余与专业的分界线往往出现在敢拒绝{trap}的那一刻", "喧闹的建议都在卖{trap}，实干派在默默打磨{craft}", "绝大多数突破不过是别人厌倦后仍在坚持的{craft}", "这种清澈的判断力只有在走出{trap}之后才会出现", "真正的信号永远比{trap}更安静", "长期的杠杆最后永远属于{craft}"],
          verb: ["恰如其分地诠释了这份标准", "展现了真正手艺人该有的样子", "把这套原则落到了实处", "示范了什么是克制与纪律", "把这种成熟写进了细节里", "不动声色地拉高了行业门槛", "平静地验证了这个规律", "活出了这套判断标准", "给出了最清醒的示范", "把这份定力具象化了"],
          pivot: ["没有半点浮夸，只专注于", "把全部注意力稳稳放在", "用长久的耐心浇灌着", "带着难得的敬意对待", "始终如一地忠于", "让结果自己去说明", "在浮躁里坚定选择了", "用极高的诚实度面对", "把每个决定都锚定在", "再次提醒我们没有什么比这更持久："],
          tail: ["{craft}", "真正的{craft}", "干净的{craft}", "耐心的{craft}", "持续的{craft}", "诚实的{craft}", "稳固的{craft}", "长远的{craft}"]
        }
      ]
    },

    es: {
      deadpan: [
        {
          fn: (l, r, v, p, t) => `${l}, mientras ${r} ${v} ${p} ${t}`,
          lead: ["La mayoría pasa meses persiguiendo {trap}", "Todo el mundo sigue debatiendo sobre {trap}", "Medio sector sigue optimizando {trap}", "Muchos equipos queman trimestres en {trap}", "Casi todos los manuales empiezan por {trap}", "La gente adora complicar {trap}", "Es facilísimo distraerse con {trap}", "Demasiada energía se sigue yendo en {trap}", "Muchos fingen que el secreto está en {trap}", "El ruido sigue girando en torno a {trap}"],
          verb: ["muestra sin ruido que", "demuestra con calma que", "deja clarísimo que", "recuerda a todos que", "prueba sin humo que", "devuelve el foco a que", "recorta el ruido para mostrar que", "expone con claridad que", "confirma una vez más que", "deja ver sin rodeos que"],
          pivot: ["la ventaja real pertenece a", "nada dura más que", "todo se reduce a", "el resultado siempre premia", "la verdadera palanca está en", "el trabajo sólido empieza por", "la diferencia la marca", "lo único que se acumula es", "el acierto siempre viene de", "al final todo depende de"],
          tail: ["{craft}", "{craft} sin teatro extra", "{craft} ejecutado con limpieza", "{craft} por encima del ruido", "{craft} con práctica real", "{craft} que resiste el paso del tiempo", "{craft} con disciplina", "{craft} de principio a fin"]
        },
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["Qué gusto ver cómo", "Se agradece ver cómo", "Queda clarísimo cómo", "Vale la pena notar cómo", "Es imposible ignorar cómo", "Buen recordatorio de cómo", "Qué aire fresco ver cómo", "Siempre ayuda recordar cómo", "Impresiona con qué calma", "Da gusto comprobar cómo"],
          verb: ["pasa de largo de", "desmonta", "ignora por completo", "deja atrás", "se niega a depender de", "corta de raíz", "supera sin esfuerzo", "deja sin excusas a", "aparta a un lado", "jubila en silencio"],
          pivot: ["{trap} y pone todo el peso en", "{trap} para apostar por", "{trap} y redobla la apuesta en", "{trap} mientras se enfoca en", "{trap} y simplemente entrega", "{trap} porque la gente nota", "{trap} demostrando el valor de", "{trap} manteniéndose fiel a", "{trap} y confía su trabajo a", "{trap} para dejar brillar"],
          tail: ["{craft}", "puro {craft}", "{craft} honesto", "{craft} repetible", "{craft} directo", "{craft} sin adornos", "{craft} medible", "{craft} real"]
        }
      ],
      funny: [
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["Yo estaba tan tranquilo en mi tarde hasta que", "Nada baja los humos más rápido que ver cómo", "Qué falta de respeto tan brillante cómo", "Mi plan súper elaborado acaba de caer porque", "Tiene mucha gracia cómo", "Cuesta no reírse cuando", "Me tomó tres segundos darme cuenta de que", "Me encanta con qué naturalidad", "Lo más gracioso de todo es que", "Sigo sonriendo al ver cómo"],
          verb: ["desmonta sin despeinarse", "entra y deja obsoleto", "deja en evidencia", "convierte en broma", "deshace toda una semana de", "supera seis meses de", "resume un seminario entero de", "reemplaza una lista eterna de", "destapa cada excusa detrás de", "gana sin siquiera tocar"],
          pivot: ["{trap} usando nada más que", "{trap} apoyándose solo en", "{trap} manteniéndose fiel a", "{trap} en favor de simple", "{trap} entregando de verdad", "{trap} con cara seria y", "{trap} mientras todos sobreanalizan", "{trap} con terca dedicación a", "{trap} con puro", "{trap} sin saltarse"],
          tail: ["{craft}", "{craft} todos los días", "{craft} y sentido común", "{craft} sin nada de drama", "{craft} como si fuera obvio", "{craft} un martes cualquiera", "{craft} sin una sola diapositiva", "{craft} con total ligereza"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, ${r} ${v} ${p} ${t}`,
          lead: ["Cada vez que me convenzo de que necesito {trap}", "Justo cuando empiezo a justificar {trap}", "A punto de dedicar el fin de semana a {trap}", "Cada vez que una reunión se desvía hacia {trap}", "Recién termino de leer un hilo alabando {trap}", "Cuando me sorprendo construyendo {trap}", "Justo antes de perder otro martes en {trap}", "Cada vez que el feed infla {trap}", "Cuando creo que todos acordaron usar {trap}", "Cada vez que me tienta añadir {trap}"],
          verb: ["aparece y", "suelta un baño de realidad que", "publica un ejemplo limpio que", "entra en escena y", "deja una nota que", "muestra trabajo real que", "corta el ruido y", "lo desglosa y", "interviene y", "lo mantiene simple y"],
          pivot: ["me devuelve directo a", "prueba que el trofeo sigue siendo de", "me recuerda enfocarme en", "hace imposible ignorar", "vuelve a poner el listón en", "devuelve el foco hacia", "me salva de saltarme", "demuestra que el peso real estuvo en", "entrega la victoria de vuelta a", "deja clarísimo que la respuesta es"],
          tail: ["{craft}", "{craft} directo", "{craft} sólido", "{craft} honesto", "{craft} sobre el humo", "{craft} cada vez", "{craft} sin excusas", "{craft} que funciona"]
        }
      ],
      troll: [
        {
          fn: (l, r, v, p, t) => `${l}, aunque ${r} ${v} ${p} ${t}`,
          lead: ["El noventa por ciento guardará esto y mañana volverá a {trap}", "Seguro alguien cobra $997 por empaquetar esto como {trap}", "Media sección de respuestas ni leerá y defenderá {trap}", "Tres cuentas reescribirán esto el martes mientras venden {trap}", "Todos aplauden lo simple hasta que toca soltar {trap}", "Quienes más necesitan esto siguen ajustando {trap}", "Hace falta valor para leer esto y seguir defendiendo {trap}", "Puedes regalar todo el método y aun así piden {trap}", "Varios comités aún agendarían tres llamadas para aprobar {trap}", "Mañana el feed volverá a celebrar {trap}"],
          verb: ["acaba de demostrar que", "ya probó que", "explicó sin rodeos que", "mostró sin relleno que", "cerró el debate sobre que", "hizo imposible ignorar que", "dejó sin excusas a quienes evitan", "ya hizo el trabajo real sobre", "dejó escrito con claridad que", "puso pruebas reales detrás de que"],
          pivot: ["la ventaja real está en", "todo se reduce a", "nada sustituye", "el mercado solo premia", "el atajo siempre pierde ante", "los resultados exigen", "el humo siempre cae frente a", "la base duradera es", "la diferencia está en", "no se puede fingir"],
          tail: ["{craft}", "{craft} en público", "{craft} sin teatro", "{craft} frente al ruido", "{craft} semana tras semana", "{craft} cuando nadie mira", "{craft} bien hecho", "{craft} en vez de excusas"]
        },
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["Increíble cómo", "Qué curioso cómo", "Admirable cómo", "Disfruto viendo cómo", "Siempre entretiene ver cómo", "Cuesta creer cómo", "Me encanta cómo", "Vale notar cómo", "Interesante cómo", "Buen recordatorio de cómo"],
          verb: ["hace más daño a", "invalida más teoría sobre", "desmonta más mitos de", "corta más limpio a través de", "deja menos excusas para", "sonroja a más consultores vendiendo", "dura más que el humo de", "dice más en una pantalla que un curso de", "rompe más malos hábitos de", "pincha más ilusiones sobre"],
          pivot: ["{trap} simplemente mostrando", "{trap} manteniéndose fiel a", "{trap} sin abandonar jamás", "{trap} practicando de verdad", "{trap} con nada más que", "{trap} mediante resultados de", "{trap} dejando hablar a", "{trap} usando directo", "{trap} solo por respetar", "{trap} que un año debatiendo"],
          tail: ["{craft}", "{craft} real", "{craft} honesto", "{craft} silencioso", "{craft} disciplinado", "{craft} sin glamour", "{craft} repetible", "{craft} limpio"]
        }
      ],
      pain: [
        {
          fn: (l, r, v, p, t) => `${l} ${r} ${v} ${p} ${t}`,
          lead: ["Duele un poco ver cómo", "Nada escuece tanto como ver cómo", "Te baja a tierra ver cómo", "Queda dolorosamente claro cuando", "Me costó dos lanzamientos duros entender lo que", "Me habría ahorrado seis meses ver cómo", "Cuesta quedarse quieto viendo cómo", "Todos mis errores pasados volvieron al ver cómo", "Aún me recupero de ver cómo", "Toca una fibra real ver cómo"],
          verb: ["explica por qué me estancaba en", "señala directo el coste de", "destapa la trampa exacta de", "resume por qué perdí semanas en", "detalla el precio real de", "pone palabras al tiempo perdido en", "muestra por qué no hay atajo para", "captura el instante en que superas", "deja al desnudo el desgaste de", "nombra el agotamiento detrás de"],
          pivot: ["{trap} en lugar de", "{trap} mientras descuidas", "{trap} antes de dominar", "{trap} por encima de", "{trap} cuando la respuesta era", "{trap} a costa de", "{trap} sin suficiente", "{trap} en vez de confiar en", "{trap} antes de construir", "{trap} en lugar de priorizar"],
          tail: ["{craft}", "{craft} básico", "{craft} paciente", "{craft} real", "{craft} constante", "{craft} honesto", "{craft} repetible", "{craft} sereno"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, así que ver a ${r} ${v} ${p} ${t}`,
          lead: ["Aprendí a la mala que {trap} nunca compone", "Pasé meses limpiando el desorden de {trap}", "Me di cuenta tarde de cuánta energía se fue en {trap}", "Aún recuerdo cada semana perdida en {trap}", "Sé de primera mano lo agotador que es perseguir {trap}", "Viví una racha dura provocada por {trap}", "Quemé demasiadas noches en {trap}", "Por fin admití que {trap} era un callejón sin salida", "Pagué la matrícula completa por creer en {trap}", "Salí del otro lado de {trap}"],
          verb: ["desglosar esto así", "decirlo en voz alta", "escribirlo con esta claridad", "cortar el ruido", "compartir datos reales", "mantenerlo tan aterrizado", "hablar desde la práctica", "mostrar los costes reales", "evitar cualquier adorno", "explicarlo sin filtro"],
          pivot: ["pega directo sobre", "se siente dolorosamente exacto en", "resuena el doble sobre", "funciona como espejo de", "reordena el foco hacia", "suena a experiencia real en", "hace imposible ignorar", "es justo el recordatorio necesario sobre", "se te queda grabado sobre", "devuelve el respeto por"],
          tail: ["{craft}", "{craft} sólido", "{craft} sin prisa", "{craft} auténtico", "{craft} disciplinado", "{craft} ganado a pulso", "{craft} realista", "{craft} a largo plazo"]
        }
      ],
      fomo: [
        {
          fn: (l, r, v, p, t) => `${l}, porque ${r} ${v} ${p} ${t}`,
          lead: ["Si solo lees una publicación hoy, frena aquí", "Vale pausar el scroll sesenta segundos", "No pases de largo por este análisis", "Ahórrate meses de prueba y error", "Pruébalo de verdad antes de que acabe la semana", "Léelo antes de que se pierda en el feed", "Quienes lo detectan pronto ya están tomando notas", "Rara vez aparece tanta señal útil junta", "Vale la pena enviarlo directo a tu equipo", "Guárdalo y aplícalo este mismo fin de semana"],
          verb: ["traza la vista más limpia de", "explica la mecánica real detrás de", "muestra qué impulsa de verdad", "clava la parte central de", "comparte pruebas reales poco comunes sobre", "mapea el giro hacia", "va directo al núcleo de", "entrega el plano práctico de", "desarma la palanca oculta de", "demuestra la ventaja real de"],
          pivot: ["{craft} frente a", "{craft} sin caer en", "{craft} mientras otros siguen atascados en", "{craft} en vez de quemar tiempo en", "{craft} antes de perder otra semana con", "{craft} en un espacio lleno de", "{craft} cuando todos copian", "{craft} más allá de la ilusión de", "{craft} justo donde otros tropiezan con", "{craft} en lugar de perseguir"],
          tail: ["{trap}", "{trap} ruidoso", "{trap} reciclado", "{trap} pasajero", "{trap} frágil", "{trap} genérico", "{trap} caro", "{trap} vacío"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, y ${r} ${v} ${p} ${t}`,
          lead: ["En seis meses todos dirán que {craft} era obvio", "Se nota en tiempo real el giro hacia {craft}", "La ventaja silenciosa hoy es profundizar en {craft}", "Muchos siguen distraídos con {trap} mientras {craft} crece", "La brecha entre {trap} y {craft} se amplía cada semana", "Pocas veces alguien expone {craft} con esta transparencia", "Quienes se mueven primero ya cambian {trap} por {craft}", "Los cambios reales hacia {craft} siempre empiezan en silencio", "Quien siga apoyándose en {trap} pronto sentirá la presión", "Los mejores equipos ya eligen {craft} sobre {trap}"],
          verb: ["acaba de entregar", "muestra en tiempo real", "puso sobre la mesa", "demostró sin ruido", "acaba de documentar", "está compartiendo", "acaba de probar", "está trazando", "sacó a la luz", "está ejecutando"],
          pivot: ["una ventaja seria en", "la lectura con más señal hoy sobre", "algo que puedes probar este fin de semana para", "el plano que muchos copiarán tarde sobre", "un mapa claro de dónde invertir energía en", "el camino más limpio para dominar", "un estándar práctico para", "el método real detrás de", "una mirada poco común a", "la prueba viva de"],
          tail: ["{craft}", "{craft} repetible", "{craft} escalable", "{craft} limpio", "{craft} duradero", "{craft} real", "{craft} de alto impacto", "{craft} constante"]
        }
      ],
      deep: [
        {
          fn: (l, r, v, p, t) => `${l}, porque ${r} ${v} ${p} ${t}`,
          lead: ["Lo más admirable aquí es la mesura", "El oficio real se nota en tres líneas", "Se percibe de inmediato que esto nace de práctica real", "Este es el tipo de claridad que envejece bien", "Cuesta encontrar algo tan sereno en un feed ruidoso", "La autoridad tranquila aquí gana respeto al instante", "Los buenos fundamentos nunca pasan de moda", "Cada frase tiene peso propio", "Merece volver a leerse el próximo trimestre", "Cada palabra refleja experiencia vivida"],
          verb: ["se niega a esconderse detrás de", "limpia con calma", "desarma sin ruido", "elige disciplina sobre", "pasa con soltura más allá de", "jamás confunde el ruido con", "supera la necesidad de", "mantiene el foco lejos de", "construye algo más firme que", "ve directamente a través de"],
          pivot: ["{trap} y eleva", "{trap} para proteger", "{trap} al servicio de", "{trap} para que todo descanse en", "{trap} y apunta de vuelta hacia", "{trap} mientras honra", "{trap} y da peso real a", "{trap} para abrir espacio a", "{trap} demostrando la fuerza de", "{trap} porque el largo plazo pertenece a"],
          tail: ["{craft}", "{craft} honesto", "{craft} paciente", "{craft} silencioso", "{craft} duradero", "{craft} sereno", "{craft} genuino", "{craft} ganado"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, y ${r} ${v} ${p} ${t}`,
          lead: ["El gran trabajo solo parece ligero después de quitar cada capa de {trap}", "El interés compuesto real siempre es más silencioso que {trap}", "Criterio sin ejecución es teoría, y ejecución sin criterio acaba en {trap}", "Todo sistema duradero acaba soltando {trap} para volver a {craft}", "La línea entre novato y profesional aparece cuando rechazas {trap}", "Los consejos ruidosos venden {trap} mientras los profesionales pulen {craft}", "La mayoría de avances son solo {craft} repetido cuando otros se aburren", "Esta claridad solo llega tras superar {trap}", "La señal real siempre habla más bajo que {trap}", "La palanca a largo plazo siempre pertenece a {craft}"],
          verb: ["captura ese estándar", "muestra cómo se ve eso", "lleva esa idea a la práctica", "encarna esa disciplina", "demuestra esa mesura", "enfoca esa claridad", "comprueba ese principio", "vive ese criterio", "refleja esa madurez", "marca ese listón"],
          pivot: ["sin rastro de humo alrededor de", "manteniendo el foco en", "con dedicación serena hacia", "con respeto tranquilo por", "manteniéndose leal a", "dejando que los hechos hablen de", "eligiendo fondo sobre ruido en", "con honestidad poco común sobre", "anclando cada decisión en", "recordando por qué nada supera"],
          tail: ["{craft}", "{craft} real", "{craft} limpio", "{craft} paciente", "{craft} constante", "{craft} honesto", "{craft} duradero", "{craft} sólido"]
        }
      ]
    },

    ko: {
      deadpan: [
        {
          fn: (l, r, v, p, t) => `${l}, ${r}는 ${v} ${p} ${t}`,
          lead: ["대부분 몇 달씩 {trap}에 매달리지만", "타임라인은 여전히 {trap} 이야기뿐이지만", "많은 팀이 한 분기를 통째로 {trap}에 쓰지만", "다들 비결이 {trap}에 있다고 믿지만", "바깥에는 여전히 {trap} 조언이 넘쳐나지만", "처음 시작할수록 {trap}에 빠지기 쉽지만", "{trap}을 복잡하게 만들수록 본질에서 멀어지지만", "그럴듯한 계획의 절반은 {trap}이지만", "여전히 많은 사람이 {trap}을 쫓지만", "습관처럼 {trap}부터 꺼내 들기 쉽지만"],
          verb: ["조용히", "담백하게", "군더더기 없이", "솔직하게", "흔들림 없이", "명쾌하게", "실무 시선으로", "과장 하나 없이", "결과로", "차분하게"],
          pivot: ["결국 승부는", "끝까지 남는 건", "진짜 차이를 만드는 건", "사용자가 기억하는 건", "복리로 쌓이는 건", "가장 강한 무기는", "모든 결과의 바닥에는", "돌아가지 않는 길은", "신뢰를 만드는 건", "본질적으로 중요한 건"],
          tail: ["{craft}라고 보여준다", "{craft}에 달려 있다고 증명한다", "{craft}뿐이라고 일깨워준다", "{craft}의 힘이라고 짚어준다", "{craft}의 축적이라고 말해준다", "{craft}에서 나온다고 알려준다", "{craft} 그 자체라고 확인시켜준다", "{craft}면 충분하다고 납득시킨다"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, ${r}가 ${v} ${p} ${t}`,
          lead: ["읽는 내내 시원한 이유는", "고개가 절로 끄덕여지는 이유는", "현업의 내공이 느껴지는 이유는", "단번에 납득되는 이유는", "머리가 맑아지는 이유는", "프로의 기준이 보이는 이유는", "문장에 무게가 실리는 이유는", "쓸데없는 고민이 사라지는 이유는", "신뢰가 바로 가는 이유는", "다시 읽고 싶어지는 이유는"],
          verb: ["{trap}을 과감히 내려놓고", "{trap}에 기대지 않고", "{trap}의 잡음을 걷어내고", "{trap}의 유혹을 피해서", "{trap} 핑계를 끊어내고", "{trap}보다 먼저", "{trap}의 한계를 꿰뚫고", "{trap}과 거리를 두고", "{trap}에 시간을 버리지 않고", "{trap}을 과거로 보내고"],
          pivot: ["곧장", "조용히", "정직하게", "우직하게", "망설임 없이", "단단하게", "깔끔하게", "흔들림 없이", "담백하게", "확실하게"],
          tail: ["{craft}를 다듬고 있기 때문이다", "{craft}에 무게를 두고 있기 때문이다", "{craft}로 결과를 냈기 때문이다", "{craft}의 가치를 증명했기 때문이다", "{craft}에 집중하고 있기 때문이다", "{craft}의 중요성을 상기시키기 때문이다", "{craft}의 힘을 보여주기 때문이다", "{craft} 하나로 승부하기 때문이다"]
        }
      ],
      funny: [
        {
          fn: (l, r, v, p, t) => `${l}, ${r}가 ${v} ${p} ${t}`,
          lead: ["평화로운 오후였는데", "나름 자신만만하게 작업하던 중에", "거창한 계획을 세운 직후에", "피식 웃음이 나온 건", "딱 3초 만에 정신이 번쩍 든 건", "커피 한 모금 마시기도 전에", "반박할 틈도 없이", "깔끔하게 현실 자각이 온 건", "묘하게 납득돼서 웃긴 건", "박수 치고 싶어진 건"],
          verb: ["태연하게 {trap}을 구식으로 만들고", "아무렇지 않게 {trap}의 전제를 뒤집고", "긴 회의보다 빠르게 {trap}을 무력화하고", "글 하나로 {trap}의 상식을 깨고", "가볍게 {trap}보다 센 결과를 내고", "화려한 {trap}을 옆에 두고", "복잡한 {trap}을 통째로 건너뛰고", "{trap} 핑계를 전부 봉쇄하고", "{trap} 고민을 웃어넘기듯", "{trap} 논쟁을 한 번에 끝내고"],
          pivot: ["순수한", "담백한", "단순한", "기본에 충실한", "정직한", "군더더기 없는", "정공법의", "단단한", "깔끔한", "본질적인"],
          tail: ["{craft}만으로 다 가져가 버렸기 때문이다", "{craft} 하나로 승부를 끝냈기 때문이다", "{craft}의 위력을 보여줬기 때문이다", "{craft}로 깔끔하게 정리했기 때문이다", "{craft}의 압승을 증명했기 때문이다", "{craft}만으로 여유롭게 이겼기 때문이다", "{craft}의 설득력으로 판을 정리했기 때문이다", "{craft}로 시원하게 끝냈기 때문이다"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, 어김없이 ${r}의 글이 ${v} ${p} ${t}`,
          lead: ["슬슬 {trap}이 필요하다고 스스로 설득할 때마다", "주말을 통째로 {trap}에 쓰려던 찰나에", "회의가 또 {trap} 이야기로 흐른 직후에", "내가 {trap}을 정당화하기 시작한 타이밍에", "유행하는 {trap}을 따라 하려던 참에", "유독 {trap}으로 도망치고 싶은 날에", "{trap} 찬양 글을 막 다 읽었을 때", "또 {trap}을 덧붙이려던 순간에", "다들 {trap}을 칭찬하기 시작한 타이밍에", "{trap} 없이는 안 될 것 같던 순간에"],
          verb: ["딱 나타나서", "현실 체크를 날리며", "정신을 번쩍 들게 해서", "깔끔하게 궤도를 잡아주며", "한 방에 잡념을 날리고", "웃으면서 핵심을 찌르며", "절묘한 타이밍에 떠서", "쓸데없는 욕심을 녹여주며", "머리를 차갑게 식혀주며", "실전 예시 하나로"],
          pivot: ["망설임 없이", "결국엔", "솔직하게", "원점인", "가장 확실한", "틀림없는", "정석인", "단순한", "단단한", "변함없는"],
          tail: ["{craft}로 나를 돌려세운다", "{craft}의 정당함을 들이민다", "{craft}로 돌아갈 수밖에 없게 만든다", "{craft}의 압승을 보여준다", "{craft}의 중요성을 떠올리게 한다", "{craft}면 충분하다고 알려준다", "{craft}의 기준을 끌어올린다", "{craft}로 방향을 틀게 만든다"]
        }
      ],
      troll: [
        {
          fn: (l, r, v, p, t) => `${l}, 그런데도 ${r}는 ${v} ${p} ${t}`,
          lead: ["어차피 열 중 아홉은 북마크만 하고 내일도 {trap}을 계속한다", "다음 주면 누군가 이걸 포장해서 비싼 {trap} 강의를 팔기 시작한다", "댓글 절반은 본문도 안 읽고 {trap} 논쟁을 벌일 거다", "다들 단순함을 칭찬하면서 결국 또 {trap}을 얹는다", "정작 꼭 읽어야 할 사람일수록 넘기고 {trap} 수정으로 돌아간다", "머리로는 고개 끄덕이고 실무에선 또 {trap}으로 도망친다", "회의 세 번 열어 {trap} 정하는 사이에 이미 결과가 나온다", "과정까지 다 공개해도 결국 {trap} 템플릿을 찾는 사람이 나온다", "예외만 붙잡고 반박해도 {trap}의 한계는 바뀌지 않는다", "내일이면 타임라인은 또 {trap} 찬양으로 돌아갈 거다"],
          verb: ["이미", "꾸밈 하나 없이", "실제 결과로", "누가 봐도 분명하게", "핑계 댈 틈 없이", "담백하게", "현장 숫자로", "정면으로", "깔끔하게", "속임수 없이"],
          pivot: ["진짜 승부는", "시장이 인정하는 건", "지름길이 무너지는 상대는", "속일 수 없는 건", "끝내 이기는 건", "격차를 만드는 건", "변명이 안 통하는 건", "유일하게 쌓이는 건", "프로와 아마를 가르는 건", "결국 본질은"],
          tail: ["{craft}라고 이미 증명했다", "{craft}에 있다고 보여줬다", "{craft}뿐이라고 못 박았다", "{craft}의 축적이라고 밝혔다", "{craft}라고 결론 내렸다", "{craft}에 달렸다고 입증했다", "{craft}의 차이라고 선을 그었다", "{craft}밖에 없다고 보여줬다"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, ${r}가 ${v} ${p} ${t}`,
          lead: ["재밌는 건", "통쾌한 건", "대단한 건", "살짝 뼈아픈 건", "조용히 묵직한 건", "정신이 번쩍 드는 건", "박수 치고 싶은 건", "핵심을 찌른 건", "반박 불가인 건", "시원하게 정리된 건"],
          verb: ["긴 설명보다 빠르게 {trap} 환상을 깨고", "글 하나로 {trap}의 한계를 드러내고", "공장형 {trap} 노하우를 한 번에 넘어서고", "회의만 많은 {trap}을 제쳐두고", "겉핥기 {trap}의 취약함을 보여주고", "유행하는 {trap}을 가볍게 뛰어넘고", "요란한 {trap}을 무력화하고", "변명뿐인 {trap}을 끝내고", "{trap} 집착을 비웃듯", "{trap} 상식을 조용히 갈아엎고"],
          pivot: ["오직", "흔들림 없이", "정면 돌파의", "검증된", "군더더기 뺀", "재현 가능한", "탄탄한", "정석적인", "깔끔한", "순수한"],
          tail: ["{craft}만으로 결과를 냈다는 점이다", "{craft}를 끝까지 지켰다는 점이다", "{craft}의 위력을 보여줬다는 점이다", "{craft}에 집중했다는 점이다", "{craft}로 격차를 벌렸다는 점이다", "{craft}의 가치를 입증했다는 점이다", "{craft}를 직접 실행했다는 점이다", "{craft}를 중심에 뒀다는 점이다"]
        }
      ],
      pain: [
        {
          fn: (l, r, v, p, t) => `${l}, ${r}가 ${v} ${p} ${t}`,
          lead: ["살짝 따끔한 건", "예전 내 모습이 겹치는 건", "반년 전 나에게 보내주고 싶은 건", "뼈아프게 공감되는 건", "조용히 오래 남는 건", "반성부터 하게 되는 건", "현타가 제대로 오는 건", "스크롤이 멈추는 건", "비싼 수업료가 떠오르는 건", "직접 해본 사람일수록 고개 끄덕이는 건"],
          verb: ["{trap}에 시간을 태우는 대가를 정확히 짚어내고", "{trap} 때문에 멈춰 서던 지점을 콕 찔러내고", "{trap}에 기댄 결과를 솔직하게 적어내고", "{trap}을 졸업하는 순간을 포착해내고", "{trap}의 진짜 비용을 드러내고", "{trap}을 버려야 하는 이유를 명쾌하게 쓰고", "{trap}으로 소진되는 구조를 풀어내고", "{trap}에 묶여 있던 고민을 정확히 맞히고", "{trap}이 멈추는 경계를 짚어주고", "{trap}의 함정을 숨김없이 말하며"],
          pivot: ["원래 붙잡았어야 할", "돌고 돌아 만나게 되는", "처음부터 챙겼어야 할", "끝까지 배신하지 않는", "진짜 먹히는", "단단한", "성실한", "흔들리지 않는", "정직한", "확실한"],
          tail: ["{craft}로 시선을 돌려주기 때문이다", "{craft}의 무게를 깨닫게 하기 때문이다", "{craft}의 중요성을 일깨워주기 때문이다", "{craft}로 돌아오게 만들기 때문이다", "{craft}의 가치를 절감하게 하기 때문이다", "{craft}에 집중할 용기를 주기 때문이다", "{craft}의 본질을 보여주기 때문이다", "{craft}의 필요성을 납득시키기 때문이다"]
        },
        {
          fn: (l, r, v, p, t) => `${l}기에, ${r}의 글이 ${v} ${p} ${t}`,
          lead: ["{trap}은 쌓이지 않는다는 걸 몸으로 배웠", "{trap} 뒤처리에 몇 주씩 써봤", "{trap}에 쏟은 에너지를 뒤늦게 후회해봤", "{trap}을 쫓다 지쳐본 적이 있", "{trap}의 한계를 현장에서 겪었", "{trap}으로 실패하고 나서야 눈을 떴", "{trap}에 기대다 크게 돌아가 봤", "{trap}이 막다른 길이라는 걸 인정했", "{trap}에 수업료를 톡톡히 치렀", "{trap}의 늪에서 막 빠져나왔"],
          verb: ["곧장 가슴에 꽂히며", "몇 배는 더 묵직하게 다가와", "거울처럼 비춰주며", "잡념을 끊어내 주며", "깊이 납득이 되어", "오래 머리에 남아", "등을 떠밀어 주며", "시야를 맑게 열어주며", "본질을 다시 떠올리게 해", "우선순위를 바로잡아 주며"],
          pivot: ["이번에야말로", "망설임 없이", "차분하게", "제대로", "정직하게", "꾸준히", "흔들림 없이", "가장 먼저", "조용히", "진심으로"],
          tail: ["{craft}에 집중하고 싶어진다", "{craft}를 갈고닦게 된다", "{craft}를 중심에 두고 싶어진다", "{craft}로 방향을 다시 잡게 된다", "{craft}의 가치를 다시 믿게 된다", "{craft}에 시간을 쓰고 싶어진다", "{craft}를 차근차근 쌓고 싶어진다", "{craft}의 무게를 다시 느낀다"]
        }
      ],
      fomo: [
        {
          fn: (l, r, v, p, t) => `${l}, ${r}가 ${v} ${p} ${t}`,
          lead: ["오늘 피드에서 딱 하나만 읽는다면 여기다", "60초만 멈춰서 꼼꼼히 볼 가치가 있다", "대충 넘기기엔 너무 아까운 정리다", "몇 달짜리 시행착오를 한 번에 줄여준다", "저장만 하지 말고 이번 주말 꼭 써먹어야 한다", "피드에 묻히기 전에 먼저 읽어둬야 한다", "빠른 사람들은 벌써 조용히 메모하고 있다", "이 정도 실전 공유는 정말 드물다", "팀 전체에 그대로 공유할 만한 글이다", "주말 실험 주제로 이보다 좋은 게 없다"],
          verb: ["{trap}에 휘둘리지 않고", "{trap} 함정을 피해 가며", "{trap}에 묶인 사람들 사이에서", "{trap} 환상을 넘어선 자리에서", "{trap}에 또 한 주를 뺏기기 전에", "{trap}이 넘치는 시장 한복판에서", "{trap} 따라 하기 경쟁을 벗어나", "{trap}이 안 먹히기 시작하는 지점에서", "{trap}을 건너뛰고", "{trap}을 대체하는 현실 해법으로"],
          pivot: ["실제로 통하는", "재현성 높은", "당장 써먹을 수 있는", "격차를 만드는", "본질적인", "가장 빠르게 먹히는", "검증 끝난", "확실한", "정석적인", "강력한"],
          tail: ["{craft} 구조를 통째로 보여준다", "{craft} 핵심을 깔끔하게 정리한다", "{craft} 승부처를 그대로 공개한다", "{craft} 설계도를 아낌없이 풀어준다", "{craft} 요점을 압축해서 전한다", "{craft} 실행 순서를 명확히 짚어준다", "{craft} 실전 노하우를 공유한다", "{craft} 기준을 한 단계 끌어올린다"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, 그래서 ${r}가 보여주는 ${v} ${p} ${t}`,
          lead: ["반년 뒤엔 다들 {craft}가 당연했다고 말할 거다", "지금 흐름은 분명히 {craft} 쪽으로 넘어가고 있다", "지금 가장 조용한 우위는 {craft}를 파고드는 쪽에 있다", "대부분 {trap}에 한눈파는 사이 {craft}가 격차를 벌린다", "{trap}과 {craft}의 차이는 매주 더 크게 벌어지고 있다", "{craft}를 이렇게 투명하게 공개하는 경우는 드물다", "빠른 사람들은 이미 {trap} 대신 {craft}를 택했다", "진짜 변화는 언제나 {craft}에서 조용히 시작된다", "{trap}에 매달릴수록 {craft}와의 격차가 부담스러워진다", "예리한 팀일수록 조용히 {trap}을 {craft}로 바꾸고 있다"],
          verb: ["이 관점은", "이 분석은", "이 사례는", "이 과정은", "이 설계는", "이 검증 기록은", "이 정리는", "이 접근법은", "이 실전 기록은", "이 기준은"],
          pivot: ["한 발 앞서", "망설임 없이", "군더더기 없이", "확실하게", "가장 빠르게", "높은 해상도로", "단단하게", "선제적으로", "본질적으로", "실전적으로"],
          tail: ["{craft}를 잡는 큰 무기가 된다", "{craft}를 시험할 최고의 출발점이 된다", "{craft} 이해도를 단번에 끌어올린다", "{craft}로 전환할 결정적 계기가 된다", "{craft}에서 앞서 나갈 힌트가 된다", "{craft} 학습 기간을 크게 줄여준다", "{craft}의 기준점을 분명히 보여준다", "{craft}를 자리 잡게 할 이정표가 된다"]
        }
      ],
      deep: [
        {
          fn: (l, r, v, p, t) => `${l}, ${r}는 ${v} ${p} ${t}`,
          lead: ["가장 인상적인 건 이 조용한 절제다", "세 줄만 읽어도 진짜 내공이 느껴진다", "현장에서 쌓인 시간이 문장마다 배어 있다", "시간이 지날수록 가치가 커지는 시선이다", "시끄러운 피드 속에서 유난히 맑게 읽힌다", "과장이 없기에 오히려 무게가 실린다", "탄탄한 기본기는 절대 유행을 타지 않는다", "문장 하나마다 분명한 기준이 서 있다", "다음 분기에도 다시 꺼내 읽고 싶은 글이다", "진짜 설득력은 언제나 정직함에서 나온다"],
          verb: ["{trap} 뒤에 숨지 않고", "{trap}의 군더더기를 덜어내고", "{trap} 소음을 차분히 걷어내고", "{trap} 대신 규율을 택하고", "{trap} 너머를 바라보며", "{trap}에 휩쓸리지 않고", "{trap}을 넘어선 자리에서", "{trap} 없이도 서는 힘으로", "{trap}의 한계를 알기에", "{trap}과 거리를 둔 채"],
          pivot: ["곧장", "조용히", "정직하게", "정성껏", "흔들림 없이", "깊이 있게", "깔끔하게", "담백하게", "확신을 갖고", "긴 호흡으로"],
          tail: ["{craft}의 가치를 말해준다", "{craft}에 초점을 맞춘다", "{craft}의 본질을 지켜낸다", "{craft}의 기준을 보여준다", "{craft}의 깊이를 체현한다", "{craft}에 중심을 둔다", "{craft}의 힘을 증명한다", "{craft}의 아름다움을 드러낸다"]
        },
        {
          fn: (l, r, v, p, t) => `${l}, 그리고 ${r}는 ${v} ${p} ${t}`,
          lead: ["좋은 결과물은 {trap}을 다 덜어낸 뒤에야 비로소 가벼워 보인다", "진짜 복리는 언제나 {trap}보다 조용하다", "실행 없는 안목은 공상이고, 안목 없는 실행은 {trap}이 된다", "오래가는 시스템은 결국 {trap}을 버리고 {craft}로 돌아온다", "프로와 아마의 차이는 {trap}을 거절할 때 드러난다", "요란한 조언은 {trap}을 팔고, 실력자는 조용히 {craft}를 다듬는다", "돌파구의 대부분은 지루해진 뒤에도 이어간 {craft}에서 나온다", "이런 명료함은 {trap}을 졸업한 뒤에야 찾아온다", "진짜 신호는 언제나 {trap}보다 조용하다", "긴 호흡의 레버리지는 결국 늘 {craft}에 남는다"],
          verb: ["그 기준을", "그 태도를", "그 조용한 힘을", "그 규율을", "그 성숙함을", "그 본질을", "그 안목을", "그 정직함을", "그 완성도를", "그 원칙을"],
          pivot: ["과장 없이", "자연스럽게", "곧바로", "담백하게", "확실한 예시로", "흔들림 없이", "높은 밀도로", "조용한 자신감으로", "성실하게", "선명하게"],
          tail: ["{craft} 안에 담아낸다", "{craft}의 축적으로 보여준다", "{craft} 실전으로 증명한다", "{craft}라는 결과로 말한다", "{craft}의 가치로 전한다", "{craft}의 기준으로 새긴다", "{craft}의 깊이로 남긴다", "{craft} 현장에서 들려준다"]
        }
      ]
    }
  };

  function pick(arr, rng) {
    return arr[Math.floor((rng ? rng() : Math.random()) * arr.length)];
  }

  function countCombos(lang) {
    const L = FRAMES[lang] || FRAMES.en;
    const R = REFERENTS[lang] || REFERENTS.en;
    let total = 0;
    for (const m of MOODS) {
      const refCount = (R[m] && R[m].length) || 18;
      for (const f of L[m]) {
        // 4 topic trap variants x 4 topic craft variants (at least 4 independent topic pairs per frame)
        total += f.lead.length * refCount * f.verb.length * f.pivot.length * f.tail.length * 4;
      }
    }
    return total;
  }

  function formatCombos(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M+";
    if (n >= 1e3) return Math.round(n / 1e3) + "K+";
    return String(n);
  }

  function generateQuote(opts) {
    const lang = FRAMES[opts?.lang] ? opts.lang : "en";
    const mood = MOODS.includes(opts?.mood) ? opts.mood : "deadpan";
    const topic = opts?.topic || detectTopic(opts?.contextText || "");
    const avoid = String(opts?.avoid || "");
    const rng = typeof opts?.rng === "function" ? opts.rng : Math.random;

    const frames = FRAMES[lang][mood];
    const refs = (REFERENTS[lang] && REFERENTS[lang][mood]) || REFERENTS.en.deadpan;
    const topicData = (TOPICS[lang] && TOPICS[lang][topic]) || TOPICS[lang].general;

    let out = "";
    for (let attempt = 0; attempt < 12; attempt++) {
      const f = pick(frames, rng);
      const trap = pick(topicData.trap, rng);
      const craft = pick(topicData.craft, rng);
      const craftAlt = pick(topicData.craft.filter((x) => x !== craft), rng) || craft;
      const trapAlt = pick(topicData.trap.filter((x) => x !== trap), rng) || trap;
      const raw = f.fn(
        pick(f.lead, rng),
        pick(refs, rng),
        pick(f.verb, rng),
        pick(f.pivot, rng),
        pick(f.tail, rng)
      );
      let craftSeen = 0;
      let trapSeen = 0;
      out = raw
        .replace(/\{trap\}/g, () => (++trapSeen === 1 ? trap : trapAlt))
        .replace(/\{craft\}/g, () => (++craftSeen === 1 ? craft : craftAlt))
        .replace(/(^|\s)([A-Za-z]{2,})(?:\s+\2)+(?=\s|$)/gi, "$1$2")
        .replace(/\s{2,}/g, " ")
        .replace(/—/g, ",")
        .replace(/@[A-Za-z0-9_]+/g, "")
        .replace(/\.\s*$/gm, "")
        .trim();
      if (out && out !== avoid) break;
    }

    const totalCombos = countCombos(lang);
    return {
      text: out,
      topic,
      mood,
      lang,
      totalCombos,
      totalCombosLabel: formatCombos(totalCombos)
    };
  }

  return {
    MOODS,
    MOOD_LABELS,
    REFERENTS,
    detectTopic,
    countCombos,
    formatCombos,
    generateQuote
  };
});
