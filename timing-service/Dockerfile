FROM maven:slim

EXPOSE 27016

RUN mkdir -p /usr/apps/timing-service

WORKDIR /usr/apps/timing-service

COPY . .

RUN mvn package -DskipTests

WORKDIR /usr/apps

RUN cp timing-service/target/timing-service-1.10.0.jar /usr/apps/ && rm -r timing-service/

CMD [ "java", "-jar", "timing-service-1.10.0.jar" ]