package com.nyashataru.erp.controller;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.lang.reflect.Field;
import java.util.List;

public abstract class AbstractCrudController<T> {
    protected abstract JpaRepository<T, Long> repository();

    @GetMapping
    public List<T> all() {
        return repository().findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<T> one(@PathVariable Long id) {
        return repository().findById(id).map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public T create(@RequestBody T entity) {
        return repository().save(entity);
    }

    @PutMapping("/{id}")
    public ResponseEntity<T> update(@PathVariable Long id, @RequestBody T entity) {
        if (!repository().existsById(id)) return ResponseEntity.notFound().build();
        setEntityId(entity, id);
        return ResponseEntity.ok(repository().save(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository().existsById(id)) return ResponseEntity.notFound().build();
        repository().deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private void setEntityId(T entity, Long id) {
        try {
            Field field = entity.getClass().getDeclaredField("id");
            field.setAccessible(true);
            field.set(entity, id);
        } catch (NoSuchFieldException | IllegalAccessException ignored) {
            // If entity has no id field reflection path, repository save semantics apply as fallback.
        }
    }
}
