
class Stage {
    constructor(i, data) {
        Object.assign(this, data);
        this.index = i
    }

}

class Quiz {

    #stage
    #choices = {}
    #score = {}
    #modalSuccess
    #modalFailure

    constructor() {
        this.initModals()
        this.initScore()
        for (const id of ['A', 'B', 'C', 'D']) {
            const el = this.get('choice-' + id)
            this.#choices[id] = el;
            el.addEventListener('click', this.makeChoice)
        }

        this.setStage(1)
    }

    setStage = (i) => {
        this.#stage = new Stage(i, questions[i])
        const stage = this.#stage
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
            this.makeSuccess(el)
        } else {
            this.makeFailure(el)
        }
    }

    makeSuccess = (el) => {
            el.classList.add('correct')
            this.celebrate()
            setTimeout(this.celebrate, 500)
            setTimeout(this.celebrate, 1000)
            setTimeout(this.modalSuccess, 1500)
            this.setScore()
    }

    makeFailure = (el) => {
            el.classList.add('animate__hinge')
            setTimeout((element)=>element.style.opacity='0%', 2000, el)
            setTimeout(this.modalFailure, 2000)
    }

    setScore = () => {
        const i = this.#stage.index
        this.#score[i].classList.add("success")
    }

    isCorrect = (el) => {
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

    initModals = () => {
        this.#modalSuccess = document.getElementById('modal-success');
        document.getElementById('modal-success-close').addEventListener('click', this.closeModalSuccess);

        this.#modalFailure = document.getElementById('modal-failure');
        document.getElementById('modal-failure-close').addEventListener('click', this.closeModalFailure);
    }

    modalSuccess = () => {
        this.#modalSuccess.querySelector('#modal-success-text').innerText = this.#stage.correct.comment
        this.#modalSuccess.showModal()
    }

    modalFailure = () => {
        this.#modalFailure.showModal()
    }

    closeModalSuccess = () => {
        this.#modalSuccess.close()
        this.next()
    }

    closeModalFailure = () => {
        this.#modalFailure.close()
    }

    initScore = () => {
        for(const child of this.get('score').children) {
            const id = parseInt(child.id.slice(-2))
            this.#score[id] = child
        }
    }

}

document.addEventListener("DOMContentLoaded", () => {
    const quiz = new Quiz();
})