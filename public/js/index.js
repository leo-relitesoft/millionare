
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
            el.addEventListener('click', this.makeChoice)
        }

        this.setStage(0)
    }

    setStage = (i) => {
        this.#stage = new Stage(i, questions[i])
        const stage = this.#stage
        console.log(stage)
        this.get('question').innerText = stage.question
        for (const id of ['A', 'B', 'C', 'D']) {
            const el = this.#choices[id]
            const child = el.querySelector('.choice_text')
            child.innerText = stage.answers[id]
            el.style.opacity='100%'
            el.className='answers_choice'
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

    makeChoice = (event) => {
        const el = event.currentTarget
        if (this.isCorrect(el)) {
            el.classList.add('correct')
            this.celebrate()
            setTimeout(this.celebrate, 500)
            setTimeout(this.celebrate, 1000)
        } else {
            el.classList.add('animate__hinge')
            setTimeout((element)=>element.style.opacity='0%', 2000, el)
        }
    }

    isCorrect = (el) => {
        console.log(el.id)
        console.log(this.#stage.correct.key)
        const key = el.id.at(-1);
        return key === this.#stage.correct.key
    }

    celebrate = () => {
        confetti({
            particleCount: 500,
            spread: 500,
            origin: { y: 0.4 }
        })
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

    const modal = document.getElementById('myModal');
    document.getElementById('hint-users').addEventListener('click', () => modal.showModal());
    document.getElementById('closeBtn').addEventListener('click', () => modal.close());

})