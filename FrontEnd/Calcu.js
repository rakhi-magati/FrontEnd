let inp = document.querySelector("input")
function add(a) {
    inp.value += a
}
function clr() {
    inp.value = ""
}
function del() {
    inp.value = inp.value.slice(0, inp.value.length - 1)
}
function res() {
    try {
        inp.value = eval(inp.value)
    } catch (error) {
        inp.value = "Error"
        setTimeout(() => {
            inp.value = ""
        }, 1500)
    }
}