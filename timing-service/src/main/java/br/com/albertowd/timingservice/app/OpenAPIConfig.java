package br.com.albertowd.timingservice.app;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.info.BuildProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenAPIConfig {
  @Autowired
  private BuildProperties props;

  @Bean
  public OpenAPI customOpenAPI() {
    final Info info = new Info().title("Timing Service")
        .description("A simple service to provide timing and event informations from a MongoDB instance.")
        .license(new License().name("GPL-3.0").url("https://opensource.org/licenses/gpl-3.0"))
        .version(props.getVersion());
    return new OpenAPI().components(new Components()).info(info);
  }
}