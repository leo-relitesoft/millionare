
class Stage {
    constructor(i, data) {
        Object.assign(this, data);
        this.index = i
    }

}

class Quiz {

    #stage
    #choices = {}

    constructor() {
        for (const id of ['A', 'B', 'C', 'D']) {
            const el = this.get('choice-' + id)
            this.#choices[id] = el;
            el.parentElement.addEventListener('click', this.onChoice(id))
        }

        this.get('hint-phone').addEventListener('click', () => {
            confetti({
              particleCount: 500,
              spread: 500,
              origin: { y: 0.4 }
            });
  })
        this.setStage(0)
    }

    setStage = (i) => {
        this.#stage = new Stage(i, questions[i])
        const stage = this.#stage
        this.get('question').innerText = stage.question
        for (const id of ['A', 'B', 'C', 'D']) {
            this.#choices[id].innerText = stage.answers[id]
        }
    }

    next = () => {
        const idx = this.#stage.index + 1
        if (!questions[idx]) return false
        this.setStage(this.#stage.index + 1)
        return true
    }

    get(id) {
        return document.getElementById(id)
    }

    onChoice = (id) => {
        return function() {
            console.log("choice:" + id)
        }
    }

}

document.addEventListener("DOMContentLoaded", () => {
    const quiz = new Quiz();

    const nextButton = document.getElementById('hint-users');

    if (nextButton) {
        nextButton.addEventListener('click', quiz.next);
    } else {
        console.error('Element with id="hint-users" was not found');
    }
})