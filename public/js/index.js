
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
    #modal

    constructor() {
        this.initModal()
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
            setTimeout(this.showModal, 1500)
            this.setScore()
    }

    makeFailure = (el) => {
            el.classList.add('animate__hinge')
            setTimeout((element)=>element.style.opacity='0%', 2000, el)
    }

    setScore = () => {
        const i = this.#stage.index
        this.#score[i].classList.add("success")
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

    initModal = () => {
        this.#modal = document.getElementById('modal-dialog');
        document.getElementById('modal-close').addEventListener('click', this.closeModal);
    }

    showModal = () => {
        this.#modal.showModal()
    }

    closeModal = () => {
        this.#modal.close()
        this.next()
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