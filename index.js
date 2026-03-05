document.addEventListener("DOMContentLoaded", () => {
    const slider = document.querySelector(".slider")
    const list = document.querySelector(".list")

    setTimeout(()=> {    
        const sliderInit = () => {
            const sliderItems = document.querySelectorAll('.item');
            slider.classList.add('play');
            list.appendChild(sliderItems[0]);
        }
        setInterval(() => {
            sliderInit()
        }, 15000)
    }, 8000)
})