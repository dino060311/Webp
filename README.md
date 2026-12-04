# 💻 Webp

### Web Programming Practice & Final Project

웹 프로그래밍 수업에서 작성한 **실습 코드와 과제**를 날짜별로 정리한 저장소입니다. HTML 문서 구조와 CSS 레이아웃부터 JavaScript의 DOM·이벤트 처리, Canvas 그래픽까지 실습했습니다. 수업 마지막에는 배운 내용을 적용해 카페 키오스크 주문 연습 웹 앱 **‘천천히 주문’**을 제작하고 발표했습니다.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=googleappsscript&logoColor=white)

---

## 📚 Learning Records

자기소개와 GitHub에 정리한 수업 실습을 담은 웹 포트폴리오입니다. 같은 학습 기록을 바탕으로 화면 구성과 기록을 찾는 방식을 다르게 구현했습니다. 두 화면 모두 실습 항목에서 GitHub의 원본 코드로 이동할 수 있습니다.

| 포트폴리오                                      | 구현 내용                                                                                                                   |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [키워드 검색형](./1125/index.html)              | JavaScript로 학습 기록을 카드로 표시하고, 폴더명이나 키워드를 입력하면 일치하는 기록을 바로 보여줍니다.                     |
| [날짜별 탐색형](./1118/webp_class_archive.html) | 월별 필터와 날짜순 정렬로 실습 기록을 찾아볼 수 있습니다. 라이트·다크 모드를 제공하고, 선택한 테마를 브라우저에 저장합니다. |

<details>
<summary>수업 실습 주제와 대표 예제 보기</summary>

| 날짜             | 수업 주제                  | 대표 예제                                                  |
| ---------------- | -------------------------- | ---------------------------------------------------------- |
| [09/02](./0902/) | 웹 프로그래밍과 HTML5 개요 | [웹 페이지 구성 요소](./0902/test3.html)                   |
| [09/09](./0909/) | HTML 문서 구조             | [기본 표](./0909/ex2-16.html)                              |
| [09/16](./0916/) | 시맨틱 HTML과 웹 폼        | [로그인 폼](./0916/ex3-12.html)                            |
| [09/23](./0923/) | CSS 기본                   | [박스 모델](./0923/ex4-13.html)                            |
| [09/30](./0930/) | CSS 레이아웃과 효과        | [자기소개 페이지](./0930/report/index.html)                |
| [10/07](./1007/) | JavaScript 기초            | [별 문자 출력](./1007/report/OpenChallenge06.html)         |
| [10/14](./1014/) | JavaScript 객체와 배열     | [배열로 리스트 만들기](./1014/report/OpenChallenge07.html) |
| [10/28](./1028/) | HTML DOM                   | [DOM 요소 추가·삭제](./1028/ex8-11.html)                   |
| [11/04](./1104/) | 브라우저 이벤트            | [키보드로 표의 셀 이동](./1104/ex9-21.html)                |
| [11/11](./1111/) | 브라우저 객체와 타이머     | [자동으로 움직이는 텍스트](./1111/ex10-04.html)            |
| [11/18](./1118/) | Canvas 그래픽              | [캔버스 파이 차트](./1118/report/OpenChallenge11.html)     |
| [11/25](./1125/) | 최종 프로젝트 제작 및 발표 | [천천히 주문](./1125/kiosk-practice/readme.md)             |

</details>

## 🛠 Tech Stack

| 기술               | 적용 내용                                                                   |
| ------------------ | --------------------------------------------------------------------------- |
| HTML5              | 시맨틱 문서 구조, 입력 폼, 메뉴 옵션 선택용 `<dialog>`                      |
| CSS3               | Flexbox·Grid 레이아웃, 미디어 쿼리를 활용한 반응형 화면                     |
| Vanilla JavaScript | DOM 갱신, 이벤트 처리, 주문 상태 관리, 포트폴리오 키워드 검색               |
| Google Apps Script | `doGet()`으로 웹 앱 제공, `google.script.run`을 통한 메뉴 조회 및 주문 검증 |
| Canvas 2D API      | 수업 실습에서 도형·텍스트 렌더링과 파이 차트 구현                           |
| Git · GitHub       | 소스 코드 버전 관리 및 실습 기록                                            |

## 🚀 Final Project · 천천히 주문

수업에서 실습한 DOM 조작과 이벤트 처리를 하나의 웹 앱에 적용한 최종 프로젝트입니다. 키오스크가 낯선 사용자가 매장·포장 선택부터 메뉴와 옵션 선택, 장바구니, 모의 결제까지 연습할 수 있습니다. 실제 결제는 이루어지지 않습니다.

| 구현 포인트       | 적용 내용                                                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 주문 상태 관리    | JavaScript로 현재 주문 단계와 장바구니 상태를 관리하고, 수량 변경이나 항목 삭제 시 화면과 합계를 갱신합니다.                                         |
| 사용 편의성       | 단계별 안내와 큰 글씨 모드를 제공하고, `aria-live`를 사용해 상태 변화를 스크린 리더에 전달하도록 구성했습니다.                                       |
| 서버 측 주문 검증 | Apps Script 버전은 메뉴와 옵션을 서버에서 검증합니다. 주문 금액은 브라우저가 보낸 값을 그대로 사용하지 않고, 서버에 정의된 가격으로 다시 계산합니다. |
| 실행 방식         | 서버 없이 주문 흐름을 체험할 수 있는 단독 실행판과, 메뉴 조회 및 주문 검증을 서버에서 처리하는 Apps Script판을 제공합니다.                           |

[프로젝트 안내](./1125/kiosk-practice/readme.md) · [단독 실행판 소스](./1125/kiosk-practice/src/kioskPractice_Standalone.html) · [Apps Script 서버 코드](./1125/kiosk-practice/src/Code.gs) · [발표 자료 폴더](./1125/kiosk-practice/)

## ▶️ Getting Started

```bash
git clone https://github.com/dino060311/Webp.git
cd Webp
```

| 실행 대상                   | 실행 방법                                                                                                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 수업 실습과 학습 포트폴리오 | 폴더 구조를 유지한 채 원하는 HTML 파일을 브라우저에서 엽니다.                                                                                                            |
| 키오스크 단독 실행판        | `1125/kiosk-practice/src/kioskPractice_Standalone.html`을 브라우저에서 엽니다. 별도 설치나 서버가 필요하지 않습니다.                                                     |
| 키오스크 Apps Script판      | Apps Script 프로젝트에 `1125/kiosk-practice/src/Code.gs`와 `kioskPractice_GAS.html`을 추가한 뒤 웹 앱으로 배포합니다. HTML 파일 이름은 `kioskPractice_GAS`로 지정합니다. |
