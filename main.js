/*local*/
let optionBullet = document.querySelectorAll(".option-bullets .bullets-hidding span");
console.log(document.querySelectorAll(".option-bullets .bullets-hidding span"))
let yesNo = document.querySelectorAll(".option-random .random-background span");
let backgroundoption = true;
let backgroundInterval;
let profill = document.querySelector(".profill")

let loc = localStorage.getItem("loc-back");
if (loc) {
  yesNo.forEach((el) => el.classList.remove("active"));

  let data = document.querySelector(`[data-value = ${loc}]`);
  if (data) {
    data.classList.add("active");

    if(loc === "yes"){
      backgroundoption = true;
      Images();
    }else{
       backgroundoption = false;
      clearInterval(backgroundInterval);
      
    }
  }

}
let addremovenavBullets = document.querySelector(".nav-bullets")
let addRmoveBuletsLocal = localStorage.getItem("remove-Add-bullets")

if (addRmoveBuletsLocal) {
  optionBullet.forEach((el) => el.classList.remove("active"));

  let data = document.querySelector(`.option-bullets [data-value="${addRmoveBuletsLocal}"]`);
  if (data) {
    data.classList.add("active");
  }

      if (addRmoveBuletsLocal === "yes") {
        addremovenavBullets.style.opacity = "1"
    } else {
        addremovenavBullets.style.opacity = "0"
    }





}


/*local*/
let changesImages = document.querySelector(".landing-page .overlay-one");
let images = [
  "laptop-black.avif",
"trading%201.jpg", 
"trading%202.jpg", 
"3.avif", 
];
let i = 0;

//class
let setting = document.querySelector(".setting-box");


let togglerContanier = document.querySelector(
  ".setting-box .toggler-contanier"
);
//let abToggler = document.querySelector(".setting-box ")
let icons = document.querySelector(".fa-gear");
let option = document.querySelector(".setting-box .opation-box");
let randomBackground = document.querySelector(".option-random");



 //add class active
function active(ev){
ev.forEach((el)=>{
  el.addEventListener("click", (e)=>{
    ev.forEach((re)=> re.classList.remove("active"))

    e.target.classList.add("active")
})
})
}
 //end class active


 active(optionBullet)

 optionBullet.forEach((re)=>{
  re.addEventListener("click", (e)=>{
if(e.target.dataset.value === "yes"){
addremovenavBullets.style.opacity = "1"

}else{
addremovenavBullets.style.opacity = "0"
}
localStorage.setItem("remove-Add-bullets", e.target.dataset.value)

  })
 })



/*
    active(optionBullet)
    optionBullet.forEach((li) => {
  li.addEventListener("click", (e) => {
    if (e.target.dataset.value === "yes") {
      backgroundoption = true;
      
    } else {
      backgroundoption = false;

         
    }
    localStorage.setItem("loc-back", li.dataset.value);
  });
});
*/

let iconsProfill = document.querySelector(".toggler-progile");

icons.onclick = function () {
  setting.classList.toggle("open");
  icons.classList.toggle("fa-spin");
  togglerContanier.classList.toggle("change-postion");
  console.log(togglerContanier)
  option.classList.toggle("opactiy");
  randomBackground.classList.toggle("opa-option-random");
iconsProfill.classList.toggle("icons-Profill-hidden")
};



//class
 
window.addEventListener("scroll", () => {
  let ss = window.scrollY;
  if (ss >= 1) {
setting.style.transition = "0.3s";
setting.style.opacity = "0";
  
  } else if(ss <= 10) {
    setting.style.display = "block";
    setting.style.opacity = "1";
  }
});

/*add class active*/
     active(yesNo)

yesNo.forEach((li) => {
  li.addEventListener("click", (e) => {
    if (e.target.dataset.value === "yes") {
      backgroundoption = true;
      Images();
    } else {
      backgroundoption = false;
      clearInterval(backgroundInterval);
            changesImages.style.backgroundImage = `url(../images/laptop-black.avif)`;
    }
    localStorage.setItem("loc-back", li.dataset.value);
  });
});
/*end add class active*/


function Images() {
    clearInterval(backgroundInterval); // مهم باش ما يتكدس حتى interval
  if (backgroundoption === true) {
    backgroundInterval = setInterval(() => {
      changesImages.style.backgroundImage = `url(images/${images[i]})`;

      i++;

      if (i >= images.length) {
        i = 0;
      }
    }, 2000);
  }
}
Images();

//local
let colors = document.querySelectorAll(".color-list li");

let savedColor = localStorage.getItem("color_option");

if (savedColor !== null) {
  colors.forEach((le) => le.classList.remove("active"));
  
  document.documentElement.style.setProperty("--main-color", savedColor);

  let data = document.querySelector(`[data-color = "${savedColor}"]`);

  if (data) {
    data.classList.add("active");
  }
}
//end local
active(colors)
colors.forEach((li) => {
  li.addEventListener("click", (e) => {
    document.documentElement.style.setProperty(
      "--main-color",
      e.target.dataset.color,
    );

    localStorage.setItem("color_option", e.target.dataset.color);
  });
});

