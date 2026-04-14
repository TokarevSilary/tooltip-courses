let ourText = document.querySelectorAll(".has-tooltip");
let currentTarget = null;
let tooltip = null;

ourText.forEach(el => {
    el.addEventListener("click", event => {
        event.preventDefault();
        const target = event.currentTarget;
        if (target === currentTarget) {
            document.querySelectorAll(".tooltip").forEach(
                el => el.remove()
            );
            currentTarget = null;
            tooltip = null;
            return;
        }

        document.querySelectorAll(".tooltip").forEach(
            el => el.remove()
        );

        const title = target.getAttribute("title");
        currentTarget = target;

        tooltip = document.createElement("div");
        tooltip.innerHTML = title;
        tooltip.classList.add("tooltip");
        target.insertAdjacentElement("afterend", tooltip);
        updatePosition()
    })
})

function updatePosition() {
    if(!currentTarget || !tooltip) return;

    const position = currentTarget.getBoundingClientRect();
    tooltip.style.top = position.bottom + "px";
    tooltip.style.left = position.left + "px";
}

window.addEventListener("resize", updatePosition);
window.addEventListener("scroll", updatePosition);