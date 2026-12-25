console.log("Hello world!");
const lengthAreaSlider = document.getElementById("lengthAreaSlider");
const lengthLabel_1 = document.getElementById("lengthLabel_1");
const areaLabel_1 = document.getElementById("areaLabel_1");
const areaAnimal = document.getElementById("areaAnimal");

const lengthVolumeSlider = document.getElementById("lengthVolumeSlider");
const lengthLabel_2 = document.getElementById("lengthLabel_2");
const volumeLabel_1 = document.getElementById("volumeLabel_1");
const volumeAnimal = document.getElementById("volumeAnimal");

const lengthAreaVolumeSlider = document.getElementById("lengthAreaVolumeSlider");
const lengthLabel_3 = document.getElementById("lengthLabel_3");
const areaLabel_2 = document.getElementById("areaLabel_2");
const volumeLabel_2 = document.getElementById("volumeLabel_2");
const saVolRatio = document.getElementById("saVolRatio");

lengthAreaSlider.addEventListener("input", () => {
    const length = lengthAreaSlider.value;
    // console.log("length:", length);
    // console.log("length squared:", Math.pow(length, 2));
    lengthLabel_1.textContent = length;
    areaLabel_1.textContent = Math.pow(length, 2);

    areaAnimal.style.width = length * 50 + "px";
    areaAnimal.style.height = length * 50 + "px";
})

lengthVolumeSlider.addEventListener("input", () => {
    const length = lengthVolumeSlider.value;
    // console.log("length:", length);
    // console.log("length squared:", Math.pow(length, 2));
    lengthLabel_2.textContent = length;
    volumeLabel_1.textContent = Math.pow(length, 3);
    
    volumeAnimal.style.width = length * 75 + "px";
})

lengthAreaVolumeSlider.addEventListener("input", () =>{
    const length = lengthAreaVolumeSlider.value;
    lengthLabel_3.textContent = length;
    areaLabel_2.textContent = Math.pow(length, 2);
    volumeLabel_2.textContent = Math.pow(length, 3);

    saVolRatio.textContent = Math.round(Math.pow(length, 2)*1000/Math.pow(length, 3))/1000;
})