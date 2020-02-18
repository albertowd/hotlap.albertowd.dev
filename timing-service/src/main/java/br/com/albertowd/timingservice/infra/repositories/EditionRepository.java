package br.com.albertowd.timingservice.infra.repositories;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import br.com.albertowd.timingservice.infra.models.Edition;

public interface EditionRepository extends MongoRepository<Edition, String> {

  public List<Edition> findByEventRegex(final String event);

}
