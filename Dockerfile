FROM nginx:1.27-alpine
# Cloud Run은 PORT 환경변수(기본 8080)로 요청을 보냅니다.
ENV PORT=8080
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY index.html /usr/share/nginx/html/
COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js
EXPOSE 8080
