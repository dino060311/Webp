/**
 * 천천히 주문 — 키오스크 주문 연습장
 * Code.gs + index.html만 사용합니다.
 * 실제 결제, 외부 API, 시트 연결, 개인정보 수집, 주문 영구 저장은 없습니다.
 * 메뉴/가격 변경: 아래 getCatalog_()를 수정하세요.
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile("kioskPractice_GAS")
    .setTitle("천천히 주문 | 키오스크 주문 연습장")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

function getInitialData() {
  return {
    shopName: "천천히 주문",
    menu: getCatalog_(),
    sizes: [
      { id: "regular", name: "기본", extra: 0 },
      { id: "large", name: "크게", extra: 500 },
    ],
  };
}

function getCatalog_() {
  return [
    {
      id: "americano",
      name: "아메리카노",
      category: "커피",
      price: 3000,
      emoji: "☕",
      description: "깔끔하고 진한 커피",
      temperatures: ["HOT", "ICE"],
      color: "#F0E2D2",
    },
    {
      id: "latte",
      name: "카페라테",
      category: "커피",
      price: 3800,
      emoji: "☕",
      description: "커피에 부드러운 우유를 더했어요",
      temperatures: ["HOT", "ICE"],
      color: "#EEE0CE",
    },
    {
      id: "vanilla",
      name: "바닐라라테",
      category: "커피",
      price: 4200,
      emoji: "🥛",
      description: "달콤한 바닐라 향의 우유 커피",
      temperatures: ["HOT", "ICE"],
      color: "#FFF0CC",
    },
    {
      id: "chocolate",
      name: "초코라테",
      category: "논커피",
      price: 4000,
      emoji: "🍫",
      description: "커피 없이 달콤한 초콜릿 음료",
      temperatures: ["HOT", "ICE"],
      color: "#F2DFD8",
    },
    {
      id: "matcha",
      name: "말차라테",
      category: "논커피",
      price: 4300,
      emoji: "🍵",
      description: "말차와 우유가 어우러진 음료",
      temperatures: ["HOT", "ICE"],
      color: "#E7EBCF",
    },
    {
      id: "strawberry",
      name: "딸기우유",
      category: "논커피",
      price: 4500,
      emoji: "🍓",
      description: "딸기와 우유로 만든 차가운 음료",
      temperatures: ["ICE"],
      color: "#FBE0E4",
    },
    {
      id: "lemon",
      name: "레몬에이드",
      category: "차·에이드",
      price: 4200,
      emoji: "🍋",
      description: "상큼한 레몬 탄산음료",
      temperatures: ["ICE"],
      color: "#FFF4C4",
    },
    {
      id: "peach",
      name: "복숭아 아이스티",
      category: "차·에이드",
      price: 3500,
      emoji: "🍑",
      description: "은은한 복숭아 향의 차가운 차",
      temperatures: ["ICE"],
      color: "#FFE5D1",
    },
  ];
}

/**
 * 브라우저가 보낸 가격을 신뢰하지 않고 서버 메뉴 가격으로 다시 계산합니다.
 * 화면에 표시할 연습 결과만 반환하며 실제 주문은 생성하지 않습니다.
 */
function submitPracticeOrder(payload) {
  if (
    !payload ||
    !Array.isArray(payload.items) ||
    payload.items.length < 1 ||
    payload.items.length > 20
  ) {
    throw new Error(
      "메뉴를 1개 이상 담아 주세요. 서로 다른 옵션은 최대 20개까지 가능합니다.",
    );
  }
  if (["here", "takeout"].indexOf(payload.dining) < 0) {
    throw new Error("매장 이용 또는 포장을 선택해 주세요.");
  }
  if (["card", "mobile"].indexOf(payload.payment) < 0) {
    throw new Error("연습할 결제 방법을 선택해 주세요.");
  }
  var catalog = getCatalog_();
  var total = 0;
  var quantity = 0;
  var items = payload.items.map(function (item) {
    if (!item || typeof item !== "object")
      throw new Error("메뉴 정보를 확인해 주세요.");
    var product = catalog.filter(function (p) {
      return p.id === item.id;
    })[0];
    if (!product) throw new Error("선택한 메뉴를 찾을 수 없습니다.");
    if (product.temperatures.indexOf(item.temperature) < 0) {
      throw new Error("음료 온도를 다시 선택해 주세요.");
    }
    if (
      ["regular", "large"].indexOf(item.size) < 0 ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 10
    ) {
      throw new Error(
        "크기와 수량을 확인해 주세요. 같은 옵션은 최대 10잔입니다.",
      );
    }
    var unitPrice = product.price + (item.size === "large" ? 500 : 0);
    total += unitPrice * item.quantity;
    quantity += item.quantity;
    return {
      name: product.name,
      temperature: item.temperature,
      sizeName: item.size === "large" ? "크게" : "기본",
      quantity: item.quantity,
      unitPrice: unitPrice,
      subtotal: unitPrice * item.quantity,
    };
  });
  return {
    practiceOnly: true,
    orderNumber: "연습-" + Utilities.getUuid().slice(0, 6).toUpperCase(),
    diningName: payload.dining === "here" ? "매장 이용" : "포장",
    paymentName:
      payload.payment === "card" ? "카드 결제 연습" : "간편 결제 연습",
    items: items,
    total: total,
    quantity: quantity,
    completedAt: Utilities.formatDate(
      new Date(),
      "Asia/Seoul",
      "yyyy.MM.dd HH:mm",
    ),
  };
}
