"use strict"

// ARRAY
const genders = ["All", "Male", "Female"]
const nations = ["Tutte le nazioni", "Australia", "Brasile", "Canada", "Svizzera", "Germania", "Danimarca", "Spagna", "Finlandia", "Francia",
    "Regno Unito", "Irlanda", "India", "Iran", "Messico", "Paesi Bassi", "Norvegia", "Nuova Zelanda", "Serbia", "Turchia", "Ucraina", "Stati Uniti"]
const nationsCodes = ["All", "AU", "BR", "CA", "CH", "DE", "DK", "ES", "FI", "FR", "GB", "IE", "IN", "IR", "MX", "NL", "NO", "NZ", "RS", "TR", "UA", "US"]

// POINTERS
const currentPage = window.location.pathname.split("/").pop() || "home.html";

const navLinks = document.querySelectorAll('.nav-link')

const mailto = document.getElementById("mailto")
const mailAlert = document.getElementById("mailAlert")
const mailAlertClose = document.getElementById("mailAlertClose")

const userCountSlider = document.getElementById("userCountSlider") || false
const userCountValue = document.getElementById("userCountValue") || false
const genderSelect = document.getElementById("genderSelect") || false
const natSelect = document.getElementById("natSelect") || false
const btnGeneraUtenti = document.getElementById("btnGeneraUtenti") || false

const userPhoto = document.getElementById("user-photo") || false
const userCounter = document.getElementById("userCounter") || false
const btnPrevUser = document.getElementById("btnPrevUser") || false
const btnNextUser = document.getElementById("btnNextUser") || false

const userSubtitle = document.getElementById("userSubtitle") || false
const userText = document.getElementById("userText") || false

const btnMostraListaUtenti = document.getElementById("btnMostraListaUtenti") || false
const tableContainer = document.getElementById("tableContainer") || false

const photosGentlemen = document.getElementById("photosGentlemen") || false
const photosLadies = document.getElementById("photosLadies") || false

let containerInfo = document.getElementById("containerInfo")
let userInfo = document.getElementById("userInfo")
let tbody = document.querySelector("tbody")

// VAR
let url = "https://randomuser.me/api"
let urlMen = "https://randomuser.me/api/portraits/men/"
let urlWomen = "https://randomuser.me/api/portraits/men/"

let gender = ""
let results = 0
let nation = ""
let params = {}
let people = JSON.parse(sessionStorage.getItem("people")) || []
let currentUserIndex = 0

let activeIcon

// MAIN

for (let link of navLinks) {
    link.classList.remove("active")

    if (link.getAttribute("href").endsWith(currentPage)) {
        link.classList.add("active")
    }
}

if (userCountValue) userCountValue.textContent = userCountSlider.value

if (genderSelect && natSelect) {

    fillListBoxGender()
    fillListBoxNation()

    genderSelect.selectedIndex = 0
    natSelect.selectedIndex = 0
}

if (userSubtitle && userText) {
    setupUserInfo()
    if (people.length > 0) {
        fillUserCard()
    } else {
        fillUserInfo()
    }
}

if (photosGentlemen && photosLadies) {
    fillUserPhotos()
}

// LISTENERS

if (btnMostraListaUtenti) btnMostraListaUtenti.addEventListener("click", fillTable)
if (btnGeneraUtenti) btnGeneraUtenti.addEventListener("click", fillUserInfo)

if (userCountSlider) {
    userCountSlider.addEventListener("input", function () {
        userCountValue.textContent = this.value
    })
}

if (btnPrevUser && btnNextUser) {
    btnPrevUser.addEventListener("click", function () {
        if (currentUserIndex > 0) {
            currentUserIndex--
            fillUserCard()
        }
    })

    btnNextUser.addEventListener("click", function () {
        if (currentUserIndex < people.length - 1) {
            currentUserIndex++
            fillUserCard()
        }
    })
}

if (btnMostraListaUtenti && tableContainer) {
    btnMostraListaUtenti.addEventListener("click", function () {
        const isHidden = tableContainer.classList.contains("d-none")

        if (isHidden) {
            fillTable()
            tableContainer.classList.remove("d-none")
            btnMostraListaUtenti.textContent = "Nascondi Lista Utenti"
        } else {
            tableContainer.classList.add("d-none")
            btnMostraListaUtenti.textContent = "Mostra Lista Utenti"
        }
    })
}

