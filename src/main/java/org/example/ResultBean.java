package org.example;

import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Component
public class ResultBean {
    private final List<Result> results = new ArrayList<>();
    private String lastClear = "Ещё не было";

    public synchronized void add(Result result) {
        results.add(0, result);
    }

    public synchronized List<Result> getResults() {
        return List.copyOf(results);
    }

    public synchronized Statistics getStatistics() {
        long hits = results.stream().filter(Result::hit).count();
        return new Statistics(results.size(), hits, results.size() - hits, lastClear);
    }

    public synchronized void clear() {
        results.clear();
        lastClear = LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm:ss"));
    }

    public record Statistics(int total, long hits, long misses, String lastClear) {}
}
