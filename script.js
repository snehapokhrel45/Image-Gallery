let photos=document.querySelectorAll(".photo");
let images=document.querySelectorAll(".photo img");
let buttons=document.querySelectorAll(".filter-options button");
let prevBtn=document.querySelector("#previous");
let nextBtn=document.querySelector("#next");
let closeBtn=document.querySelector("#close");
let lightBox=document.querySelector(".lightbox");
let previewImage=document.querySelector("#preview-image");
let gallery=document.querySelector(".gallery");
let content=document.querySelector(".content");
let navbar=document.querySelector(".navbar");
let footer=document.querySelector("footer");
let line=document.querySelector(".line");
let currIndex=0;
for(let button of buttons){
button.addEventListener("click",()=>{
    let buttonVal=button.getAttribute("data-filter");
    photos.forEach((photo)=>{
        let photoCategory=photo.getAttribute("data-category");
        if(photoCategory===buttonVal){
            photo.classList.remove("hide");
        }else if(buttonVal==="All"){
            photo.classList.remove("hide");
        }
        else{
            photo.classList.add("hide");
        }
    });
})
}
images.forEach((image,index)=>{
    image.addEventListener("click",(event)=>{
        previewImage.src=image.src;
        event.preventDefault();
        lightBox.classList.remove("hide");
        gallery.classList.add("hide");
        content.classList.add("hide");
        navbar.classList.add("hide");
        footer.classList.add("hide");
        line.classList.add("hide");
        currIndex=index;
        console.log(currIndex);
    })
})
prevBtn.addEventListener("click",()=>{
    if(currIndex===0){
        currIndex=images.length-1;
        previewImage.src=images[currIndex].src;
    }else{
        currIndex--;
        previewImage.src=images[currIndex].src;
    }
})
nextBtn.addEventListener("click",()=>{
    if(currIndex===images.length -1){
        currIndex=0;
        previewImage.src=images[currIndex].src;
    }else{
        currIndex++;
        previewImage.src=images[currIndex].src;
    }
})
closeBtn.addEventListener("click",()=>{
    lightBox.classList.add("hide");
    gallery.classList.remove("hide");
    content.classList.remove("hide");
    navbar.classList.remove("hide");
    footer.classList.remove("hide");
    line.classList.remove("hide");
})