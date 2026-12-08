const flags = await (await fetch("./flags.json")).json();
console.log(flags);
const resultCanvas = document.getElementById("resultCanvas");
const rctx = resultCanvas.getContext("2d");
const targetCanvas = document.getElementById("targetCanvas");
const tctx = targetCanvas.getContext("2d");
const inputCanvas = document.getElementById("inputCanvas");
const ictx = inputCanvas.getContext("2d");
const frameW = 3000;
const frameH = 2000;

document.getElementById("guessButton").onclick = start;

function start(){
console.log("start")
  drawFlag(tctx,1);
  drawFlag(ictx,5);
  
  let inputImg = ictx.getImageData(0,0,frameW,frameH)
  let targetImg = tctx.getImageData(0,0,frameW,frameH)
  
  let overlap = calculateOverlap(inputImg,targetImg) //gets overlap image

}

function drawFlag(ctx,id){ //draws flag on canvas
    const flag = flags.packages.un[id] //select flag
    //calculate proportions
    let flagW = flag.dimensions[0]
    let flagH = flag.dimensions[1]
    let img;
    if (flagW/flagH > frameW/frameH){
        img = new Image(flagW*100,flagH*100)
        img.src = flag.imgpath
        img.crossOrigin = "Anonymous";
        let w = frameW
        let h = frameW*(flagH/flagW)
        ctx.drawImage(img,0,(frameH-h)/2,w,h)
        
    }else{
        img = new Image(flagW*100,flagH*100)
        img.src = flag.imgpath
        img.crossOrigin = "Anonymous";
        let w = frameH*(flagW/flagH)
        let h = frameH
        ctx.drawImage(img,(frameW-w)/2,0,w,h)
    }
}

function calculateOverlap(input, target){
    console.log(input)
    console.log(target)
    let overlap = []
    for(let i = 0; i<target.data.length-4; i+=4){

    }
}