mailto.addEventListener("click", function () {

    mailAlert.textContent = ""
    mailAlert.textContent = "La mail è stata inviata correttamente"
    createAlertClose()
    mailAlert.classList.add("show")
    setTimeout(alertClose, 1500)
})

// FUNCTIONS

function fillListBoxGender() {

    for (let i = 0; i < genders.length; i++) {
        let optionGen = document.createElement("option")
        optionGen.value = genders[i].toLowerCase()
        optionGen.textContent = genders[i]
        genderSelect.append(optionGen)
    }
}

function fillListBoxNation() {

    for (let i = 0; i < nations.length; i++) {
        let optionNat = document.createElement("option")
        optionNat.value = nationsCodes[i]
        optionNat.textContent = nations[i]
        if (i != 0)
            optionNat.textContent += " (" + nationsCodes[i] + ")"
        natSelect.append(optionNat)
    }
}

function setupUserInfo() {

    const icons = document.querySelectorAll(".sprite-icon")

    for (let icon of icons) {
        icon.addEventListener("mouseenter", function () {
            for (let i of icons) {
                i.classList.remove("active")
            }
            icon.classList.add("active")
            fillUserCard()
        })
    }
}

async function fillUserInfo() {

    const results = userCountValue ? userCountValue.textContent : 10
    const gender = genderSelect ? genderSelect.value : "all"
    const nation = natSelect ? natSelect.value : "All"

    const params = { results }

    if (gender !== "all") params.gender = gender
    if (nation !== "All") params.nat = nation

    try {
        const response = await axios.get(url, { params })
        people = response.data.results
        sessionStorage.setItem("people", JSON.stringify(people))
        currentUserIndex = 0

        if (userSubtitle && userText) fillUserCard()
        if (photosGentlemen && photosLadies) fillUserPhotos()
        if (tbody && tbody.children.length > 0) fillTable()

    } catch (error) {
        alert(error)
    }
}

function fillUserCard() {
    const activeIcon = document.querySelector(".sprite-icon.active")

    const person = people[currentUserIndex]
    userSubtitle.textContent = activeIcon.dataset.value

    if (!person) {
        userText.textContent = activeIcon.dataset.text || ""
        return
    }

    const type = activeIcon.dataset.type

    if (userPhoto) userPhoto.src = person.picture.large
    if (userCounter) userCounter.textContent = `${currentUserIndex + 1}/${people.length}`

    switch (type) {
        case "user":
            userText.textContent = `${person.name.title} ${person.name.first} ${person.name.last}`
            break
        case "email":
            userText.textContent = person.email
            break
        case "calendar":
            const date = new Date(person.dob.date)
            userText.textContent = date.toLocaleDateString("it-IT")
            break
        case "map":
            userText.textContent = person.location.country
            break
        case "phone":
            userText.textContent = person.phone
            break
        case "lock":
            userText.textContent = person.login.password
            break
    }
}

function fillTable() {

    tbody.innerHTML = ""

    for (let person of people) {
        const tr = document.createElement("tr")
        tbody.appendChild(tr)

        const cells = [
            `${person.name.first} ${person.name.last}`,
            person.location.city,
            person.location.state,
            person.nat
        ]

        for (let text of cells) {
            const td = document.createElement("td")
            td.textContent = text
            tr.appendChild(td)
        }
    }
}

function fillUserPhotos() {

    photosGentlemen.innerHTML = ""
    photosLadies.innerHTML = ""

    for (let person of people) {
        const img = document.createElement("img")
        img.src = person.picture.large
        img.alt = `${person.name.first} ${person.name.last}`
        img.title = `${person.name.first} ${person.name.last}`
        img.classList.add("rounded", "shadow-sm", "photo-custom")

        if (person.gender === "male") {
            photosGentlemen.appendChild(img)
        } else {
            photosLadies.appendChild(img)
        }
    }
}

function createAlertClose() {
    const closeBtn = document.createElement("button")
    closeBtn.id = "mailAlertClose"
    closeBtn.classList.add("btn-close", "btn-close-white", "ms-3")
    closeBtn.addEventListener("click", alertClose)
    mailAlert.append(closeBtn)
}

function alertClose() {
    if (mailAlert) {
        mailAlert.classList.remove("show")
    }
}