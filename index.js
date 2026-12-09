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


let containerInfo = document.getElementById("containerInfo")
let userInfo = document.getElementById("userInfo")
let tbody = document.querySelector("tbody")

// VAR
let url = "https://randomuser.me/api"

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

    results = userCountValue.textContent
    gender = genderSelect.value
    nation = natSelect.value

    params = { "results": results }

    if (gender !== "all") params.gender = gender
    if (nation !== "All") params.nat = nation

    try {
        const response = await axios.get(url, { params })
        people = response.data.results
        sessionStorage.setItem("people", JSON.stringify(people))
        currentUserIndex = 0
        console.log(people)

    } catch (error) {
        alert(error)
    }
}

function fillUserCard() {

    const activeIcon = document.querySelector(".sprite-icon.active")
    const person = people[currentUserIndex]
   
    userSubtitle.textContent = activeIcon.dataset.value

    if (!person) {
        userText.textContent = activeIcon.dataset.text
        return
    }

    const type = activeIcon.dataset.type

    if (userPhoto) userPhoto.src = person.picture.large
    if (userCounter) userCounter.textContent = `${currentUserIndex + 1}/${people.length}`

    switch (type) {

        case "user":
            userText.textContent = `${person.name.first} ${person.name.last}`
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

        let tr = document.createElement("tr")
        tbody.appendChild(tr)

        let td = document.createElement("td")
        td.textContent = person.name.first + " " + person.name.last
        tr.appendChild(td)

        td = document.createElement("td")
        td.textContent = person.location.city
        tr.appendChild(td)

        td = document.createElement("td")
        td.textContent = person.location.state
        tr.appendChild(td)

        td = document.createElement("td")
        td.textContent = person.nat
        tr.appendChild(td)
    }
}

function createAlertClose() {

    let mailAlertClose = document.createElement("button")
    mailAlertClose.id = "mailAlertClose"
    mailAlertClose.classList.add("btn-close", "btn-close-white", "ms-3")
    mailAlertClose.addEventListener("click", alertClose)
    mailAlert.append(mailAlertClose)
}

function alertClose() {

    mailAlert.classList.remove("show")
}