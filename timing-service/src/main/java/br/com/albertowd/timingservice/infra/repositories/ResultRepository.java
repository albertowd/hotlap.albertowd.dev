package br.com.albertowd.timingservice.infra.repositories;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import br.com.albertowd.timingservice.infra.models.Result;

public interface ResultRepository extends MongoRepository<Result, String> {

  public List<Result> findByEdition(final Integer edition);

  public List<Result> findByEditionAndEventRegex(final Integer edition, final String event);

  public List<Result> findByEventRegex(final String event);

}
