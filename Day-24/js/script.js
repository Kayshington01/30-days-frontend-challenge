const heading = document.querySelector('h1');
const button = document.querySelector('button');
const image = document.querySelector('img');
const list = document.querySelector('ul');

heading.textContent = "Hello From JavaScript! By Kayshington";
heading.style.color = "blue";

heading.classList.add("highlight");
heading.classList.toggle("highlight");
heading.classList.remove("highlight");

image.src = "image/greenforest.jpg";
image.setAttribute("alt", "A beautiful scenery");

const item = document.createElement('li');
item.textContent = "A New List Item";
list.append(item);

const moods = [
    {title:"Good Morning", color:"lightskyblue"},
    {title:"Good Afternoon", color:"lightcoral"},
    {title:"Good Evening", color:"lightgoldenrodyellow"}
]

let moodIndex = 0;

function applyMood() {
    heading.textContent = moods[moodIndex].title;

    document.body.style.backgroundColor = moods[moodIndex].color;
}

moodIndex++;

if (moodIndex === moods.length) {
    moodIndex = 0;
}

button.addEventListener("click", () =>  {
    moodIndex = (moodIndex + 1) % moods.length;
    applyMood();
});

applyMood();