# FROM docker-hub.f123.pub/docker/library/nginx
FROM docker-hub.f123.pub/docker.io/nginx
COPY default.conf /etc/nginx/conf.d/
COPY ./dist /usr/share/nginx/html
RUN cp /usr/share/nginx/html/index.html /usr/share/nginx/html/dpr-fake
RUN chmod 777 /usr/share/nginx/html/dpr-fake

EXPOSE 80