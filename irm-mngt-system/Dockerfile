# ===== Build stage =====
FROM gradle:8.7.0-jdk17 AS build
WORKDIR /home/gradle/project
COPY . .
RUN gradle build -x test

# ===== Runtime stage =====
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /home/gradle/project/build/libs/*.jar app.jar
EXPOSE 8080
ENV JAVA_OPTS=""
ENTRYPOINT ["sh","-c","java $JAVA_OPTS -jar app.jar"]
