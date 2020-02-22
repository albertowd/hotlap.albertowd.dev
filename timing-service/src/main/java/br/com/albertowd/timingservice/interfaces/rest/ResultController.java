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

import br.com.albertowd.timingservice.infra.models.Result;
import br.com.albertowd.timingservice.infra.repositories.ResultRepository;

@RequestMapping("/api/results")
@RestController
@Tag(description = "Result operations", name = "Results")
public class ResultController {
  private final ResultRepository repo;

  ResultController(ResultRepository repo) {
    this.repo = repo;
  }

  @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE, value="")
  @Operation(description = "Finds all the results available on the database and filters by an optional edition or event.", summary = "Finds all results.", tags = { "Results" })
  @ResponseBody
  @ResponseStatus(HttpStatus.OK)
  List<Result> find(@RequestParam(required = false) final Integer edition, @RequestParam(required = false) final String event) {
    if (null != edition || null != event) {
      if (null != edition && null == event) {
        return repo.findByEdition(edition);
      } else if (null == edition && null != event) {
        return repo.findByEventRegex(event);
      } else {
        return repo.findByEditionAndEventRegex(edition, event);
      }
    } else {
      return repo.findAll();
    }
  }

  @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE, value="/{id}")
  @Operation(description = "Finds all the results available on the database and filters by an optional edition or event.", summary = "Finds all results.", tags = { "Results" })
  @ResponseBody
  @ResponseStatus(HttpStatus.OK)
  Result one(@PathVariable final String id) {
    return repo.findById(id).orElseThrow(() -> new IllegalArgumentException(id));
  }
}
