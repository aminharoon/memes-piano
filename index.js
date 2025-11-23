const sound = {
    A: "sounds/a.mp3",
    W: "sounds/b.mp3",
    S: "sounds/c.mp3",
    E: "sounds/q.wav",
    D: "sounds/e.mp3",
    F: "sounds/f.mp3",
    T: "sounds/g.mp3",
    G: "sounds/u.mp3",
    U: "sounds/i.mp3",
    J: "sounds/j.mp3",
    K: "sounds/k.mp3",
    L: "sounds/t.mp3",
    O: "sounds/m.mp3",
    P: "sounds/n.mp3",
    M: "sounds/o.mp3",


}
let allKeys = document.querySelectorAll(".key");
allKeys.forEach((e) => {
    e.addEventListener('click', () => {
        console.log(e.innerText);
        playSound(e.innerText)

        e.classList.add("active")
        setTimeout(() => {
            e.classList.remove("active")
        }, 100)
        getElement(e)
    })
})
window.addEventListener('keydown', (e) => {
    playSound(e.key.toUpperCase())
    let = pressedKey = e.key.toLowerCase()

    allKeys.forEach((e) => {
        if (e.dataset.key === pressedKey) {
            getElement(e)
        }
    })

})
const playSound = (key) => {
    let src = sound[key]
    let audio = new Audio(src);
    audio.currentTime = 0

    audio.play();
}
const getElement = (e) => {
    e.classList.add("active")
    setTimeout(() => {
        e.classList.remove("active")
    }, 100)
    console.log(e);
}