function buttonAnimation(currentKey){
        var activeButton = document.querySelector("." + currentKey);
        document.querySelector("." + currentKey).classList.add("pressed");

        setTimeout(function(){activeButton.classList.remove("pressed")}, 100);
    }

for(var i=0; i<document.querySelectorAll(".drum").length; i++){
    document.querySelectorAll(".drum")[i].addEventListener
    ("click", function () {
         this.style.color = "blue";
         var audio;
         var buttonInnerHTML = this.innerHTML;
         buttonAnimation(buttonInnerHTML);
        //  pressKey(buttonInnerHTML);
         switch (buttonInnerHTML) {
                case "w":
                audio = new Audio("sounds/crash.mp3");
                audio.play();
                break;

            case "a":
                audio = new Audio("sounds/kick-bass.mp3");
                audio.play();
                break;

            case "s":
                audio = new Audio("sounds/snare.mp3");
                audio.play();
                break;

            case "d":
                audio = new Audio("sounds/tom-1.mp3");
                audio.play();
                break;
            
            case "j":
                audio = new Audio("sounds/tom-2.mp3");
                audio.play();
                break;

            case "k":
                audio = new Audio("sounds/tom-3.mp3");
                audio.play();
                break;

            case "l":
                audio = new Audio("sounds/tom-4.mp3");
                audio.play();
                break;

            default:
                audio = new Audio("sounds/tom-4.mp3");
                audio.play();
                break;
         }
       }
    )
}

document.addEventListener("keypress", function(event){
    pressKey(event.key);
    buttonAnimation(event.key);
});

function pressKey(key){
switch (key) {
                case "w":
                audio = new Audio("sounds/crash.mp3");
                audio.play();
                break;

            case "a":
                audio = new Audio("sounds/kick-bass.mp3");
                audio.play();
                break;

            case "s":
                audio = new Audio("sounds/snare.mp3");
                audio.play();
                break;

            case "d":
                audio = new Audio("sounds/tom-1.mp3");
                audio.play();
                break;
            
            case "j":
                audio = new Audio("sounds/tom-2.mp3");
                audio.play();
                break;

            case "k":
                audio = new Audio("sounds/tom-3.mp3");
                audio.play();
                break;

            case "l":
                audio = new Audio("sounds/tom-4.mp3");
                audio.play();
                break;

            default:
                audio = new Audio("sounds/tom-4.mp3");
                audio.play();
                break;
         }
    }