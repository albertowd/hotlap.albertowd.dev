package br.com.albertowd.timingservice.infra.models;

import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;

import org.springframework.data.annotation.Id;

/**
 * Class to store any result specific informations.
 */
public class Result {
  @NotNull
  @Size(min = 1)
  public Integer edition;

  /**
   * Car year of production/model.
   */
  public Integer year;

  /**
   * Edition unique identifier.
   */
  @Id
  public String id;

  @NotNull
  public String brand;

  public String car;

  @NotNull
  public String event;

  @NotNull
  public String name;

  public String time;

  public String video;

  /**
   * Empty constructor.
   */
  public Result() {
    this.brand = null;
    this.car = null;
    this.edition = 0;
    this.event = null;
    this.name = null;
    this.time = null;
    this.video = null;
    this.year = 0;
  }

  /**
   * Default constructor.
   */
  public Result(final Integer edition, final Integer year, final String brand, final String car, final String event,
      final String name, final String time, final String video) {
    this.brand = brand;
    this.car = car;
    this.edition = edition;
    this.event = event;
    this.name = name;
    this.time = time;
    this.video = video;
    this.year = year;
  }

  @Override
  public String toString() {
    return String.format(
        "Result[id=%s, brand='%s', car='%s', edition=%d, event='%s', name='%s', time='%s', video='%s', year=%s]",
        this.id, this.brand, this.car, this.edition, this.event, this.name, this.time, this.video, this.year);
  }

}
