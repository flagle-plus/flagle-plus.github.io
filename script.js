const flags = await (await fetch("./flags.json")).json();
console.log(flags);
const resultCanvas = document.getElementById("resultCanvas");
const rctx = resultCanvas.getContext("2d");
const targetCanvas = document.getElementById("targetCanvas");
const tctx = targetCanvas.getContext("2d");
const inputCanvas = document.getElementById("inputCanvas");
const ictx = inputCanvas.getContext("2d");
const frameW = 600;
const frameH = 400;

document.getElementById("resultCanvas").width = frameW
document.getElementById("resultCanvas").height = frameH
document.getElementById("targetCanvas").width = frameW
document.getElementById("targetCanvas").height = frameH
document.getElementById("inputCanvas").width = frameW
document.getElementById("inputCanvas").height = frameH

const colorSensitivity = 0.35

document.getElementById("guessButton").onclick = start;

window.onload = function () {
    ictx.fillRect(0,0,100,100);
    console.log("onload")
}
function start(){
console.log("hii <3")
  drawFlag(tctx,3);
  drawFlag(ictx,2);
  
  let inputImg = ictx.getImageData(0,0,frameW,frameH)
  let targetImg = tctx.getImageData(0,0,frameW,frameH)
  
  console.log("calculating overlap")
  let overlap = calculateOverlap(inputImg,targetImg) //gets pixel data
  let resultImg = new ImageData(frameW,frameH) //creates image data object
  resultImg.data.set(overlap)
  console.log(resultImg)
  rctx.putImageData(resultImg,0,0)
  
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
    console.log("input",input)
    console.log("target",target)
    let overlap = []
    for(let i = 0; i<target.data.length-4; i+=4){
        if (colorDistance(input.data[i], input.data[i+1], input.data[i+2], target.data[i], target.data[i+1], target.data[i+2]) < Math.pow(colorSensitivity,2) && target.data[i+3]>0 && input.data[i+3]>0){
            overlap.push(target.data[i], target.data[i+1], target.data[i+2], target.data[i+3])
        }else{
            overlap.push(0,0,0,0)
        }
    }
    return overlap;
}

function colorDistance(r1,g1,b1,r2,g2,b2){
    return Math.pow((r1-r2)/255,2)+Math.pow((g1-g2)/255,2)+Math.pow((b1-b2)/255,2)
}