const loadDrinks = (id = "") => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${id}`)
        .then(res => res.json())
        .then(data => {


            displayDrinks(data.drinks)

        })
}


const displayDrinks = (drinks) => {
    //  console.log(drinks);

    const cardContainer = document.getElementById("card-container")
    cardContainer.innerHTML = ""
    if (drinks === null) {

        cardContainer.innerHTML = /* html*/
            ` <div class="flex flex-col items-center justify-center col-span-full gap-4 -mr-30">
            <img src="./assets/Icon.png" alt="">
            <p class="font-bold text-xl">No drink here</p>
        </div>`
        return
    }

    drinks.forEach(drink => {
        // console.log(drink.strGlass);

        const card = document.createElement("div")
        card.innerHTML =/* html*/ `
    
    <figure>
                    <img src=${drink.strDrinkThumb} alt="Shoes" />
                </figure>
                <div class="card-body">
                    <h2 class="font-bold text-xl ">
                       Name : ${drink.strGlass}
                        
                    </h2>
                    <p class="font-semibold ">Category : ${drink.strCategory} </p>
                    <p class="font-semibold truncate">Instruction : ${drink.strInstructions}</p>
                    <div class="card-actions justify-center">
                        <div onclick="cartAddDetails('${drink.idDrink}')" class="badge badge-outline cursor-pointer select-none">Add to cart</div>
                        <div onclick="detailsLoad('${drink.idDrink}')" class="badge badge-outline cursor-pointer select-none">Details</div>
                    </div>
             </div>
    
    
    `

        card.classList.add("card", "bg-base-100", "shadow-sm")
        cardContainer.append(card)
    })


}

const cartAddDetails = (id) => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then(res => res.json())
        .then(data => {

            cartDisplay(data.drinks[0])
        })

}

let count=0
const cartDisplay = (data) => {
    count++
    console.log(count);
    const table = document.getElementById("table-container")
    const tbody = document.createElement("tbody")
    const totalCount=document.getElementById("total-count")
   

    if(count>7){
        alert("You have limit yout cross ? Max limit : 7")
        return
    }

     totalCount.innerText=`${count}`
    tbody.innerHTML =/* html*/
        `
     <tr>
        <th>${count}</th>
        <th>
            <div class="avatar">
                <div class="ring-primary ring-offset-base-100 h-8 w-8 rounded-full ring-2 ring-offset-2">
                    <img src=${data.strDrinkThumb} />
                </div>
            </div>
        </th>
        <th>${data.strGlass}</th>
    </tr>
    `
    table.append(tbody)
}


const detailsLoad = (id) => {


    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then(res => res.json())
        .then(data => {

            displayDetails(data.drinks[0])

        })


}


const displayDetails = (data) => {

    console.log(data);
    const modal = document.getElementById("details_load")
    const div = document.createElement("div")
    div.innerHTML =/* html */ `
    
    <div class=" bg-base-100 image-full w-full shadow-sm">
                <figure>
                    <img src=${data.strDrinkThumb} alt="Shoes" />
                </figure>
                <div class="card-body">
                    <h2 class="card-title">${data.strGlass}</h2>
                    <p class="mt-8">
                        Details
                    </p>
                    <p class="font-bold text-lg">category : ${data.strCategory}</p>
                    <p class="font-bold text-lg">Alcohol : ${data.strAlcoholic}</p>
                    <p>${data.strInstructions}</p>

                </div>
            </div>
            <div class="modal-action p-8">
                <form method="dialog">
                    <!-- if there is a button in form, it will close the modal -->
                    <button class="btn">Close</button>
                </form>
            </div>
    
    `

    div.classList.add("modal-box", "p-0", "overflow-hidden")
    modal.append(div)
    modal.showModal()
}
const searchDrink = () => {
    const input = document.getElementById("search-input")
    loadDrinks(input.value)
    input.value = ""

}
loadDrinks("margarita")