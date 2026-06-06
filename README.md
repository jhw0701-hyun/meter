# 거리 측정 앱

OpenStreetMap Nominatim을 이용해 출발지와 도착지를 검색하고 총 거리를 계산하는 정적 웹 앱입니다.

## 사용 방법

1. `index.html`을 브라우저에서 엽니다.
2. `출발지`와 `도착지`에 장소 이름을 입력합니다.
3. `거리 계산하기` 버튼을 클릭하면 검색된 장소와 총 거리가 표시됩니다.
4. `지도에서 보기` 버튼을 누르면 OpenStreetMap 경로 페이지로 이동합니다.

## Netlify 배포

1. 이 폴더를 Git 저장소로 만들고 GitHub 등에 푸시합니다.
2. Netlify에 로그인하고 새 사이트를 `Deploy from Git`으로 연결합니다.
3. `build command`는 비워두고 `publish directory`에 `.`를 입력합니다.
4. 배포가 완료되면 사이트 URL로 웹 앱을 확인합니다.