//wswitch colors
let ourSkills = document.querySelector(".skills")

window.onscroll = function(){
  let skillsOfsetTop = ourSkills.offsetTop;

  let skillsOuterHeight = ourSkills.offsetHeight;

  let windowHeight = this.innerHeight;

  let windowScrollTop = this.pageYOffset;

  if(windowScrollTop > (skillsOfsetTop + skillsOuterHeight - windowHeight)){

let allSkills = document.querySelectorAll(".skill-box .skills .box .skill-progress span"); 

allSkills.forEach(skills =>{
  skills.style.width = skills.dataset.progress;
  
})
  }
}


let gallery = document.querySelectorAll(".gallery .images-box img")
let iconsX = document.querySelector(".gallery i")


gallery.forEach((el)=>{
  el.addEventListener("click", (e)=>{
  iconsX.style.opacity = "1" 

let div = document.createElement("div")
div.classList.add("backround-black-img")
e.target.parentElement.appendChild(div)
// يضيفه داخل العنصر الأب للصورة ✅

let boxImges = document.createElement("div")
boxImges.classList.add("box-imges")
let img = e.target.cloneNode(true)
boxImges.appendChild(img)
document.body.appendChild(boxImges)
//hidden icon X
iconsX.onclick = function(){
  boxImges.remove()
  div.remove()
  iconsX.style.opacity =  "0"
}

div.onclick = function(){
  boxImges.remove()
  div.remove()
  iconsX.style.opacity =  "0"
}
//hidden icon X
})
})

/*
let bullet = document.querySelector(".nav-bullets")


window.addEventListener("scroll", () => {
  console.log(window.scrollY);
  
  let ss = window.scrollY;
  if (ss >= 1300) {
    bullet.style.display = "block";
   bullet.style.transition = "0.3s";
  } else  {
bullet.style.transition = "0.3s";
bullet.style.display = "none";
  }
});*/


let allBullets = document.querySelectorAll(".nav-bullets .bullet")
let landingPage =document.querySelectorAll(".landing-page a")




function scrollToSection(element){
  element.forEach((ele)=>{

  ele.addEventListener("click", (e)=>{

    e.preventDefault();

  document.querySelector(e.currentTarget.dataset.section).scrollIntoView({
  
        behavior: 'smooth'
  });
  });
});

}
scrollToSection(allBullets)
scrollToSection(landingPage)


 let opentoggler = document.querySelector(".landing-page .links-container .toggle-menu")
let openlandingmedia = document.querySelector(".landing-page .links-container")


document.querySelector(".toggle-menu").addEventListener("click", function(e){
e.stopPropagation()
console.log("ok")

})
 opentoggler.onclick = function(){

openlandingmedia.classList.toggle("landing-media")

 }


///// add imge
let dd = localStorage.getItem("local-imges-profiles")
let firstImage = document.querySelector(".profill .box-upp .first-img")

   let preview = document.getElementById("preview")

document.getElementById("upload").onchange = function(e) {
  let file = e.target.files[0]  // الصورة اللي اختارها
  
  let reader = new FileReader()
  reader.onload = function(e) {

let img = new Image()
img.src = e.target.result
img.onload = function(e){
let canvas  = document.createElement("canvas")
 canvas.width = 50 
canvas.height = 50

let ctx = canvas.getContext("2d")
ctx.drawImage(img, 0, 0, 50, 50)

let smallImage = canvas.toDataURL("image/jpeg", 0.1)
preview.src = smallImage
localStorage.setItem("local-imges-profiles", smallImage) 
}

  }
  reader.readAsDataURL(file)
let profileImageFirst =  document.querySelector(".profill .box-name .first-img")
if(preview.src){
profileImageFirst.style.opacity =  "0"

}

} 

let iconsXprofille = document.querySelector(".profill .fa-x");

iconsProfill.onclick = function () {
    profill.classList.remove("hidden-profile");
    profill.classList.add("profill-block");
}

iconsXprofille.onclick = function () {
    profill.classList.add("hidden-profile");
}

///// add imge


////  تسجيل
 let signIn = document.querySelector(".contact .sing-in .boutton-sign")
  let signUpRemove = document.querySelector(".sing-in")
  let contactNone = document.querySelector(".contact .log-in")


signIn.onclick = function(e){
    e.preventDefault()  // يوقف الـ refresh
contactNone.style.display = "block"
signUpRemove.style.display = "none"
signUpRemove.classList.toggle("remove")
}


  let signUp = document.querySelector(".contact .right button:not(.boutton-sign-up)")
console.log(signUp)

signUp.onclick = function(e){
   e.preventDefault()  // يوقف الـ refresh
contactNone.style.display = "none"
signUpRemove.style.display = "block"
signUpRemove.classList.toggle("remove-log-in")
}
////  تسجيل
















