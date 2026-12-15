// --------------------------------------------------
//     Deliciuos dishes
// Created by Tsvetoslav Krumov
// 2026
//
// Portfolio Project
//
// Copyright (c) 2026 Tsvetoslav Krumov
// All Rights Reserved.
//
//     This project is published for educational and portfolio purposes only.
//
//     Unauthorized copying, redistribution or claiming this project as your own is prohibited.
// --------------------------------------------------

import {dishesArray} from "./api.js"
import {generateCard} from "./renderCards.js";

const submitDish = document.querySelector("#submitDish");
const dishTextArea = document.querySelector("#dishTextArea");
const dishRespondBox = document.querySelector(".dishRespondBox");
const heroContainer = document.querySelector("#hero-container");
const invalidInputResponse = document.querySelector("#invalidInputResponse");
const errorCaught = document.createElement("h1");
heroContainer.appendChild(errorCaught);
errorCaught.style.display = "none";

async function filterDishesFromSpecificIngredient() {
    try{
        const dishes = await dishesArray(dishTextArea.value);
        errorCaught.style.display = "none";
        if (dishes === undefined || dishes === null ){
            throw new Error("No dishes found, API request failed.");
        }
        if (dishes){
            isArrayEmpty(dishes);
            if (dishes){
                dishRespondBox.classList.add("dishRespondBoxActive");
                dishRespondBox.replaceChildren("");
                invalidInputResponse.style.display = `none`;

                dishes.forEach((dish)=> { generateCard(dishRespondBox, dish); });
            }else{
                return isUserInputEmpty();
            }
        }
    }
    catch (error){
        console.log(error.message);
        dishRespondBox.classList.remove("dishRespondBoxActive");
        invalidInputResponse.style.display = `none`;

        errorCaught.style.display = "flex";
        errorCaught.textContent = "Error appeared in API request!";
    }
}

export function startingEvents () {
    submitDish.addEventListener(`click`, () =>{
        filterDishesFromSpecificIngredient();
    })
}
function isArrayEmpty(dishesArray){
    if (dishesArray.length === 0){
        errorCaught.style.display = "none";
        invalidInputResponse.style.display = `flex`;
        invalidInputResponse.textContent = "There is no match of what you are looking!";
        heroContainer.appendChild(invalidInputResponse);
        dishRespondBox.classList.remove("dishRespondBoxActive");
        console.log("There is no match of what you are looking!");
        return false;
    }
}
function isUserInputEmpty(){
    if (dishTextArea.value === ""){
        errorCaught.style.display = "none";
        invalidInputResponse.style.display = `flex`;
        invalidInputResponse.textContent = "You must type something before the search!";
        heroContainer.appendChild(invalidInputResponse);
        dishRespondBox.classList.remove("dishRespondBoxActive");
        console.log("You must type something before the search!");
    }
}