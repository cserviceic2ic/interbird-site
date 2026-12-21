# (주)인터버드 소개 웹사이트

정적 사이트(HTML/CSS/JS)를 nginx 컨테이너로 Cloud Run에 배포합니다.

## 구성
- `index.html`, `css/style.css`, `js/main.js` : 사이트 본문
- `Dockerfile`, `nginx.conf.template` : Cloud Run용 컨테이너 (PORT 8080)
- `.github/workflows/deploy.yml` : main 브랜치에 push하면 Cloud Run 자동 배포

## 1) 로컬 미리보기
    python3 -m http.server 8000      # http://localhost:8000

## 2) 수동 배포 (gcloud CLI)
    gcloud auth login
    gcloud config set project <GCP_PROJECT_ID>
    gcloud run deploy interbird-site --source . --region asia-northeast3 --allow-unauthenticated

## 3) GitHub 자동 배포 설정
1. GitHub에 저장소를 만들고 이 폴더 내용을 push 합니다.
2. GCP에서 서비스 계정을 만들고 역할을 부여합니다:
   Cloud Run Admin, Cloud Build Editor, Artifact Registry Admin, Service Account User, Storage Admin
3. 서비스 계정 키(JSON)를 발급합니다.
4. GitHub 저장소 Settings > Secrets and variables > Actions 에 추가:
   - `GCP_PROJECT_ID` : GCP 프로젝트 ID
   - `GCP_SA_KEY` : 키 JSON 전체 내용
5. main 브랜치에 push 하면 자동으로 배포되고, Actions 로그에 서비스 URL이 표시됩니다.

GCP 프로젝트에서 Cloud Run, Cloud Build, Artifact Registry API가 켜져 있어야 합니다.
