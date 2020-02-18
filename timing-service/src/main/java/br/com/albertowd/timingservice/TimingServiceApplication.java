package br.com.albertowd.timingservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import br.com.albertowd.timingservice.interfaces.rest.runner.RestRunner;;

@SpringBootApplication
public class TimingServiceApplication extends RestRunner {
  public static void main(final String[] args) {
    SpringApplication.run(TimingServiceApplication.class, args);
  }
}
