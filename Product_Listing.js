//new elements for id handling
const mainImage = document.querySelector("#mainImage img");//ID's of images
const thumb1 = document.querySelector("#thumb1");
const thumb2 = document.querySelector("#thumb2");
const thumb3 = document.querySelector("#thumb3");
const thumb4 = document.querySelector("#thumb4");

//redid images as src
const Item_1 = new Item(
  // "images/product1/img1.jpg",
  // "images/product1/img2.jpg",
  // "images/product1/img3.jpg",
  // "images/product1/img4.jpg",
  "Images/image.png",
  // Don't know if/how to rename file on github so leaving typo as is
  "Images/Bule_Paper_Toad.jpg",
  "Images/Green_Paper_Toad.jpg",
  "Images/Purple_Paper_Toad.jpg",
  "Name of item 1",
  "detail/product description of item 1",
  "19.99",
  "01",
);
const Item_2 = new Item(
  "images/product2/img1.jpg",
  "images/product2/img2.jpg",
  "images/product2/img3.jpg",
  "images/product2/img4.jpg",
  "Name of item 2",
  "detail/product description of item 2",
  "27.89",
  "02",
);
const Item_3 = new Item(
  "images/product3/img1.jpg",
  "images/product3/img2.jpg",
  "images/product3/img3.jpg",
  "images/product3/img4.jpg",
  "Name of item 3",
  "detail/product description of item 3",
  "35.99",
  "03",
);
const Item_4 = new Item(
  "images/product4/img1.jpg",
  "images/product4/img2.jpg",
  "images/product4/img3.jpg",
  "images/product4/img4.jpg",
  "Name of item 4",
  "detail/product description of item 4",
  "86.88",
  "04",
);

//added setAttribute() to change src within gallery 
//triggered when product is clicked inside homepage to switch to product listing html and its contents
function showItemSummary(event) {
  const clickedButtonId = event.target.id;

  switch (clickedButtonId) {
    case buttonItem1: //replace with button id
      mainImage.setAttribute("src", Item_1.thumb1)
      mainImage.setAttribute("src", Item_1.thumb2)
      mainImage.setAttribute("src", Item_1.thumb3)
      mainImage.setAttribute("src", Item_1.thumb4)
      itemSummary.textContent = Item_1.detail;
      itemPrice.textContent = Item_1.price;
      itemName.textContent = Item_1.name;
      itemId.textContent = Item_1.productId;
      break;
    case buttonItem2:
      mainImage.setAttribute("src", Item_2.image1)
      mainImage.setAttribute("src", Item_2.image2)
      mainImage.setAttribute("src", Item_2.image3)
      mainImage.setAttribute("src", Item_2.image4)
      itemSummary.textContent = Item_2.detail;
      itemPrice.textContent = Item_2.price;
      itemName.textContent = Item_2.name;
      itemId.textContent = Item_2.productId;
      break;
    case buttonItem3:
      mainImage.setAttribute("src", Item_3.image1)
      mainImage.setAttribute("src", Item_3.image2)
      mainImage.setAttribute("src", Item_3.image3)
      mainImage.setAttribute("src", Item_3.image4)
      itemSummary.textContent = Item_3.detail;
      itemPrice.textContent = Item_3.price;
      itemName.textContent = Item_3.name;
      itemId.textContent = Item_3.productId;
      break;
    case buttonItem4:
      mainImage.setAttribute("src", Item_4.image1)
      mainImage.setAttribute("src", Item_4.image2)
      mainImage.setAttribute("src", Item_4.image3)
      mainImage.setAttribute("src", Item_4.image4)
      itemSummary.textContent = Item_4.detail;
      itemPrice.textContent = Item_4.price;
      itemName.textContent = Item_4.name;
      itemId.textContent = Item_4.productId;
      break;
  }
}

// function 