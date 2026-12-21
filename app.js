async function fetchData (path) {
    const response = await fetch(path);

    if(!response.ok){
        throw new Error(`Failed to load ${path}:${response.status}`);
    }

    return response.json();
}

function renderMain (data){
    const title = document.querySelector("#main-title");
    const address = document.querySelectorAll(".address");
    const whatsapp = document.querySelectorAll(".whatsapp");
    const map = document.querySelector(".footer__map");

    title.textContent = data.title ?? "";
    whatsapp.forEach(element => {
        element.href = `https://wa.me/${data.whatsapp ?? ""}`;
    });

    address.forEach(element => {
        element.textContent = data.address ?? "";
    });

    renderList("phone__container", data.phone);
    renderMap(data.address);
    loadPictures(data.gallery);
}

function renderMap (address) {
    const iframe = document.querySelector(".footer__map");
    if(!iframe || !address){
        return;
    }

    if(typeof(address) !== "string" || !address.trim()){
        return;
    }

    const encodedAddress = encodeURIComponent(address);

    const apiKey = "";  //ADD API KEY

    iframe.src = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodedAddress}`;

}


function renderList (containerId, dataList) {
    
    const nodeList = document.getElementById(containerId);

    if(!nodeList){
        throw new Error(`Failed to load container element`);
    }

    const fragment = document.createDocumentFragment();

    for(const item of Array.isArray(dataList) ? dataList : []){
        const child = document.createElement("a");
        console.log(`tel:${typeof(item)}`);
        child.href=`tel:${typeof(item)}`;
        child.textContent=item;

        fragment.appendChild(child);
    }

    nodeList.forEach(container => {
        container.replaceChildren(fragment);
    });
}


function renderReviews (data) {
    const review_container = document.querySelector(".review__container");

    if(!review_container || !Array.isArray(data) || !data.length){
        return;
    }

    const fragment = document.createDocumentFragment();

    for(const item of data){
        const [review, rating, name, cimg, dogname] = [item.review ?? "", item.rating ?? 0, item.name ?? "", item.cimg ?? null, item.dogname ?? ""];
        const figure = document.createElement("figure");
        figure.className = "review";
        const img = document.createElement("img");
        img.className="avatar";
        img.src=cimg;
        img.alt = name;
        const blockquote = document.createElement("blockquote");
        blockquote.textContent = review;
        const figcap = document.createElement("figcaption");
        figcap.innerHTML = `<strong>${name}</strong><br>${dogname}'s parent`;

        figure.append(img, blockquote, figcap);
        fragment.append(figure);
    }

    review_container.replaceChildren(fragment);

}

function loadPictures (gallery) {
    const gallery_container = document.querySelector(".gallery__container");

    if(!gallery_container || !Array.isArray(gallery) || !gallery.length){
        return;
    }

    const fragment = document.createDocumentFragment();

    for(const item of gallery){
        const figure = document.createElement("figure");
        figure.className = "picture";
        figure.style = `--img:url('${item}')`;
        const div = document.createElement("div"); 
        div.className = "frame";
        const img = document.createElement("img");
        img.className = "pic";
        img.src=`${item}`;
        img.alt="Dog Picture";
        const figcap = document.createElement("figcaption");
        figcap.textContent = "Updated";

        div.append(img);
        figure.append(div, figcap);
        fragment.append(figure);
    }

    gallery_container.replaceChildren(fragment);
}