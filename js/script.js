
// زر البداية

const startBtn = document.getElementById("start");
const intro = document.querySelector(".intro");
const main = document.getElementById("main");


startBtn.addEventListener("click",()=>{

    intro.style.display="none";

    main.style.display="block";

    main.classList.add("fadeIn");

    createHearts();

});



// إنشاء القلوب في الخلفية

function createHearts(){

    setInterval(()=>{

        let heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="❤️";

        heart.style.left=Math.random()*100+"vw";

        heart.style.fontSize=
        (20 + Math.random()*35)+"px";


        heart.style.animationDuration=
        (5 + Math.random()*5)+"s";


        document.getElementById("hearts")
        .appendChild(heart);


        setTimeout(()=>{

            heart.remove();

        },10000);


    },300);

}




// كتابة الرسالة بشكل متحرك

const text =
`
يا أم العيال...

كل سنة وانتي أجمل حاجة في حياتي.

وجودك جنبي نعمة كبيرة.

ربنا يخليكي ليا ويفرح قلبك دايماً.

بحبك يا جني ❤️
`;


let index=0;


function typeWriter(){

    const element=
    document.querySelector(".typing");


    if(index < text.length){

        element.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter,70);

    }

}


// يبدأ عند فتح المفاجأة

startBtn.addEventListener("click",()=>{

    document.querySelector(".typing").innerHTML="";

    index=0;

    typeWriter();

});

// إطفاء الشمعة وإظهار الرسالة

const wishBtn = document.getElementById("wish");
const candle = document.querySelector(".candle");
const finalMessage = document.getElementById("finalMessage");


wishBtn.addEventListener("click",()=>{

    candle.classList.add("off");

    finalMessage.style.display="block";

    finalMessage.classList.add("opened");

    fireworks();

    createStars();

});




// إنشاء نجوم مضيئة

function createStars(){

    for(let i=0;i<60;i++){

        let star=document.createElement("div");

        star.className="star";

        star.style.left=
        Math.random()*100+"vw";

        star.style.top=
        Math.random()*100+"vh";


        star.style.animationDelay=
        Math.random()*5+"s";


        document.body.appendChild(star);


        setTimeout(()=>{

            star.remove();

        },8000);

    }

}





// ألعاب نارية

const canvas =
document.getElementById("fireworks");

const ctx =
canvas.getContext("2d");


canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;


let particles=[];


function fireworks(){


    for(let i=0;i<150;i++){


        particles.push({

            x:canvas.width/2,

            y:canvas.height/2,

            speedX:
            (Math.random()-0.5)*12,

            speedY:
            (Math.random()-0.5)*12,

            size:
            Math.random()*4+2,

            color:
            `hsl(${Math.random()*360},100%,60%)`,

            life:100

        });


    }


}




function animateFireworks(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach((p,index)=>{


        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI*2
        );


        ctx.fillStyle=p.color;

        ctx.fill();


        p.x += p.speedX;

        p.y += p.speedY;

        p.life--;



        if(p.life<=0){

            particles.splice(index,1);

        }


    });


    requestAnimationFrame(animateFireworks);


}


animateFireworks();


// قلوب عند الضغط على الشاشة

document.addEventListener("click",(e)=>{

    let heart=document.createElement("div");

    heart.className="floating-heart";

    heart.innerHTML="❤️";

    heart.style.left=e.clientX+"px";

    heart.style.top=e.clientY+"px";

    heart.style.animationDuration=
    (2+Math.random()*3)+"s";


    document.body.appendChild(heart);


    setTimeout(()=>{

        heart.remove();

    },4000);


});




// تغيير حجم الـ Canvas عند تغيير الشاشة

window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

});




// إضافة لمعة تلقائية للعنوان

setInterval(()=>{

    const title=document.querySelector(".title");

    if(title){

        title.style.color="#ffd700";


        setTimeout(()=>{

            title.style.color="white";

        },500);

    }


},4000);




// رسالة ترحيب في الـ Console

console.log(
"❤️ Made with love for Jenny - Om El 3yal ❤️"
);

