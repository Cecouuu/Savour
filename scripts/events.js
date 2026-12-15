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

async function filterDishesFromSpecificIngredient() {
    try{
        const dishes = await dishesArray(dishTextArea.value);
        errorCaught.style.display = "none";

        if (dishes === undefined || dishes === null || dishes[0] === ""){
            throw new Error()
        }

        if (dishTextArea.value === ""){
            invalidInputResponse.style.display = `flex`;
            invalidInputResponse.textContent = "There is no match of what you are looking!";
            heroContainer.appendChild(invalidInputResponse);
            dishRespondBox.classList.remove("dishRespondBoxActive");
            return console.log("There is no match of what you are looking!");
        }
        dishRespondBox.classList.add("dishRespondBoxActive");
        dishRespondBox.replaceChildren("");
        invalidInputResponse.style.display = `none`;
        for (const dish of dishes){
            if (dish === null){
                invalidInputResponse.style.display = `flex`;
                invalidInputResponse.textContent = "There is no match of what you are looking!";
                heroContainer.appendChild(invalidInputResponse);
                dishRespondBox.classList.remove("dishRespondBoxActive");
                console.log("There is no match of what you are looking!");
                break;
            }
            else {
                generateCard(dishRespondBox, dish);
            }
        }
        // dishes.forEach(dish => {
        //     if (dish === null){
        //         invalidInputResponse.style.display = `flex`;
        //         invalidInputResponse.textContent = "There is no match of what you are looking!";
        //         heroContainer.appendChild(invalidInputResponse);
        //         dishRespondBox.classList.remove("dishRespondBoxActive");
        //         return console.log("There is no match of what you are looking!");
        //     }
        //     else{
        //         generateCard(dishRespondBox, dish);
        //     }
        // })
    }
    catch (error){
        console.log(error.message);
        dishRespondBox.classList.remove("dishRespondBoxActive");
        errorCaught.style.display = "flex";
        errorCaught.textContent = "Error appeared in API request!";
    }
}

export function startingEvents () {
    submitDish.addEventListener(`click`, () =>{
        filterDishesFromSpecificIngredient();
    })
}