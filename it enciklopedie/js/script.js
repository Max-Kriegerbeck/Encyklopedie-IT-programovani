function searchTerm() {

    let input =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    let items =
        document.querySelectorAll("#searchList li");

    items.forEach(item => {

        let text =
            item.textContent.toLowerCase();

        if(text.includes(input)){
            item.style.display = "";
        }
        else{
            item.style.display = "none";
        }

    });

}