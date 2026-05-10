let searchText = document.getElementById("search_text");
let button = document.getElementById("button");
let imageDiv = document.getElementById("image");
let loadMore = document.getElementById("more");
let page = 1;

button.addEventListener("click", () =>
{
    let userTypeValue = searchText.value;
    searchImage(page, userTypeValue);
});
loadMore.addEventListener("click",() =>{
    let userTypeValue = searchText.value;
    page++;
    searchImage(page, userTypeValue);
});
async function searchImage(page, searchText)
{
    console.log(searchText);
    let response = await fetch('https://api.unsplash.com/search/photos?page=$(page)&query=office&client_id=s8pxt8JksGHnwg_XKEka3CBwI0x1dSUndBVN0VNHjuE&per_page=12');
    let data = await response.json();
    let result = data.results;
    result.map((items, index) =>
    {
    let imageItem = document.createElement("img");
    imageItem.src = data.results[index].urls['small'];
    imageDiv.appendChild(imageItem);
    })
}