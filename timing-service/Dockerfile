FROM openjdk:11

EXPOSE 27016

COPY target/timing-service*.jar /usr/apps/

WORKDIR /usr/apps/

CMD [ "java", "-jar", "timing-service-1.10.0.jar" ]