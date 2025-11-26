var snd0 = new Audio("sounds/0.mp3");
var snd1  = new Audio("sounds/1.mp3");
var snd2  = new Audio("sounds/2.mp3");
var snd3  = new Audio("sounds/3.mp3");
var snd4  = new Audio("sounds/4.mp3");
var snd5  = new Audio("sounds/5.mp3");
var snd6  = new Audio("sounds/6.mp3");
var snd7  = new Audio("sounds/7.mp3");
var snd8  = new Audio("sounds/8.mp3");
var snd9  = new Audio("sounds/9.mp3");
var snd10 = new Audio("sounds/10.mp3");
var snd11 = new Audio("sounds/11.mp3");

var snd12 = new Audio("sounds/12.mp3");
var snd13 = new Audio("sounds/13.mp3");
var snd14 = new Audio("sounds/14.mp3");
var snd15 = new Audio("sounds/15.mp3");
var snd16 = new Audio("sounds/16.mp3");
var snd17 = new Audio("sounds/17.mp3");
var snd18 = new Audio("sounds/18.mp3");
var snd19 = new Audio("sounds/19.mp3");
var snd20 = new Audio("sounds/20.mp3");
var snd21 = new Audio("sounds/21.mp3");
var snd22 = new Audio("sounds/22.mp3");
var snd23 = new Audio("sounds/23.mp3");

var snd24 = new Audio("sounds/24.mp3");
var snd25 = new Audio("sounds/25.mp3");
var snd26 = new Audio("sounds/26.mp3");
var snd27 = new Audio("sounds/27.mp3");
var snd28 = new Audio("sounds/28.mp3");
var snd29 = new Audio("sounds/29.mp3");
var snd30 = new Audio("sounds/30.mp3");
var snd31 = new Audio("sounds/31.mp3");
var snd32 = new Audio("sounds/32.mp3");
var snd33 = new Audio("sounds/33.mp3");
var snd34 = new Audio("sounds/34.mp3");
var snd35 = new Audio("sounds/35.mp3");


function pressVisual(id) {
    let k = document.getElementById(id);
    k.classList.add("active");
    setTimeout(() => k.classList.remove("active"), 120);
}

document.addEventListener("keydown", function(e){

    switch(e.code) {
        case "KeyQ":  snd0.play();  pressVisual("key0");  break;
        case "Digit2":snd1.play();  pressVisual("key1");  break;
        case "KeyW":  snd2.play();  pressVisual("key2");  break;
        case "Digit3":snd3.play();  pressVisual("key3");  break;
        case "KeyE":  snd4.play();  pressVisual("key4");  break;

        case "KeyR":  snd5.play();  pressVisual("key5");  break;
        case "Digit5":snd6.play();  pressVisual("key6");  break;
        case "KeyT":  snd7.play();  pressVisual("key7");  break;
        case "Digit6":snd8.play();  pressVisual("key8");  break;
        case "KeyY":  snd9.play();  pressVisual("key9");  break;
        case "Digit7":snd10.play(); pressVisual("key10"); break;
        case "KeyU":  snd11.play(); pressVisual("key11"); break;

        case "KeyI":  snd12.play(); pressVisual("key12"); break;
        case "Digit9":snd13.play(); pressVisual("key13"); break;
        case "KeyO":  snd14.play(); pressVisual("key14"); break;
        case "Digit0":snd15.play(); pressVisual("key15"); break;
        case "KeyP":  snd16.play(); pressVisual("key16"); break;

        case "KeyZ":  snd17.play(); pressVisual("key17"); break;
        case "KeyS":  snd18.play(); pressVisual("key18"); break;
        case "KeyX":  snd19.play(); pressVisual("key19"); break;
        case "KeyD":  snd20.play(); pressVisual("key20"); break;
        case "KeyC":  snd21.play(); pressVisual("key21"); break;
        case "KeyF":  snd22.play(); pressVisual("key22"); break;
        case "KeyV":  snd23.play(); pressVisual("key23"); break;

        case "KeyB":  snd24.play(); pressVisual("key24"); break;
        case "KeyH":  snd25.play(); pressVisual("key25"); break;
        case "KeyN":  snd26.play(); pressVisual("key26"); break;
        case "KeyJ":  snd27.play(); pressVisual("key27"); break;
        case "KeyM":  snd28.play(); pressVisual("key28"); break;

        case "Comma": snd29.play(); pressVisual("key29"); break;
        case "KeyL":  snd30.play(); pressVisual("key30"); break;
        case "Period":snd31.play(); pressVisual("key31"); break;
        case "Semicolon":snd32.play(); pressVisual("key32"); break;
        case "Slash": snd33.play(); pressVisual("key33"); break;
        case "Quote": snd34.play(); pressVisual("key34"); break;
        case "BracketRight":snd35.play(); pressVisual("key35"); break;
    }
});