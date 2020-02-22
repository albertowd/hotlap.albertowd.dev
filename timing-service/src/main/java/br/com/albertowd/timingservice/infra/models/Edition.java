package br.com.albertowd.timingservice.infra.models;

import java.util.Date;

import javax.validation.constraints.NotNull;

import org.springframework.data.annotation.Id;

/**
 * Class to store any edition specific informations.
 */
public class Edition {
  /**
   * Flag to indicate insect invasion.
   */
  @NotNull(message = "There should be bugs flag.")
  public boolean bugs;

  /**
   * Flag to indicate presence of clouds.
   */
  public boolean clouds;

  /**
   * Flag to indicate sun light.
   */
  public boolean light;

  /**
   * Flag to indicate rain during the edition.
   */
  public boolean rain;

  /**
   * Flag to indicate snow during the edition.
   */
  public boolean snow;

  /**
   * Date of the edition.
   */
  public Date date;

  /**
   * Edition number.
   */
  public Integer edition;

  /**
   * Edition unique identifier.
   */
  @Id
  public String id;

  /**
   * Maximum registered temperature.
   */
  public Integer tempMax;

  /**
   * Minimum registered temperature.
   */
  public Integer tempMin;

  /**
   * Edition event name.
   */
  public String event;

  /**
   * Edition track.
   */
  public String track;

  /**
   * Empty constructor.
   */
  public Edition() {
    this.bugs = false;
    this.clouds = false;
    this.date = null;
    this.edition = 0;
    this.event = null;
    this.light = false;
    this.rain = false;
    this.snow = false;
    this.tempMax = -10;
    this.tempMin = 40;
    this.track = null;
  }

  /**
   * Default constructor.
   */
  public Edition(final boolean bugs, final boolean clouds, final boolean light, final boolean rain,
      final boolean snow, final Date date, final Integer edition, final Integer tempMax, final Integer tempMin,
      final String track, final String event) {
    this.bugs = bugs;
    this.clouds = clouds;
    this.date = date;
    this.edition = edition;
    this.event = event;
    this.light = light;
    this.rain = rain;
    this.snow = snow;
    this.tempMax = tempMax;
    this.tempMin = tempMin;
    this.track = track;
  }

  @Override
  public String toString() {
    return String.format(
        "Edition[id=%s, bugs=%b, clouds=%b, date='%tc', edition=%d, event='%s', light=%b, rain=%b, snow=%b, tempMax=%d, tempMin=%d, track='%s']",
        this.id, this.bugs, this.clouds, this.date, this.edition, this.event, this.light, this.rain, this.snow,
        this.tempMax, this.tempMin, this.track);
  }

}
