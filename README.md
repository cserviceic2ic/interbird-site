# (주)인터버드 소개 웹사이트

정적 사이트(HTML/CSS/JS)를 nginx 컨테이너로 Cloud Run에 배포합니다.

## 구성
- `index.html`, `css/style.css`, `js/main.js` : 사이트 본문
- `Dockerfile`, `nginx.conf.template` : Cloud Run용 컨테이너 (PORT 8080)

## 1) 로컬 미리보기
    python3 -m http.server 8000      # http://localhost:8000

## 2) 수동 배포 (gcloud CLI)
    gcloud auth login
    gcloud config set project <GCP_PROJECT_ID>
    gcloud run deploy interbird-site --source . --region asia-northeast3 --allow-unauthenticated

## 3) 자동 배포 (Cloud Run 저장소 연결)
Cloud Run 서비스가 이 GitHub 저장소와 직접 연결되어 있어서(지속적 배포, Cloud Build 사용),
main 브랜치에 push하면 Cloud Build가 Dockerfile로 이미지를 빌드해 Cloud Run에 자동 배포합니다.
빌드 상태와 로그는 GCP 콘솔의 Cloud Build > 기록, 또는 Cloud Run 서비스의 "버전" 탭에서 확인합니다.
