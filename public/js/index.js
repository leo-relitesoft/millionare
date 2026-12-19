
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
    #modalUsers
    #modalFriend

    constructor() {
        this.initModals()
        this.initScore()
        this.initHints()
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
            setTimeout(this.modalSuccess, 1500)
        } else {
            this.makeFailure(el)
            setTimeout(this.modalFailure, 2000)
        }
    }

    makeSuccess = (el) => {
            el.classList.add('correct')
            this.celebrate()
            setTimeout(this.celebrate, 500)
            setTimeout(this.celebrate, 1000)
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

        this.#modalUsers = document.getElementById('modal-users');
        document.getElementById('modal-users-close').addEventListener('click', this.closeModalUsers);

        this.#modalFriend = document.getElementById('modal-friend');
        document.getElementById('modal-friend-close').addEventListener('click', this.closeModalFriend);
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

    closeModalFriend = () => {
        this.#modalFriend.close()
    }

    closeModalUsers = () => {
        this.#modalUsers.close()
    }


    initScore = () => {
        for(const child of this.get('score').children) {
            const id = parseInt(child.id.slice(-2))
            this.#score[id] = child
        }
    }

    initHints = () => {
        this.get('hint-50').onclick = this.hint50
        this.get('hint-users').onclick = this.hintUsers
        this.get('hint-friend').onclick = this.hintFriend
    }

    hint50 = (event) => {
        switch (this.#stage.correct.key) {
            case 'A':
            case 'D':
                this.makeFailure(this.#choices['B'])
                this.makeFailure(this.#choices['C'])
                break;
            case 'B':
            case 'C':
                this.makeFailure(this.#choices['A'])
                this.makeFailure(this.#choices['D'])
                break
        }
        this.buttonDisable(event.currentTarget)
    }

    hintUsers = (event) => {
        this.buttonDisable(event.currentTarget)
        const votes = {'A':0, 'B':0, 'C':0, 'D':0}
        let total = 0
        for (const key of Object.keys(votes) ) {
            let value  = Math.random();
            if (key === this.#stage.correct.key) {
                value *= 3
            }
            votes[key] = value
            total +=value
        }
        for (const key of Object.keys(votes) ) {
            let value = Math.round(votes[key] * 100 / total)
            const height = value + '%'
            const bar = this.get('data-' + key);
            bar.querySelector(".chart-label").innerText = height
            bar.querySelector(".chart-value").style.height= height
        }

        this.#modalUsers.showModal()
    }

    hintFriend = (event) => {
        this.get("modal-friend-text").innerText = this.#stage.answers[this.#stage.correct.key]
        this.#modalFriend.showModal()
        this.buttonDisable(event.currentTarget)
    }

    buttonDisable = (button) => {
        button.classList.add('disabled')
        button.onclick = null

    }

}

document.addEventListener("DOMContentLoaded", () => {
    const quiz = new Quiz();
})