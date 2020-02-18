package br.com.albertowd.timingservice.interfaces.rest.runner;

import java.util.ArrayList;
import java.util.List;
import java.util.logging.Logger;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;

import br.com.albertowd.timingservice.infra.models.Edition;
import br.com.albertowd.timingservice.infra.models.Result;
import br.com.albertowd.timingservice.infra.repositories.EditionRepository;
import br.com.albertowd.timingservice.infra.repositories.ResultRepository;

public class RestRunner implements CommandLineRunner {
  @Autowired
  private EditionRepository editionRepo;

  private Logger logger = Logger.getLogger("Runner");

  @Autowired
  private ResultRepository resultRepo;

  private void populateEditions() {
    List<Edition> editions = new ArrayList<Edition>();
    List<String> lines = ResourceListLoader.fromStream("editions.json");
    Gson gson = new GsonBuilder().create();

    for (String line : lines) {
      editions.add(gson.fromJson(line, Edition.class));
    }

    editionRepo.saveAll(editions);
  }

  private void populateResults() {
    List<Result> results = new ArrayList<Result>();
    List<String> lines = ResourceListLoader.fromStream("results.json");
    Gson gson = new GsonBuilder().create();

    for (String line : lines) {
      results.add(gson.fromJson(line, Result.class));
    }

    resultRepo.saveAll(results);
  }

  @Override
  public void run(final String... args) throws Exception {
    logger.info("Starting runner...");

    if (0L == editionRepo.count()) {
      logger.warning("No editions found, populating...");
      this.populateEditions();
    }

    if (0L == resultRepo.count()) {
      logger.warning("No results found, populating...");
      this.populateResults();
    }
  }
}