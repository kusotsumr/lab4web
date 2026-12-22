package org.example;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.server.ResponseStatusException;

@Controller
public class PointController {
    private final ResultBean resultBean;

    public PointController(ResultBean resultBean) {
        this.resultBean = resultBean;
    }

    @GetMapping("/")
    public String statistics(Model model) {
        model.addAttribute("stats", resultBean.getStatistics());
        return "statistics";
    }

    @GetMapping("/points")
    public String points(@RequestParam(value = "r", defaultValue = "0") int r, Model model) {
        model.addAttribute("radius", r >= 1 && r <= 5 ? r : null);
        model.addAttribute("results", resultBean.getResults());
        return "points";
    }

    @PostMapping("/check")
    public String check(@RequestParam("x") double x, @RequestParam("y") double y,
                        @RequestParam("r") int r,
                        @RequestParam(value = "graph", defaultValue = "false") boolean graph) {
        boolean valid = graph
                ? Math.abs(x) <= 6 && Math.abs(y) <= 6
                : x >= -4 && x <= 4 && x == Math.rint(x) && y > -5 && y < 3;
        if (!valid || r < 1 || r > 5) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        }

        resultBean.add(new Result(x, y, r));
        return "redirect:/points?r=" + r;
    }

    @PostMapping("/clear")
    public String clear() {
        resultBean.clear();
        return "redirect:/";
    }
}
