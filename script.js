console.log("Hello world!");
const lengthAreaSlider = document.getElementById("lengthAreaSlider");
const lengthLabel_1 = document.getElementById("lengthLabel_1");
const areaLabel_1 = document.getElementById("areaLabel_1");
const areaAnimal = document.getElementById("areaAnimal");


lengthAreaSlider.addEventListener("input", () => {
    const length = lengthAreaSlider.value;
    console.log("lenght:", length);
    console.log("length squared:", Math.pow(length, 2));
    lengthLabel_1.textContent = length;
    areaLabel_1.textContent = Math.pow(length, 2);

    areaAnimal.style.width = length * 50 + "px";
    areaAnimal.style.height = length * 50 + "px";
})
