package com.unou.domain.model;

import com.unou.domain.valueobject.SampleId;

import java.util.Objects;

/**
 * Sample aggregate root. Pure Java: no Spring / JPA annotations.
 * The JPA representation lives in infrastructure (SampleJpaEntity).
 */
public class Sample {

    private final SampleId id;
    private String name;

    /** Rehydration constructor (used by mappers when loading from storage). */
    public Sample(SampleId id, String name) {
        this.id = Objects.requireNonNull(id, "id must not be null");
        this.name = name;
    }

    /**
     * Factory method creating a brand-new Sample.
     */
    public static Sample create(String name) {
        // TODO: validate invariants (e.g. name not blank) and register a SampleCreatedEvent
        throw new UnsupportedOperationException("TODO: Sample.create");
    }

    public SampleId getId() {
        return id;
    }

    public String getName() {
        return name;
    }
}
