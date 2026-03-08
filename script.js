// main container
const app = document.getElementById("app")

// navigation
const nav = document.createElement("div")
nav.style.display = "flex"
nav.style.justifyContent = "space-between"
nav.style.background = "gray"
nav.style.color = "black"
nav.style.padding = "15px"

const logo = document.createElement("h2")
logo.innerText = "Bhavani"

const menu = document.createElement("div")

const sections = ["Home","About","Skills","Projects","Contact"]

sections.forEach(sec=>{
let btn = document.createElement("button")
btn.innerText = sec
btn.style.margin="5px"
btn.onclick=()=>document.getElementById(sec).scrollIntoView()
menu.appendChild(btn)
})

nav.appendChild(logo)
nav.appendChild(menu)
app.appendChild(nav)


// HERO SECTION

const home = document.createElement("div")
home.id="Home"
home.style.height="90vh"
home.style.display="flex"
home.style.alignItems="center"
home.style.justifyContent="center"
home.style.flexDirection="column"
home.style.background="white"
home.style.color="black"

const title = document.createElement("h1")
title.innerText="Hello I'm Bhavani"

const subtitle = document.createElement("p")
subtitle.innerText="Java Full Stack Developer | JavaScript Learner"

const button = document.createElement("button")
button.innerText="Hire Me"
button.onclick=()=>alert("Thanks for visiting my portfolio!")

home.appendChild(title)
home.appendChild(subtitle)
home.appendChild(button)

app.appendChild(home)


// ABOUT SECTION

const about = document.createElement("div")
about.id="About"
about.style.padding="60px"

const aboutTitle = document.createElement("h2")
aboutTitle.innerText="About Me"

const aboutText = document.createElement("p")
aboutText.innerText="I am Bhavani, currently learning Java Full Stack Development. I enjoy building web applications using JavaScript."

about.appendChild(aboutTitle)
about.appendChild(aboutText)

app.appendChild(about)


// SKILLS SECTION
const skills = document.createElement("div")
skills.id="Skills"
skills.style.padding="60px"

const skillsTitle = document.createElement("h2")
skillsTitle.innerText="Skills"

skills.appendChild(skillsTitle)

const skillList = ["HTML","CSS","JavaScript","Java","Python"]

skillList.forEach(skill=>{
let item=document.createElement("p")
item.innerText=skill
skills.appendChild(item)
})



app.appendChild(skills)

// PROJECTS SECTION

const projects = document.createElement("div")
projects.id="Projects"
projects.style.padding="60px"

const projectTitle=document.createElement("h2")
projectTitle.innerText="Projects"

projects.appendChild(projectTitle)

const p1=document.createElement("p")
p1.innerText="Portfolio Website using JavaScript"

const p2=document.createElement("p")
p2.innerText="Stock Data Analysis using Python"

projects.appendChild(p1)
projects.appendChild(p2)

app.appendChild(projects)


// CONTACT SECTION

const contact=document.createElement("div")
contact.id="Contact"
contact.style.padding="60px"

const contactTitle=document.createElement("h2")
contactTitle.innerText="Contact"

const email=document.createElement("p")
email.innerText="Email: bhavani@email.com"


contact.appendChild(contactTitle)
contact.appendChild(email)


app.appendChild(contact)