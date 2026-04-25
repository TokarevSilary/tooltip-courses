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
        const position = currentTarget.getBoundingClientRect();

        tooltip = document.createElement("div");
        tooltip.innerHTML = title;
        tooltip.classList.add("tooltip");
        tooltip.style.position = "absolute";
        tooltip.style.top = position.bottom + window.scrollY + "px";
        tooltip.style.left = position.left + window.scrollX + "px";
        document.body.appendChild(tooltip);
    })
})