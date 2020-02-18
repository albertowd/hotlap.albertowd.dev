package br.com.albertowd.timingservice.interfaces.rest;

import java.util.List;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import br.com.albertowd.timingservice.infra.models.Edition;
import br.com.albertowd.timingservice.infra.repositories.EditionRepository;

@RequestMapping("/api/editions")
@RestController
@Tag(description = "Edition operations", name = "Editions")
public class EditionController {
  private final EditionRepository repo;

  EditionController(final EditionRepository repo) {
    this.repo = repo;
  }

  @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE, value="")
  @Operation(description = "Finds all the editions available on the database and filters by an optional event.", summary = "Finds all editions.", tags = { "Editions" })
  @ResponseBody
  @ResponseStatus(HttpStatus.OK)
  List<Edition> find(@RequestParam(required = false) final String event) {
    return null != event ? repo.findByEventRegex(event) : repo.findAll();
  }

  @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE, value="/{id}")
  @Operation(description = "Finds a editions by its identifier on the database.", summary = "Finds a edition by its identifier.", tags = { "Editions" })
  @ResponseBody
  @ResponseStatus(HttpStatus.OK)
  Edition one(@PathVariable final String id) {
    return repo.findById(id).orElseThrow(() -> new IllegalArgumentException(id));
  }
}
